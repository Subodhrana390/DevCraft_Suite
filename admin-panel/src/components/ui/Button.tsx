import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-sans font-semibold rounded-[6px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-dev focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary:
      "btn-primary-motion text-[#FFFFFF] shadow-sm",
    secondary:
      "border border-border-dev bg-surface text-primary-dev btn-ghost-motion",
    ghost:
      "text-body-dev border border-transparent btn-ghost-motion",
    danger:
      "bg-warning-dev/20 text-warning-dev border border-warning-dev/30 hover:bg-warning-dev/30 transition-colors duration-150",
    success:
      "bg-signal/20 text-signal border border-signal/30 hover:bg-signal/30 transition-colors duration-150"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-[12px] leading-[18px]",
    md: "px-4 py-2 text-[14px] leading-[20px]",
    lg: "px-6 py-3 text-[16px] leading-[24px]"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
export default Button;
