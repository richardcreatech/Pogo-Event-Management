import Mascot from "./Mascot";

function CharacterProfileCard({ id, character, open }) {
  const { name, label, description, portrait, cardAlign } = character;
  return (
    <aside
      id={id}
      className={`pogo_card pogo_card--${cardAlign}${open ? " is-open" : ""}`}
      role="region"
      aria-label={`${name} profile`}
      aria-hidden={!open}
    >
      <span className="pogo_card_tape" aria-hidden="true" />
      <div className="pogo_card_portrait">
        <Mascot id={character.id} src={portrait} alt={`${name} portrait`} />
      </div>
      <div className="pogo_card_body">
        <p className="pogo_card_label">{label}</p>
        <h3>{name}</h3>
        <p className="pogo_card_text">{description}</p>
      </div>
    </aside>
  );
}

export default CharacterProfileCard;