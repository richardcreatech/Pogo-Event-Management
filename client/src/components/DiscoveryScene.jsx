import { Link } from "react-router-dom";

export default function DiscoveryScene() {
  return (
    <div className="adv__disc">
      <div className="disc__stars" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <i
            key={index}
            style={{
              "--x": `${(index * 37) % 96}%`,
              "--y": `${12 + ((index * 29) % 64)}%`,
              "--delay": `${(index % 7) * 0.31}s`,
              "--size": `${3 + (index % 3)}px`,
            }}
          />
        ))}
      </div>
      <div className="disc__copy">
        <h2>Discover a New Event Today</h2>
        <p>Your next favorite experience is just around the corner.</p>
        <Link className="btn" to="/events">
          Explore Events
        </Link>
      </div>
      <div className="disc__sun" />
      <div className="disc__hills disc__hills--far" />
      <div className="disc__hills" />
      <div className="disc__road" />
      <div className="car" aria-hidden="true">
        <div className="car__body">
          <i className="car__light" />
        </div>
        <i className="car__wheel car__wheel--l" />
        <i className="car__wheel car__wheel--r" />
      </div>
    </div>
  );
}
