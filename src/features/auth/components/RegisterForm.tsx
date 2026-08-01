import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Box, Link, Stack, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { PasswordField } from "./PasswordField";
import { LoadingButton } from "../../../components/ui/LoadingButton";
import { useRegister } from "../hooks/useAuthMutations";
import { useAuth } from "../hooks/useAuth";
import { useSnackbar } from "../../../hooks/useSnackbar";
import { getErrorMessage } from "../../../utils/error";
import { getRoleHome } from "../services/authRedirect";
const schema = z
  .object({
    name: z.string().trim().min(2, "Full name is required").max(100),
    email: z.email("Enter a valid email"),
    password: z.string().min(8, "Password must contain at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
type Values = z.infer<typeof schema>;
export function RegisterForm() {
  const mutation = useRegister(),
    auth = useAuth(),
    navigate = useNavigate(),
    snackbar = useSnackbar();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });
  const onSubmit = handleSubmit(async (values) => {
    try {
      const session = await mutation.mutateAsync({
        name: values.name,
        email: values.email,
        password: values.password,
      });
      auth.saveSession(session, true);
      snackbar.show("Account created successfully", "success");
      navigate(getRoleHome(session.user.role), { replace: true });
    } catch (error) {
      snackbar.show(getErrorMessage(error), "error");
    }
  });
  return (
    <Stack component="form" onSubmit={onSubmit} spacing={2.25}>
      <TextField
        label="Full name"
        autoComplete="name"
        error={Boolean(errors.name)}
        helperText={errors.name?.message}
        {...register("name")}
      />
      <TextField
        label="Email address"
        autoComplete="email"
        error={Boolean(errors.email)}
        helperText={errors.email?.message}
        {...register("email")}
      />
      <PasswordField
        label="Password"
        autoComplete="new-password"
        error={Boolean(errors.password)}
        helperText={errors.password?.message}
        {...register("password")}
      />
      <PasswordField
        label="Confirm password"
        autoComplete="new-password"
        error={Boolean(errors.confirmPassword)}
        helperText={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />
      {mutation.isError && (
        <Alert severity="error">{getErrorMessage(mutation.error)}</Alert>
      )}
      <LoadingButton type="submit" size="large" loading={mutation.isPending}>
        Create patient account
      </LoadingButton>
      <Box textAlign="center">
        Already registered?{" "}
        <Link component={RouterLink} to="/login">
          Sign in
        </Link>
      </Box>
    </Stack>
  );
}
