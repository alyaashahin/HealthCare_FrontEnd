import type { UserRole } from "../../../types/auth.types";
import { ROUTES } from "../../../utils/constants";
export const getRoleHome = (role: UserRole) =>
  role === "PATIENT"
    ? ROUTES.patient
    : role === "DOCTOR"
      ? ROUTES.doctor
      : ROUTES.finance;
