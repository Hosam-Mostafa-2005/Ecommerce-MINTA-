import { once } from "node:events";
import net from "node:net";

export interface FreebaseConnectorOptions {
  tunnelUrl: string;
  port: number;
}

export interface FreebaseConnectorHandle {
  port: number;
  stop: () => Promise<void>;
}

interface ActiveSession {
  socket: net.Socket;
  ws: WebSocket;
}

export async function startFreebaseConnector(
  options: FreebaseConnectorOptions
): Promise<FreebaseConnectorHandle> {
  if (typeof WebSocket === "undefined") {
    throw new Error(
      "Node.js 22 or newer is required for the Freebase WebSocket connector."
    );
  }

  const endpoint = new URL(options.tunnelUrl);
  if (
    endpoint.protocol !== "wss:" ||
    endpoint.username ||
    endpoint.password ||
    endpoint.search ||
    endpoint.hash
  ) {
    throw new Error(
      "FREEBASE_TUNNEL_URL must be a wss:// URL without credentials, query params, or fragments."
    );
  }

  if (
    !Number.isInteger(options.port) ||
    options.port < 1024 ||
    options.port > 65535
  ) {
    throw new Error("FREEBASE_PORT must be an integer between 1024 and 65535.");
  }

  const sessions = new Set<ActiveSession>();
  let nextId = 0;

  const server = net.createServer({ allowHalfOpen: false }, (socket) => {
    const id = ++nextId;
    const log = (text: string) =>
      console.log(`[${new Date().toISOString()}] [freebase-tunnel:${id}] ${text}`);

    socket.pause();
    socket.setNoDelay(true);

    const ws = new WebSocket(endpoint, "freebase-mongo-v1");
    ws.binaryType = "arraybuffer";

    const session: ActiveSession = { socket, ws };
    sessions.add(session);

    let closed = false;
    const connectTimer = setTimeout(
      () => close("Encrypted tunnel handshake timed out."),
      15_000
    );

    function close(reason?: string) {
      if (closed) return;
      closed = true;
      if (reason) log(reason);
      clearTimeout(connectTimer);
      sessions.delete(session);
      socket.destroy();
      if (
        ws.readyState === WebSocket.OPEN ||
        ws.readyState === WebSocket.CONNECTING
      ) {
        ws.close();
      }
    }

    socket.setTimeout(10 * 60_000, () => close("Loopback socket idle timeout."));

    ws.addEventListener("open", () => {
      clearTimeout(connectTimer);
      socket.resume();
    });

    socket.on("data", (chunk) => {
      if (ws.readyState !== WebSocket.OPEN) {
        close();
        return;
      }

      ws.send(chunk);

      if (ws.bufferedAmount > 1024 * 1024) {
        socket.pause();
        const drain = setInterval(() => {
          if (closed || ws.readyState !== WebSocket.OPEN) {
            clearInterval(drain);
            close();
            return;
          }
          if (ws.bufferedAmount < 256 * 1024) {
            clearInterval(drain);
            socket.resume();
          }
        }, 10);
        drain.unref();
      }
    });

    let pending = Promise.resolve();
    let queuedBytes = 0;

    ws.addEventListener("message", (event) => {
      if (!(event.data instanceof ArrayBuffer)) {
        close("Unsupported tunnel frame.");
        return;
      }

      const chunk = Buffer.from(event.data);
      queuedBytes += chunk.length;
      if (queuedBytes > 8 * 1024 * 1024) {
        close("Response buffer limit exceeded.");
        return;
      }

      pending = pending
        .then(async () => {
          if (!closed && !socket.write(chunk)) {
            await once(socket, "drain");
          }
          queuedBytes -= chunk.length;
        })
        .catch(() => close("Local response forwarding failed."));
    });

    ws.addEventListener("error", () =>
      close("Freebase encrypted tunnel connection failed.")
    );

    ws.addEventListener("close", (event) => {
      if (!closed) {
        log(`Tunnel closed (${event.code}).`);
      }
      clearTimeout(connectTimer);
      sessions.delete(session);
      pending.finally(() => socket.end()).catch(() => close());
    });

    socket.on("error", () => close("Local loopback socket error."));
    socket.on("close", () => close());
  });

  await new Promise<void>((resolve, reject) => {
    const onError = (error: Error) => {
      server.off("listening", onListening);
      reject(error);
    };
    const onListening = () => {
      server.off("error", onError);
      resolve();
    };
    server.once("error", onError);
    server.once("listening", onListening);
    server.listen(options.port, "127.0.0.1");
  });

  console.log(
    `Freebase MongoDB loopback connector listening on 127.0.0.1:${options.port} -> ${endpoint.origin}${endpoint.pathname}`
  );

  return {
    port: options.port,
    stop: async () => {
      for (const { socket, ws } of sessions) {
        socket.destroy();
        if (
          ws.readyState === WebSocket.OPEN ||
          ws.readyState === WebSocket.CONNECTING
        ) {
          ws.close();
        }
      }
      sessions.clear();
      await new Promise<void>((resolve) => {
        server.close(() => resolve());
      });
    },
  };
}
