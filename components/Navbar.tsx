"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/data/site";
import Button from "./Button";

interface NavbarProps {
  /**
   * Home has a full-bleed hero: start transparent with light text, solidify on
   * scroll. When omitted, derived from the route (transparent only on "/").
   */
  transparentAtTop?: boolean;
}

export default function Navbar({ transparentAtTop }: NavbarProps) {
  const pathname = usePathname();
  const overHero = transparentAtTop ?? pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setMenuOpen(false), [pathname]);

  const solid = scrolled || !overHero || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "bg-bg/90 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-content items-center justify-between px-6 py-4 lg:px-16"
      >
        <Link
          href="/"
          className={`font-heading text-2xl tracking-tight transition-colors duration-300 ${
            solid ? "text-ink" : "text-bg"
          }`}
        >
          Kaptured
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-xs font-medium transition-colors duration-200 ${
                      solid ? "text-ink-soft hover:text-ink" : "text-bg/80 hover:text-bg"
                    } ${active ? "!text-accent-strong" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Button href="/contact" variant={solid ? "primary" : "secondary"} size="md"
            className={solid ? "" : "!border-bg !text-bg hover:!bg-bg hover:!text-ink"}>
            Book a shoot
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className={`md:hidden ${solid ? "text-ink" : "text-bg"}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-border bg-bg md:hidden">
          <ul className="mx-auto flex max-w-content flex-col gap-1 px-6 py-4">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`block py-3 text-base ${
                      active ? "text-accent-strong" : "text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Button href="/contact" variant="primary" size="lg" className="w-full">
                Book a shoot
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
