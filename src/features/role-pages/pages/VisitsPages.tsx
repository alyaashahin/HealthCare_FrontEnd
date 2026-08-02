import {
  AccessTimeRounded,
  CalendarMonthRounded,
  ExpandMoreRounded,
  MedicalInformationRounded,
  MedicationRounded,
} from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Avatar,
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import { useMemo, useState, type ReactNode } from "react";
import { EmptyState } from "../../../components/common/EmptyState";
import { ErrorState } from "../../../components/common/ErrorState";
import { LoadingSkeleton } from "../../../components/common/LoadingSkeleton";
import { SectionTitle } from "../../../components/common/SectionTitle";
import { getDoctorVisits, getPatientVisits } from "../api/api";
import type { Visit } from "../types/types";

type Filter = "ALL" | "IN_PROGRESS" | "COMPLETED";
const timeOnly = (value: string) => {
  if (!value) return "--:--";
  const match = value.match(/T(\d{2}:\d{2})/) || value.match(/^(\d{2}:\d{2})/);
  return match?.[1] ?? dayjs(value).format("HH:mm");
};

function Visits({ doctor }: { doctor: boolean }) {
  const [filter, setFilter] = useState<Filter>("ALL");
  const q = useQuery({
    queryKey: [doctor ? "doctor-visits" : "patient-visits"],
    queryFn: doctor ? getDoctorVisits : getPatientVisits,
  });
  const visits = useMemo(
    () =>
      [...(q.data ?? [])]
        .sort(
          (a, b) =>
            dayjs(b.booking.bookingDate).valueOf() -
            dayjs(a.booking.bookingDate).valueOf(),
        )
        .filter(
          (v) =>
            filter === "ALL" ||
            (filter === "COMPLETED" ? Boolean(v.completedAt) : !v.completedAt),
        ),
    [q.data, filter],
  );
  if (q.isPending) return <LoadingSkeleton count={3} />;
  if (q.isError)
    return (
      <ErrorState
        message="Visits could not be loaded."
        onRetry={() => void q.refetch()}
      />
    );
  return (
    <Stack spacing={2.5}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ md: "flex-end" }}
        gap={2}
      >
        <SectionTitle
          eyebrow={doctor ? "DOCTOR WORKSPACE" : "PATIENT PORTAL"}
          title={doctor ? "Clinical visits" : "My visits"}
          description="Your latest visits first, with clear medical details and treatment history."
        />
        <FormControl size="small" sx={{ minWidth: 190, mb: { md: 4 } }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={filter}
            label="Status"
            onChange={(e) => setFilter(e.target.value as Filter)}
          >
            <MenuItem value="ALL">All visits</MenuItem>
            <MenuItem value="IN_PROGRESS">In progress</MenuItem>
            <MenuItem value="COMPLETED">Completed</MenuItem>
          </Select>
        </FormControl>
      </Stack>
      {visits.length ? (
        visits.map((v) => <VisitCard key={v.id} visit={v} doctor={doctor} />)
      ) : (
        <EmptyState
          title="No matching visits"
          description="Try another status filter or check again after your next appointment."
        />
      )}
    </Stack>
  );
}

function VisitCard({ visit, doctor }: { visit: Visit; doctor: boolean }) {
  const active = !visit.completedAt;
  const person = doctor
    ? visit.booking.patient.name
    : visit.booking.doctor.name;
  return (
    <Accordion
      disableGutters
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: "20px !important",
        overflow: "hidden",
        boxShadow: "0 12px 35px rgba(30,27,75,.07)",
        "&:before": { display: "none" },
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreRounded />}
        sx={{
          p: { xs: 2, md: 2.5 },
          bgcolor: "background.paper",
          "& .MuiAccordionSummary-content": { my: 0 },
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ sm: "center" }}
          justifyContent="space-between"
          width="100%"
          pr={1.5}
          gap={2}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar
              sx={{
                width: 52,
                height: 52,
                fontWeight: 800,
                background: "linear-gradient(135deg,#ede9fe,#ddd6fe)",
                color: "primary.main",
              }}
            >
              {person.charAt(0).toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={800}>
                {person}
              </Typography>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={{ xs: 0.4, sm: 2 }}
                mt={0.5}
                color="text.secondary"
              >
                <Stack direction="row" spacing={0.7} alignItems="center">
                  <CalendarMonthRounded fontSize="small" />
                  <Typography variant="body2">
                    {dayjs(visit.booking.bookingDate).format("DD MMM YYYY")}
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={0.7} alignItems="center">
                  <AccessTimeRounded fontSize="small" />
                  <Typography variant="body2">
                    {timeOnly(visit.booking.startTime)} -{" "}
                    {timeOnly(visit.booking.endTime)}
                  </Typography>
                </Stack>
              </Stack>
            </Box>
          </Stack>
          <Chip
            label={active ? "IN PROGRESS" : "COMPLETED"}
            color={active ? "warning" : "success"}
            sx={{ fontWeight: 800 }}
          />
        </Stack>
      </AccordionSummary>
      <AccordionDetails
        sx={{
          p: { xs: 2, md: 3 },
          background: "linear-gradient(180deg,rgba(248,250,252,.8),#fff)",
        }}
      >
        <Stack spacing={2.5}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <Info
              icon={<MedicalInformationRounded />}
              title="Diagnosis"
              text={visit.diagnosis || "Not recorded"}
            />
            <Info
              icon={<MedicalInformationRounded />}
              title="Medical notes"
              text={visit.medicalNotes}
            />
          </Stack>
          <Box>
            <Stack direction="row" spacing={1} alignItems="center" mb={1.5}>
              <MedicationRounded color="primary" />
              <Typography fontWeight={800}>Treatments</Typography>
            </Stack>
            {visit.treatments.length ? (
              visit.treatments.map((t) => (
                <Stack
                  key={t.id}
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  gap={1}
                  sx={{
                    p: 2,
                    my: 1,
                    bgcolor: "white",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 3,
                  }}
                >
                  <Box>
                    <Typography fontWeight={750}>{t.treatmentName}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {t.notes || "No notes"}
                    </Typography>
                  </Box>
                  <Typography fontWeight={850} color="primary.main">
                    AED {Number(t.amount).toFixed(2)}
                  </Typography>
                </Stack>
              ))
            ) : (
              <Typography color="text.secondary">
                No treatments added.
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              alignSelf: { sm: "flex-end" },
              px: 2.5,
              py: 1.4,
              borderRadius: 3,
              bgcolor: "rgba(79,70,229,.08)",
            }}
          >
            <Typography fontWeight={850} color="primary.main">
              Total · AED {Number(visit.totalAmount).toFixed(2)}
            </Typography>
          </Box>
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}
function Info({
  icon,
  title,
  text,
}: {
  icon: ReactNode;
  title: string;
  text: string;
}) {
  return (
    <Stack
      direction="row"
      spacing={1.3}
      sx={{
        flex: 1,
        p: 2,
        bgcolor: "white",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <Box color="primary.main">{icon}</Box>
      <Box>
        <Typography variant="caption" fontWeight={800} color="primary.main">
          {title.toUpperCase()}
        </Typography>
        <Typography>{text}</Typography>
      </Box>
    </Stack>
  );
}
export function PatientVisitsPage() {
  return <Visits doctor={false} />;
}
export function DoctorVisitsPage() {
  return <Visits doctor />;
}
