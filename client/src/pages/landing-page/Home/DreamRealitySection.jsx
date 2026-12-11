import { useCallback, useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RealityScene, DreamScene, SceneDefs } from "./DreamScenes";
import { ARTWORK, COPY, HEAD } from "./dreamData";
import "./DreamRealitySection.css";

gsap.registerPlugin(ScrollTrigger);

const TAU = Math.PI * 2;
const R_MAX = 1250; // large enough that the blob covers the whole 1200x800 scene
const WAVE_WIDTH = 1440;
const WAVE_HEIGHT = 160;
const WAVE_STEPS = 72;
const reducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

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

/** Irregular closed blob (Catmull-Rom -> cubic Bezier). */
function blobPath(cx, cy, R, phase, seed = 0) {
  const N = 10;
  const pts = [];
  for (let k = 0; k < N; k++) {
    const a = (k / N) * TAU + phase * 0.5;
    const rr =
      R *
      (1 +
        0.16 * Math.sin(k * 2.1 + phase * 2.3 + seed) +
        0.09 * Math.sin(k * 3.7 - phase * 1.7 + seed));
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  const f = (n) => n.toFixed(1);
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < N; i++) {
    const p0 = pts[(i - 1 + N) % N];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % N];
    const p3 = pts[(i + 2) % N];
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(
      p2[0] - (p3[0] - p1[0]) / 6
    )},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return `${d}Z`;
}

function SceneLayer({ src, children }) {
  if (!src) return children;
  return (
    <image href={src} x="0" y="0" width="1200" height="800" preserveAspectRatio="xMidYMid slice" />
  );
}

function DreamRealitySection() {
  const rootRef = useRef(null);
  const clipRef = useRef(null);
  const rimRef = useRef(null);
  const rim2Ref = useRef(null);
  const bubblesRef = useRef(null);
  const waveRef = useRef(null);
  const wavePathRef = useRef(null);
  const state = useRef({ r: 0, phase: 0 });
  const clipId = `dream_clip_${useId().replace(/:/g, "")}`;

  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [visible, setVisible] = useState(false);
  const open = hover || pinned;

  // Draw the blob for the current { r, phase }.
  const render = useCallback(() => {
    const { r, phase } = state.current;
    const empty = r < 0.002;
    clipRef.current?.setAttribute(
      "d",
      empty ? "M0,0" : blobPath(HEAD.x, HEAD.y, R_MAX * r, phase)
    );

    const rimOpacity = r < 0.03 ? 0 : r > 0.8 ? Math.max(0, (1 - r) / 0.2) : 1;
    if (rimRef.current) {
      rimRef.current.setAttribute("d", empty ? "M0,0" : blobPath(HEAD.x, HEAD.y, R_MAX * r, phase));
      rimRef.current.style.opacity = rimOpacity;
    }
    if (rim2Ref.current) {
      rim2Ref.current.setAttribute(
        "d",
        empty ? "M0,0" : blobPath(HEAD.x, HEAD.y, R_MAX * r * 1.045 + 6, phase + 1.4, 2)
      );
      rim2Ref.current.style.opacity = rimOpacity;
    }
    if (bubblesRef.current) {
      const b = r > 0 && r < 0.3 ? Math.sin((r / 0.3) * Math.PI) : 0;
      bubblesRef.current.style.opacity = b;
    }
    rootRef.current?.style.setProperty("--dream", r.toFixed(3));
  }, []);

  // Animate towards open / closed.
  useEffect(() => {
    const s = state.current;
    const target = open ? 1 : 0;
    if (reducedMotion()) {
      gsap.killTweensOf(s);
      s.r = target;
      s.phase = target ? 1 : 0;
      render();
      return;
    }
    const tween = gsap.to(s, {
      r: target,
      phase: target ? 2.2 : 0,
      duration: target ? 1.5 : 1.1,
      ease: target ? "power3.inOut" : "power2.inOut",
      overwrite: true,
      onUpdate: render,
    });
    return () => tween.kill();
  }, [open, render]);

  useEffect(() => {
    render();
    const s = state.current;
    return () => gsap.killTweensOf(s);
  }, [render]);

  // Pause ambient CSS animation when off-screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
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

  // Pinned (tap / click / keyboard): release on outside press or Escape.
  useEffect(() => {
    if (!pinned && !hover) return undefined;
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) {
        setPinned(false);
        setHover(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setPinned(false);
        setHover(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pinned, hover]);

  const togglePinned = () => {
    if (pinned) setHover(false);
    setPinned(!pinned);
  };

  return (
    <section
      id="home_pg_dream"
      ref={rootRef}
      className={`${open ? "is-open" : ""}${visible ? " is-visible" : ""}`}
      aria-labelledby="dream_heading"
    >
      <div
        className="dream_stage"
        role="button"
        tabIndex={0}
        aria-pressed={pinned}
        aria-label={COPY.label}
        aria-describedby="dream_instructions"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        onClick={togglePinned}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            togglePinned();
          }
        }}
      >
        <svg
          className="dream_svg"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <SceneDefs />
            <clipPath id={clipId}>
              <path ref={clipRef} d="M0,0" />
            </clipPath>
          </defs>

          <g className="layer_reality">
            <SceneLayer src={ARTWORK.reality}>
              <RealityScene />
            </SceneLayer>
          </g>

          <g className="layer_dream" clipPath={`url(#${clipId})`}>
            <SceneLayer src={ARTWORK.dream}>
              <DreamScene />
            </SceneLayer>
          </g>

          <path ref={rim2Ref} d="M0,0" fill="none" stroke="#ff3d8b" strokeWidth="4" />
          <path ref={rimRef} d="M0,0" fill="none" stroke="#fff" strokeWidth="6" />

          {/* thought-bubble trail leaving the head */}
          <g ref={bubblesRef} style={{ opacity: 0 }} fill="#fff" stroke="#17131f" strokeWidth="3">
            <circle cx={HEAD.x + 64} cy={HEAD.y - 74} r="7" />
            <circle cx={HEAD.x + 92} cy={HEAD.y - 110} r="11" />
            <circle cx={HEAD.x + 132} cy={HEAD.y - 152} r="17" />
          </g>
        </svg>

        <div className="dream_text" aria-hidden="true">
          <h2 className="dream_title dream_title_base">
            {COPY.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h2>
          <h2 className="dream_title dream_title_vivid">
            {COPY.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h2>
        </div>
        <h2 className="dream_sr" id="dream_heading">
          Escape your reality
        </h2>
        <p className="dream_caption" id="dream_instructions">
          {COPY.caption} Hover or focus to reveal the dream. Click or press
          Enter/Space to keep it open.
        </p>
      </div>
      <svg
        ref={waveRef}
        className="dream_wave"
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

export default DreamRealitySection;