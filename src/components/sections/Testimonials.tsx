"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { FaQuoteLeft } from "react-icons/fa";
import "swiper/css";
import "swiper/css/pagination";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  return (
    <section id="testimonials-section" className="section">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-extrabold text-white md:text-5xl">
            My Client&apos;s Stories
          </h2>
          <p className="mt-5 max-w-md text-lg text-body/80">
            Empowering people on a new digital journey with my super services.
          </p>
        </div>

        <div className="lg:col-span-7">
          <Swiper
            modules={[Pagination, Autoplay]}
            slidesPerView={1}
            spaceBetween={24}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            className="pb-12"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div className="rounded-3xl border border-white/10 bg-bg-2/60 p-8">
                  <div className="flex items-start justify-between gap-6">
                    <Image
                      src={t.logo}
                      alt=""
                      width={80}
                      height={30}
                      className="h-8 w-auto opacity-80"
                    />
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      width={64}
                      height={64}
                      className="h-16 w-16 rounded-full object-cover ring-2 ring-primary"
                    />
                  </div>
                  <FaQuoteLeft className="mt-6 h-6 w-6 text-primary" />
                  <p className="mt-4 text-lg italic text-body/90">&ldquo;{t.quote}&rdquo;</p>
                  <h4 className="mt-6 text-lg font-bold text-white">{t.name}</h4>
                  <span className="text-sm text-body/70">{t.designation}</span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
