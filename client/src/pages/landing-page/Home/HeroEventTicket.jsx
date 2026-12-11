import {
  Briefcase,
  Camera,
  Dumbbell,
  Film,
  Gamepad2,
  Heart,
  Mic,
  Music,
  Palette,
  PartyPopper,
  Sparkles,
  Ticket,
  Trophy,
  Users,
  Utensils,
} from "lucide-react";
import "./HeroEventTicket.css";

// Safe lookup: only icons listed here can be rendered.
// Add/remove names so they match the `icon` values in your heroImages.
const ICON_MAP = {
  Briefcase,
  Camera,
  Dumbbell,
  Film,
  Gamepad2,
  Heart,
  Mic,
  Music,
  Palette,
  PartyPopper,
  Sparkles,
  Ticket,
  Trophy,
  Users,
  Utensils,
};

function resolveIcon(icon) {
  // Supports string names ("Music") and direct component references.
  if (icon && typeof icon !== "string") return icon;
  return ICON_MAP[icon] || Ticket;
}

function HeroEventTicket({ icon, label, animationKey }) {
  const Icon = resolveIcon(icon);

  return (
    <div className="hero_ticket">
      <div className="hero_ticket_body">
        <div className="hero_ticket_cover">
          <span className="hero_ticket_swap" key={`icon-${animationKey}`}>
            <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
          </span>
        </div>
        <div className="hero_ticket_info">
          <span className="hero_ticket_kicker">Now featuring</span>
          <span className="hero_ticket_swap hero_ticket_label" key={`label-${animationKey}`}>
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}

export default HeroEventTicket;