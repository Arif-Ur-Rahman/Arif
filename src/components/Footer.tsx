import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0f0715] py-16">
      <div className="mx-auto max-w-7xl px-5 text-center">
        <Link href="/" className="inline-block">
          <Image
            src="/img/logo/logo.png"
            alt={site.name}
            width={140}
            height={42}
            className="h-10 w-auto mx-auto"
          />
        </Link>

        <nav className="mt-10">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm font-medium text-body hover:text-primary transition"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-10 text-sm text-muted">
          © {new Date().getFullYear()} All rights reserved by{" "}
          <a href="#" className="text-body hover:text-primary transition">
            {site.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
