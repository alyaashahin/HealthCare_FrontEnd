import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { PublicLayout } from "../layouts/PublicLayout";
import { AuthLayout } from "../layouts/AuthLayout";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { Home } from "../pages/Home";
import { DoctorsPage } from "../pages/DoctorsPage";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { RegisterPage } from "../features/auth/pages/RegisterPage";
import { NotFound } from "../pages/NotFound";
import { Unauthorized } from "../pages/Unauthorized";
import { DashboardHome } from "../pages/DashboardHome";
import { RoleRoute } from "./RoleRoute";
const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/doctors", element: <DoctorsPage /> },
      { path: "/unauthorized", element: <Unauthorized /> },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
    ],
  },
  {
    element: <RoleRoute allowedRoles={["PATIENT"]} />,
    children: [
      {
        path: "/patient",
        element: <DashboardLayout />,
        children: [{ index: true, element: <DashboardHome /> }],
      },
    ],
  },
  {
    element: <RoleRoute allowedRoles={["DOCTOR"]} />,
    children: [
      {
        path: "/doctor",
        element: <DashboardLayout />,
        children: [{ index: true, element: <DashboardHome /> }],
      },
    ],
  },
  {
    element: <RoleRoute allowedRoles={["FINANCE"]} />,
    children: [
      {
        path: "/finance",
        element: <DashboardLayout />,
        children: [{ index: true, element: <DashboardHome /> }],
      },
    ],
  },
]);
export function AppRouter() {
  return <RouterProvider router={router} />;
}
