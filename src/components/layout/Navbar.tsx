import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import {
  CloseRounded,
  LocalHospitalRounded,
  LogoutRounded,
  MenuRounded,
} from "@mui/icons-material";
import { useState } from "react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";
import type { UserRole } from "../../types/auth.types";
import { ROUTES } from "../../utils/constants";

type NavItem = { label: string; to: string; end?: boolean };

const publicLinks: NavItem[] = [
  { label: "Home", to: ROUTES.home, end: true },
  { label: "Doctors", to: ROUTES.doctors },
];

const roleLinks: Record<UserRole, NavItem[]> = {
  DOCTOR: [
    { label: "Home", to: ROUTES.home, end: true },
    { label: "Bookings", to: ROUTES.doctor, end: true },
    { label: "Schedule", to: ROUTES.doctorSchedule },
    { label: "Visits", to: ROUTES.doctorVisits },
    { label: "Profile", to: ROUTES.doctorProfile },
  ],
  FINANCE: [
    { label: "Dashboard", to: ROUTES.finance, end: true },
    { label: "Home", to: ROUTES.home, end: true },
  ],
  PATIENT: [
    { label: "Home", to: ROUTES.home, end: true },
    { label: "Dashboard", to: ROUTES.patient, end: true },
    { label: "Visits", to: ROUTES.patientVisits },
  ],
};

const desktopLinkSx = (active: boolean) => ({
  px: 1.8,
  py: 1,
  borderRadius: 2.5,
  color: active ? "primary.main" : "text.secondary",
  bgcolor: active ? "rgba(79,70,229,.10)" : "transparent",
  fontWeight: active ? 800 : 650,
  textTransform: "none" as const,
  transition: "all .2s ease",
  "&:hover": {
    color: "primary.main",
    bgcolor: "rgba(79,70,229,.07)",
    transform: "translateY(-1px)",
  },
});

export function Navbar() {
  const [open, setOpen] = useState(false);
  const auth = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navigationLinks = auth.isAuthenticated
    ? roleLinks[auth.user!.role]
    : publicLinks;

  const isActive = (item: NavItem) =>
    item.end
      ? location.pathname === item.to
      : location.pathname === item.to ||
        location.pathname.startsWith(`${item.to}/`);

  const logout = () => {
    auth.logout();
    setOpen(false);
    navigate(ROUTES.home);
  };

  const userInitial = auth.user?.name?.trim().charAt(0).toUpperCase() || "U";

  return (
    <>
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          borderBottom: "1px solid rgba(79,70,229,.07)",
          backdropFilter: "blur(18px) saturate(145%)",
          WebkitBackdropFilter: "blur(18px) saturate(145%)",
          backgroundColor: "rgba(255,255,255,.72)",
          boxShadow: "0 8px 28px rgba(30,27,75,.045)",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: 72, gap: 2 }}>
            <Stack
              component={RouterLink}
              to={ROUTES.home}
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{ textDecoration: "none", color: "text.primary", mr: "auto" }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 2.5,
                  color: "white",
                  background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                  boxShadow: "0 8px 20px rgba(79,70,229,.22)",
                }}
              >
                <LocalHospitalRounded fontSize="small" />
              </Box>
              <Typography variant="h6" fontWeight={850} letterSpacing="-.02em">
                CarePoint
              </Typography>
            </Stack>

            <Stack
              direction="row"
              spacing={0.5}
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              {navigationLinks.map((item) => (
                <Button
                  key={`${item.label}-${item.to}`}
                  component={RouterLink}
                  to={item.to}
                  sx={desktopLinkSx(isActive(item))}
                >
                  {item.label}
                </Button>
              ))}
            </Stack>

            <Stack
              direction="row"
              alignItems="center"
              spacing={1.2}
              sx={{ display: { xs: "none", md: "flex" }, ml: 2 }}
            >
              {auth.isAuthenticated ? (
                <>
                  <Avatar
                    title={auth.user?.name}
                    sx={{
                      width: 36,
                      height: 36,
                      fontSize: 15,
                      fontWeight: 800,
                      bgcolor: "primary.main",
                      boxShadow: "0 6px 16px rgba(79,70,229,.2)",
                    }}
                  >
                    {userInitial}
                  </Avatar>
                  <Button
                    color="primary"
                    variant="outlined"
                    startIcon={<LogoutRounded />}
                    onClick={logout}
                    sx={{
                      textTransform: "none",
                      borderRadius: 2.5,
                      borderColor: "rgba(79,70,229,.25)",
                      bgcolor: "rgba(79,70,229,.03)",
                      "&:hover": {
                        bgcolor: "rgba(79,70,229,.09)",
                        borderColor: "primary.main",
                      },
                    }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    component={RouterLink}
                    to={ROUTES.login}
                    sx={desktopLinkSx(location.pathname === ROUTES.login)}
                  >
                    Login
                  </Button>
                  <Button
                    component={RouterLink}
                    to={ROUTES.register}
                    variant="contained"
                    sx={{ textTransform: "none", borderRadius: 2.5 }}
                  >
                    Register
                  </Button>
                </>
              )}
            </Stack>

            <IconButton
              aria-label="Open navigation menu"
              onClick={() => setOpen(true)}
              sx={{ display: { md: "none" }, bgcolor: "rgba(79,70,229,.07)" }}
            >
              <MenuRounded />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: {
            width: 300,
            bgcolor: "rgba(255,255,255,.96)",
            backdropFilter: "blur(18px)",
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={1.5}
          >
            <Stack direction="row" alignItems="center" spacing={1.25}>
              {auth.isAuthenticated && (
                <Avatar
                  sx={{
                    width: 38,
                    height: 38,
                    bgcolor: "primary.main",
                    fontWeight: 800,
                  }}
                >
                  {userInitial}
                </Avatar>
              )}
              <Box>
                <Typography fontWeight={850}>CarePoint</Typography>
                {auth.isAuthenticated && (
                  <Typography variant="caption" color="text.secondary">
                    {auth.user?.name} · {auth.user?.role}
                  </Typography>
                )}
              </Box>
            </Stack>
            <IconButton
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
            >
              <CloseRounded />
            </IconButton>
          </Stack>
          <Divider />
          <List sx={{ py: 1.5 }}>
            {navigationLinks.map((item) => (
              <ListItemButton
                key={`${item.label}-${item.to}`}
                component={RouterLink}
                to={item.to}
                selected={isActive(item)}
                onClick={() => setOpen(false)}
                sx={{
                  mb: 0.5,
                  borderRadius: 2.5,
                  transition: "all .2s ease",
                  "&:hover": { bgcolor: "rgba(79,70,229,.07)", pl: 2.5 },
                  "&.Mui-selected": {
                    color: "primary.main",
                    bgcolor: "rgba(79,70,229,.11)",
                  },
                  "&.Mui-selected:hover": { bgcolor: "rgba(79,70,229,.14)" },
                }}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: isActive(item) ? 800 : 650,
                  }}
                />
              </ListItemButton>
            ))}

            {!auth.isAuthenticated && (
              <>
                <Divider sx={{ my: 1.5 }} />
                <ListItemButton
                  component={RouterLink}
                  to={ROUTES.login}
                  selected={location.pathname === ROUTES.login}
                  onClick={() => setOpen(false)}
                  sx={{ borderRadius: 2.5 }}
                >
                  <ListItemText primary="Login" />
                </ListItemButton>
                <ListItemButton
                  component={RouterLink}
                  to={ROUTES.register}
                  selected={location.pathname === ROUTES.register}
                  onClick={() => setOpen(false)}
                  sx={{ borderRadius: 2.5 }}
                >
                  <ListItemText primary="Register" />
                </ListItemButton>
              </>
            )}

            {auth.isAuthenticated && (
              <>
                <Divider sx={{ my: 1.5 }} />
                <ListItemButton
                  onClick={logout}
                  sx={{
                    borderRadius: 2.5,
                    color: "error.main",
                    bgcolor: "rgba(211,47,47,.06)",
                    "&:hover": { bgcolor: "rgba(211,47,47,.11)" },
                  }}
                >
                  <LogoutRounded sx={{ mr: 1.5 }} />
                  <ListItemText
                    primary="Logout"
                    primaryTypographyProps={{ fontWeight: 800 }}
                  />
                </ListItemButton>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
