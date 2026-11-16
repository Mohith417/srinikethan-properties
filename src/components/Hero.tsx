"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

const MAPS_URL =
  "https://www.google.com/maps/place/13%C2%B014'44.8%22N+77%C2%B035'27.6%22E/@13.2457767,77.5884168,848m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d13.2457767!4d77.5909917?hl=en&entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-24 md:min-h-[700px]">
      <div className="mx-auto grid h-full max-w-[1500px] grid-cols-1 px-6 md:grid-cols-12 md:px-10">
        <div className="relative isolate flex flex-col justify-center gap-5 py-6 md:col-span-7 md:py-8">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[440px] w-[540px] -translate-x-1/2 rounded-full bg-gold/[0.08] blur-[110px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="flex justify-center"
          >
            <Image
              src="/brand/logo-transparent.png"
              alt="Srinikethan Properties — Invest, Own, Grow"
              width={1200}
              height={600}
              priority
              className="h-auto w-[220px] md:w-[250px]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="relative z-20"
          >
            <p className="text-center text-[0.72rem] font-medium uppercase tracking-[0.34em] text-gold-soft md:text-[0.8rem]">
              Devanahalli · North Bengaluru
            </p>
            <h1 className="mt-3 text-center font-serif font-light uppercase leading-[0.95] text-ivory text-[3.75rem] md:text-[5.5rem] tracking-[0.01em]">
              3 <span className="text-gold-soft">Acres</span>
            </h1>
            <div className="mt-4 flex items-center justify-center gap-4">
              <span className="hidden h-px w-12 bg-gradient-to-r from-transparent to-gold/50 sm:block" aria-hidden />
              <p className="text-[0.65rem] uppercase tracking-[0.32em] text-ivory/80 sm:text-[0.7rem] sm:tracking-[0.4em]">
                Invest • Own • Grow
              </p>
              <span className="hidden h-px w-12 bg-gradient-to-l from-transparent to-gold/50 sm:block" aria-hidden />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hairline mx-auto grid w-full max-w-md grid-cols-1 border bg-coal/40 sm:grid-cols-2"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-4 sm:block sm:px-5 sm:py-5">
              <p className="text-[0.6rem] uppercase tracking-[0.26em] text-mist">
                Price
              </p>
              <p className="flex items-baseline gap-1.5 sm:mt-3">
                <span className="font-serif text-4xl font-light text-gold">
                  ₹8 Cr
                </span>
                <span className="font-serif text-xl font-light text-gold-soft">
                  / acre
                </span>
              </p>
            </div>
            <div className="hairline flex items-center justify-between gap-3 border-t px-4 py-4 sm:block sm:border-l sm:border-t-0 sm:px-5 sm:py-5 sm:text-right">
              <p className="text-[0.6rem] uppercase tracking-[0.26em] text-mist">
                Total
              </p>
              <p className="flex items-baseline gap-1.5 sm:mt-3 sm:justify-end">
                <span className="font-serif text-4xl font-light text-ivory">
                  ₹24 Cr
                </span>
                <span className="font-serif text-xl font-light text-mist">
                  / 3 acres
                </span>
              </p>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.45 }}
            className="mx-auto max-w-md text-center text-xs leading-relaxed text-mist"
          >
            In the airport corridor — with the airport, three universities, the
            district headquarters and an industrial campus within a short drive.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#summary"
              className="bg-gold px-7 py-3 text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-obsidian transition hover:bg-gold-soft"
            >
              Read the summary
            </a>
          </motion.div>
        </div>

        <div className="hairline flex flex-col gap-6 pb-8 md:col-span-5 md:border-l md:pb-8 md:pl-10 md:pt-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative min-h-[320px] flex-1"
          >
            <div className="absolute inset-0 overflow-hidden border hairline">
              <Image
                src="/concept/concept-villas-aerial.webp"
                alt="Illustrative concept render of villas and a shared green on a three-acre holding"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/30" />
            </div>

            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/25" aria-hidden />
            <span className="pointer-events-none absolute left-3 top-3 h-7 w-7 border-l border-t border-gold/60" aria-hidden />
            <span className="pointer-events-none absolute bottom-3 right-3 h-7 w-7 border-b border-r border-gold/60" aria-hidden />

            <div className="pointer-events-none absolute left-5 top-5">
              <span className="bg-obsidian/75 px-3 py-1.5 text-[0.5rem] uppercase tracking-[0.32em] text-gold backdrop-blur-sm">
                Illustrative concept
              </span>
            </div>

            <p className="pointer-events-none absolute bottom-6 left-5 text-[0.55rem] uppercase tracking-[0.24em] text-ivory/85 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
              3 acres · what it could become
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hairline border bg-coal/50 p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.55rem] uppercase tracking-[0.35em] text-gold">
                  Find the land
                </p>
                <p className="mt-2 font-serif text-xl text-ivory">
                  Devanahalli, Karnataka
                </p>
                <p className="mt-1 text-[0.6rem] tracking-[0.12em] text-mist">
                  13.2458° N · 77.5910° E
                </p>
              </div>
              <MapPin size={18} className="mt-1 shrink-0 text-gold" />
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center justify-center gap-2 bg-gold px-5 py-3 text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-obsidian transition hover:bg-gold-soft"
            >
              Open in Google Maps <ArrowUpRight size={14} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
