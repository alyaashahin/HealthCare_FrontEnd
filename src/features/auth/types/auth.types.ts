import type { AuthSession, AuthUser } from "../../../types/auth.types";
export interface LoginDto {
  email: string;
  password: string;
}
export interface RegisterDto {
  name: string;
  email: string;
  password: string;
}
export type LoginResponseDto = AuthSession;
export interface RegisterResponseDto {
  user: AuthUser;
  token: string;
}
