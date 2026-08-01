import { Box, Container, Paper, Stack, Typography } from "@mui/material";
import LocalHospitalRounded from "@mui/icons-material/LocalHospitalRounded";
import { Link as RouterLink, Outlet } from "react-router-dom";
export function AuthLayout() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        p: 2,
        background:
          "radial-gradient(circle at 15% 15%, rgba(109,94,245,.2), transparent 30%), linear-gradient(135deg,#F8FAFC,#EEF4FF)",
      }}
    >
      <Container maxWidth="sm">
        <Paper
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 5,
            background: "rgba(255,255,255,.82)",
            backdropFilter: "blur(18px)",
            boxShadow: "0 28px 80px rgba(79,70,229,.16)",
          }}
        >
          <Stack
            component={RouterLink}
            to="/"
            direction="row"
            alignItems="center"
            justifyContent="center"
            spacing={1}
            sx={{ textDecoration: "none", mb: 3 }}
          >
            <LocalHospitalRounded color="primary" fontSize="large" />
            <Typography variant="h5" fontWeight={800}>
              CarePoint
            </Typography>
          </Stack>
          <Outlet />
        </Paper>
      </Container>
    </Box>
  );
}
