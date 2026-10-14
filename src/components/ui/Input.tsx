import { InputHTMLAttributes } from "react";
import { cn } from "@/src/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string[] | string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export function Input({
  label,
  error,
  icon,
  className,
  onClick,
  ...props
}: InputProps) {
  return (
    <div className="w-full flex flex-col mb-4.5">
      {label && (
        <label
          htmlFor={props.id}
          className={cn(
            "block text-h6 font-bold uppercase tracking-label mb-1.5",
            error ? "text-danger" : "text-muted",
          )}
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          className={cn(
            "w-full px-4 py-3.5 rounded-lg border-border     border-solid border-[1.5px] focus:outline-none focus:ring-1 focus:ring-ink bg-paper text-body text-ink placeholder:text-muted",
            error
              ? "border-danger focus:ring-danger"
              : "focus:border-ink focus:ring-ink",
            icon ? "pr-11" : "pr-4",
            className,
          )}
          {...props}
        />
        {icon && (
          <div
            className="group absolute right-3 top-1/2 -translate-y-1/2
              rounded-full
              w-8 h-8
              cursor-pointer
              text-muted
              overflow-hidden
              before:absolute
              before:left-1/2 before:top-1/2
              before:w-full before:h-full
              before:-translate-x-1/2 before:-translate-y-1/2
              before:scale-0
              before:rounded-full
              before:bg-border
              before:transition-transform
              before:duration-500
              hover:before:scale-200"
          >
            <button
              onClick={onClick}
              type="button"
              tabIndex={-1}
              className="relative left-1 top-1 -1 z-10 w-6 h-6 text-muted"
            >
              {icon}
            </button>
          </div>
        )}
      </div>
      {error && (
        <ul className="text-danger  uppercase flex flex-col text-caption mt-1">
          {Array.isArray(error) ? (
            error.map((erro) => <li key={erro}>{erro}</li>)
          ) : (
            <li>{error}</li>
          )}
        </ul>
      )}
    </div>
  );
}
