import type { UserRole } from "../../../types/auth.types";
import { ROUTES } from "../../../utils/constants";

export function getRoleHome(role: UserRole): string {
  if (role === "PATIENT") return ROUTES.patientBookings;
  if (role === "DOCTOR") return ROUTES.doctor;
  return ROUTES.finance;
}
