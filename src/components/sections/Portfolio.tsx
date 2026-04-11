"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import SectionHeading from "../SectionHeading";
import { portfolioFilters, projects } from "@/lib/site";

export default function Portfolio() {
  const [filter, setFilter] = useState<string>("*");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const filtered =
    filter === "*"
      ? projects
      : projects.filter((p) => p.tags.includes(filter as "uxui" | "branding" | "mobile-app"));

  const active = projects.find((p) => p.slug === activeSlug);

  return (
    <section id="works-section" className="section bg-bg-2/30">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          title="My Recent Works"
          description="A selection of work from the past few years across branding, UI/UX, and app design."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {portfolioFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                filter === f.value
                  ? "bg-primary text-white"
                  : "text-body/80 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-12 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.button
                layout
                key={p.slug}
                onClick={() => setActiveSlug(p.slug)}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group relative overflow-hidden rounded-3xl ring-1 ring-white/10 text-left"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <h3 className="text-xl font-bold text-white md:text-2xl">{p.title}</h3>
                    <p className="mt-1 text-sm text-body/80">{p.description}</p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-white transition group-hover:-translate-y-1 group-hover:translate-x-1">
                    <FiArrowUpRight />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveSlug(null)}
          >
            <motion.div
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-bg-2 ring-1 ring-white/10"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveSlug(null)}
                className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-primary"
                aria-label="Close"
              >
                <FiX />
              </button>
              <div className="relative aspect-[16/9] w-full">
                <Image src={active.image} alt={active.title} fill className="object-cover" />
              </div>
              <div className="p-8">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {active.category}
                </span>
                <h2 className="mt-2 text-3xl font-extrabold text-white">{active.title}</h2>
                <p className="mt-6 text-body/80">{active.description}</p>
                <p className="mt-4 text-body/80">
                  The goal was precision and information. We combined strong typography with
                  measured whitespace to create a confident, professional voice that scales across
                  every touchpoint.
                </p>
                <a
                  href="#"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
                >
                  Live preview <FiArrowUpRight />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
