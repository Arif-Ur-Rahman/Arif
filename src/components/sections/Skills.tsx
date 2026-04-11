"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { skills } from "@/lib/site";

export default function Skills() {
  return (
    <section id="skills-section" className="section bg-bg-2/30">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          title="My Skills"
          description="Tools and technologies I use to design and build digital products."
        />

        <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {skills.map((s, i) => {
            const circumference = 2 * Math.PI * 45;
            const offset = circumference - (s.percent / 100) * circumference;
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-bg-2/50 p-6 text-center transition hover:border-primary/40"
              >
                <div className="relative h-28 w-28">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="6"
                      fill="none"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="45"
                      stroke="currentColor"
                      className="text-primary"
                      strokeWidth="6"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset: offset }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 grid place-items-center">
                    <Image src={s.icon} alt={s.name} width={36} height={36} />
                  </div>
                </div>
                <div className="text-sm font-semibold text-white">
                  {s.name}
                  <span className="ml-2 text-primary">{s.percent}%</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
