export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: true;
  message?: string;
  data: {
    user: AuthUser;
  };
}

export interface LogoutResponse {
  success: true;
  message: string;
}

export interface AuthErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string[] | undefined>;
}
