"use client";

import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-lg border border-blue-100 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-blue-300 outline-none transition-colors duration-200 focus:border-brown-500 focus:ring-1 focus:ring-brown-500",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
