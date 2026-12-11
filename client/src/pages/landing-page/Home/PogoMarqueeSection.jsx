import "./PogoMarqueeSection.css";

const WORDS_PER_TRACK = 5;

function MarqueeTrack({ duplicate = false }) {
  return (
    <div
      className={`pogo-marquee__group${duplicate ? " pogo-marquee__group--duplicate" : ""}`}
    >
      {Array.from({ length: WORDS_PER_TRACK }, (_, index) => (
        <span className="pogo-marquee__item" key={index}>
          <span>POGO</span>
          <span className="pogo-marquee__separator" />
        </span>
      ))}
    </div>
  );
}

function PogoMarqueeSection() {
  return (
    <section className="pogo-marquee" aria-label="Pogo brand marquee">
      <div className="pogo-marquee__track" aria-hidden="true">
        <MarqueeTrack />
        <MarqueeTrack duplicate />
      </div>
    </section>
  );
}

export default PogoMarqueeSection;
