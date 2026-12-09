function HeroSection() {
  return (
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
          Find exciting events, connect with amazing people, and create memories
          worth talking about.
        </p>

        <button className="hero_btn">Join the Waitlist</button>
      </div>
    </section>
  );
}

export default HeroSection;
