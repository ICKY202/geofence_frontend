
import { useQuery } from "@tanstack/react-query";

import { getViolationHistory } from "../api/violationApi";
import { queryKeys } from "../../../services/queryKeys";

import type {
  ViolationFilters,
} from "../types/violation.types";

export const useViolations = (filters: ViolationFilters) => {
  return useQuery({
    queryKey: [
      ...queryKeys.violations.lists(),
      filters,
    ],
    queryFn: () => getViolationHistory(filters),
  });
};
