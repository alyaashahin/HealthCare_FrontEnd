import { Avatar } from "@mui/material";
import MedicalServicesRounded from "@mui/icons-material/MedicalServicesRounded";
export function DoctorMark({
  src,
  name,
  size = 72,
}: {
  src?: string | null;
  name: string;
  size?: number;
}) {
  return (
    <Avatar
      src={src || undefined}
      alt={name}
      sx={{
        width: size,
        height: size,
        color: "primary.main",
        background: "linear-gradient(145deg,#eef2ff,#ede9fe)",
        border: "4px solid white",
        boxShadow: "0 10px 28px rgba(79,70,229,.14)",
      }}
    >
      {!src && <MedicalServicesRounded sx={{ fontSize: size * 0.43 }} />}
    </Avatar>
  );
}
