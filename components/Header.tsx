"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "#hero", label: "Home", id: "hero" },
  { href: "#portfolio", label: "Portfolio", id: "portfolio" },
  { href: "#about", label: "About", id: "about" },
  { href: "#testimonial", label: "Testimonials", id: "testimonial" },
  { href: "#gallery", label: "Gallery", id: "gallery" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, []);

  return (
    <header id="navigation" className="fixed top-0 left-0 w-full z-50 bg-surface/90 backdrop-blur-sm">
      <nav className="flex justify-between items-center px-4 md:px-margin-desktop py-5 md:py-6 w-full max-w-container-max mx-auto">
        <Image
          src="/assets/logo.webp"
          alt="Creating Memories by Lani Carreon"
          width={160}
          height={60}
          className="w-28 md:w-40 object-contain h-auto"
        />

        <div className="hidden lg:flex gap-8 items-center text-[11px] font-medium uppercase tracking-widest text-on-surface-variant">
          {navLinks.map(({ href, label, id }) => (
            <Link
              key={href}
              href={href}
              className={`transition-all duration-300 pb-1 border-b ${
                activeSection === id
                  ? "text-primary border-primary/40"
                  : "border-transparent hover:text-primary"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="#contact"
            className="bg-primary text-white px-5 md:px-6 py-2.5 text-[11px] font-semibold uppercase tracking-widest hover:brightness-110 transition-all scale-95 active:scale-90 whitespace-nowrap"
          >
            Book a Session
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="tablet-navigation"
          className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-[5px]"
        >
          <span
            className={`block w-5 h-px bg-on-surface transition-all duration-300 origin-center ${
              menuOpen ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-on-surface transition-all duration-300 ${
              menuOpen ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-on-surface transition-all duration-300 origin-center ${
              menuOpen ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <div
        id="tablet-navigation"
        className={`lg:hidden overflow-hidden bg-surface border-t border-outline-variant/10 shadow-[0_18px_30px_-20px_rgba(0,0,0,0.35)] transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-8 pb-8 pt-5 gap-5 text-[11px] font-medium uppercase tracking-widest">
          {navLinks.map(({ href, label, id }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`transition-colors duration-200 ${
                activeSection === id
                  ? "text-primary"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {label}
            </Link>
          ))}

          <Link
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 bg-primary text-white px-5 py-3 text-[11px] font-semibold uppercase tracking-widest hover:brightness-110 transition-all w-full text-center"
          >
            Book a Session
          </Link>
        </div>
      </div>
    </header>
  );
}
