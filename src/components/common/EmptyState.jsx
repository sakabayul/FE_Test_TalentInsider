function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <img
        src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png"
        alt="empty"
        className="h-40"
      />

      <h2 className="mt-5 text-2xl font-bold">
        Property Not Found
      </h2>

      <p className="mt-2 text-gray-500">
        Try changing your filter
      </p>
    </div>
  );
}

export default EmptyState;