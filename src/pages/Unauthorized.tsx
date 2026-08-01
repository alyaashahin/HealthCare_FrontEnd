import { Alert, Button, Stack } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { PageContainer } from "../components/common/PageContainer";
export function Unauthorized() {
  return (
    <PageContainer>
      <Stack spacing={2} py={6}>
        <Alert severity="warning">
          You do not have permission to access this page.
        </Alert>
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          sx={{ alignSelf: "flex-start" }}
        >
          Return home
        </Button>
      </Stack>
    </PageContainer>
  );
}
