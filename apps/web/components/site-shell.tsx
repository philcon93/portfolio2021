"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ThemeProvider, useTheme } from "@/components/theme";

const pages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
] as const;

const socials = [
  { href: "https://www.instagram.com/phil.connah", label: "Instagram" },
  { href: "https://github.com/philcon93", label: "Github" },
  { href: "https://www.linkedin.com/in/philconnah/", label: "Linkedin" },
];

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="flex" data-menu={menuOpen ? "open" : "closed"}>
        <Sidebar open={menuOpen} close={() => setMenuOpen(false)} />
        <div className="w-full min-w-0">
          <div className="relative p-8 pb-0 md:hidden">
            <MenuButton label="Open menu" onClick={() => setMenuOpen(true)} />
          </div>
          {children}
        </div>
      </div>
    </ThemeProvider>
  );
}

function Sidebar({ open, close }: { open: boolean; close: () => void }) {
  return (
    <aside
      className={`fixed top-0 z-50 h-dvh w-full flex-col justify-between border-r border-transparent bg-gray-100 p-8 md:sticky md:flex md:w-48 md:border-gray-200 lg:w-64 dark:bg-gray-800 ${open ? "flex" : "hidden"}`}
    >
      <div>
        <div className="md:hidden">
          <MenuButton label="Close menu" onClick={close} />
        </div>
        <nav aria-label="Pages" className="mt-8">
          {pages.map(({ href, label }) => (
            <div key={href} className="mb-2">
              <Link
                href={href}
                onClick={close}
                className="text-lg font-medium text-gray-600 hover:underline md:text-sm dark:text-gray-300"
              >
                {label}
              </Link>
            </div>
          ))}
        </nav>
      </div>
      <div>
        <ThemeToggle />
        <nav aria-label="Elsewhere">
          {socials.map(({ href, label }) => (
            <div key={href}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-gray-700 hover:underline md:text-xs dark:text-gray-400"
              >
                {label}
              </a>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}

function MenuButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="block space-y-1.5">
      <span className="block h-0.75 w-8 rounded bg-gray-600" />
      <span className="block h-0.75 w-8 rounded bg-gray-600" />
      <span className="block h-0.75 w-6 rounded bg-gray-600" />
    </button>
  );
}

const moon =
  "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z";
const sun =
  "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      className="block text-gray-700 dark:text-gray-400"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d={theme === "dark" ? sun : moon}
        />
      </svg>
    </button>
  );
}
