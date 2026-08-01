import { Button, CircularProgress, type ButtonProps } from "@mui/material";
export function LoadingButton({
  loading,
  children,
  disabled,
  ...props
}: ButtonProps & { loading: boolean }) {
  return (
    <Button variant="contained" disabled={disabled || loading} {...props}>
      {loading ? <CircularProgress size={22} color="inherit" /> : children}
    </Button>
  );
}
