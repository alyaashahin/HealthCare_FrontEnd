import { Stack, Typography } from "@mui/material";
import { RegisterForm } from "../components/RegisterForm";
export function RegisterPage() {
  return (
    <>
      <Stack spacing={1} textAlign="center" mb={4}>
        <Typography variant="h4">Create your account</Typography>
        <Typography color="text.secondary">
          Register as a patient to book appointments securely.
        </Typography>
      </Stack>
      <RegisterForm />
    </>
  );
}
