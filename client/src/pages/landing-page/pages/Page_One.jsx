import IntroSection from "./IntroSection";

function Page_One() {
  return (
    <section>
      {/* HERO SECTION */}
      <section id="home_pg_hero">
        <div className="hero_content">
          {/* Discover a world of */}
          <span className="go_outside">Go Outside Today</span>
            <h1>
              Discover a world of
             <br /> <span className="highlighted"> unforgettable </span>
              experiences.
            </h1>
        

          <p>
            Find exciting events, connect with amazing people, and create
            memories worth talking about.
          </p>

          <button className="hero_btn">Join the Waitlist</button>
        </div>
      </section>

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