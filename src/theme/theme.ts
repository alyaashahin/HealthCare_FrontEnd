import { createTheme, alpha } from "@mui/material/styles";
export const theme = createTheme({
  palette: {
    primary: { main: "#4F46E5", dark: "#3730A3", light: "#818CF8" },
    secondary: { main: "#6D5EF5", light: "#EEF4FF" },
    background: { default: "#F8FAFC", paper: "#FFFFFF" },
    text: { primary: "#1F2937", secondary: "#64748B" },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: 'Inter, "Segoe UI", Arial, sans-serif',
    h1: { fontWeight: 800, letterSpacing: "-0.04em" },
    h2: { fontWeight: 700, letterSpacing: "-0.03em" },
    h3: { fontWeight: 750, letterSpacing: "-0.025em", lineHeight: 1.15 },
    h4: { fontWeight: 700 },
    button: { fontWeight: 600, textTransform: "none" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { minWidth: 320 },
        "*": { boxSizing: "border-box" },
        a: { color: "inherit" },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: "10px 20px",
          transition: "all .2s ease",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `1px solid ${alpha("#4F46E5", 0.08)}`,
          boxShadow: "0 8px 26px rgba(15,23,42,.06)",
          transition: "transform .25s ease, box-shadow .25s ease",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 14px 34px rgba(15,23,42,.09)",
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: "outlined" },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 12,
            backgroundColor: "#FFFFFF",
          },
        },
      },
    },
    MuiDialog: { styleOverrides: { paper: { borderRadius: 20 } } },
    MuiSnackbar: {
      defaultProps: {
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
      },
    },
  },
});
