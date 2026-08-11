import {
  Alert,
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import {
  AccessTimeRounded,
  CalendarMonthRounded,
  MedicalServicesRounded,
} from "@mui/icons-material";
import type { Doctor } from "../../doctor/types/doctor.types";

interface BookingConfirmationProps {
  doctor: Doctor;
  bookingDate: string;
  startTime: string;
  endTime: string;
}

export function BookingConfirmation({
  doctor,
  bookingDate,
  startTime,
  endTime,
}: BookingConfirmationProps) {
  return (
    <Card>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar
              src={doctor.imageUrl || undefined}
              alt={`Dr. ${doctor.name}`}
              sx={{
                width: 76,
                height: 76,
                color: "primary.main",
                bgcolor: "secondary.light",
              }}
            >
              {!doctor.imageUrl && <MedicalServicesRounded />}
            </Avatar>
            <Box>
              <Typography variant="h5">{doctor.name}</Typography>
              <Chip
                size="small"
                color="primary"
                label={doctor.specialization}
                sx={{ mt: 1 }}
              />
            </Box>
          </Stack>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Alert
              icon={<CalendarMonthRounded />}
              severity="info"
              sx={{ flex: 1 }}
            >
              {bookingDate}
            </Alert>
            <Alert
              icon={<AccessTimeRounded />}
              severity="info"
              sx={{ flex: 1 }}
            >
              {startTime} - {endTime}
            </Alert>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
