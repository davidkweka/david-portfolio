import { useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
];

export default function Navbar({ darkMode, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-gray-200/50 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#080808]/80">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#home" className="text-2xl font-bold tracking-tight">
          DK<span className="text-emerald-500">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-600 transition hover:text-emerald-500 dark:text-gray-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full border border-gray-300 p-2.5 transition hover:scale-105 dark:border-white/20"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="mailto:davidkwekamail@gmail.com"
            className="hidden items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm text-white transition hover:bg-emerald-600 dark:bg-white dark:text-black sm:flex"
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>

          <button
            className="md:hidden"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="flex flex-col gap-5 border-t border-gray-200 bg-white px-6 py-6 dark:border-white/10 dark:bg-[#111] md:hidden">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
