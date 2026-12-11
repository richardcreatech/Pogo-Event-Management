import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./PogoFoodSection.css";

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

function FoodIllustration({ isOpen }) {
  return (
    <svg
      className={`food_illustration ${isOpen ? "is-open" : ""}`}
      viewBox="0 0 560 470"
      role="img"
      aria-label={
        isOpen
          ? "An open illustrated takeaway bowl filled with jollof rice and small chops"
          : "A closed illustrated takeaway bowl"
      }
    >
      <defs>
        <clipPath id="pogo-bowl-inside">
          <path d="M105 235 Q280 285 455 235 L418 365 Q280 405 142 365 Z" />
        </clipPath>
      </defs>

      {/* Decorative motion marks */}
      <g
        className="food_sparkles"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      >
        <path d="M75 175 l-17 -12 M83 145 l-2 -20 M475 175 l18 -13 M480 145 l5 -20" />
        <path d="M95 390 l-15 8 M465 390 l15 8" />
      </g>

      {/* Steam */}
      <g
        className="food_steam"
        fill="none"
        stroke="#F5C9A8"
        strokeWidth="6"
        strokeLinecap="round"
      >
        <path d="M205 185 C180 160 225 145 204 115" />
        <path d="M278 175 C253 148 300 130 278 98" />
        <path d="M350 185 C325 160 370 145 350 115" />
      </g>

      {/* Food emerging from the bowl */}
      <g className="food_contents">
        <g className="food_rice">
          <path
            d="M125 245 Q150 190 205 207 Q250 165 290 202 Q335 170 370 207 Q420 192 440 245 Q280 292 125 245Z"
            fill="#E98A32"
            stroke="#542D28"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path
            d="M160 231 q12 -18 25 -2 M205 220 q12 -17 25 -1 M255 226 q12 -20 25 -1 M310 215 q12 -17 24 -1 M365 231 q12 -18 24 -2"
            fill="none"
            stroke="#FFD16A"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="185" cy="242" r="6" fill="#6B3426" />
          <circle cx="285" cy="238" r="6" fill="#6B3426" />
          <circle cx="385" cy="244" r="6" fill="#6B3426" />
          <path
            d="M230 205 l12 -13 M333 205 l12 -13"
            stroke="#4E8A49"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>

        {/* Small chops */}
        <g
          className="food_chops"
          stroke="#653A2B"
          strokeWidth="7"
          strokeLinejoin="round"
        >
          <path
            d="M145 190 Q128 166 151 150 Q175 137 193 159 Q203 182 179 197Z"
            fill="#E8B56D"
          />
          <path
            d="M365 174 Q356 148 381 135 Q409 128 420 153 Q425 178 400 190Z"
            fill="#C98248"
          />
          <path
            d="M250 165 Q240 143 263 128 Q286 119 300 143 Q306 166 283 177Z"
            fill="#F0C77E"
          />
          <path
            d="M157 164 q13 -12 24 1 M378 151 q13 -12 24 1 M260 145 q13 -12 24 1"
            fill="none"
            stroke="#FFE0A0"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        {/* Sauce droplets */}
        <g
          className="food_droplets"
          fill="#E85D35"
          stroke="#743628"
          strokeWidth="4"
        >
          <path d="M105 208 Q91 228 105 238 Q120 228 105 208Z" />
          <path d="M445 205 Q431 225 445 235 Q460 225 445 205Z" />
          <path d="M315 112 Q304 128 315 136 Q327 128 315 112Z" />
        </g>
      </g>

      {/* Bowl body */}
      <g className="food_bowl_body">
        <path
          d="M105 235 Q280 285 455 235 L418 365 Q280 418 142 365Z"
          fill="#F1E6D6"
          stroke="#29202B"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <path
          d="M130 270 Q280 310 430 270 L407 350 Q280 393 153 350Z"
          fill="#E7D3BD"
          opacity=".7"
        />
        <path
          d="M175 315 Q280 345 385 315"
          fill="none"
          stroke="#C77DFF"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M205 365 Q280 385 355 365"
          fill="none"
          stroke="#29202B"
          strokeWidth="6"
          strokeLinecap="round"
          opacity=".25"
        />
        <path
          d="M105 235 Q280 285 455 235"
          fill="none"
          stroke="#29202B"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <text
          x="280"
          y="330"
          textAnchor="middle"
          fill="#542D66"
          fontSize="22"
          fontWeight="bold"
          letterSpacing="3"
        >
          POGO
        </text>
      </g>

      {/* Lid: separate animated layer */}
      <g className="food_lid">
        <path
          d="M88 222 Q280 158 472 222 L448 252 Q280 294 112 252Z"
          fill="#C77DFF"
          stroke="#29202B"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <path
          d="M118 222 Q280 176 442 222"
          fill="none"
          stroke="#F0D9FF"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M240 194 Q280 178 320 194"
          fill="none"
          stroke="#542D66"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M255 183 Q280 164 305 183 Q302 202 280 204 Q258 202 255 183Z"
          fill="#F1E6D6"
          stroke="#29202B"
          strokeWidth="7"
        />
      </g>

      {/* Little movement marks appear after opening */}
      <g
        className="food_pop_marks"
        fill="none"
        stroke="#F3B64B"
        strokeWidth="7"
        strokeLinecap="round"
      >
        <path d="M95 125 l-18 -16 M115 95 l-5 -23 M450 125 l18 -16 M430 95 l5 -23" />
      </g>
    </svg>
  );
}

function PogoFoodSection() {
  const waveRef = useRef(null);
  const wavePathRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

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

  return (
    <section id="home_pg_food" className={isOpen ? "is-open" : ""}>
      <div className="food_inner">
        <div className="food_art">
          <button
            type="button"
            className="food_bowl_button"
            aria-label={isOpen ? "Close the food bowl" : "Open the food bowl"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
          >
            <FoodIllustration isOpen={isOpen} />
            <span className="food_interaction_hint">
              {isOpen ? "CLOSE IT" : "TAP TO OPEN"}
            </span>
          </button>
        </div>

        <div className="food_copy">
          <span className="food_eyebrow">A LITTLE SOMETHING FOR YOU</span>
          <h2>
            Grab a bite
            <br />
            while the <em>party</em>
            <br />
            goes on.
          </h2>
          <p>
            No party is complete on an empty stomach. Pop the lid, grab a little
            something, and get back to the fun.
          </p>
          <button
            type="button"
            className="food_text_action"
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? "Put the lid back" : "What's inside?"}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
      <svg
        ref={waveRef}
        className="food_wave"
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

export default PogoFoodSection;
