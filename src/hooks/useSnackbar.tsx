/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
type Severity = "success" | "error" | "warning" | "info";
interface Notice {
  message: string;
  severity: Severity;
}
interface SnackbarValue {
  notice: Notice | null;
  show: (message: string, severity?: Severity) => void;
  close: () => void;
}
const SnackbarContext = createContext<SnackbarValue | null>(null);
export function SnackbarProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<Notice | null>(null);
  const value = useMemo(
    () => ({
      notice,
      show: (message: string, severity: Severity = "info") =>
        setNotice({ message, severity }),
      close: () => setNotice(null),
    }),
    [notice],
  );
  return (
    <SnackbarContext.Provider value={value}>
      {children}
    </SnackbarContext.Provider>
  );
}
export function useSnackbar() {
  const context = useContext(SnackbarContext);
  if (!context)
    throw new Error("useSnackbar must be used inside SnackbarProvider");
  return context;
}
