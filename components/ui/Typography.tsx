import type { ReactNode } from "react";

interface TypeProps {
  children: ReactNode;
  className?: string;
}

export function DisplayTitle({ children, className = "" }: TypeProps) {
  return <h1 className={`font-display text-4xl leading-[1.08] tracking-[-0.03em] text-apple-dark md:text-6xl ${className}`}>{children}</h1>;
}

export function SectionTitle({ children, className = "" }: TypeProps) {
  return <h2 className={`font-display text-2xl leading-[1.2] tracking-[-0.02em] text-apple-dark md:text-[2rem] ${className}`}>{children}</h2>;
}

export function BodyText({ children, className = "" }: TypeProps) {
  return <p className={`text-base leading-8 text-apple-dark/80 ${className}`}>{children}</p>;
}

export function Label({ children, className = "" }: TypeProps) {
  return <span className={`font-mono text-[11px] uppercase tracking-[0.16em] text-apple-blue ${className}`}>{children}</span>;
}
