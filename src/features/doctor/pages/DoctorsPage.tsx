import { Box, Button, Chip, Divider, Stack, Typography } from "@mui/material";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import HealthAndSafetyRounded from "@mui/icons-material/HealthAndSafetyRounded";
import MedicalServicesOutlined from "@mui/icons-material/MedicalServicesOutlined";
import VerifiedRounded from "@mui/icons-material/VerifiedRounded";
import { useSearchParams } from "react-router-dom";
import { EmptyState } from "../../../components/common/EmptyState";
import { ErrorState } from "../../../components/common/ErrorState";
import { LoadingSkeleton } from "../../../components/common/LoadingSkeleton";
import { PageContainer } from "../../../components/common/PageContainer";
import { DoctorCard } from "../components/DoctorCard";
import { DoctorSearch } from "../components/DoctorSearch";
import { useDebounce } from "../hooks/useDebounce";
import { useDoctors } from "../hooks/useDoctors";

export function DoctorsPage() {
  const [params, setParams] = useSearchParams();
  const search = params.get("search") ?? "";
  const query = useDoctors(useDebounce(search.trim(), 400));
  const doctors = query.data ?? [];

  const updateSearch = (value: string) => {
    if (value) {
      setParams({ search: value }, { replace: true });
      return;
    }

    setParams({}, { replace: true });
  };

  return (
    <PageContainer>
      <Box
        sx={{
          position: "relative",
          mb: { xs: 4, md: 5 },
          overflow: "hidden",
          borderRadius: { xs: 5, md: 7 },
          border: "1px solid rgba(79,70,229,.1)",
          background:
            "linear-gradient(130deg,#ffffff 0%,#faf9ff 55%,#f1efff 100%)",
          boxShadow: "0 24px 70px rgba(30,27,75,.08)",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 320,
            height: 320,
            borderRadius: "50%",
            top: -190,
            right: -80,
            background:
              "radial-gradient(circle,rgba(124,58,237,.2),rgba(124,58,237,0) 70%)",
            pointerEvents: "none",
          }}
        />

        <Box sx={{ p: { xs: 3, sm: 4, md: 5 } }}>
          <Stack
            direction={{ xs: "column", lg: "row" }}
            justifyContent="space-between"
            alignItems={{ lg: "flex-end" }}
            gap={4}
          >
            <Box sx={{ maxWidth: 720, position: "relative" }}>
              <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 2.5,
                    bgcolor: "primary.main",
                    color: "common.white",
                    boxShadow: "0 8px 22px rgba(79,70,229,.24)",
                  }}
                >
                  <MedicalServicesOutlined fontSize="small" />
                </Box>
                <Typography
                  variant="overline"
                  color="primary.main"
                  fontWeight={850}
                  letterSpacing=".14em"
                >
                  Doctor directory
                </Typography>
              </Stack>

              <Typography
                component="h1"
                sx={{
                  maxWidth: 650,
                  fontSize: { xs: "2.25rem", sm: "3.1rem", md: "3.7rem" },
                  lineHeight: 1.05,
                  letterSpacing: "-.045em",
                  fontWeight: 900,
                  color: "#171B2C",
                }}
              >
                Care that starts with the right specialist.
              </Typography>

              <Typography
                color="text.secondary"
                sx={{
                  maxWidth: 610,
                  mt: 2.2,
                  fontSize: { xs: "1rem", md: "1.08rem" },
                  lineHeight: 1.8,
                }}
              >
                Explore verified doctor profiles, review professional
                experience, and find an appointment that fits your schedule.
              </Typography>
            </Box>

            <Stack
              direction={{ xs: "row", sm: "row" }}
              gap={1.25}
              flexWrap="wrap"
              sx={{ minWidth: { lg: 350 } }}
            >
              <FeaturePill
                icon={<VerifiedRounded fontSize="small" />}
                title="Verified"
                text="Public profiles"
              />
              <FeaturePill
                icon={<HealthAndSafetyRounded fontSize="small" />}
                title="Simple"
                text="Easy booking"
              />
            </Stack>
          </Stack>

          <Divider
            sx={{ my: { xs: 3, md: 4 }, borderColor: "rgba(79,70,229,.1)" }}
          />

          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ md: "center" }}
            justifyContent="space-between"
            gap={2.5}
          >
            <Box sx={{ width: "100%", maxWidth: 720 }}>
              <DoctorSearch value={search} onChange={updateSearch} />
            </Box>

            {!query.isPending && (
              <Stack direction="row" spacing={1} alignItems="center">
                <Chip
                  icon={<VerifiedRounded />}
                  label={`${doctors.length} ${doctors.length === 1 ? "doctor" : "doctors"}`}
                  sx={{
                    height: 38,
                    px: 0.5,
                    bgcolor: "rgba(79,70,229,.08)",
                    color: "primary.dark",
                    fontWeight: 800,
                    border: "1px solid rgba(79,70,229,.1)",
                  }}
                />
                {search && (
                  <Button
                    size="small"
                    color="inherit"
                    onClick={() => updateSearch("")}
                    sx={{ color: "text.secondary" }}
                  >
                    Clear
                  </Button>
                )}
              </Stack>
            )}
          </Stack>
        </Box>
      </Box>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ sm: "flex-end" }}
        justifyContent="space-between"
        gap={1.5}
        mb={3}
      >
        <Box>
          <Typography variant="h4" fontWeight={900} letterSpacing="-.025em">
            Available doctors
          </Typography>
          <Typography color="text.secondary" mt={0.5}>
            Compare profiles and continue to available appointment times.
          </Typography>
        </Box>

        {!query.isPending && doctors.length > 0 && (
          <Stack
            direction="row"
            spacing={0.75}
            alignItems="center"
            color="primary.main"
          >
            <Typography variant="body2" fontWeight={750}>
              Select a doctor to continue
            </Typography>
            <ArrowForwardRounded fontSize="small" />
          </Stack>
        )}
      </Stack>

      {query.isPending ? (
        <LoadingSkeleton count={6} />
      ) : query.isError ? (
        <ErrorState
          message="Doctors could not be loaded."
          onRetry={() => void query.refetch()}
        />
      ) : doctors.length ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2,minmax(0,1fr))",
              lg: "repeat(3,minmax(0,1fr))",
            },
            gap: { xs: 2.25, md: 3 },
          }}
        >
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </Box>
      ) : (
        <Box
          sx={{
            borderRadius: 5,
            border: "1px solid rgba(79,70,229,.09)",
            bgcolor: "#fff",
            py: 2,
          }}
        >
          <EmptyState
            title="No doctors found"
            description={
              search
                ? `No doctor matches “${search}”. Try another name.`
                : "No public doctor profiles are currently available."
            }
          />
        </Box>
      )}
    </PageContainer>
  );
}

function FeaturePill({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <Stack
      direction="row"
      spacing={1.2}
      alignItems="center"
      sx={{
        minWidth: 160,
        px: 1.6,
        py: 1.3,
        borderRadius: 3,
        bgcolor: "rgba(255,255,255,.78)",
        border: "1px solid rgba(79,70,229,.09)",
        boxShadow: "0 8px 24px rgba(30,27,75,.05)",
        backdropFilter: "blur(8px)",
      }}
    >
      <Box
        sx={{
          width: 34,
          height: 34,
          display: "grid",
          placeItems: "center",
          borderRadius: 2,
          color: "primary.main",
          bgcolor: "rgba(79,70,229,.08)",
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography variant="body2" fontWeight={850} lineHeight={1.2}>
          {title}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {text}
        </Typography>
      </Box>
    </Stack>
  );
}
