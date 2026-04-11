"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0f0715]/90 backdrop-blur-md shadow-lg shadow-black/20 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 flex items-center gap-6">
        <Link href="/" className="shrink-0">
          <Image
            src="/img/logo/logo.png"
            alt={site.name}
            width={120}
            height={36}
            className="h-9 w-auto"
            priority
          />
        </Link>

        <div className="hidden md:block text-sm text-body/80">
          <a href={`mailto:${site.email}`} className="hover:text-primary transition">
            {site.email}
          </a>
        </div>

        <nav className="hidden lg:flex items-center gap-7 ml-auto">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-body hover:text-primary transition"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block ml-4">
          <a
            href="#contact-section"
            className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition"
          >
            Hire me!
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden ml-auto flex flex-col gap-1.5 p-2"
        >
          <span
            className={`block h-0.5 w-6 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`block h-0.5 w-6 bg-white transition ${open ? "opacity-0" : ""}`} />
          <span
            className={`block h-0.5 w-6 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ease-out ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="mx-5 mt-4 rounded-2xl bg-[#140c1c] p-6 ring-1 ring-white/5">
          <ul className="flex flex-col gap-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-body hover:text-primary transition"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact-section"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white"
              >
                Hire me!
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
