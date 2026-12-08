
import axiosClient from "../../../services/api/axiosClient";

import type {
  ViolationFilters,
  ViolationHistoryResponse,
} from "../types/violation.types";

export const getViolationHistory = async (
  filters: ViolationFilters
): Promise<ViolationHistoryResponse> => {
  const response = await axiosClient.get<ViolationHistoryResponse>(
    "/violations/history",
    {
      params: filters,
    }
  );

  return response.data;
};
