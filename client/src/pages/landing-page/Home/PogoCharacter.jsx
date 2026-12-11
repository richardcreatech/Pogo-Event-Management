import Mascot from "./Mascot";
import CharacterProfileCard from "./CharacterProfileCard";

function PogoCharacter({ character, open, onHover, onToggle }) {
  const { id, name, portrait, layout } = character;
  const cardId = `pogo_card_${id}`;

  return (
    <div
      className={`pogo_char${open ? " is-open" : ""}`}
      style={{
        "--x": layout.x,
        "--rope": layout.rope,
        "--mx": layout.mx,
        "--mrope": layout.mrope,
        "--delay": layout.delay,
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(id)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onHover(null)}
    >
      <div className="pogo_char_swing">
        <span className="pogo_rope" aria-hidden="true" />
        <button
          type="button"
          className="pogo_avatar"
          aria-expanded={open}
          aria-controls={cardId}
          aria-label={`${name}: view profile`}
          onClick={() => onToggle(id)}
          onFocus={(e) => e.currentTarget.matches(":focus-visible") && onHover(id)}
          onBlur={() => onHover(null)}
        >
          <Mascot id={id} src={portrait} />
          <span className="pogo_tag" aria-hidden="true">
            {name}
          </span>
        </button>
      </div>
      <CharacterProfileCard id={cardId} character={character} open={open} />
    </div>
  );
}

export default PogoCharacter;