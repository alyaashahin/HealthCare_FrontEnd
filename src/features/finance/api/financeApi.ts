import { apiClient } from "../../../api/axios";
import { endpoints } from "../../../api/endpoints";
import type { ApiResponse } from "../../../types/api.types";
import type { FinanceVisit, FinanceVisitFilters } from "../types/finance.types";

export async function getFinanceVisits(
  filters: FinanceVisitFilters,
): Promise<FinanceVisit[]> {
  const response = await apiClient.get<ApiResponse<FinanceVisit[]>>(
    endpoints.finance.visits,
    {
      params: {
        visitId: filters.visitId?.trim() || undefined,
        doctorName: filters.doctorName?.trim() || undefined,
        patientName: filters.patientName?.trim() || undefined,
      },
    },
  );

  return response.data.data;
}
