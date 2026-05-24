import {
  AlertTriangle,
} from "lucide-react";

function ConfirmDialog({
  open,
  title = "Confirmation",
  description = "Are you sure?",
  confirmText = "Yes",
  cancelText = "No",
  loading = false,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      {/* CARD */}
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        {/* ICON */}
        <div className="mb-5 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="text-red-500" size={32} />
          </div>
        </div>

        {/* CONTENT */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            {title}
          </h2>

          <p className="mt-3 text-gray-500">
            {description}
          </p>
        </div>

        {/* ACTION */}
        <div className="mt-8 flex gap-4">
          {/* CANCEL */}
          <button
            onClick={onCancel}
            disabled={loading}
            className="h-12 flex-1 rounded-xl border border-gray-300 font-medium text-gray-700 transition hover:bg-gray-100 cursor-pointer"
          >
            {cancelText}
          </button>

          {/* CONFIRM */}
          <button
            onClick={onConfirm}
            disabled={loading}
            className="h-12 flex-1 rounded-xl bg-red-500 font-medium text-white transition hover:bg-red-600 disabled:opacity-50 cursor-pointer"
          >
            {loading
              ? "Loading..."
              : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;