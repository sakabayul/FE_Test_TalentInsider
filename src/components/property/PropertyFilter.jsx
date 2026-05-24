import {
  ChevronDown,
  RotateCcw,
} from "lucide-react";
import clsx from 'clsx'
import {
  useSearchParams,
} from "react-router-dom";

const statusOptions = [
  "new",
  "second",
];

const locationOptions = [
  "bekasi",
  "jakarta",
  "bandung",
  "bogor",
];

const typeOptions = [
  "rumah",
  "apartment",
  "ruko",
  "hotel",
];

function PropertyFilter({
  filters,
  setFilters,
  mobile = false,
}) {
  const [, setSearchParams] =
    useSearchParams();

  /* TOGGLE CHECKBOX */
  const handleCheckbox =
    (key, value) => {
      setFilters((prev) => {
        const current =
          prev[key] || [];

        const exists =
          current.includes(value);

        return {
          ...prev,

          [key]: exists
            ? current.filter(
                (item) =>
                  item !== value
              )
            : [
                ...current,
                value,
              ],
        };
      });
    };

    /* APPLY */
  const handleApply = () => {
    const params = {};

    if (
      filters.status.length
    ) {
      params.status =
        filters.status.join(",");
    }

    if (
      filters.location.length
    ) {
      params.location =
        filters.location.join(
          ","
        );
    }

    if (
      filters.type.length
    ) {
      params.type =
        filters.type.join(",");
    }

    params.price_min =
      filters.minPrice;

    params.price_max =
      filters.maxPrice;

    setSearchParams(params);
  };

  /* RESET */
  const handleReset = () => {
    setFilters({
      status: [],
      location: [],
      type: [],
      minPrice: 1000000,
      maxPrice: 15000000000,
    });

    setSearchParams({});
  };

  return (
    <aside
      className={clsx(
        "w-[320px] rounded-xl bg-white p-6 shadow-lg z-0",
        mobile ? "block" : "hidden lg:block"
      )}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between border-b pb-5">
        <h2 className="text-2xl font-bold text-[#11115B]">
          FILTER BY
        </h2>

        <button
          onClick={
            handleReset
          }
          className="flex items-center gap-2 text-sm text-red-500"
        >
          <RotateCcw
            size={15}
          />

          Reset
        </button>
      </div>

      {/* STATUS */}
      <FilterSection title="Status">
        {statusOptions.map(
          (item) => (
            <CheckboxItem
              key={item}
              label={item}
              checked={filters.status.includes(
                item
              )}
              onChange={() =>
                handleCheckbox(
                  "status",
                  item
                )
              }
            />
          )
        )}
      </FilterSection>

      {/* LOCATION */}
      <FilterSection title="Location">
        {locationOptions.map(
          (item) => (
            <CheckboxItem
              key={item}
              label={item}
              checked={filters.location.includes(
                item
              )}
              onChange={() =>
                handleCheckbox(
                  "location",
                  item
                )
              }
            />
          )
        )}
      </FilterSection>

      {/* TYPE */}
      <FilterSection title="Type">
        {typeOptions.map(
          (item) => (
            <CheckboxItem
              key={item}
              label={item}
              checked={filters.type.includes(
                item
              )}
              onChange={() =>
                handleCheckbox(
                  "type",
                  item
                )
              }
            />
          )
        )}
      </FilterSection>

      {/* PRICE */}
      <FilterSection title="Price Range">
        <div>
          <p className="mb-4 text-sm">
            Rp{" "}
            {(filters?.minPrice || 0).toLocaleString(
              "id-ID"
            )}{" "}
            - Rp{" "}
            {(filters?.maxPrice || 0).toLocaleString(
              "id-ID"
            )}
          </p>

          <div className="space-y-4">
            {/* MIN */}
            <input
              type="range"
              min="1000000"
              max="10000000000"
              step="500000"
              value={
                filters.minPrice
              }
              onChange={(e) =>
                setFilters(
                  (prev) => ({
                    ...prev,

                    minPrice:
                      Number(
                        e.target
                          .value
                      ),
                  })
                )
              }
              className="w-full accent-blue-700"
            />

            {/* MAX */}
            <input
              type="range"
              min="1000000"
              max="15000000000"
              step="500000"
              value={
                filters.maxPrice
              }
              onChange={(e) =>
                setFilters(
                  (prev) => ({
                    ...prev,

                    maxPrice:
                      Number(
                        e.target
                          .value
                      ),
                  })
                )
              }
              className="w-full accent-pink-600"
            />
          </div>

          <button
            onClick={
              handleApply
            }
            className="mt-6 w-full rounded-xl border-2 border-[#1111A5] py-3 text-lg font-semibold text-[#1111A5] cursor-pointer"
          >
            Apply
          </button>
        </div>
      </FilterSection>
    </aside>
  );
}

/* SECTION */
function FilterSection({
  title,
  children,
}) {
  return (
    <div className="border-b py-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          {title}
        </h3>

        <ChevronDown
          size={18}
        />
      </div>

      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
}

/* CHECKBOX */
function CheckboxItem({
  label,
  checked,
  onChange,
}) {
  return (
    <label className="flex items-center gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-5 w-5"
      />

      <span className="capitalize">
        {label}
      </span>
    </label>
  );
}

export default PropertyFilter;