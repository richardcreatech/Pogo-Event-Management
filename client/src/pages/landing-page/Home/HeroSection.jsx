import { useEffect, useState } from "react";
import heroImages from "../../../data/images";
import HeroEventTicket from "./HeroEventTicket";
import "./HeroSection.css";

function HeroSection() {
  const [activeImage, setActiveImage] = useState(0);
  const [previousImage, setPreviousImage] = useState(null);

  // ... existing useEffect untouched ...
    useEffect(() => {
    heroImages.forEach(({ src }) => {
      const image = new Image();
      image.src = src;
    });

    if (
      heroImages.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveImage((current) => {
        setPreviousImage(current);
        return (current + 1) % heroImages.length;
      });
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, []);

  const activeEvent = heroImages[activeImage]; // ← added

  return (
    <section id="home_pg_hero">
      {/* ... slideshow, overlay, hero_content untouched ... */}
        <div className="hero_slideshow" aria-hidden="true">
        {heroImages.map((image, index) => (
          <div
            className={[
              "hero_slide",
              index === activeImage ? "is-active" : "",
              index === previousImage ? "is-exiting" : "",
            ].filter(Boolean).join(" ")}
            key={image.src}
          >
            <img
              src={image.src}
              alt=""
              draggable="false"
              style={{ objectPosition: image.position || "50% 50%" }}
            />
          </div>
        ))}
      </div>
      <div className="hero_light_overlay" aria-hidden="true" />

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

      {/* ← added, as the last child of the section */}
      {activeEvent && (
        <HeroEventTicket
          icon={activeEvent.icon}
          label={activeEvent.eventType.toUpperCase()}
          animationKey={activeImage}
        />
      )}
    </section>
  );
}

export default HeroSection;