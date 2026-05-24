export function Heading({
  children,
  className = "",
}) {
  return (
    <h1
      className={`text-3xl font-bold text-gray-900 ${className}`}
    >
      {children}
    </h1>
  );
}

export function Text({
  children,
  className = "",
}) {
  return (
    <p className={`text-gray-600 ${className}`}>
      {children}
    </p>
  );
}