export default function Footer() {
  return (
    <footer className="mt-24 rounded-3xl border border-white/10 bg-white/70 px-8 py-10 text-zinc-700 backdrop-blur sm:flex sm:items-center sm:justify-between sm:px-12">
      <div>
        <h3 className="text-lg font-semibold text-[#2c1440]">Sunrise Roastery</h3>
        <p className="mt-2 text-sm text-zinc-500">
          Crafted in Portland • Sustainably sourced • Designed for lingering
        </p>
      </div>
      <div className="mt-6 flex items-center gap-6 text-sm sm:mt-0">
        <a
          href="mailto:hello@sunriseroastery.com"
          className="transition hover:text-[#2c1440]"
        >
          hello@sunriseroastery.com
        </a>
        <a href="https://instagram.com" className="transition hover:text-[#2c1440]">
          Instagram
        </a>
        <a href="https://www.tiktok.com" className="transition hover:text-[#2c1440]">
          TikTok
        </a>
      </div>
    </footer>
  );
}
