export const STORAGE_KEYS = {
  token: "carepoint_token",
  user: "carepoint_user",
  remember: "carepoint_remember",
} as const;
export const ROUTES = {
  home: "/",
  doctors: "/doctors",
  login: "/login",
  register: "/register",
  patient: "/patient",
  doctor: "/doctor",
  finance: "/finance",
  unauthorized: "/unauthorized",
} as const;
