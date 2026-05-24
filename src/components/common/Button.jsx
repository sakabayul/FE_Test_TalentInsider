import clsx from "clsx";

function Button({
  children,
  className,
  variant = "primary",
  size,
  fullWidth = false,
  disabled = false,
  ...props
}) {
  const baseClass =
    "rounded-lg transition-all duration-300 cursor-pointer";

  const variants = {
    primary:
      "bg-red-600 hover:bg-red-700 text-white",

    titik3:
      "hover:bg-gray-100 px-3 py-2",

    secondary:
      "bg-gray-200 hover:bg-gray-300 text-gray-900",

    outline:
      "border hover:bg-gray-100",
  };

  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-3 text-base",
    lg: "px-5 py-4 text-lg",
  };

  return (
    <button
      disabled={disabled}
      className={clsx(
        baseClass,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;