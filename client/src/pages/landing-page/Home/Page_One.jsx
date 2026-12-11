import HeroSection from "./HeroSection";
import IntroSection from "./IntroSection";
import PogoDiscoSection from "./PogoDiscoSection";
import DreamRealitySection from "./DreamRealitySection";
import PogoFoodSection from "./PogoFoodSection";
import PogoMarqueeSection from "./PogoMarqueeSection";

function Page_One() {
  return (
    <section>
      {/* HERO SECTION */}
      <HeroSection />

      <PogoMarqueeSection />

      {/* About / Introduction Section */}
      <IntroSection />

      {/* Disco Character Showcase */}
      <PogoDiscoSection />

      {/* Dream / Reality Reveal */}
      <DreamRealitySection />

      <PogoFoodSection />

      {/* Features Section */}
      <section id="home_pg_features"></section>

      {/* Call to Action Section */}
      <section id="home_pg_cta"></section>

    </section>
  );
}

export default Page_One;
