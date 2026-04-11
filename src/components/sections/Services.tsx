"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import SectionHeading from "../SectionHeading";
import { services } from "@/lib/site";

export default function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="services-section" className="section">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          title="My Quality Services"
          description="We put your ideas and your wishes in the form of a unique web project that inspires you and your customers."
        />

        <div className="mt-14 divide-y divide-white/10 rounded-3xl border border-white/10 bg-bg-2/50">
          {services.map((s, i) => (
            <motion.button
              key={s.number}
              type="button"
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="group flex w-full flex-wrap items-center gap-6 px-6 py-8 text-left transition hover:bg-primary/5 md:px-10 md:py-10"
            >
              <div className="flex min-w-[240px] items-center gap-6">
                <span className="text-sm font-semibold text-primary">{s.number}</span>
                <h3 className="text-2xl font-bold text-white md:text-3xl group-hover:text-primary transition">
                  {s.title}
                </h3>
              </div>
              <p className="flex-1 text-body/80 md:text-lg">{s.description}</p>
              <FiArrowUpRight className="h-6 w-6 text-white/60 transition group-hover:text-primary group-hover:-translate-y-1 group-hover:translate-x-1" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-bg-2 p-8 ring-1 ring-white/10"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/5 text-white hover:bg-primary"
                aria-label="Close"
              >
                <FiX />
              </button>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Services
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-white">
                {services[active].title}
              </h2>
              <p className="mt-6 text-body/80">{services[active].description}</p>
              <p className="mt-4 text-body/80">
                Research-driven, design-led process that turns complex product challenges into
                refined experiences. From discovery to delivery, every decision is grounded in user
                needs and business goals.
              </p>
              <h3 className="mt-8 text-xl font-bold text-white">Process</h3>
              <ul className="mt-4 space-y-2 text-body/80">
                <li>• Discovery workshop & stakeholder interviews</li>
                <li>• User research, personas, journey mapping</li>
                <li>• Wireframes, prototypes & usability testing</li>
                <li>• High-fidelity UI in a design system</li>
                <li>• Handoff & implementation support</li>
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
