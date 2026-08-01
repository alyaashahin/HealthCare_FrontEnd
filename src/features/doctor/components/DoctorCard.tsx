import {
  Avatar,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import MedicalServicesRounded from "@mui/icons-material/MedicalServicesRounded";
import { Link as RouterLink } from "react-router-dom";
import type { Doctor } from "../types/doctor.types";
export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardContent sx={{ p: 3, flex: 1 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar
            src={doctor.imageUrl || undefined}
            alt={doctor.name}
            sx={{
              width: 68,
              height: 68,
              bgcolor: "secondary.light",
              color: "primary.main",
            }}
          >
            {!doctor.imageUrl && <MedicalServicesRounded />}
          </Avatar>
          <Stack alignItems="flex-start">
            <Typography variant="h6">{doctor.name}</Typography>
            <Chip size="small" label={doctor.specialization} color="primary" />
          </Stack>
        </Stack>
        <Typography
          mt={2.5}
          color="text.secondary"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {doctor.bio || "View the doctor profile and available appointments."}
        </Typography>
        <Typography mt={2} fontWeight={600}>
          {doctor.experienceYears ?? 0} years of experience
        </Typography>
      </CardContent>
      <CardActions sx={{ px: 3, pb: 3 }}>
        <Button
          component={RouterLink}
          to={`/doctors/${doctor.id}`}
          fullWidth
          variant="outlined"
        >
          View profile
        </Button>
      </CardActions>
    </Card>
  );
}
