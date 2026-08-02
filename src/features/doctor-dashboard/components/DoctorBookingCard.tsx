import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";
import {
  AccessTimeRounded,
  CalendarMonthRounded,
  MailOutlineRounded,
  PersonRounded,
  PlayArrowRounded,
} from "@mui/icons-material";
import dayjs from "dayjs";
import type { DoctorBooking } from "../types/doctorDashboard.types";
import { DoctorBookingStatusChip } from "./DoctorBookingStatusChip";

interface DoctorBookingCardProps {
  booking: DoctorBooking;
  hasActiveVisit: boolean;
  starting: boolean;
  onStartVisit: (booking: DoctorBooking) => void;
}

export function DoctorBookingCard({
  booking,
  hasActiveVisit,
  starting,
  onStartVisit,
}: DoctorBookingCardProps) {
  const canStart = booking.status === "BOOKED" && !hasActiveVisit;

  return (
    <Card>
      <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2.5}
          alignItems={{ xs: "flex-start", sm: "center" }}
        >
          <Avatar
            sx={{
              width: 68,
              height: 68,
              bgcolor: "secondary.light",
              color: "primary.main",
            }}
          >
            <PersonRounded />
          </Avatar>

          <Box sx={{ flex: 1, width: "100%" }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              gap={1}
            >
              <Box>
                <Typography variant="h6">{booking.patient.name}</Typography>
                <Stack direction="row" spacing={0.7} alignItems="center">
                  <MailOutlineRounded fontSize="small" color="action" />
                  <Typography color="text.secondary" variant="body2">
                    {booking.patient.email}
                  </Typography>
                </Stack>
              </Box>
              <DoctorBookingStatusChip status={booking.status} />
            </Stack>

            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={{ xs: 1, md: 3 }}
              mt={2}
              color="text.secondary"
            >
              <Stack direction="row" spacing={0.8} alignItems="center">
                <CalendarMonthRounded fontSize="small" />
                <Typography variant="body2">
                  {dayjs(booking.bookingDate).format("DD MMMM YYYY")}
                </Typography>
              </Stack>
              <Stack direction="row" spacing={0.8} alignItems="center">
                <AccessTimeRounded fontSize="small" />
                <Typography variant="body2">
                  {booking.startTime} - {booking.endTime}
                </Typography>
              </Stack>
            </Stack>

            {booking.status === "BOOKED" && (
              <Button
                variant="contained"
                startIcon={<PlayArrowRounded />}
                disabled={!canStart || starting}
                onClick={() => onStartVisit(booking)}
                sx={{ mt: 2.5 }}
              >
                {starting ? "Starting visit..." : "Start patient visit"}
              </Button>
            )}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
