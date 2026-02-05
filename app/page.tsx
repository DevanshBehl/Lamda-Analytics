import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/landing/hero";
import { RouteDemo } from "@/components/landing/route-demo";
import { Features } from "@/components/landing/features";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <RouteDemo />
      <Features />
      <Footer />
    </main>
  );
}
