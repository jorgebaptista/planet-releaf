import Image from "next/image";
import Link from "next/link";
import StatsSection from "@/components/home/StatsSection";
import AboutSection from "@/components/home/AboutSection";
import CarbonCreditPackagesSection from "@/components/home/CarbonCreditPackagesSection";
import WhyPlanetReLeafSection from "@/components/home/WhyPlanetReLeafSection";
import InteractiveMapPreviewWrapper from "@/components/home/InteractiveMapPreviewWrapper";
import PartnerTestimonialsSection from "@/components/home/PartnerTestimonialsSection";
import FinalCTA from "@/components/home/FinalCTA";
import NavBar from "@/components/layout/NavBar";

export default function Home() {
  return (
    <div id="hero" className="flex flex-col min-h-screen bg-gradient-to-b from-green-100 to-green-300">
      {/* Navbar */}
      <NavBar />

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center text-center p-8">
        <Image
          src="/planet-releaf-logo.svg"
          alt="Planet ReLeaf Logo"
          width={180}
          height={180}
          priority
        />

        <h1 className="text-5xl max-sm:text-[min(10vw,3rem)] max-sm:leading-tight font-extrabold mt-6 text-green-800">
          Planet ReLeaf
        </h1>

        <p className="text-lg text-green-700 mt-3 max-w-md">
          A reflorestar o planeta, uma árvore de cada vez.
        </p>

        <Link href="/dashboard/map" className="mt-8 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg shadow">
          Simular uma missão →
        </Link>
        <p className="mt-3 text-sm text-green-800">Demonstração com dados fictícios. Não é necessário criar conta.</p>
      </main>

      <StatsSection />
      <CarbonCreditPackagesSection id="pacotes" />
      <InteractiveMapPreviewWrapper />
      <AboutSection id="about" />
      <WhyPlanetReLeafSection />
      <PartnerTestimonialsSection />
      <FinalCTA id="contacto" />


      {/* Footer */}
      <footer className="text-center py-4 text-green-800 text-sm">
        © {new Date().getFullYear()} Planet ReLeaf — Todos os direitos reservados.
      </footer>
    </div>
  );
}
