/* ------------------------------------------------------------------ *
 * EDIT ME: assets + copy for the Dream Reality section.               *
 * Both scenes share ONE 1200x800 coordinate space and the SAME head    *
 * position, so the person lines up between reality and dream.          *
 * ------------------------------------------------------------------ */

/**
 * Artwork slots. Leave null to use the built-in PLACEHOLDER illustrations
 * (hand-built SVG). To use real art, export each scene at 3:2 (1200x800 or
 * larger), keep the character's head centred on HEAD below in both files,
 * and set the URLs.
 */
export const ARTWORK = {
  reality: null, // e.g. "/media/dream/bedroom.png"
  dream: null, // e.g. "/media/dream/party.png"
};

/** Where the dream bubble grows from (in 1200x800 scene units). */
export const HEAD = { x: 430, y: 430 };

export const COPY = {
  lines: ["Escape", "your", "reality"],
  caption: "Some places only open when the music is on.",
  label:
    "Bedroom scene: a person lies in bed wearing an eye patch and headphones, tears on their cheek. Activate to reveal the party they are dreaming of.",
};