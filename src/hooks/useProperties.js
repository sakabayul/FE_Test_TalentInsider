import { useInfiniteQuery } from "@tanstack/react-query";

import { getPropertiesApi } from "@/api/propertyApi";

export const useProperties = (filters) => {
  return useInfiniteQuery({
    queryKey: ["properties", filters],

    queryFn: getPropertiesApi,

    initialPageParam: null,

    getNextPageParam: (lastPage) => {
      if (!lastPage?.pagination?.has_more_pages) {
        return undefined;
      }

      return lastPage?.data?.next_cursor;
    },
  });
};