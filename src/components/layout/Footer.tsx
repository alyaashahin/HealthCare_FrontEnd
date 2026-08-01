import { Box, Container, Divider, Stack, Typography } from "@mui/material";
import LocalHospitalRounded from "@mui/icons-material/LocalHospitalRounded";
export function Footer() {
  return (
    <Box
      component="footer"
      sx={{ mt: 8, bgcolor: "#111827", color: "white", py: 6 }}
    >
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          spacing={4}
        >
          <Stack spacing={1} maxWidth={420}>
            <Stack direction="row" spacing={1} alignItems="center">
              <LocalHospitalRounded color="secondary" />
              <Typography variant="h6" fontWeight={800}>
                CarePoint
              </Typography>
            </Stack>
            <Typography color="#CBD5E1">
              A secure healthcare platform for discovering doctors and managing
              patient appointments.
            </Typography>
          </Stack>
          <Stack>
            <Typography fontWeight={700}>Platform</Typography>
            <Typography color="#CBD5E1">Doctors</Typography>
            <Typography color="#CBD5E1">Appointments</Typography>
            <Typography color="#CBD5E1">Secure authentication</Typography>
          </Stack>
        </Stack>
        <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,.12)" }} />
        <Typography color="#94A3B8" variant="body2">
          © {new Date().getFullYear()} CarePoint. Healthcare management system.
        </Typography>
      </Container>
    </Box>
  );
}
