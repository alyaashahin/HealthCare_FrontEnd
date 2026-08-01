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
  MenuRounded,
} from "@mui/icons-material";
import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { getRoleHome } from "../../features/auth/services/authRedirect";
import { ROUTES } from "../../utils/constants";
const links = [
  { label: "Home", to: "/" },
  { label: "Doctors", to: "/doctors" },
];
export function Navbar() {
  const [open, setOpen] = useState(false),
    auth = useAuth(),
    navigate = useNavigate();
  const logout = () => {
    auth.logout();
    navigate("/");
  };
  const actions = auth.isAuthenticated
    ? [
        { label: "Profile", to: getRoleHome(auth.user!.role) },
      ]
    : [
        { label: "Login", to: ROUTES.login },
        { label: "Register", to: ROUTES.register },
      ];
  return (
    <>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          borderBottom: "1px solid rgba(79,70,229,.08)",
          backdropFilter: "blur(14px)",
          backgroundColor: "rgba(255,255,255,.9)",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: 74, gap: 2 }}>
            <Stack
              component={RouterLink}
              to="/"
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{ textDecoration: "none", mr: "auto" }}
            >
              <LocalHospitalRounded color="primary" />
              <Typography variant="h6" fontWeight={800}>
                CarePoint
              </Typography>
            </Stack>
            <Stack
              direction="row"
              spacing={1}
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              {links.map((link) => (
                <Button key={link.label} component={RouterLink} to={link.to}>
                  {link.label}
                </Button>
              ))}
            </Stack>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.2}
              sx={{ display: { xs: "none", md: "flex" }, ml: 2 }}
            >
              {auth.isAuthenticated && (
                <Avatar sx={{ width: 34, height: 34, bgcolor: "primary.main" }}>
                  {auth.user?.name[0]}
                </Avatar>
              )}
              {actions.map((item, index) => (
                <Button
                  key={item.label}
                  component={RouterLink}
                  to={item.to}
                  variant={
                    !auth.isAuthenticated && index === 1 ? "contained" : "text"
                  }
                >
                  {item.label}
                </Button>
              ))}
              {auth.isAuthenticated && <Button onClick={logout}>Logout</Button>}
            </Stack>
            <IconButton
              onClick={() => setOpen(true)}
              sx={{ display: { md: "none" } }}
            >
              <MenuRounded />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 290, p: 2 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={1}
          >
            <Typography fontWeight={800}>CarePoint</Typography>
            <IconButton onClick={() => setOpen(false)}>
              <CloseRounded />
            </IconButton>
          </Stack>
          <Divider />
          <List>
            {[...links, ...actions].map((item) => (
              <ListItemButton
                key={item.label}
                component={RouterLink}
                to={item.to}
                onClick={() => setOpen(false)}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
            {auth.isAuthenticated && (
              <ListItemButton
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
              >
                <ListItemText primary="Logout" />
              </ListItemButton>
            )}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
