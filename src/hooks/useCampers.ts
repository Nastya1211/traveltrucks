import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchCampers } from "@/lib/api";
import type { CampersFilters } from "@/types/camper";

export function useCampers(filters: CampersFilters) {
  return useInfiniteQuery({
    queryKey: ["campers", filters],
    queryFn: ({ pageParam }) => fetchCampers(pageParam, filters),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
  });
}
