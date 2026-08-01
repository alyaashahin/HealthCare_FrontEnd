export type UserRole = "PATIENT" | "DOCTOR" | "FINANCE";
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
}
export interface AuthSession {
  user: AuthUser;
  token: string;
}
