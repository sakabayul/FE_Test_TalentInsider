import { useSearchParams } from "react-router-dom";

export const usePropertyFilter = () => {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const filters = {
    status:
      searchParams.get("status") || "",

    location:
      searchParams.get("location") || "",

    type:
      searchParams.get("type") || "",

    search:
      searchParams.get("search") || "",

    sort:
      searchParams.get("sort") ||
      "relevant",

    price_min:
      searchParams.get("price_min") || "",

    price_max:
      searchParams.get("price_max") || "",
  };

  const updateFilter = (
    key,
    value
  ) => {
    const params =
      new URLSearchParams(searchParams);

    if (!value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    setSearchParams(params);
  };

  const resetFilter = () => {
    setSearchParams({});
  };

  return {
    filters,
    updateFilter,
    resetFilter,
  };
};