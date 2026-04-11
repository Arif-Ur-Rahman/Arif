"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { funfacts } from "@/lib/site";

export default function Funfact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="mx-auto max-w-7xl px-5">
      <div className="grid grid-cols-2 gap-6 rounded-3xl border-t border-white/5 pt-16 lg:grid-cols-4 lg:gap-10">
        {funfacts.map((f, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left"
          >
            <div className="text-5xl font-extrabold leading-none text-white md:text-6xl">
              {inView ? (
                <CountUp end={f.value} duration={2} decimals={f.decimals ?? 0} />
              ) : (
                "0"
              )}
              {f.suffix}
            </div>
            <div className="whitespace-pre-line text-sm font-medium text-body/80">
              {f.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
