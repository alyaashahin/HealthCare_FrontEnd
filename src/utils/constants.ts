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
  patientBookings: "/patient/bookings",
  doctor: "/doctor",
  doctorProfile: "/doctor/profile",
  doctorSchedule: "/doctor/schedule",
  doctorVisits: "/doctor/visits",
  patientVisits: "/patient/visits",
  finance: "/finance",
  unauthorized: "/unauthorized",
} as const;
