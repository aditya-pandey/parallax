import type { ReactNode } from "react";
import { SectionTitle } from "@/components/ui/Typography";

interface DossierSectionProps {
  title: string;
  children: ReactNode;
}

export function DossierSection({ title, children }: DossierSectionProps) {
  return (
    <section className="space-y-4 border-t border-[var(--line)] pt-6">
      <SectionTitle>{title}</SectionTitle>
      {children}
    </section>
  );
}
