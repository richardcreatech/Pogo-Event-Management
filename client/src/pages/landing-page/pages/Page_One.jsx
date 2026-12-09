import HeroSection from "./HeroSection";
import IntroSection from "./IntroSection";

function Page_One() {
  return (
    <section>
      {/* HERO SECTION */}
      <HeroSection />

      {/* About / Introduction Section */}
      <IntroSection />

      {/* Events Preview Section */}
      <section id="home_pg_events"></section>

      {/* Features Section */}
      <section id="home_pg_features"></section>

      {/* Call to Action Section */}
      <section id="home_pg_cta"></section>
    </section>
  );
}

export default Page_One;