import type { ReactNode } from "react";
import { Link } from "react-router-dom";
type ButtonLinkVariant = "primary" | "secondary" | "ghost";
interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: ButtonLinkVariant;
  className?: string;
}
const variants: Record<ButtonLinkVariant, string> = {
  primary: "bg-forest text-white",
  secondary: "border border-ink/15 bg-white text-ink",
  ghost: "text-ink/65",
};
export function ButtonLink({
  to,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
