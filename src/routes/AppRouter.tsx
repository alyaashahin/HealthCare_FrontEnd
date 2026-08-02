import {
  Navigate,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { AuthLayout } from "../layouts/AuthLayout";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { PublicLayout } from "../layouts/PublicLayout";
import { ProtectedRoute } from "./ProtectedRoute";
import { RoleRoute } from "./RoleRoute";

const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        lazy: async () => ({ Component: (await import("../pages/Home")).Home }),
      },
      {
        path: "/doctors",
        lazy: async () => ({
          Component: (await import("../features/doctor/pages/DoctorsPage"))
            .DoctorsPage,
        }),
      },
      {
        path: "/doctors/:doctorId",
        lazy: async () => ({
          Component: (
            await import("../features/doctor/pages/DoctorDetailsPage")
          ).DoctorDetailsPage,
        }),
      },
      {
        path: "/unauthorized",
        lazy: async () => ({
          Component: (await import("../pages/Unauthorized")).Unauthorized,
        }),
      },
      {
        path: "*",
        lazy: async () => ({
          Component: (await import("../pages/NotFound")).NotFound,
        }),
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        lazy: async () => ({
          Component: (await import("../features/auth/pages/LoginPage"))
            .LoginPage,
        }),
      },
      {
        path: "/register",
        lazy: async () => ({
          Component: (await import("../features/auth/pages/RegisterPage"))
            .RegisterPage,
        }),
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <RoleRoute allowedRoles={["PATIENT"]} />,
        children: [
          {
            path: "/patient",
            element: <DashboardLayout />,
            children: [
              { index: true, element: <Navigate to="bookings" replace /> },
              {
                path: "visits",
                lazy: async () => ({
                  Component: (
                    await import("../features/role-pages/pages/VisitsPages")
                  ).PatientVisitsPage,
                }),
              },
              {
                path: "bookings",
                lazy: async () => ({
                  Component: (
                    await import("../features/booking/pages/MyBookingsPage")
                  ).MyBookingsPage,
                }),
              },
              {
                path: "book-appointment/:doctorId",
                lazy: async () => ({
                  Component: (
                    await import("../features/booking/pages/BookAppointmentPage")
                  ).BookAppointmentPage,
                }),
              },
            ],
          },
        ],
      },
      {
        element: <RoleRoute allowedRoles={["DOCTOR"]} />,
        children: [
          {
            path: "/doctor",
            element: <DashboardLayout />,
            children: [
              {
                index: true,
                lazy: async () => ({
                  Component: (
                    await import("../features/doctor-dashboard/pages/DoctorDashboardPage")
                  ).DoctorDashboardPage,
                }),
              },
              {
                path: "profile",
                lazy: async () => ({
                  Component: (
                    await import("../features/role-pages/pages/DoctorProfilePage")
                  ).DoctorProfilePage,
                }),
              },
              {
                path: "schedule",
                lazy: async () => ({
                  Component: (
                    await import("../features/role-pages/pages/DoctorSchedulePage")
                  ).DoctorSchedulePage,
                }),
              },
              {
                path: "visits",
                lazy: async () => ({
                  Component: (
                    await import("../features/role-pages/pages/VisitsPages")
                  ).DoctorVisitsPage,
                }),
              },
              {
                path: "visits/:visitId",
                lazy: async () => ({
                  Component: (
                    await import("../features/doctor-dashboard/pages/ActiveVisitPage")
                  ).ActiveVisitPage,
                }),
              },
            ],
          },
        ],
      },
      {
        element: <RoleRoute allowedRoles={["FINANCE"]} />,
        children: [
          {
            path: "/finance",
            element: <DashboardLayout />,
            children: [
              {
                index: true,
                lazy: async () => ({
                  Component: (
                    await import("../features/finance/pages/FinanceDashboardPage")
                  ).FinanceDashboardPage,
                }),
              },
            ],
          },
        ],
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
