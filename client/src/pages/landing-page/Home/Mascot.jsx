/* PLACEHOLDER mascot art. Replace by setting `portrait` in discoData.js. */
const INK = "#17131f";

const FACES = {
  tobi: (
    <>
      <path d="M26 30 l5 -16 l9 12 l9 -18 l9 16 l9 -12 l5 18z" fill="#083d77" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="50" cy="58" r="34" fill="#009ffd" stroke={INK} strokeWidth="3.5" />
      <circle cx="38" cy="52" r="8" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <circle cx="62" cy="52" r="8" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <circle cx="40" cy="53" r="3.2" fill={INK} />
      <circle cx="60" cy="53" r="3.2" fill={INK} />
      <path d="M33 68 Q50 88 67 68 Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="27" cy="66" r="4" fill="#eaf6ff" opacity=".7" />
      <circle cx="73" cy="66" r="4" fill="#eaf6ff" opacity=".7" />
    </>
  ),
  makinde: (
    <>
      <rect x="16" y="32" width="68" height="60" rx="26" fill="#083d77" stroke={INK} strokeWidth="3.5" />
      <path d="M16 46 Q18 12 50 12 Q82 12 84 46 Z" fill="#009ffd" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="11" y="42" width="78" height="11" rx="5.5" fill="#eaf6ff" stroke={INK} strokeWidth="3" />
      <circle cx="50" cy="10" r="6" fill="#eaf6ff" stroke={INK} strokeWidth="3" />
      <circle cx="36" cy="68" r="10" fill="rgba(234,246,255,.18)" stroke="#eaf6ff" strokeWidth="3" />
      <circle cx="64" cy="68" r="10" fill="rgba(234,246,255,.18)" stroke="#eaf6ff" strokeWidth="3" />
      <path d="M46 68 h8" stroke="#eaf6ff" strokeWidth="3" />
      <circle cx="36" cy="68" r="3" fill="#fff" />
      <circle cx="64" cy="68" r="3" fill="#fff" />
      <path d="M40 84 Q50 90 60 84" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  shalewa: (
    <>
      <circle cx="22" cy="34" r="15" fill={INK} />
      <circle cx="78" cy="34" r="15" fill={INK} />
      <circle cx="50" cy="20" r="14" fill={INK} />
      <circle cx="50" cy="60" r="32" fill="#ffc857" stroke={INK} strokeWidth="3.5" />
      <path id="hg" d="M36 70 C25 62 23 53 29 50 C33 48 36 51 36 53 C36 51 39 48 43 50 C49 53 47 62 36 70Z" fill="#009ffd" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M36 70 C25 62 23 53 29 50 C33 48 36 51 36 53 C36 51 39 48 43 50 C49 53 47 62 36 70Z" transform="translate(28 0)" fill="#009ffd" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M45 56 h10" stroke={INK} strokeWidth="3" />
      <path d="M38 80 Q50 90 62 80" stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx="17" cy="68" r="4.5" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <circle cx="83" cy="68" r="4.5" fill="#fff" stroke={INK} strokeWidth="2.5" />
    </>
  ),
};

export default function Mascot({ id, src, alt = "" }) {
  if (src) return <img src={src} alt={alt} draggable="false" />;
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {FACES[id]}
    </svg>
  );
}