import { Box } from "@mui/material";
import { PageContainer } from "../components/common/PageContainer";
import { SectionTitle } from "../components/common/SectionTitle";
import { LoadingSkeleton } from "../components/common/LoadingSkeleton";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";
import { DoctorCard } from "../features/doctor/components/DoctorCard";
import { useDoctors } from "../features/doctor/hooks/useDoctors";
export function DoctorsPage() {
  const query = useDoctors();
  return (
    <PageContainer>
      <SectionTitle
        eyebrow="DOCTOR DIRECTORY"
        title="Find your doctor"
        description="Explore professional doctor profiles loaded from the backend."
      />
      {query.isPending ? (
        <LoadingSkeleton />
      ) : query.isError ? (
        <ErrorState
          message="Doctors could not be loaded."
          onRetry={() => void query.refetch()}
        />
      ) : query.data?.length ? (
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
          {query.data.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </Box>
      ) : (
        <EmptyState
          title="No doctors found"
          description="No public doctor profiles are currently available."
        />
      )}
    </PageContainer>
  );
}
