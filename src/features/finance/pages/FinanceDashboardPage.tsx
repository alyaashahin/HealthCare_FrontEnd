import { Card, CardContent, Stack } from "@mui/material";
import { useState } from "react";
import { EmptyState } from "../../../components/common/EmptyState";
import { ErrorState } from "../../../components/common/ErrorState";
import { LoadingSkeleton } from "../../../components/common/LoadingSkeleton";
import { SectionTitle } from "../../../components/common/SectionTitle";
import { FinanceFilters } from "../components/FinanceFilters";
import { FinanceSummary } from "../components/FinanceSummary";
import { FinanceVisitCard } from "../components/FinanceVisitCard";
import { useFinanceVisits } from "../hooks/useFinanceVisits";
import type { FinanceVisitFilters } from "../types/finance.types";

const emptyFilters: FinanceVisitFilters = {
  visitId: "",
  doctorName: "",
  patientName: "",
};

export function FinanceDashboardPage() {
  const [draftFilters, setDraftFilters] =
    useState<FinanceVisitFilters>(emptyFilters);
  const [appliedFilters, setAppliedFilters] =
    useState<FinanceVisitFilters>(emptyFilters);
  const visitsQuery = useFinanceVisits(appliedFilters);
  const sortedVisits = [...(visitsQuery.data ?? [])].sort(
    (a, b) =>
      new Date(b.booking.bookingDate).getTime() -
      new Date(a.booking.bookingDate).getTime(),
  );

  return (
    <Stack spacing={4}>
      <SectionTitle
        eyebrow="FINANCE WORKSPACE"
        title="Visit financial review"
        description="Search clinical visits and review doctors, patients, treatments, and synchronized visit totals."
      />
      <Card>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <FinanceFilters
            value={draftFilters}
            loading={visitsQuery.isFetching}
            onChange={setDraftFilters}
            onSearch={() => setAppliedFilters({ ...draftFilters })}
            onReset={() => {
              setDraftFilters(emptyFilters);
              setAppliedFilters(emptyFilters);
            }}
          />
        </CardContent>
      </Card>
      {visitsQuery.isPending ? (
        <LoadingSkeleton count={4} />
      ) : visitsQuery.isError ? (
        <ErrorState
          message="Finance visits could not be loaded."
          onRetry={() => void visitsQuery.refetch()}
        />
      ) : visitsQuery.data?.length ? (
        <Stack spacing={3}>
          <FinanceSummary visits={sortedVisits} />
          <Stack spacing={1.5}>
            {sortedVisits.map((visit) => (
              <FinanceVisitCard key={visit.id} visit={visit} />
            ))}
          </Stack>
        </Stack>
      ) : (
        <EmptyState
          title="No finance visits found"
          description="Try another visit ID, doctor name, or patient name."
        />
      )}
    </Stack>
  );
}
