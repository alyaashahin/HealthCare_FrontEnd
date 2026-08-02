import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import {
  AccessTimeRounded,
  MedicalInformationRounded,
  PersonRounded,
} from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import { getVisitPatient } from "../services/doctorDashboardMapper";
import type { DoctorVisit } from "../types/doctorDashboard.types";

export function ActiveVisitCard({ visit }: { visit: DoctorVisit }) {
  const patient = getVisitPatient(visit);

  return (
    <Card
      sx={{
        borderColor: "primary.main",
        background:
          "linear-gradient(135deg, rgba(79,70,229,.08), rgba(255,255,255,1))",
      }}
    >
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            gap={2}
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar
                sx={{
                  width: 66,
                  height: 66,
                  bgcolor: "primary.main",
                }}
              >
                <PersonRounded />
              </Avatar>
              <Box>
                <Typography variant="overline" color="primary">
                  ACTIVE VISIT
                </Typography>
                <Typography variant="h5">
                  {patient?.name ?? "Patient visit"}
                </Typography>
                {patient?.email && (
                  <Typography color="text.secondary">
                    {patient.email}
                  </Typography>
                )}
              </Box>
            </Stack>
            <Chip color="warning" label="IN PROGRESS" />
          </Stack>

          <Alert severity="info" icon={<AccessTimeRounded />}>
            Only one visit can remain active for the doctor at a time.
          </Alert>

          <Button
            component={RouterLink}
            to={`/doctor/visits/${visit.id}`}
            variant="contained"
            startIcon={<MedicalInformationRounded />}
            sx={{ alignSelf: "flex-start" }}
          >
            Open active visit
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
