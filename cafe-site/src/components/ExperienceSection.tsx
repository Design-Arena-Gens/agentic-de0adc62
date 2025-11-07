"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    title: "Immersive Acoustic Design",
    description:
      "Curated vinyl sets shift through the day, multi-speaker zones keep conversation crisp while the bar stays energetic.",
    accent: "sound",
  },
  {
    title: "Culinary Collaborations",
    description:
      "Weekend pop-ups with pastry chefs, chocolate makers, and kombucha fermenters keep the menu in constant bloom.",
    accent: "taste",
  },
  {
    title: "Sensory Lighting Rituals",
    description:
      "Dynamic lighting flows from sunlit mornings to amber-washed evenings, syncing to the drinks we pour.",
    accent: "light",
  },
];

export default function ExperienceSection() {
  return (
    <section className="relative mt-32 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="space-y-6 rounded-[2.5rem] bg-[#150a23] px-10 py-14 text-white shadow-[0_50px_140px_-70px_rgba(31,8,61,0.85)] ring-1 ring-white/5"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-sm font-semibold uppercase tracking-[0.4em] text-white/70">
          experience
        </span>
        <h2 className="text-pretty text-3xl font-semibold sm:text-4xl">
          Atmosphere engineered to heighten your senses.
        </h2>
        <p className="text-lg text-white/70">
          Sunrise Roastery is a design-led cafe. We believe the journey from
          bean to cup should feel cinematic, so we choreograph every detail—
          aroma, sound, lighting—to help you slow down and savor.
        </p>
      </motion.div>
      <div className="space-y-6">
        {experiences.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              ease: "easeOut",
              delay: index * 0.08,
            }}
            className="group relative overflow-hidden rounded-[2rem] border border-[#ebdcff]/40 bg-white/80 p-8 shadow-[0_40px_120px_-80px_rgba(80,0,110,0.55)] backdrop-blur"
          >
            <div className="absolute -right-20 top-8 h-48 w-48 rounded-full bg-gradient-to-br from-[#ffb36b]/50 via-[#e27dd8]/50 to-transparent blur-2xl transition-opacity duration-500 group-hover:opacity-90" />
            <div className="relative flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-[#2c1440]">
                  {item.title}
                </h3>
                <span className="rounded-full border border-zinc-200/60 bg-white/90 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-zinc-700/70">
                  {item.accent}
                </span>
              </div>
              <p className="text-base text-zinc-600">{item.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
