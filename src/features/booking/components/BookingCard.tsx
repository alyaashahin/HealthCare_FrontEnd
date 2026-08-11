import {
  AccessTimeRounded,
  CalendarMonthRounded,
  MedicalServicesRounded,
} from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import type { ReactNode } from "react";
import type { Booking } from "../types/booking.types";
import { BookingStatusChip } from "./BookingStatusChip";
interface Props {
  booking: Booking;
  onCancel: (booking: Booking) => void;
}
const timeOnly = (v: string) =>
  (v.match(/T(\d{2}:\d{2})/) || v.match(/^(\d{2}:\d{2})/))?.[1] ??
  dayjs(v).format("HH:mm");
export function BookingCard({ booking, onCancel }: Props) {
  const specialization =
    booking.doctor.specialization ??
    booking.doctor.doctorProfile?.specialization ??
    "Medical specialist";
  const image =
    booking.doctor.imageUrl ?? booking.doctor.doctorProfile?.imageUrl ?? null;
  return (
    <Card
      sx={{
        borderRadius: 4,
        border: "1px solid",
        borderColor: "rgba(79,70,229,.09)",
        boxShadow: "0 14px 38px rgba(30,27,75,.07)",
        transition: ".25s",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 20px 45px rgba(79,70,229,.12)",
        },
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, md: 3.2 } }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2.5}
          alignItems={{ sm: "center" }}
        >
          <Avatar
            src={image || undefined}
            sx={{
              width: 72,
              height: 72,
              color: "primary.main",
              background: "linear-gradient(135deg,#eef2ff,#ede9fe)",
              border: "4px solid white",
              boxShadow: "0 8px 24px rgba(79,70,229,.12)",
            }}
          >
            {!image ? <MedicalServicesRounded /> : null}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              gap={1}
            >
              <Box>
                <Typography variant="h6" fontWeight={850}>
                Dr.{booking.doctor.name}
                </Typography>
                <Typography color="text.secondary">{specialization}</Typography>
              </Box>
              <BookingStatusChip status={booking.status} />
            </Stack>
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={{ xs: 1, md: 3 }}
              mt={2}
            >
              <Meta
                icon={<CalendarMonthRounded />}
                text={dayjs(booking.bookingDate).format("DD MMMM YYYY")}
              />
              <Meta
                icon={<AccessTimeRounded />}
                text={`${timeOnly(booking.startTime)} - ${timeOnly(booking.endTime)}`}
              />
            </Stack>
            {booking.status === "BOOKED" && (
              <Button
                variant="outlined"
                color="inherit"
                onClick={() => onCancel(booking)}
                sx={{
                  mt: 2,
                  borderRadius: 2.5,
                  textTransform: "none",
                  color: "text.secondary",
                  borderColor: "divider",
                }}
              >
                Cancel appointment
              </Button>
            )}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
function Meta({ icon, text }: { icon: ReactNode; text: string }) {
  return (
    <Stack
      direction="row"
      spacing={0.8}
      alignItems="center"
      color="text.secondary"
    >
      <Box sx={{ display: "flex", "& svg": { fontSize: 19 } }}>{icon}</Box>
      <Typography variant="body2" fontWeight={600}>
        {text}
      </Typography>
    </Stack>
  );
}
