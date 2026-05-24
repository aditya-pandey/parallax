import type { ReactNode } from "react";

interface StackProps {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap: Record<NonNullable<StackProps["size"]>, string> = {
  sm: "space-y-4",
  md: "space-y-8",
  lg: "space-y-12"
};

export function Stack({ children, size = "md", className = "" }: StackProps) {
  return <div className={`${sizeMap[size]} ${className}`}>{children}</div>;
}
