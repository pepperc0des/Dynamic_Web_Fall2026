const VARIANTS = {
  primary: "bg-emerald-700 font-semibold text-white hover:bg-emerald-800",
  secondary: "border border-stone-300 bg-white hover:bg-stone-50",
  danger: "border border-stone-300 bg-white text-red-700 hover:bg-red-50",
  outline: "border-2 border-emerald-700 font-semibold text-emerald-800 hover:bg-emerald-50",
};

export default function Button({ variant = "primary", grow = false, type = "button", className = "", ...rest }) {
  return (
    <button
      type={type}
      className={`min-h-11 rounded-lg px-4 disabled:opacity-50 ${VARIANTS[variant]} ${grow ? "flex-1" : ""} ${className}`}
      {...rest}
    />
  );
}
