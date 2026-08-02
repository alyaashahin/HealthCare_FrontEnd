import { useQuery } from "@tanstack/react-query";
import { getFinanceVisits } from "../api/financeApi";
import type { FinanceVisitFilters } from "../types/finance.types";

export const financeQueryKeys = {
  visits: (filters: FinanceVisitFilters) =>
    ["finance", "visits", filters] as const,
};

export function useFinanceVisits(filters: FinanceVisitFilters) {
  return useQuery({
    queryKey: financeQueryKeys.visits(filters),
    queryFn: () => getFinanceVisits(filters),
  });
}
