import { Alert, Snackbar } from "@mui/material";
import { useSnackbar } from "../../hooks/useSnackbar";
export function AppSnackbar() {
  const { notice, close } = useSnackbar();
  return (
    <Snackbar open={Boolean(notice)} autoHideDuration={4500} onClose={close}>
      {notice ? (
        <Alert severity={notice.severity} variant="filled" onClose={close}>
          {notice.message}
        </Alert>
      ) : undefined}
    </Snackbar>
  );
}
