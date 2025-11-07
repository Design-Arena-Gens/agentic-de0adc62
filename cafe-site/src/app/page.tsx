import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import ExperienceSection from "@/components/ExperienceSection";
import VisitSection from "@/components/VisitSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#f9f4ff] pb-24">
      <div className="absolute inset-x-0 top-[-240px] flex justify-center blur-[180px]">
        <div className="h-[480px] w-[480px] rounded-full bg-gradient-to-b from-[#ffb36b]/40 via-[#ff80b5]/40 to-transparent" />
      </div>
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pt-24 sm:px-10 lg:px-16">
        <Hero />
        <MenuSection />
        <ExperienceSection />
        <VisitSection />
      </main>
      <div className="relative mx-auto mt-24 w-full max-w-5xl px-6 sm:px-10 lg:px-16">
        <Footer />
      </div>
    </div>
  );
}
