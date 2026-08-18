import Link from "next/link";
import { LogoMark } from "@/components/ui/LogoMark";

const links = [
  { href: "#services", label: "Services" },
  { href: "#coachs", label: "Coachs" },
  { href: "#suivi", label: "Suivi" },
  { href: "#contact", label: "Contact" },
];

export function PublicHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-steel-dim/60 bg-ink/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="shrink-0">
          <LogoMark variant="mark" priority className="w-28" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="label-heading text-sm text-steel hover:text-bone transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="label-heading text-sm border border-bone px-4 py-2 hover:bg-bone hover:text-ink transition-colors"
          >
            Nous joindre
          </a>
        </div>
      </div>
    </header>
  );
}
