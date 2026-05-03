import { Menu } from "lucide-react";
import { navItems } from "@/lib/data";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 border-b border-white/10">
        
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
    
        <a href="#inicio" aria-label="Jaraki - Página inicial">
          <Logo dark />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-white/80 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          className="hidden rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500 lg:inline-flex"
        >
          Fale conosco
        </a>

        <button className="inline-flex rounded-xl border border-white/15 p-2 text-white lg:hidden" aria-label="Abrir menu">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
}
