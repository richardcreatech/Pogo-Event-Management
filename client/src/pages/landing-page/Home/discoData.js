/* ------------------------------------------------------------------ *
 * EDIT ME: all replaceable content for the disco section lives here.  *
 * ------------------------------------------------------------------ */

/**
 * Disco ball sprite sheet.
 * - Leave `src` null to use the built-in PLACEHOLDER frames (48 individually
 *   drawn frames generated at runtime: real frame-by-frame, not a CSS spin).
 * - To use real artwork, export a transparent PNG/WebP sprite sheet (frames
 *   read left-to-right, top-to-bottom, one full seamless revolution) and set
 *   `src`, `frameCount`, `columns`, `frameWidth`, `frameHeight` to match.
 */
export const DISCO_BALL = {
  src: null, // e.g. "/media/disco-ball-sheet.png"
  frameCount: 48,
  columns: 8,
  frameWidth: 384,
  frameHeight: 384,
  fps: 14,
  staticFrame: 6, // frame shown before the entrance / with reduced motion
};

/**
 * Characters. `portrait` is an optional image URL; with null, the built-in
 * placeholder mascot is used. Layout values are CSS lengths:
 *   x / rope           -> desktop + tablet
 *   mx / mrope         -> mobile (<= 820px)
 */
export const CHARACTERS = [
  {
    id: "tobi",
    name: "Tobi",
    label: "Placeholder label",
    description: "Placeholder: a short line about Tobi goes here.",
    portrait: null,
    cardAlign: "start",
    layout: { x: "13%", rope: "170px", mx: "17%", mrope: "300px", delay: "0s" },
  },
  {
    id: "makinde",
    name: "Makinde",
    label: "Placeholder label",
    description: "Placeholder: a short line about Makinde goes here.",
    portrait: null,
    cardAlign: "end",
    layout: { x: "84%", rope: "360px", mx: "83%", mrope: "340px", delay: "-1.4s" },
  },
  {
    id: "shalewa",
    name: "Shalewa",
    label: "Placeholder label",
    description: "Placeholder: a short line about Shalewa goes here.",
    portrait: null,
    cardAlign: "start",
    layout: { x: "29%", rope: "430px", mx: "38%", mrope: "450px", delay: "-2.7s" },
  },
];

export const COPY = {
  topRight: {
    eyebrow: "Meet the crew",
    heading: ["Three friends, one ", "glittering", " night."],
    text: "Placeholder caption: a line or two about the people you keep running into after dark.",
  },
  bottomLeft: {
    eyebrow: "Pull a string",
    heading: ["Come say ", "hello", "."],
    text: "Placeholder caption: tap a face to find out who is hanging around the ball.",
  },
};