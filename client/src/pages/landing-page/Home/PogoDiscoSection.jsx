import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DiscoBallAnimation from "./DiscoBallAnimation";
import PogoCharacter from "./PogoCharacter";
import { CHARACTERS, COPY, DISCO_BALL } from "./discoData";
import "./PogoDiscoSection.css";

gsap.registerPlugin(ScrollTrigger);

const WAVE_WIDTH = 1440;
const WAVE_HEIGHT = 160;
const WAVE_STEPS = 72;

function wavePath(base, amp, phase) {
  let d = `M0,${WAVE_HEIGHT} `;
  for (let i = 0; i <= WAVE_STEPS; i++) {
    const x = (i / WAVE_STEPS) * WAVE_WIDTH;
    const t = (i / WAVE_STEPS) * Math.PI * 2;
    const y =
      base +
      amp *
        (0.6 * Math.sin(t + phase) +
          0.3 * Math.sin(t * 2.3 - phase * 1.4 + 1.2) +
          0.1 * Math.sin(t * 3.7 + phase * 0.7));
    d += `L${x.toFixed(1)},${y.toFixed(1)} `;
  }
  return `${d}L${WAVE_WIDTH},${WAVE_HEIGHT} Z`;
}

const STATIC_WAVE = wavePath(82, 16, 2.1);

function Copy({ className, data, headingId }) {
  const [a, em, b] = data.heading;
  return (
    <div className={`disco_copy ${className}`}>
      <span>{data.eyebrow}</span>
      <h2 id={headingId}>
        {a}
        <em>{em}</em>
        {b}
      </h2>
      <p>{data.text}</p>
    </div>
  );
}

function PogoDiscoSection() {
  const rootRef = useRef(null);
  const pendantRef = useRef(null);
  const waveRef = useRef(null);
  const wavePathRef = useRef(null);
  const [rotating, setRotating] = useState(false);
  const [hoverId, setHoverId] = useState(null);
  const [pinnedId, setPinnedId] = useState(null);

  // Scroll entrance: ball drops once, ropes react, then rotation starts.
  useEffect(() => {
    const root = rootRef.current;
    const pendant = pendantRef.current;
    if (!root || !pendant) return undefined;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const chars = root.querySelectorAll(".pogo_char");
      gsap.set(pendant, { yPercent: -130 });
      gsap.set(chars, { autoAlpha: 0, y: -24 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 55%", once: true },
      });
      tl.to(pendant, { yPercent: 0, duration: 1, ease: "power2.in" })
        .addLabel("land")
        .to(pendant, { yPercent: -3.5, duration: 0.2, ease: "power2.out" })
        .to(pendant, { yPercent: 0, duration: 0.45, ease: "bounce.out" })
        .to(chars, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }, 0.3)
        .fromTo(
          chars,
          { rotation: (i) => (i % 2 ? 4 : -4) },
          { rotation: 0, duration: 1.5, ease: "elastic.out(1, 0.35)", stagger: 0.06 },
          "land"
        )
        .call(() => setRotating(true), null, "land+=0.3");

      const wave = { p: 0 };
      gsap.to(wave, {
        p: 1,
        ease: "none",
        onUpdate: () => {
          wavePathRef.current?.setAttribute(
            "d",
            wavePath(124 - 62 * wave.p, 12 + 10 * wave.p, 2.1 - wave.p * 2.4)
          );
        },
        scrollTrigger: {
          trigger: waveRef.current,
          start: "top bottom",
          end: "bottom 40%",
          scrub: 0.8,
        },
      });

      return () => wavePathRef.current?.setAttribute("d", STATIC_WAVE);
    });
    return () => mm.revert();
  }, []);

  // Close on Escape / outside press.
  useEffect(() => {
    if (!pinnedId && !hoverId) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setPinnedId(null);
        setHoverId(null);
      }
    };
    const onDown = (e) => {
      if (!e.target.closest?.(".pogo_char")) setPinnedId(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [pinnedId, hoverId]);

  const handleHover = (id) => {
    setHoverId(id);
    if (id) setPinnedId((p) => (p === id ? p : null));
  };
  const handleToggle = (id) => setPinnedId((p) => (p === id ? null : id));

  return (
    <section id="home_pg_disco" ref={rootRef} aria-labelledby="disco_heading_a">
      <div className="disco_inner">
        <Copy className="disco_copy_tr" data={COPY.topRight} headingId="disco_heading_a" />

        <div className="disco_stage">
          <div className="disco_pendant" ref={pendantRef}>
            <span className="disco_rope" aria-hidden="true" />
            <DiscoBallAnimation config={DISCO_BALL} playing={rotating} />
          </div>

          {CHARACTERS.map((c) => (
            <PogoCharacter
              key={c.id}
              character={c}
              open={hoverId === c.id || pinnedId === c.id}
              onHover={handleHover}
              onToggle={handleToggle}
            />
          ))}
        </div>

        <Copy className="disco_copy_bl" data={COPY.bottomLeft} headingId="disco_heading_b" />
      </div>
      <svg
        ref={waveRef}
        className="disco_wave"
        viewBox={`0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path ref={wavePathRef} d={STATIC_WAVE} />
      </svg>
    </section>
  );
}

export default PogoDiscoSection;