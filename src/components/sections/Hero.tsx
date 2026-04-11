"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import { FaTwitter, FaLinkedinIn, FaGithub, FaDribbble } from "react-icons/fa";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="intro"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="intro-outline">HI</span>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="text-lg font-medium text-primary">I am Gerold</span>
          <h1 className="mt-4 text-5xl font-extrabold leading-[1.05] text-white md:text-6xl lg:text-7xl">
            Web Developer <span className="text-primary">+</span>
            <br />
            UX Designer
          </h1>

          <div className="mt-8 md:hidden">
            <Image
              src="/img/hero/me.png"
              alt="Gerold"
              width={500}
              height={500}
              className="mx-auto h-auto w-full max-w-sm"
              priority
            />
          </div>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-body/90">
            I break down complex user-experience problems to create integrity-focused solutions
            that connect billions of people.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-primary hover:bg-primary"
            >
              Download CV <FiDownload className="h-4 w-4" />
            </a>

            <ul className="flex items-center gap-4">
              {[
                { Icon: FaTwitter, href: site.social.twitter, label: "Twitter" },
                { Icon: FaDribbble, href: site.social.dribbble, label: "Dribbble" },
                { Icon: FaLinkedinIn, href: site.social.linkedin, label: "LinkedIn" },
                { Icon: FaGithub, href: site.social.github, label: "GitHub" },
              ].map(({ Icon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/10 text-body transition hover:text-primary hover:ring-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="hidden md:block"
        >
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 -z-10 translate-x-6 translate-y-6 rounded-full bg-primary/20 blur-3xl" />
            <Image
              src="/img/hero/me.png"
              alt="Gerold"
              width={600}
              height={600}
              className="h-auto w-full"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
