import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import { Navbar } from "../components/layout/Navbar";
import { PageContainer } from "../components/common/PageContainer";
export function DashboardLayout() {
  return (
    <>
      <Navbar />
      <Box component="main" minHeight="70vh">
        <PageContainer>
          <Outlet />
        </PageContainer>
      </Box>
    </>
  );
}
