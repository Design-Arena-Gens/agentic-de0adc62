"use client";

import { motion } from "framer-motion";

const menuItems = [
  {
    title: "Midnight Mocha",
    description:
      "Dark chocolate, hints of bergamot, topped with smoked sea-salt crema.",
    price: "$6.50",
    tags: ["Signature", "Pour-over"],
  },
  {
    title: "Solar Bloom Latte",
    description:
      "Single-origin espresso, oat milk, rosewater, and orange blossom syrup.",
    price: "$5.90",
    tags: ["Seasonal", "Floral"],
  },
  {
    title: "Velvet Cascade",
    description:
      "Nitro-infused cold brew with vanilla bean foam and caramelized rosemary.",
    price: "$6.20",
    tags: ["Nitro", "Chilled"],
  },
  {
    title: "Golden Hour Tonic",
    description:
      "Cascara tonic, espresso shot, kumquat ice, and candied ginger.",
    price: "$5.70",
    tags: ["Sparkling", "Citrus"],
  },
];

export default function MenuSection() {
  return (
    <section
      id="menu"
      className="relative isolate mt-32 space-y-16 overflow-hidden rounded-[2.5rem] bg-white px-6 py-24 shadow-[0_60px_140px_-80px_rgba(25,0,55,0.45)] ring-1 ring-zinc-200/70 sm:px-12 lg:px-20"
    >
      <div className="absolute -top-56 right-20 h-[500px] w-[500px] rounded-full bg-gradient-to-b from-[#ffb36b]/40 via-[#ff8c96]/30 to-transparent blur-3xl" />
      <div className="absolute -bottom-40 left-24 h-[380px] w-[380px] rounded-full bg-gradient-to-t from-[#2f115f]/15 via-[#351a61]/10 to-transparent blur-3xl" />
      <div className="relative space-y-6">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-pretty text-3xl font-semibold text-[#2b163d] sm:text-4xl"
        >
          Curated drinks for every hour of the day.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
          className="max-w-2xl text-lg text-zinc-600"
        >
          We work directly with farmers from Colombia, Ethiopia, and Costa Rica,
          then craft flavor arcs that move from bright sunrise brews to midnight
          slow sippers.
        </motion.p>
      </div>
      <div className="relative grid gap-6 md:grid-cols-2">
        {menuItems.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              ease: "easeOut",
              delay: index * 0.05,
            }}
            className="group relative overflow-hidden rounded-3xl border border-zinc-100/70 bg-white p-8 shadow-[0_30px_80px_-60px_rgba(140,20,80,0.4)] transition hover:-translate-y-1.5 hover:shadow-[0_40px_120px_-70px_rgba(140,20,80,0.55)]"
          >
            <div className="absolute inset-x-8 top-0 h-1 origin-left rounded-full bg-gradient-to-r from-[#ffb36b] via-[#ff929f] to-[#a96bff] transition-transform duration-500 group-hover:scale-x-100 group-hover:brightness-125" />
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold text-[#2c134d]">
                {item.title}
              </h3>
              <span className="rounded-full bg-zinc-900 px-3 py-1 text-sm font-medium text-white">
                {item.price}
              </span>
            </div>
            <p className="mt-4 text-base text-zinc-500">{item.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-700/70">
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-zinc-200 px-3 py-1 tracking-[0.28em]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
