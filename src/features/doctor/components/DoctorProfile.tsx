import { Avatar, Box, Chip, Divider, Stack, Typography } from "@mui/material";
import MedicalServicesRounded from "@mui/icons-material/MedicalServicesRounded";
import WorkspacePremiumRounded from "@mui/icons-material/WorkspacePremiumRounded";
import type { Doctor } from "../types/doctor.types";

export function DoctorProfile({ doctor }: { doctor: Doctor }) {
  return (
    <Stack spacing={3} alignItems={{ xs: "center", md: "flex-start" }}>
      <Avatar
        src={doctor.imageUrl || undefined}
        alt={`Dr. ${doctor.name}`}
        sx={{
          width: 150,
          height: 150,
          color: "primary.main",
          bgcolor: "secondary.light",
          boxShadow: "0 18px 45px rgba(79, 70, 229, 0.16)",
        }}
      >
        {!doctor.imageUrl && <MedicalServicesRounded sx={{ fontSize: 58 }} />}
      </Avatar>

      <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
        <Typography
          variant="h3"
          sx={{ fontSize: { xs: "2rem", md: "2.6rem" } }}
        >
          {doctor.name}
        </Typography>
        <Chip color="primary" label={doctor.specialization} sx={{ mt: 1.5 }} />
      </Box>

      <Stack direction="row" spacing={1} alignItems="center">
        <WorkspacePremiumRounded color="primary" />
        <Typography fontWeight={600}>
          {doctor.experienceYears ?? 0} years of experience
        </Typography>
      </Stack>

      <Divider flexItem />

      <Box>
        <Typography variant="h6" mb={1}>
          Professional biography
        </Typography>
        <Typography color="text.secondary" lineHeight={1.85}>
          {doctor.bio || "No professional biography is currently available."}
        </Typography>
      </Box>
    </Stack>
  );
}
