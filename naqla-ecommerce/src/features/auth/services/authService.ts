import { backendFetchJson } from "../../../lib/api/backendClient";
import { BACKEND_ENDPOINTS } from "../../../lib/api/config";
import type {
  AuthResponse,
  LoginPayload,
  LogoutResponse,
  RegisterPayload,
} from "../types/auth";

export const authService = {
  register: (payload: RegisterPayload) =>
    backendFetchJson<AuthResponse>(BACKEND_ENDPOINTS.auth.register, {
      method: "POST",
      json: payload,
    }),

  login: (payload: LoginPayload) =>
    backendFetchJson<AuthResponse>(BACKEND_ENDPOINTS.auth.login, {
      method: "POST",
      json: payload,
    }),

  logout: () =>
    backendFetchJson<LogoutResponse>(BACKEND_ENDPOINTS.auth.logout, {
      method: "POST",
    }),

  getMe: (signal?: AbortSignal) =>
    backendFetchJson<AuthResponse>(BACKEND_ENDPOINTS.auth.me, {
      method: "GET",
      signal,
    }),
};
