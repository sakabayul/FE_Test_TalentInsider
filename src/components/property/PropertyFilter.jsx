function PropertyFilter({
  filters,
  updateFilter,
  resetFilter,
}) {
  return (
    <aside className="hidden lg:block lg:w-[320px] rounded-2xl bg-white p-6 shadow-lg">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-blue-900">
          FILTER BY
        </h2>

        <button
          onClick={resetFilter}
          className="text-sm text-red-500"
        >
          Reset
        </button>
      </div>

      <div className="space-y-8">
        {/* STATUS */}
        <div>
          <h3 className="mb-4 font-semibold">
            Status
          </h3>

          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={
                  filters.status ===
                  "new"
                }
                onChange={() =>
                  updateFilter(
                    "status",
                    "new"
                  )
                }
              />

              New
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={
                  filters.status ===
                  "second"
                }
                onChange={() =>
                  updateFilter(
                    "status",
                    "second"
                  )
                }
              />

              Second
            </label>
          </div>
        </div>

        {/* LOCATION */}
        <div>
          <h3 className="mb-4 font-semibold">
            Location
          </h3>

          <div className="space-y-3">
            {[
              "jakarta",
              "bekasi",
              "bandung",
            ].map((item) => (
              <label
                key={item}
                className="flex items-center gap-3"
              >
                <input
                  type="radio"
                  checked={
                    filters.location ===
                    item
                  }
                  onChange={() =>
                    updateFilter(
                      "location",
                      item
                    )
                  }
                />

                {item}
              </label>
            ))}
          </div>
        </div>

        {/* TYPE */}
        <div>
          <h3 className="mb-4 font-semibold">
            Type
          </h3>

          <div className="space-y-3">
            {[
              "rumah",
              "apartment",
              "ruko",
            ].map((item) => (
              <label
                key={item}
                className="flex items-center gap-3"
              >
                <input
                  type="radio"
                  checked={
                    filters.type ===
                    item
                  }
                  onChange={() =>
                    updateFilter(
                      "type",
                      item
                    )
                  }
                />

                {item}
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default PropertyFilter;