function ActiveFilter({
  label,
  onRemove,
}) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-sm font-medium text-pink-700">
      <span>{label}</span>

      <button onClick={onRemove}>
        ✕
      </button>
    </div>
  );
}

export default ActiveFilter;