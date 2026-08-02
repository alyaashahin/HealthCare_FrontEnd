import {
  AccessTimeRounded,
  CalendarMonthRounded,
  ExpandMoreRounded,
  LocalHospitalRounded,
  PersonOutlineRounded,
  PrintRounded,
  ReceiptLongRounded,
} from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import type { FinanceVisit } from "../types/finance.types";

const timeOnly = (value: string) => {
  const match = value.match(/T(\d{2}:\d{2})/) || value.match(/^(\d{2}:\d{2})/);
  return match?.[1] ?? value.slice(0, 5);
};

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));

const statusColor = (status: FinanceVisit["booking"]["status"]) => {
  if (status === "COMPLETED") return "success" as const;
  if (status === "CANCELLED") return "error" as const;
  if (status === "IN_PROGRESS") return "warning" as const;
  return "info" as const;
};

export function FinanceVisitCard({ visit }: { visit: FinanceVisit }) {
  const startTime = timeOnly(visit.booking.startTime);
  const endTime = timeOnly(visit.booking.endTime);

  const handlePrint = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    printVisit(visit, startTime, endTime);
  };

  return (
    <Accordion
      disableGutters
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: "18px !important",
        overflow: "hidden",
        boxShadow: "0 8px 28px rgba(15,23,42,.055)",
        "&:before": { display: "none" },
        "&.Mui-expanded": { margin: 0 },
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreRounded />}
        sx={{
          px: { xs: 2, md: 2.75 },
          py: 1.25,
          minHeight: 104,
          "&.Mui-expanded": { minHeight: 104 },
          "& .MuiAccordionSummary-content": { my: 1.25 },
          "& .MuiAccordionSummary-content.Mui-expanded": { my: 1.25 },
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems={{ md: "center" }}
          justifyContent="space-between"
          gap={2}
          width="100%"
          pr={1}
        >
          <Stack
            direction="row"
            spacing={1.75}
            alignItems="center"
            minWidth={0}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 3,
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
                bgcolor: "rgba(79,70,229,.09)",
                color: "primary.main",
              }}
            >
              <ReceiptLongRounded />
            </Box>
            <Box minWidth={0}>
              <Typography variant="h6" fontWeight={800} noWrap>
                {visit.booking.patient.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" noWrap>
                Dr. {visit.booking.doctor.name} ·{" "}
                {formatDate(visit.booking.bookingDate)}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  fontFamily: "monospace",
                  display: "block",
                  overflowWrap: "anywhere",
                }}
              >
                Visit ID: {visit.id}
              </Typography>
            </Box>
          </Stack>

          <Stack
            direction="row"
            alignItems="center"
            spacing={1.25}
            flexWrap="wrap"
          >
            <Chip
              size="small"
              color={statusColor(visit.booking.status)}
              label={visit.booking.status.replace("_", " ")}
              sx={{ fontWeight: 750 }}
            />
            <Typography
              color="primary.main"
              fontWeight={850}
              fontSize="1.05rem"
            >
              AED {Number(visit.totalAmount).toFixed(2)}
            </Typography>
            <Button
              size="small"
              variant="outlined"
              startIcon={<PrintRounded />}
              onClick={handlePrint}
              sx={{ borderRadius: 2.5, whiteSpace: "nowrap" }}
            >
              Print
            </Button>
          </Stack>
        </Stack>
      </AccordionSummary>

      <AccordionDetails sx={{ px: { xs: 2, md: 3 }, pb: 3, pt: 0 }}>
        <Divider sx={{ mb: 2.5 }} />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 2,
          }}
        >
          <InfoBlock
            icon={<CalendarMonthRounded />}
            label="Appointment"
            primary={formatDate(visit.booking.bookingDate)}
            secondary={`${startTime} - ${endTime}`}
          />
          <InfoBlock
            icon={<PersonOutlineRounded />}
            label="Patient"
            primary={visit.booking.patient.name}
            secondary={visit.booking.patient.email ?? "No email provided"}
          />
          <InfoBlock
            icon={<LocalHospitalRounded />}
            label="Doctor"
            primary={`Dr. ${visit.booking.doctor.name}`}
            secondary={visit.diagnosis || "No diagnosis recorded"}
          />
        </Box>

        <Box mt={3}>
          <Typography variant="h6" fontWeight={850} mb={1.5}>
            Treatments
          </Typography>
          {visit.treatments.length ? (
            <Stack spacing={1.25}>
              {visit.treatments.map((treatment) => (
                <Stack
                  key={treatment.id}
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  gap={1}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: "#F8FAFC",
                    border: "1px solid #EEF2F7",
                  }}
                >
                  <Box>
                    <Typography fontWeight={750}>
                      {treatment.treatmentName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {treatment.notes || "No treatment notes"}
                    </Typography>
                  </Box>
                  <Typography
                    color="primary.main"
                    fontWeight={800}
                    whiteSpace="nowrap"
                  >
                    AED {Number(treatment.amount).toFixed(2)}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          ) : (
            <Typography color="text.secondary">
              No treatments registered.
            </Typography>
          )}
        </Box>
      </AccordionDetails>
    </Accordion>
  );
}

function InfoBlock({
  icon,
  label,
  primary,
  secondary,
}: {
  icon: React.ReactNode;
  label: string;
  primary: string;
  secondary: string;
}) {
  return (
    <Stack
      direction="row"
      spacing={1.4}
      sx={{ p: 2, borderRadius: 3, bgcolor: "#FAFBFF" }}
    >
      <Box color="primary.main" mt={0.2}>
        {icon}
      </Box>
      <Box minWidth={0}>
        <Typography variant="overline" color="text.secondary" fontWeight={800}>
          {label}
        </Typography>
        <Typography fontWeight={750}>{primary}</Typography>
        <Stack direction="row" spacing={0.6} alignItems="center">
          {label === "Appointment" && (
            <AccessTimeRounded sx={{ fontSize: 16 }} />
          )}
          <Typography variant="body2" color="text.secondary" noWrap>
            {secondary}
          </Typography>
        </Stack>
      </Box>
    </Stack>
  );
}

const escapeHtml = (value: unknown) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

function printVisit(visit: FinanceVisit, startTime: string, endTime: string) {
  const printWindow = window.open("", "_blank", "width=900,height=700");
  if (!printWindow) return;

  const treatments = visit.treatments.length
    ? visit.treatments
        .map(
          (treatment) => `
            <div class="treatment">
              <div>
                <strong>${escapeHtml(treatment.treatmentName)}</strong>
                <small>${escapeHtml(treatment.notes || "No treatment notes")}</small>
              </div>
              <b>AED ${Number(treatment.amount).toFixed(2)}</b>
            </div>`,
        )
        .join("")
    : '<p class="muted">No treatments registered.</p>';

  printWindow.document.write(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Visit ${escapeHtml(visit.id)}</title>
  <style>
    *{box-sizing:border-box} body{font-family:Arial,sans-serif;color:#172033;margin:0;padding:36px;background:#fff}
    .header{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #4f46e5;padding-bottom:20px;margin-bottom:24px}
    h1{font-size:26px;margin:0 0 6px}.brand{color:#4f46e5;font-weight:800;letter-spacing:.08em;font-size:12px}
    .id{font-family:monospace;font-size:12px;color:#64748b;overflow-wrap:anywhere;max-width:620px}
    .amount{text-align:right;font-size:20px;font-weight:800;color:#4f46e5}.status{font-size:11px;font-weight:800;color:#177245;margin-bottom:6px}
    .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:28px}.box{border:1px solid #e5e7eb;border-radius:12px;padding:16px}
    .label{color:#64748b;text-transform:uppercase;font-size:10px;font-weight:800;letter-spacing:.08em;margin-bottom:8px}.value{font-weight:700;margin-bottom:5px}.muted,small{display:block;color:#64748b;font-size:12px}
    h2{font-size:18px;margin:0 0 14px}.treatment{display:flex;justify-content:space-between;gap:20px;border-bottom:1px solid #e5e7eb;padding:14px 0}.total{display:flex;justify-content:space-between;margin-top:20px;padding-top:16px;border-top:2px solid #172033;font-size:18px;font-weight:800}
    .footer{margin-top:36px;color:#94a3b8;font-size:11px;text-align:center}@media print{body{padding:18px}.no-print{display:none}}
  </style>
</head>
<body>
  <div class="header">
    <div><div class="brand">CAREPOINT · VISIT RECEIPT</div><h1>${escapeHtml(visit.booking.patient.name)}</h1><div class="id">Visit ID: ${escapeHtml(visit.id)}</div></div>
    <div><div class="status">${escapeHtml(visit.booking.status.replace("_", " "))}</div><div class="amount">AED ${Number(visit.totalAmount).toFixed(2)}</div></div>
  </div>
  <div class="grid">
    <div class="box"><div class="label">Appointment</div><div class="value">${escapeHtml(formatDate(visit.booking.bookingDate))}</div><div class="muted">${escapeHtml(startTime)} - ${escapeHtml(endTime)}</div></div>
    <div class="box"><div class="label">Patient</div><div class="value">${escapeHtml(visit.booking.patient.name)}</div><div class="muted">${escapeHtml(visit.booking.patient.email || "No email provided")}</div></div>
    <div class="box"><div class="label">Doctor</div><div class="value">Dr. ${escapeHtml(visit.booking.doctor.name)}</div><div class="muted">${escapeHtml(visit.diagnosis || "No diagnosis recorded")}</div></div>
  </div>
  <h2>Treatments</h2>${treatments}
  <div class="total"><span>Total amount</span><span>AED ${Number(visit.totalAmount).toFixed(2)}</span></div>
  <div class="footer">Printed from CarePoint Healthcare Management System</div>
</body>
</html>`);
  printWindow.document.close();
  printWindow.onload = () => {
    printWindow.focus();
    printWindow.print();
    printWindow.onafterprint = () => printWindow.close();
  };
}
