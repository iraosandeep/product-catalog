import * as React from "react";
import { cn } from "~/utils/cn";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "destructive" | "secondary";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wide",
        {
          "bg-indigo-100 text-indigo-700": variant === "default",
          "bg-green-100 text-green-700": variant === "success",
          "bg-red-100 text-red-700": variant === "destructive",
          "bg-gray-100 text-gray-600": variant === "secondary",
        },
        className,
      )}
      {...props}
    />
  );
}
