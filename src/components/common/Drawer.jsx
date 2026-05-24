function Drawer({
  open,
  onClose,
  children,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50">
      <div className="absolute left-0 top-0 h-full w-[300px] bg-white p-5">
        <button
          onClick={onClose}
          className="mb-5"
        >
          Close
        </button>

        {children}
      </div>
    </div>
  );
}

export default Drawer;