type ActionButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  disabled?: boolean;
  loading?: boolean;
};

export function ActionButton({
  children,
  variant = "primary",
  disabled = false,
  loading = false,
}: ActionButtonProps) {
  const base =
    "rounded-lg px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50";

  const variants = {
    primary: "bg-black text-white hover:bg-gray-800",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
  };

  return (
    <button className={`${base} ${variants[variant]}`} disabled={disabled || loading}>
      {loading ? "Cargando..." : children}
    </button>
  );
}