"use client";

import { motion } from "framer-motion";
import { FiAward, FiBookOpen } from "react-icons/fi";
import { education, experience } from "@/lib/site";

type Item = { time: string; title: string; institute: string };

function Column({
  heading,
  items,
  Icon,
  fromLeft,
}: {
  heading: string;
  items: Item[];
  Icon: React.ComponentType<{ className?: string }>;
  fromLeft: boolean;
}) {
  return (
    <div>
      <h3 className="flex items-center gap-3 text-2xl font-bold text-white md:text-3xl">
        <Icon className="h-7 w-7 text-primary" />
        {heading}
      </h3>
      <ol className="mt-10 space-y-8 border-l border-white/10 pl-8">
        {items.map((it, i) => (
          <motion.li
            key={it.title + i}
            initial={{ opacity: 0, x: fromLeft ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="relative"
          >
            <span className="absolute -left-[38px] top-1.5 grid h-4 w-4 place-items-center rounded-full bg-primary ring-4 ring-bg" />
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {it.time}
            </span>
            <h4 className="mt-3 text-xl font-semibold text-white">{it.title}</h4>
            <p className="mt-1 text-sm text-body/70">{it.institute}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export default function Resume() {
  return (
    <section id="resume-section" className="section">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:grid-cols-2">
        <Column heading="My Experience" items={experience} Icon={FiAward} fromLeft />
        <Column heading="My Education" items={education} Icon={FiBookOpen} fromLeft={false} />
      </div>
    </section>
  );
}
