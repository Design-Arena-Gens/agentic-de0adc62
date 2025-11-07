"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const CoffeeScene = dynamic(() => import("./CoffeeScene"), { ssr: false });

const stats = [
  { label: "Single-Origin Beans", value: "12+" },
  { label: "Brew Methods", value: "8" },
  { label: "Happy Regulars", value: "2.4k" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#1b0f2b] via-[#2b163d] to-[#120719] px-6 pb-16 pt-20 text-white shadow-[0_40px_120px_-30px_rgba(60,18,92,0.65)] sm:px-12 sm:pt-24 lg:flex lg:items-center lg:px-20">
      <div className="relative z-10 max-w-xl space-y-8">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium tracking-wide backdrop-blur"
        >
          <span className="h-2 w-2 rounded-full bg-[#ffb36b]" />
          Sunrise Roastery • Est. 2014
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.62, ease: "easeOut" }}
          className="text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl"
        >
          Craft coffee, immersive ambiance, and flavors that stay with you.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
          className="text-pretty text-lg text-white/70 sm:text-xl"
        >
          We roast in small batches, pair every cup with seasonal pastries, and
          surround it all with sensory design—soundscapes, lighting, and art—to
          make every visit feel cinematic.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
          className="flex flex-wrap gap-4"
        >
          <a
            className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-[#ffb36b] px-6 py-3 text-base font-semibold text-[#1f102d] shadow-[0_20px_40px_-22px_rgba(255,179,107,0.9)] transition hover:translate-y-0.5 hover:bg-[#ffc48c]"
            href="#menu"
          >
            Explore Menu
          </a>
          <a
            className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white transition hover:border-white hover:bg-white/10"
            href="#visit"
          >
            Visit The Cafe
          </a>
        </motion.div>
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
          className="mt-8 grid grid-cols-3 gap-6 text-sm"
        >
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center shadow-[0_10px_40px_-28px_rgba(255,255,255,0.4)] backdrop-blur"
            >
              <dt className="text-xs uppercase tracking-[0.3em] text-white/55">
                {item.label}
              </dt>
              <dd className="mt-3 text-2xl font-semibold">{item.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
      <div className="relative mt-14 h-[420px] w-full max-w-xl shrink-0 lg:ml-auto lg:mt-0 lg:h-[520px]">
        <div className="absolute inset-0 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-white/10 to-white/5 blur-3xl" />
        <div className="relative h-full w-full rounded-[2rem] border border-white/10 bg-black/40 p-2 shadow-[0_25px_100px_-40px_rgba(0,0,0,1)] backdrop-blur">
          <div className="h-full overflow-hidden rounded-[1.7rem] bg-[#120819]">
            <CoffeeScene />
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0c0415] via-transparent to-transparent" />
    </section>
  );
}
