"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiCalendar, FiMessageCircle } from "react-icons/fi";
import SectionHeading from "../SectionHeading";
import { posts } from "@/lib/site";

export default function BlogPreview() {
  const latest = posts.slice(0, 3);
  return (
    <section id="blog-section" className="section bg-bg-2/30">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          title="Recent Blogs"
          description="Notes on design, development, and the craft of building for the web."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {latest.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-bg-2/50"
            >
              <Link href="/blog" className="block relative aspect-[4/3] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase text-white">
                  {p.category}
                </span>
              </Link>
              <div className="p-6">
                <div className="flex flex-wrap gap-4 text-sm text-body/70">
                  <span className="flex items-center gap-2">
                    <FiCalendar className="h-4 w-4" /> {p.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <FiMessageCircle className="h-4 w-4" /> Comment (0)
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white group-hover:text-primary transition">
                  <Link href="/blog">{p.title}</Link>
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
