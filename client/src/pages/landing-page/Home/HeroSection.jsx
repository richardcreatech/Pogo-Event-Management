import { useEffect, useState } from "react";
import heroImages from "../../../data/images";
import HeroEventTicket from "./HeroEventTicket"; // ← added

function HeroSection() {
  const [activeImage, setActiveImage] = useState(0);
  const [previousImage, setPreviousImage] = useState(null);

  // ... existing useEffect untouched ...

  const activeEvent = heroImages[activeImage]; // ← added

  return (
    <section id="home_pg_hero">
      {/* ... slideshow, overlay, hero_content untouched ... */}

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