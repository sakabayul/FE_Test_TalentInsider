import axiosInstance from "./axiosInstance";

export const getPropertiesApi = async ({
  pageParam = null,
  queryKey,
}) => {
  const [, filters] = queryKey;

  const response = await axiosInstance.get(
    "/properties",
    {
      params: {
        cursor: pageParam,

        per_page: 12,

        ...(filters.type && {
          type: filters.type,
        }),

        ...(filters.status && {
          status: filters.status,
        }),

        ...(filters.price_min && {
          price_min: filters.price_min,
        }),

        ...(filters.price_max && {
          price_max: filters.price_max,
        }),
      },
    }
  );

  return response.data;
};