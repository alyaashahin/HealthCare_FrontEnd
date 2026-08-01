import { Stack, Typography } from "@mui/material";
import { LoginForm } from "../components/LoginForm";
export function LoginPage() {
  return (
    <>
      <Stack spacing={1} textAlign="center" mb={4}>
        <Typography variant="h4">Welcome back</Typography>
        <Typography color="text.secondary">
          Sign in to continue to your healthcare account.
        </Typography>
      </Stack>
      <LoginForm />
    </>
  );
}
