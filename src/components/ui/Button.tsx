import { ButtonHTMLAttributes } from "react";
import { cn } from "@/src/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "danger";
  size?: "md" | "sm";
  isLoading?: boolean;
  className?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  isLoading = false,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-ink text-paper hover:opacity-90 disabled:bg-border disabled:text-muted",
    outline: "border border-ink text-ink hover:bg-surface",
    ghost: "text-ink hover:bg-surface",
    danger: "border border-danger/25 text-danger hover:bg-danger/10",
  };
  const sizes = {
    md: "px-6 py-4 text-body rounded-lg",
    sm: "px-4 py-2 text-secondary rounded",
  };
  return (
    <button
      className={cn(
        "cursor-pointer font-bold transition active:scale-[0.98]",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
      disabled={props.disabled || isLoading}
    >
      {isLoading && (
        <svg
          className="animate-spin h-5 w-5 mr-3"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.047 1.139 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
