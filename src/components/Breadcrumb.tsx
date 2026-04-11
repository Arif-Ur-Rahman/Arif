import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";

export default function Breadcrumb({ title, current }: { title: string; current: string }) {
  return (
    <section className="relative overflow-hidden pt-40 pb-20">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[#140c1c]"
        style={{
          backgroundImage: "radial-gradient(circle at 50% 0%, rgba(135,80,247,0.25), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-5 text-center">
        <h1 className="text-4xl font-extrabold text-white md:text-6xl">{title}</h1>
        <nav className="mt-6 flex items-center justify-center gap-2 text-sm text-body/80">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <FiChevronRight className="h-4 w-4" />
          <span className="text-primary">{current}</span>
        </nav>
      </div>
    </section>
  );
}
