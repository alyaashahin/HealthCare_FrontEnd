import { Alert, Typography } from "@mui/material";
export function DashboardHome() {
  return (
    <>
      <Typography variant="h4" mb={2}>
        Dashboard
      </Typography>
      <Alert severity="info">
        The authenticated dashboard shell is ready. Role-specific features will
        be added in the next phase.
      </Alert>
    </>
  );
}
