import { Button, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { PageContainer } from "../components/common/PageContainer";
export function NotFound() {
  return (
    <PageContainer>
      <Stack alignItems="center" spacing={2} py={8}>
        <Typography variant="h1">404</Typography>
        <Typography variant="h5">Page not found</Typography>
        <Button component={RouterLink} to="/" variant="contained">
          Return home
        </Button>
      </Stack>
    </PageContainer>
  );
}
