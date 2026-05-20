"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { label: "O studiju", href: "#o-studiju" },
  { label: "Tretmani", href: "#tretmani" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#fafaf8]/95 backdrop-blur-sm border-b border-[#e8e4de]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link
              href="#pocetna"
              className="font-heading text-xl italic tracking-wide text-[#1c1c1a] leading-none"
              aria-label="Simply Beauty — povratak na vrh"
            >
              Simply Beauty
            </Link>

            <nav
              className="hidden md:flex items-center gap-10"
              aria-label="Glavna navigacija"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs tracking-[0.15em] uppercase text-[#7a7a70] hover:text-[#1c1c1a] transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="https://www.instagram.com/simplybeauty.zs/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-[0.15em] uppercase border border-[#b8967e] text-[#b8967e] px-5 py-2 hover:bg-[#b8967e] hover:text-[#fafaf8] transition-all duration-300"
              >
                Zakažite termin
              </Link>
            </nav>

            <button
              className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
              onClick={() => setMenuOpen(true)}
              aria-label="Otvori meni"
              aria-expanded={menuOpen}
            >
              <span className="w-6 h-px bg-[#1c1c1a] block transition-all duration-300" />
              <span className="w-4 h-px bg-[#1c1c1a] block transition-all duration-300" />
              <span className="w-6 h-px bg-[#1c1c1a] block transition-all duration-300" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className="absolute inset-0 bg-[#1c1c1a]/20"
          onClick={() => setMenuOpen(false)}
        />
        <nav
          className={`absolute top-0 right-0 h-full w-[min(320px,85vw)] bg-[#fafaf8] flex flex-col px-8 py-10 transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          aria-label="Mobilna navigacija"
        >
          <button
            className="self-end text-[#7a7a70] text-xs tracking-[0.2em] uppercase mb-12"
            onClick={() => setMenuOpen(false)}
            aria-label="Zatvori meni"
          >
            Zatvori
          </button>

          <div className="flex flex-col gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-heading text-3xl italic text-[#1c1c1a] hover:text-[#b8967e] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            href="https://www.instagram.com/simplybeauty.zs/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-auto text-xs tracking-[0.15em] uppercase border border-[#b8967e] text-[#b8967e] px-5 py-3 text-center hover:bg-[#b8967e] hover:text-[#fafaf8] transition-all duration-300"
          >
            Zakažite termin
          </Link>
        </nav>
      </div>
    </>
  );
}
