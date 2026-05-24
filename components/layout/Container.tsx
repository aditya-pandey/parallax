import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  narrow?: boolean;
  className?: string;
}

export function Container({ children, narrow = false, className = "" }: ContainerProps) {
  const width = narrow ? "max-w-editorial-reading" : "max-w-editorial-shell";

  return <div className={`mx-auto w-full px-gutter-sm md:px-gutter-md lg:px-gutter-lg ${width} ${className}`}>{children}</div>;
}
