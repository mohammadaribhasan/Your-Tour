"use client";

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  children: React.ReactNode;
}

const variantClasses = {
  primary:
    "bg-primary-600 hover:bg-primary-700 text-white border border-primary-600 hover:border-primary-700",
  secondary:
    "bg-secondary-600 hover:bg-secondary-700 text-white border border-secondary-600 hover:border-secondary-700",
  danger:
    "bg-red-600 hover:bg-red-700 text-white border border-red-600 hover:border-red-700",
  ghost:
    "bg-transparent hover:bg-gray-100 text-gray-800 border border-gray-300 hover:border-gray-400",
};

const sizeClasses = {
  sm: "px-3 py-1 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled = false,
      children,
      className,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`
          ${variantClasses[variant]}
          ${sizeClasses[size]}
          rounded-lg font-medium transition-colors duration-200
          disabled:opacity-50 disabled:cursor-not-allowed
          ${className || ""}
        `}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="inline-block h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            Loading...
          </span>
        ) : (
          children
        )}
      </button>
    );
  },
);

Button.displayName = "Button";
