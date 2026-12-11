import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { CafeAtmosphereSection } from "@/components/site/CafeAtmosphereSection";
import { SignaturesSection } from "@/components/site/SignaturesSection";
import { MatchaFilmSection } from "@/components/site/MatchaFilmSection";
import { MenuSection } from "@/components/site/MenuSection";
import { ReviewsSection } from "@/components/site/ReviewsSection";
import { VisitSection } from "@/components/site/VisitSection";
import { ReserveSection } from "@/components/site/ReserveSection";
import { FloatingActions } from "@/components/site/FloatingActions";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Coffee + Design Rabbit Hole — Specialty Coffee & Tea in Las Piñas" },
      {
        name: "description",
        content:
          "Coffee + Design Rabbit Hole is a specialty coffee and tea shop in BF Resort Village, Las Piñas — ceremonial Uji matcha, Davao cacao, Japanese kissaten-style fusion dishes. See the menu, hours, directions and reviews.",
      },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Coffee + Design Rabbit Hole — Specialty Coffee & Tea in Las Piñas" },
      {
        property: "og:description",
        content:
          "Ceremonial Uji matcha, single-origin Davao cacao and kissaten-style fusion dishes in BF Resort Village, Las Piñas. Menu, hours, directions and reservations.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Coffee + Design Rabbit Hole — Specialty Coffee & Tea in Las Piñas" },
      {
        name: "twitter:description",
        content:
          "Ceremonial Uji matcha, single-origin Davao cacao and kissaten-style fusion dishes in BF Resort Village, Las Piñas. Menu, hours, directions and reservations.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background pb-16 text-foreground md:pb-0">
      <Header />
      <main>
        <Hero />
        <CafeAtmosphereSection />
        <SignaturesSection />
        <MatchaFilmSection />
        <MenuSection />
        <ReviewsSection />
        <VisitSection />
        <ReserveSection />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
