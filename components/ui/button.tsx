"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-blue-800 text-white hover:bg-blue-700 focus-visible:ring-blue-800",
  secondary:
    "bg-brown-500 text-white hover:bg-brown-600 focus-visible:ring-brown-500",
  outline:
    "border border-blue-800 text-blue-800 hover:bg-blue-50 focus-visible:ring-blue-800",
  ghost: "text-blue-800 hover:bg-blue-50 focus-visible:ring-blue-800",
};

const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        data-magnetic
        className={cn(
          "font-display inline-flex items-center justify-center gap-2 rounded-full transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
