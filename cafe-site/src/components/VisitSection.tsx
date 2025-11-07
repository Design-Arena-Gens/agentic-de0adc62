"use client";

import { motion } from "framer-motion";

export default function VisitSection() {
  return (
    <section
      id="visit"
      className="mt-32 overflow-hidden rounded-[2.5rem] border border-white/15 bg-[#140823] px-8 py-16 text-white shadow-[0_50px_160px_-90px_rgba(16,0,40,1)] sm:px-14"
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-white/70">
            visit
          </span>
          <h2 className="text-pretty text-3xl font-semibold sm:text-4xl">
            Drop in for golden hour tastings and live roasting sessions.
          </h2>
          <p className="text-lg text-white/70">
            Every Friday we host sensory flights at dusk, pair them with local
            pastry collaborations, and open the roastery for behind-the-scenes
            tours.
          </p>
          <div className="flex flex-wrap gap-6 text-sm sm:grid sm:grid-cols-2 sm:gap-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.32em] text-white/60">
                Address
              </h3>
              <p className="mt-2 text-base text-white/80">
                214 Aurora Street
                <br />
                Portland, OR 97205
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.32em] text-white/60">
                Hours
              </h3>
              <p className="mt-2 text-base text-white/80">
                Mon–Thu 7a–7p
                <br />
                Fri–Sat 7a–10p
                <br />
                Sun 8a–4p
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-4 text-sm text-white/70">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              Roastery tours Fridays at 5p
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
              Book private tastings
            </span>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-3 shadow-[0_30px_120px_-80px_rgba(255,255,255,0.7)]"
        >
          <div className="absolute inset-10 rounded-full bg-gradient-to-br from-[#ffb36b]/30 via-[#ff80b5]/25 to-transparent blur-3xl" />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.6rem] border border-white/10">
            <iframe
              title="Sunrise Roastery Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-122.689%2C45.519%2C-122.676%2C45.525&amp;layer=mapnik&amp;marker=45.522%2C-122.6825"
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
