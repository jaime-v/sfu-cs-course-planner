export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignUpRequest {
  email: string;
  password: string;
  username: string;
}

export interface AuthErrorResponse {
  detail: ErrorObject[];
}

export interface ErrorObject {
  msg: string;
  type: string;
}
