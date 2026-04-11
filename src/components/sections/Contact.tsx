"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { FiPhone, FiMail, FiMapPin, FiX } from "react-icons/fi";
import { site } from "@/lib/site";

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();
  const [modal, setModal] = useState<"success" | "error" | null>(null);

  const onSubmit = async (data: FormValues) => {
    try {
      // TODO: wire up to a real endpoint (e.g. /api/contact, Resend, Formspree)
      console.log("Contact form submission:", data);
      await new Promise((r) => setTimeout(r, 600));
      reset();
      setModal("success");
    } catch {
      setModal("error");
    }
  };

  return (
    <section id="contact-section" className="section">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <h2 className="text-3xl font-extrabold text-white md:text-5xl">
            Let&apos;s work together!
          </h2>
          <p className="mt-4 text-body/80">
            I design and code beautifully simple things and I love what I do. Just simple like
            that!
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-10 grid gap-4 sm:grid-cols-2">
            <Field
              label="First name"
              error={errors.firstName?.message}
              {...register("firstName", { required: "First name is required" })}
            />
            <Field
              label="Last name"
              error={errors.lastName?.message}
              {...register("lastName", { required: "Last name is required" })}
            />
            <Field
              label="Email address"
              type="email"
              error={errors.email?.message}
              {...register("email", {
                required: "Email is required",
                pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" },
              })}
            />
            <Field label="Phone number" type="tel" {...register("phone")} />

            <div className="sm:col-span-2">
              <select
                {...register("service", { required: "Please choose a service" })}
                defaultValue=""
                className="w-full rounded-2xl border border-white/10 bg-bg-2/60 px-5 py-4 text-white outline-none transition focus:border-primary"
              >
                <option value="" disabled className="bg-bg-2">
                  Choose Service
                </option>
                <option value="branding" className="bg-bg-2">Branding Design</option>
                <option value="web" className="bg-bg-2">Web Design</option>
                <option value="uxui" className="bg-bg-2">UI/UX Design</option>
                <option value="app" className="bg-bg-2">App Design</option>
              </select>
              {errors.service && (
                <p className="mt-1 text-xs text-red-400">{errors.service.message}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <textarea
                rows={5}
                placeholder="Message"
                {...register("message", { required: "Please add a message" })}
                className="w-full rounded-2xl border border-white/10 bg-bg-2/60 px-5 py-4 text-white outline-none transition focus:border-primary"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover disabled:opacity-60"
              >
                {isSubmitting ? "Sending…" : "Send Message"}
              </button>
            </div>
          </form>
        </div>

        <div className="order-1 flex items-center lg:order-2 lg:col-span-5">
          <ul className="w-full space-y-5">
            <InfoItem icon={<FiPhone />} label="Phone" value={site.phone} href={`tel:${site.phone}`} />
            <InfoItem icon={<FiMail />} label="Email" value={site.email} href={`mailto:${site.email}`} />
            <InfoItem icon={<FiMapPin />} label="Address" value={site.address} />
          </ul>
        </div>
      </div>

      <AnimatePresence>
        {modal && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModal(null)}
          >
            <motion.div
              className="relative w-full max-w-md rounded-3xl bg-bg-2 p-8 ring-1 ring-white/10"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setModal(null)}
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/5 text-white hover:bg-primary"
                aria-label="Close"
              >
                <FiX />
              </button>
              <h3 className="text-2xl font-bold text-white">
                {modal === "success" ? "Message Sent!" : "Something went wrong"}
              </h3>
              <p className="mt-3 text-body/80">
                {modal === "success"
                  ? "Thanks for reaching out — I'll get back to you shortly."
                  : "Please try again, or email me directly."}
              </p>
              <button
                onClick={() => setModal(null)}
                className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

const Field = function Field({ label, error, ...rest }: FieldProps) {
  return (
    <div>
      <input
        placeholder={label}
        {...rest}
        className="w-full rounded-2xl border border-white/10 bg-bg-2/60 px-5 py-4 text-white placeholder:text-body/50 outline-none transition focus:border-primary"
      />
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
};

function InfoItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
        {icon}
      </div>
      <div>
        <p className="text-sm text-body/70">{label}</p>
        <div className="text-lg font-semibold text-white">{value}</div>
      </div>
    </>
  );
  return (
    <li className="flex items-center gap-5 rounded-3xl border border-white/10 bg-bg-2/50 p-5">
      {href ? (
        <a href={href} className="flex items-center gap-5 w-full">
          {content}
        </a>
      ) : (
        content
      )}
    </li>
  );
}
