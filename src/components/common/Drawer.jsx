import { X } from "lucide-react";

function Drawer({
  open,
  onClose,
  children,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50">
      <div className="absolute left-0 top-0 h-full w-[350px] bg-white p-5 overflow-auto">
        {/* CLOSE BUTTON */}
        <div className="mb-5 flex justify-end">
          <button
            onClick={onClose}
            className="
              rounded-full
              p-2
              transition
              hover:bg-gray-100
              cursor-pointer
            "
          >
            <X size={24} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

export default Drawer;