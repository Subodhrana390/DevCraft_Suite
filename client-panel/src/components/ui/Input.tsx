import React, { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  multiline?: boolean;
  rows?: number;
}

export const Input = forwardRef<HTMLInputElement & HTMLTextAreaElement, InputProps>(
  ({ label, error, multiline = false, rows = 4, className = "", ...props }, ref) => {
    const inputStyles = `w-full px-3 py-2 bg-surface border border-border-dev rounded-[8px] text-primary-dev placeholder:text-muted-dev font-sans text-[16px] leading-[24px] focus:outline-none focus:border-accent-dev transition-all duration-120 disabled:opacity-50 ${
      error ? "border-warning-dev focus:border-warning-dev" : ""
    } ${className}`;

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase select-none">
            {label}
          </label>
        )}
        {multiline ? (
          <textarea
            ref={ref as any}
            rows={rows}
            className={`${inputStyles} resize-none`}
            {...(props as any)}
          />
        ) : (
          <input
            ref={ref as any}
            className={inputStyles}
            {...(props as any)}
          />
        )}
        {error && (
          <span className="text-[12px] font-medium text-warning-dev">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
