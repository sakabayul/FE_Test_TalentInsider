import axiosInstance from "./axiosInstance";

export const getPropertiesApi =
  async ({
    pageParam = null,
    queryKey,
  }) => {
    const [, filters] =
      queryKey;

    const response =
      await axiosInstance.get(
        "/properties",
        {
          params: {
            cursor: pageParam,

            per_page: 12,

            ...(filters?.type
              ?.length && {
              type: filters.type,
            }),

            ...(filters?.status
              ?.length && {
              status:
                filters.status.join(
                  ","
                ),
            }),

            ...(filters
              ?.location
              ?.length && {
              location:
                filters.location.join(
                  ","
                ),
            }),

            ...(filters?.minPrice && {
              price_min:
                filters.minPrice,
            }),

            ...(filters?.maxPrice && {
              price_max:
                filters.maxPrice,
            }),
          },
        }
      );

    return response.data;
  };