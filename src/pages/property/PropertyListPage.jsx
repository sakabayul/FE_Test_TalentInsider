import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import MainLayout from "@/layouts/MainLayout";
import Select from "react-select";

import {
  Drawer,
  EmptyState
} from "@/components/common";
import PropertyNavbar from "@/components/property/PropertyNavbar";
import PropertyFilter from "@/components/property/PropertyFilter";
import PropertyGrid from "@/components/property/PropertyGrid";
import PropertySkeleton from "@/components/property/PropertySkeleton";
import ActiveFilter from "@/components/property/ActiveFilter";
import MobileFilterButton from "@/components/property/MobileFilterButton";

import { useProperties } from "@/hooks/useProperties";
import { useDebounce } from "@/hooks/useDebounce";

import { capitalizeFirstLetter } from "@/utils/helper";

function PropertyListPage() {
  const [filters, setFilters] =
    useState({
      search: "",
      sort: "relevant",

      status: [],
      location: [],
      type: [],

      minPrice: 1000000,
      maxPrice: 15000000000,
    });

  const sortOptions = [
    {
      value: "relevant",
      label: "Most Relevant",
    },

    {
      value: "lowest",
      label: "Lowest Price",
    },

    {
      value: "highest",
      label: "Highest Price",
    },
  ];


  const [openFilter, setOpenFilter] = useState(false);

  const debouncedFilters = useDebounce(filters, 1000);
  const debouncedSearch = useDebounce(filters.search);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useProperties({
      ...debouncedFilters,
      search: debouncedSearch,
    });

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  const properties = data?.pages?.flatMap((page) => page.data.data) || [];

  const sortedProperties = [
    ...properties,
  ].sort((a, b) => {
    if (
      filters.sort ===
      "lowest"
    ) {
      return a.price - b.price;
    }

    if (
      filters.sort ===
      "highest"
    ) {
      return b.price - a.price;
    }

    return 0;
  });

  return (
    <MainLayout>
      <div className="absolute w-[100%] h-40 px-8 py-4
      bg-[radial-gradient(500px_circle_at_90%_200%,_rgba(0,0,0,0.5),_transparent_70%),radial-gradient(600px_circle_at_20%_-60%,_rgba(255,255,255,0.5),_transparent_70%),linear-gradient(#ec0e52,_#ec0e52)]
      "></div>
      <PropertyNavbar
        search={filters.search}
        onSearchChange={(value) =>
          setFilters((prev) => ({
            ...prev,

            search: value,
          }))
        }
      />

      <section className="bg-gray-100 px-8 py-2">
        <div className="flex flex-col gap-8 lg:flex-row">
          <PropertyFilter
            filters={filters}
            setFilters={setFilters}
          />

          <div className="flex-1 z-0">
            {/* SORT */}
            <div className="flex justify-end items-center rounded-xl bg-white py-2 pr-5 shadow">
              <Drawer open={openFilter} onClose={() => setOpenFilter(false)}>
                <PropertyFilter
                  filters={filters}
                  setFilters={setFilters}
                  mobile={true}
                />
              </Drawer>

              <div className="mb-5 flex items-center justify-between">
                <MobileFilterButton onClick={() => setOpenFilter(true)} />
              </div>
              <p className="mr-2 text-lg">Sort By :</p>
              <Select
                options={sortOptions}
                value={sortOptions.find(
                  (option) =>
                    option.value === filters.sort
                )}
                onChange={(selectedOption) =>
                  setFilters((prev) => ({
                    ...prev,
                    sort: selectedOption.value,
                  }))
                }
                className="w-60"
                styles={{
                  control: (base, state) => ({
                    ...base,

                    borderRadius: "12px",

                    padding: "4px 8px",

                    borderColor: state.isFocused
                      ? "#e5e7eb"
                      : "#e5e7eb",

                    boxShadow: "none",

                    "&:hover": {
                      borderColor: "#d1d5db",
                    },
                  }),

                  option: (base, state) => ({
                    ...base,

                    backgroundColor: state.isSelected
                      ? "#dc2626"
                      : state.isFocused
                      ? "#fee2e2"
                      : "white",

                    color: state.isSelected
                      ? "white"
                      : "#111827",

                    cursor: "pointer",
                  }),

                  indicatorSeparator: () => ({
                    display: "none",
                  }),
                }}
              />
            </div>

            <div className="my-2 flex flex-wrap gap-3">
              {filters.status.map((item) => (
                <ActiveFilter
                  key={item}
                  label={capitalizeFirstLetter(item)}
                  onRemove={() =>
                    setFilters((prev) => ({
                      ...prev,

                      status:
                        prev.status.filter(
                          (s) => s !== item
                        ),
                    }))
                  }
                />
              ))}

              {filters.location.map((item) => (
                <ActiveFilter
                  key={item}
                  label={capitalizeFirstLetter(item)}
                  onRemove={() =>
                    setFilters((prev) => ({
                      ...prev,

                      location:
                        prev.location.filter(
                          (s) => s !== item
                        ),
                    }))
                  }
                />
              ))}

              {filters.type.map((item) => (
                <ActiveFilter
                  key={item}
                  label={capitalizeFirstLetter(item)}
                  onRemove={() =>
                    setFilters((prev) => ({
                      ...prev,

                      type:
                        prev.type.filter(
                          (s) => s !== item
                        ),
                    }))
                  }
                />
              ))}
            </div>

            {/* CONTENT */}
            {isLoading ? (
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <PropertySkeleton key={index} />
                ))}
              </div>
            ) : sortedProperties.length > 0 ? (
              <PropertyGrid properties={sortedProperties} />
            ) : (
              <EmptyState />
            )}

            {/* INFINITE */}
            <div ref={ref} className="py-10 text-center">
              {isFetchingNextPage && "Loading more..."}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export default PropertyListPage;
