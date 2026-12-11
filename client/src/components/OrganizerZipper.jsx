import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  [
    "Dream it",
    "Every great event starts with an idea.",
    "A rooftop jam, a bake-off, a book swap. Pogo helps you turn the spark into an experience people want to attend.",
  ],
  [
    "Create it",
    "Bring your event to life.",
    "Add a title, description, location and date. Set up ticket options and give it a look of its own.",
  ],
  [
    "Share it",
    "Let the world know.",
    "Share your event link anywhere and let Pogo put it in front of people looking for something to do.",
  ],
  [
    "Manage it",
    "You’re in control.",
    "Track ticket sales as they happen and keep every attendee’s details in one place.",
  ],
  [
    "Experience it",
    "Watch your idea become a moment.",
    "Doors open, people arrive, and the thing you imagined is suddenly real.",
  ],
];
const D = 18; // how far the V's shoulders trail the slider (%)

function OrganizerStep({ i, tag, title, text }) {
  return (
    <article className="oz__step">
      <small>{tag}</small>
      <h2>{title}</h2>
      <p>{text}</p>
      <div className={`glyph glyph--${i}`} aria-hidden="true">
        {i === 4 && [...Array(5)].map((_, k) => <i key={k} />)}
      </div>
    </article>
  );
}

function OrganizerFinalReveal() {
  return (
    <aside className="oz__final">
      <h2>What are you waiting for?</h2>
      <p>Your next unforgettable event starts with Pogo.</p>
      <Link className="btn" to="/create-event">
        Create Your Event
      </Link>
    </aside>
  );
}

export default function OrganizerZipper() {
  const root = useRef(null);
  const [still] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useLayoutEffect(() => {
    if (still) return;
    const el = root.current,
      s = { p: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
      tl.to(
        s,
        {
          p: 1,
          duration: 8.2,
          onUpdate: () => {
            const p = s.p * (100 + D);
            el.style.setProperty("--p", p + "%");
            el.style.setProperty("--q", Math.max(0, p - D) + "%");
          },
        },
        0,
      ).to(".oz__hint", { autoAlpha: 0, duration: 0.6 }, 0.5);
      gsap.utils.toArray(".oz__step").forEach((n, i) => {
        const t = 2.2 + i;
        tl.fromTo(
          n,
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, duration: 0.4 },
          t,
        ).to(n, { autoAlpha: 0, y: -40, duration: 0.3 }, t + 0.65);
      });
      tl.fromTo(
        ".oz__final",
        { autoAlpha: 0, scale: 0.5, rotate: -8 },
        {
          autoAlpha: 1,
          scale: 1,
          rotate: -2,
          duration: 0.6,
          ease: "back.out(2)",
        },
        7.5,
      );
    }, el);
    return () => {
      ctx.revert();
      el.style.removeProperty("--p");
      el.style.removeProperty("--q");
    };
  }, [still]);

  return (
    <section className={`oz${still ? " is-static" : ""}`} ref={root}>
      <div className="oz__stage">
        <div className="oz__hint">
          Open up your event<span>scroll to unzip</span>
        </div>
        <div className="oz__teeth" aria-hidden="true" />
        <div className="oz__gap">
          {STEPS.map(([tag, title, text], i) => (
            <OrganizerStep
              key={tag}
              i={i}
              tag={tag}
              title={title}
              text={text}
            />
          ))}
          <OrganizerFinalReveal />
        </div>
        <div className="oz__slider" aria-hidden="true" />
      </div>
    </section>
  );
}
