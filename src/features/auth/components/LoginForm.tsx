import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Box,
  Checkbox,
  FormControlLabel,
  Link,
  Stack,
  TextField,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { PasswordField } from "./PasswordField";
import { LoadingButton } from "../../../components/ui/LoadingButton";
import { useLogin } from "../hooks/useAuthMutations";
import { useAuth } from "../hooks/useAuth";
import { useSnackbar } from "../../../hooks/useSnackbar";
import { getErrorMessage } from "../../../utils/error";
import { getRoleHome } from "../services/authRedirect";
const schema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
  remember: z.boolean(),
});
type Values = z.infer<typeof schema>;
export function LoginForm() {
  const mutation = useLogin(),
    auth = useAuth(),
    navigate = useNavigate(),
    location = useLocation(),
    snackbar = useSnackbar();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", remember: true },
  });
  const onSubmit = handleSubmit(async (values) => {
    try {
      const session = await mutation.mutateAsync({
        email: values.email,
        password: values.password,
      });
      auth.saveSession(session, values.remember);
      snackbar.show("Login successful", "success");
      const state = location.state as { from?: string } | null;
      navigate(state?.from ?? getRoleHome(session.user.role), {
        replace: true,
      });
    } catch (error) {
      snackbar.show(getErrorMessage(error), "error");
    }
  });
  return (
    <Stack component="form" onSubmit={onSubmit} spacing={2.25}>
      <TextField
        label="Email address"
        autoComplete="email"
        error={Boolean(errors.email)}
        helperText={errors.email?.message}
        {...register("email")}
      />
      <PasswordField
        label="Password"
        autoComplete="current-password"
        error={Boolean(errors.password)}
        helperText={errors.password?.message}
        {...register("password")}
      />
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <FormControlLabel
          control={<Checkbox {...register("remember")} />}
          label="Remember me"
        />
        <Link
          component="button"
          type="button"
          color="text.secondary"
          underline="hover"
          sx={{ cursor: "not-allowed" }}
        >
          Forgot password?
        </Link>
      </Box>
      {mutation.isError && (
        <Alert severity="error">{getErrorMessage(mutation.error)}</Alert>
      )}
      <LoadingButton type="submit" size="large" loading={mutation.isPending}>
        Sign in
      </LoadingButton>
      <Box textAlign="center">
        New to CarePoint?{" "}
        <Link component={RouterLink} to="/register">
          Create account
        </Link>
      </Box>
    </Stack>
  );
}
