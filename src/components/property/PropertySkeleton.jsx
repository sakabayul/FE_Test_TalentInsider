function PropertySkeleton() {
  return (
    <div className="animate-pulse rounded-2xl bg-white p-4 shadow-lg">
      <div className="flex gap-4">
        <div className="h-20 w-20 rounded-lg bg-gray-200" />

        <div className="flex-1">
          <div className="h-5 w-40 rounded bg-gray-200" />

          <div className="mt-3 h-4 w-24 rounded bg-gray-200" />
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <div className="h-10 w-20 rounded bg-gray-200" />

        <div className="h-10 w-20 rounded bg-gray-200" />

        <div className="h-10 w-20 rounded bg-gray-200" />
      </div>

      <div className="mt-6 h-4 w-full rounded bg-gray-200" />

      <div className="mt-6 h-12 rounded-xl bg-gray-200" />
    </div>
  );
}

export default PropertySkeleton;