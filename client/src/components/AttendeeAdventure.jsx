import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AdventureCharacter from "./AdventureCharacter";
import TicketDiscovery from "./TicketDiscovery";
import MagicalDoor from "./MagicalDoor";
import DiscoveryScene from "./DiscoveryScene";
gsap.registerPlugin(ScrollTrigger);

const VARS = {
  "--wake": 0,
  "--walk": 0,
  "--found": 0,
  "--door": 0,
  "--enter": 0,
  "--flash": 0,
  "--s1": 1,
  "--s2": 0,
};

export default function AttendeeAdventure() {
  const root = useRef(null);
  const [still] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useLayoutEffect(() => {
    if (still) return;
    const el = root.current;
    const ctx = gsap.context(() => {
      gsap.set(el, VARS);
      const to = (o, d, at) => tl.to(el, { ...o, duration: d }, at);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
      to({ "--wake": 1 }, 2, 0); // Scene 1: wakes up
      to({ "--s1": 0 }, 0.4, 1.8);
      to({ "--s2": 1 }, 0.4, 2.2); // Scene 2: headline + search
      to({ "--walk": 0.5 }, 1.4, 2);
      to({ "--found": 1 }, 0.6, 3.4); // ticket discovered
      to({ "--walk": 1 }, 1.6, 4); // Scene 3: toward the door
      to({ "--s2": 0 }, 0.4, 4.4);
      to({ "--door": 1 }, 1, 5.6); // ticket activates door
      to({ "--enter": 1 }, 0.6, 6.4);
      to({ "--flash": 1 }, 0.4, 6.6);
      tl.to(".adv__disc", { autoAlpha: 1, duration: 0.35 }, 7); // Scene 4
      to({ "--flash": 0 }, 0.6, 7.1);
    }, el);
    return () => ctx.revert();
  }, [still]);

  return (
    <section className={`adv${still ? " is-static" : ""}`} ref={root}>
      <div className="adv__stage">
        <div className="adv__moon" />
        <div className="adv__stars" />
        <div className="adv__world">
          <div className="adv__ground" />
          <TicketDiscovery />
          <MagicalDoor />
        </div>
        <AdventureCharacter />
        <div className="adv__copy adv__copy--a">
          <h2>Shh. Someone’s dreaming.</h2>
          <p>Keep scrolling to wake them up.</p>
        </div>
        <div className="adv__copy adv__copy--b">
          <h2>There’s something happening out there.</h2>
        </div>
        <div className="adv__flash" />
        <DiscoveryScene />
      </div>
    </section>
  );
}
