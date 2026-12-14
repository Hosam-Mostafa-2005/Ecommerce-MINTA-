import { useState, type FormEvent } from "react";

export const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("subscribed");
    setEmail("");
  };

  return (
    <section className="w-full bg-[#0E3F43] border-y border-[#D5B98C]/20 rounded-[10px] md:rounded-[14px] overflow-hidden">
      <div className="w-full px-lg md:px-2xl lg:px-3xl py-2xl lg:py-3xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-xl">
        <div className="flex flex-col gap-sm max-w-[34rem] min-w-0">
          <span
            aria-hidden="true"
            className="w-8 h-[2px] bg-[#D5B98C]/75 rounded-full"
          />
          <h2 className="font-editorial font-medium text-3xl sm:text-4xl tracking-wide text-[#FAF7F0]">
            Stay in the Loop.
          </h2>
          <p className="text-body-md text-[#FAF7F0]/80">
            Get updates about new arrivals, special offers and more.
          </p>
        </div>

        <div className="w-full lg:max-w-[30rem] flex flex-col gap-sm min-w-0">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-sm"
          >
            <label className="flex-1 min-w-0">
              <span className="sr-only">Email address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Enter your email address"
                aria-invalid={status === "error"}
                className="w-full h-12 px-lg rounded-sm border border-[#FAF7F0]/25 bg-[#0A2C2F]/60 text-body-md text-[#FAF7F0] placeholder:text-[#FAF7F0]/90 focus:bg-[#0A2C2F] focus:border-[#D5B98C] focus:ring-2 focus:ring-[#D5B98C]/25 focus:outline-none transition-colors duration-150"
              />
            </label>
            <button
              type="submit"
              className="h-12 px-xl rounded-sm bg-[#D5B98C] text-[#271900] hover:bg-[#DEC69E] active:bg-[#C6A777] text-label-lg font-semibold shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E3F43]"
            >
              Subscribe
            </button>
          </form>

          {status === "error" && (
            <p role="alert" className="text-body-sm text-[#FFD6D2]">
              Please enter a valid email address.
            </p>
          )}
          {status === "subscribed" && (
            <p role="status" className="text-body-sm text-[#D5B98C]">
              You&apos;re subscribed to MINTA updates.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
