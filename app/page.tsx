import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/landing/hero";
import { FeaturesCards } from "@/components/landing/features-cards";
import { CTASection } from "@/components/landing/cta-section";
import { TeamSection } from "@/components/landing/team-section";
import { RevealSection } from "@/components/landing/reveal-section";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <FeaturesCards />
      <CTASection />
      <TeamSection />
      <RevealSection />
      <Footer />
    </main>
  );
}
