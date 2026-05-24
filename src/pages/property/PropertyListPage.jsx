import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import MainLayout from "@/layouts/MainLayout";

import PropertyNavbar from "@/components/property/PropertyNavbar";
import PropertyFilter from "@/components/property/PropertyFilter";
import PropertyGrid from "@/components/property/PropertyGrid";
import PropertySkeleton from "@/components/property/PropertySkeleton";
import ActiveFilter from "@/components/property/ActiveFilter";
import MobileFilterButton from "@/components/property/MobileFilterButton";
import Drawer from "@/components/common/Drawer";

import { useProperties } from "@/hooks/useProperties";
import { usePropertyFilter } from "@/hooks/usePropertyFilter";
import { useDebounce } from "@/hooks/useDebounce";

function PropertyListPage() {
  const { filters, updateFilter, resetFilter } = usePropertyFilter();
  const [openFilter, setOpenFilter] = useState(false);

  const debouncedSearch = useDebounce(filters.search);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useProperties({
      ...filters,
      search: debouncedSearch,
    });

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);
  console.log("data:", data)
  const properties = data?.pages?.flatMap((page) => page.data.data) || [];

  return (
    <MainLayout>
      <PropertyNavbar
        search={filters.search}
        onSearchChange={(value) => updateFilter("search", value)}
      />

      <section className="bg-gray-100 p-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          <PropertyFilter
            filters={filters}
            updateFilter={updateFilter}
            resetFilter={resetFilter}
          />

          <div className="flex-1">
            {/* SORT */}
            <div className="mb-8 flex justify-end rounded-2xl bg-white p-4 shadow">
              <Drawer open={openFilter} onClose={() => setOpenFilter(false)}>
                <PropertyFilter
                  filters={filters}
                  updateFilter={updateFilter}
                  resetFilter={resetFilter}
                />
              </Drawer>

              <div className="mb-5 flex items-center justify-between">
                <MobileFilterButton onClick={() => setOpenFilter(true)} />
              </div>
              
              <select
                value={filters.sort}
                onChange={(e) => updateFilter("sort", e.target.value)}
                className="rounded-lg border px-4 py-2"
              >
                <option value="relevant">Most Relevant</option>

                <option value="lowest">Lowest Price</option>

                <option value="highest">Highest Price</option>
              </select>
            </div>

            <div className="mb-5 flex flex-wrap gap-3">
              {filters.status && (
                <ActiveFilter
                  label={filters.status}
                  onRemove={() => updateFilter("status", "")}
                />
              )}

              {filters.location && (
                <ActiveFilter
                  label={filters.location}
                  onRemove={() => updateFilter("location", "")}
                />
              )}

              {filters.type && (
                <ActiveFilter
                  label={filters.type}
                  onRemove={() => updateFilter("type", "")}
                />
              )}
            </div>

            {/* CONTENT */}
            {isLoading ? (
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <PropertySkeleton key={index} />
                ))}
              </div>
            ) : (
              <PropertyGrid properties={properties} />
            )}

            {/* {
              !isLoading &&
              properties.length === 0 && (
                <EmptyState />
              );
            } */}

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
