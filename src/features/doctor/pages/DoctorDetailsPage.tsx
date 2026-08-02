import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import EventAvailableRounded from "@mui/icons-material/EventAvailableRounded";
import dayjs, { type Dayjs } from "dayjs";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { EmptyState } from "../../../components/common/EmptyState";
import { ErrorState } from "../../../components/common/ErrorState";
import { LoadingSkeleton } from "../../../components/common/LoadingSkeleton";
import { PageContainer } from "../../../components/common/PageContainer";
import { SectionTitle } from "../../../components/common/SectionTitle";
import { useAuth } from "../../auth/hooks/useAuth";
import { DoctorProfile } from "../components/DoctorProfile";
import { SlotsGrid } from "../components/SlotsGrid";
import { useAvailableSlots, useDoctor } from "../hooks/useDoctors";
import type { AvailableSlot } from "../types/doctor.types";

export function DoctorDetailsPage() {
  const { doctorId = "" } = useParams();
  const navigate = useNavigate();
  const auth = useAuth();
  const [selectedDate, setSelectedDate] = useState<Dayjs>(
    dayjs().add(1, "day").startOf("day"),
  );
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);

  const apiDate = selectedDate.format("YYYY-MM-DD");
  const doctorQuery = useDoctor(doctorId);
  const slotsQuery = useAvailableSlots(doctorId, apiDate);

  const changeDate = (value: Dayjs | null) => {
    if (!value) return;
    setSelectedDate(value.startOf("day"));
    setSelectedSlot(null);
  };

  const continueToBooking = () => {
    const target = `/patient/book-appointment/${doctorId}?date=${apiDate}&startTime=${selectedSlot?.startTime ?? ""}&endTime=${selectedSlot?.endTime ?? ""}`;

    if (!auth.isAuthenticated) {
      navigate("/login", { state: { from: target } });
      return;
    }

    if (auth.user?.role !== "PATIENT") {
      navigate(auth.user?.role === "DOCTOR" ? "/doctor" : "/finance");
      return;
    }

    navigate(target);
  };

  if (doctorQuery.isPending) {
    return (
      <PageContainer>
        <LoadingSkeleton count={2} />
      </PageContainer>
    );
  }

  if (doctorQuery.isError || !doctorQuery.data) {
    return (
      <PageContainer>
        <ErrorState
          message="The doctor profile could not be loaded."
          onRetry={() => void doctorQuery.refetch()}
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <SectionTitle
        eyebrow="DOCTOR PROFILE"
        title="Choose your appointment"
        description="Review the doctor's professional information and select a real available appointment from the backend."
      />

      <Card>
        <CardContent sx={{ p: { xs: 3, md: 5 } }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "0.8fr 1.2fr" },
              gap: { xs: 5, md: 7 },
            }}
          >
            <DoctorProfile doctor={doctorQuery.data} />

            <Stack spacing={3}>
              <Box>
                <Typography variant="h5" mb={0.75}>
                  Available appointments
                </Typography>
                <Typography color="text.secondary">
                  Select a date to retrieve the doctor's available start and end
                  times.
                </Typography>
              </Box>

              <DatePicker
                label="Appointment date"
                value={selectedDate}
                minDate={dayjs().startOf("day")}
                onChange={changeDate}
                slotProps={{ textField: { fullWidth: true } }}
              />

              <Divider />

              {slotsQuery.isPending ? (
                <LoadingSkeleton count={2} />
              ) : slotsQuery.isError ? (
                <ErrorState
                  message="Available appointments could not be loaded."
                  onRetry={() => void slotsQuery.refetch()}
                />
              ) : slotsQuery.data?.length ? (
                <SlotsGrid
                  slots={slotsQuery.data}
                  selectedSlot={selectedSlot}
                  onSelect={setSelectedSlot}
                />
              ) : (
                <EmptyState
                  title="No available appointments"
                  description="Choose another date to check the doctor's availability."
                />
              )}

              {selectedSlot && (
                <Alert severity="info" icon={<EventAvailableRounded />}>
                  Selected appointment: {apiDate}, {selectedSlot.startTime} -{" "}
                  {selectedSlot.endTime}
                </Alert>
              )}

              <Button
                size="large"
                variant="contained"
                disabled={!selectedSlot}
                onClick={continueToBooking}
              >
                Continue to booking
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
