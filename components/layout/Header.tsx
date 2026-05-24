import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Activity } from "lucide-react";

const navItems = [
  { label: "Today", href: "/today" },
  { label: "Archive", href: "#" },
  { label: "About", href: "#" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/today" className="inline-flex items-center">
            <Image src="/logo_parallax.png" alt="PARALLAX" width={150} height={40} priority className="h-8 w-auto" />
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-gray-500 transition-colors hover:text-blue-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">
          <Activity size={14} />
          <span>Live Intelligence</span>
        </div>
      </Container>
    </header>
  );
}
