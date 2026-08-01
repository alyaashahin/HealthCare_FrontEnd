import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import {
  CalendarMonthRounded,
  HealthAndSafetyRounded,
  LocalHospitalRounded,
  SupportAgentRounded,
  VerifiedRounded,
} from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import { PageContainer } from "../components/common/PageContainer";
import { SectionTitle } from "../components/common/SectionTitle";
import { DoctorCard } from "../features/doctor/components/DoctorCard";
import { useDoctors } from "../features/doctor/hooks/useDoctors";
import { LoadingSkeleton } from "../components/common/LoadingSkeleton";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";

const features = [
  {
    icon: CalendarMonthRounded,
    title: "Easy booking",
    text: "Browse real available appointments and reserve the time that suits you.",
  },
  {
    icon: VerifiedRounded,
    title: "Experienced doctors",
    text: "Explore doctor profiles, specialization, biography, and experience.",
  },
  {
    icon: HealthAndSafetyRounded,
    title: "Secure records",
    text: "Protected authentication and role-based access keep healthcare operations secure.",
  },
  {
    icon: SupportAgentRounded,
    title: "Clear journey",
    text: "A focused patient experience from finding a doctor to managing bookings.",
  },
];

export function Home() {
  const doctors = useDoctors();

  return (
    <>
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg,#F8FAFC 0%,#EEF4FF 100%)",
          "&::before": {
            content: '""',
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: "50%",
            bgcolor: "rgba(109,94,245,.12)",
            top: -170,
            right: -100,
          },
          "&::after": {
            content: '""',
            position: "absolute",
            width: 220,
            height: 220,
            borderRadius: "40%",
            border: "2px solid rgba(79,70,229,.12)",
            bottom: -90,
            left: "45%",
            transform: "rotate(25deg)",
          },
        }}
      >
        <PageContainer>
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              minHeight: { md: 610 },
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.05fr .95fr" },
              alignItems: "center",
              gap: 6,
            }}
          >
            <Stack spacing={3}>
              <Chip
                label="Premium digital healthcare"
                color="primary"
                sx={{ alignSelf: "flex-start" }}
              />
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "3rem", sm: "4rem", md: "5.4rem" },
                  lineHeight: 1.02,
                }}
              >
                Care that feels{" "}
                <Box component="span" color="primary.main">
                  closer.
                </Box>
              </Typography>
              <Typography
                color="text.secondary"
                fontSize={{ xs: "1rem", md: "1.15rem" }}
                lineHeight={1.9}
                maxWidth={650}
              >
                Discover trusted doctors, review professional profiles, and
                manage your appointment journey through one secure healthcare
                platform.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  component={RouterLink}
                  to="/doctors"
                  variant="contained"
                  size="large"
                >
                  Search doctors
                </Button>
                <Button
                  component={RouterLink}
                  to="/doctors"
                  variant="outlined"
                  size="large"
                >
                  Book appointment
                </Button>
              </Stack>
            </Stack>

            <Box sx={{ minHeight: 430, display: "grid", placeItems: "center" }}>
              <Card
                sx={{
                  width: "min(430px,100%)",
                  p: 2,
                  transform: { md: "rotate(2deg)" },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Box
                      sx={{
                        width: 58,
                        height: 58,
                        borderRadius: 3,
                        display: "grid",
                        placeItems: "center",
                        bgcolor: "secondary.light",
                        color: "primary.main",
                      }}
                    >
                      <LocalHospitalRounded fontSize="large" />
                    </Box>
                    <Box>
                      <Typography variant="overline" color="text.secondary">
                        Healthcare appointment
                      </Typography>
                      <Typography variant="h5">
                        Your care, scheduled simply
                      </Typography>
                    </Box>
                  </Stack>
                  <Box sx={{ mt: 4, display: "grid", gap: 1.5 }}>
                    {["09:00 - 09:30", "10:30 - 11:00", "13:00 - 13:30"].map(
                      (slot, index) => (
                        <Box
                          key={slot}
                          sx={{
                            p: 2,
                            borderRadius: 3,
                            bgcolor:
                              index === 1
                                ? "primary.main"
                                : "background.default",
                            color: index === 1 ? "white" : "text.primary",
                            fontWeight: 600,
                          }}
                        >
                          {slot}
                        </Box>
                      ),
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Box>
          </Box>
        </PageContainer>
      </Box>

      <PageContainer>
        <SectionTitle
          eyebrow="A BETTER EXPERIENCE"
          title="Healthcare without unnecessary friction"
          description="Every screen is built around clear actions, reliable information, and a secure patient journey."
          center
        />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2,1fr)",
              lg: "repeat(4,1fr)",
            },
            gap: 3,
          }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title}>
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: 3,
                      display: "grid",
                      placeItems: "center",
                      bgcolor: "secondary.light",
                      color: "primary.main",
                      mb: 2,
                    }}
                  >
                    <Icon />
                  </Box>
                  <Typography variant="h6">{feature.title}</Typography>
                  <Typography color="text.secondary" mt={1} lineHeight={1.7}>
                    {feature.text}
                  </Typography>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      </PageContainer>

      <Box sx={{ bgcolor: "white" }}>
        <PageContainer>
          <SectionTitle
            eyebrow="MEET OUR DOCTORS"
            title="Professional care starts with the right doctor"
            description="Doctor information below is loaded directly from the healthcare backend."
          />
          {doctors.isPending ? (
            <LoadingSkeleton />
          ) : doctors.isError ? (
            <ErrorState
              message="Doctors could not be loaded."
              onRetry={() => void doctors.refetch()}
            />
          ) : doctors.data?.length ? (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2,1fr)",
                  lg: "repeat(3,1fr)",
                },
                gap: 3,
              }}
            >
              {doctors.data.slice(0, 3).map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </Box>
          ) : (
            <EmptyState
              title="No doctor profiles available"
              description="Doctor profiles will appear here once they are created in the backend."
            />
          )}
          <Button
            component={RouterLink}
            to="/doctors"
            variant="outlined"
            sx={{ mt: 4 }}
          >
            View all doctors
          </Button>
        </PageContainer>
      </Box>

      <Box id="about">
        <PageContainer>
          <SectionTitle
            eyebrow="ABOUT CAREPOINT"
            title="Built around real healthcare workflows"
            description="CarePoint separates public doctor discovery from protected patient operations, allowing visitors to explore confidently and authenticate only when needed."
            center
          />
        </PageContainer>
      </Box>
    </>
  );
}
