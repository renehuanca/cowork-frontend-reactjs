import type { InputHTMLAttributes } from "react";
interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}
export function TextField({
  label,
  className = "",
  id,
  ...props
}: TextFieldProps) {
  const inputId = id ?? props.name;
  return (
    <label className={`block text-sm font-bold ${className}`} htmlFor={inputId}>
      {label}
      <input
        id={inputId}
        className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none transition focus:border-forest"
        {...props}
      />
    </label>
  );
}
