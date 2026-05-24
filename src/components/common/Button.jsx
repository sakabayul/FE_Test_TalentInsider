import clsx from 'clsx'

function Button({
  children,
  className,
  variant = 'primary',
  size,
  fullWidth = false,
  disabled = false,
  ...props
}) {
  const baseClass =
    'rounded-lg transition-all duration-300'

  const variants = {
    primary:
      disabled
        ? 'bg-gray-400 text-white cursor-not-allowed'
        : 'bg-red-600 hover:bg-red-700 text-white cursor-pointer',

    titik3:
      disabled
        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
        : 'hover:bg-gray-100 px-3 py-2 cursor-pointer',

    secondary:
      disabled
        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
        : 'bg-gray-200 hover:bg-gray-300 text-gray-900 cursor-pointer',

    outline:
      disabled
        ? 'border border-gray-300 text-gray-400 cursor-not-allowed'
        : 'border hover:bg-gray-200 cursor-pointer',

    property:
      disabled
        ? 'bg-gray-400 text-white cursor-not-allowed'
        : 'bg-[radial-gradient(200px_circle_at_90%_300%,_rgba(0,0,0,0.4),_transparent_70%),radial-gradient(200px_circle_at_20%_-80%,_rgba(255,255,255,0.4),_transparent_70%),linear-gradient(#ec0e52,_#ec0e52)] text-white hover:brightness-90 cursor-pointer',
  }

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-3 text-base',
    lg: 'px-5 py-4 text-lg',
  }

  return (
    <button
      disabled={disabled}
      className={clsx(
        baseClass,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button