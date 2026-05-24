import { SlidersHorizontal } from "lucide-react";

function MobileFilterButton({
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 rounded-lg bg-pink-600 px-4 py-3 text-white lg:hidden"
    >
      <SlidersHorizontal size={18} />

      Filter
    </button>
  );
}

export default MobileFilterButton;