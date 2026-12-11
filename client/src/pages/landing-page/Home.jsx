import logo from "../../assets/my_logo.png";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { gsap } from "gsap";
import PogoChatbot from "./PogoChatbot";

function Home() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isFloating, setIsFloating] = useState(false);
  const [isReturning, setIsReturning] = useState(false);
  const floatingRef = useRef(false);
  const returningRef = useRef(false);
  const returnTimerRef = useRef(null);
  const navAnimationRef = useRef(null);
  const hasAnimatedNavRef = useRef(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const hero = document.getElementById("home_pg_hero");
    if (!hero) {
      floatingRef.current = false;
      returningRef.current = false;
      if (returnTimerRef.current !== null) {
        window.clearTimeout(returnTimerRef.current);
        returnTimerRef.current = null;
      }
      queueMicrotask(() => {
        setIsFloating(false);
        setIsReturning(false);
        setMenuOpen(false);
      });
      document
        .getElementById("home_pg")
        ?.style.removeProperty("--home-header-height");
      return undefined;
    }

    const syncNavigation = () => {
      const hasPassedHero = hero.getBoundingClientRect().bottom <= 0;

      if (hasPassedHero) {
        if (window.matchMedia("(min-width: 769px)").matches) {
          setMenuOpen(false);
        }
        if (returnTimerRef.current !== null) {
          window.clearTimeout(returnTimerRef.current);
          returnTimerRef.current = null;
        }

        returningRef.current = false;
        setIsReturning(false);

        if (!floatingRef.current) {
          const header = document.getElementById("lnd_pg_header");
          const homePage = document.getElementById("home_pg");
          if (header && homePage) {
            homePage.style.setProperty("--home-header-height", `${header.offsetHeight}px`);
          }

          floatingRef.current = true;
          setIsFloating(true);
          setMenuOpen(false);
        }
        return;
      }

      if (floatingRef.current && !returningRef.current) {
        returningRef.current = true;
        setIsReturning(true);
        setMenuOpen(false);
        returnTimerRef.current = window.setTimeout(() => {
          floatingRef.current = false;
          returningRef.current = false;
          returnTimerRef.current = null;
          setIsFloating(false);
          setIsReturning(false);
        }, 240);
      }
    };

    syncNavigation();
    window.addEventListener("scroll", syncNavigation, { passive: true });
    window.addEventListener("resize", syncNavigation);

    return () => {
      window.removeEventListener("scroll", syncNavigation);
      window.removeEventListener("resize", syncNavigation);
      if (returnTimerRef.current !== null) {
        window.clearTimeout(returnTimerRef.current);
      }
      document
        .getElementById("home_pg")
        ?.style.removeProperty("--home-header-height");
    };
  }, [pathname]);

  useEffect(() => {
    const header = document.getElementById("lnd_pg_header");
    if (!header) return undefined;

    navAnimationRef.current?.kill();
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    if (!isFloating) {
      gsap.set(header, { clearProps: "transform,opacity,visibility" });
      hasAnimatedNavRef.current = false;
      navAnimationRef.current = null;
      return undefined;
    }

    if (isMobile) {
      gsap.set(header, { clearProps: "transform" });
      navAnimationRef.current = gsap.to(header, {
        autoAlpha: isReturning ? 0 : 1,
        duration: isReturning ? 0.22 : 0.3,
        ease: isReturning ? "power2.in" : "power2.out",
      });
      return () => {
        navAnimationRef.current?.kill();
      };
    }

    if (isReturning || hasAnimatedNavRef.current) {
      navAnimationRef.current = gsap.to(header, {
        autoAlpha: isReturning ? 0 : 1,
        y: isReturning ? 14 : 0,
        xPercent: -50,
        duration: isReturning ? 0.22 : 0.3,
        ease: isReturning ? "power2.in" : "power2.out",
      });
    } else {
      hasAnimatedNavRef.current = true;
      navAnimationRef.current = gsap.fromTo(
        header,
        { autoAlpha: 0, y: 14, xPercent: -50 },
        {
          autoAlpha: 1,
          y: 0,
          xPercent: -50,
          duration: 0.3,
          ease: "power2.out",
        },
      );
    }

    return () => {
      navAnimationRef.current?.kill();
    };
  }, [isFloating, isReturning]);

  useEffect(() => {
    if (!isFloating || !menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isFloating, menuOpen]);

  return (
    <main id="lnd_pge">
      <div
        id="home_pg"
        className={`${isFloating ? "is-nav-floating" : ""}${pathname === "/" ? " is-home-page" : ""}`}
      >
        <header
          id="lnd_pg_header"
          className={isFloating ? `is-floating${isReturning ? " is-returning" : ""}` : ""}
        >

          {/* Desktop Logo */}
          <Link to="/" className="desktop_logo">
            <img src={logo} alt="Logo" />
          </Link>

          {/* Mobile Mini Logo */}
          <Link to="/" className="mobile_logo">
            <img src="/pogo.png" alt="Logo" />
          </Link>

          {/* Navigation */}
          <nav
            id="lnd_pg_nav"
            className={menuOpen ? "open" : ""}
            aria-label="Primary navigation"
          >
            <ul>
              <li>
                <Link to="/" onClick={closeMenu}>Home</Link>
              </li>

              <li>
                <Link to="/how_it_works" onClick={closeMenu}>How It Works</Link>
              </li>

              <li>
                <Link to="/about" onClick={closeMenu}>About</Link>
              </li>
            </ul>

            {/* Mobile Waitlist Button */}
            <div className="mobile_waitlist">
              <button className="lnd_pg_btn">
                Join the Waitlist
              </button>
            </div>
          </nav>

          {/* Desktop Waitlist Button */}
          <div id="lnd_pg_header_btns">
            <button className="lnd_pg_btn">
              Join the Waitlist
            </button>
          </div>

          {/* Mobile Dropdown Toggle */}
          <button
            className="lnd_pg_menu_toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls={isFloating ? "mobile_nav_curtain" : "lnd_pg_nav"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </header>

        {isFloating && (
          <div
            id="mobile_nav_curtain"
            className={menuOpen ? "open" : ""}
            aria-hidden={!menuOpen}
          >
            <nav className="mobile_curtain__nav" aria-label="Primary navigation">
              <div className="mobile_curtain__eyebrow">Navigate Pogo</div>
              <ul>
                <li>
                  <Link to="/" onClick={closeMenu}>Home</Link>
                </li>
                <li>
                  <Link to="/how_it_works" onClick={closeMenu}>How It Works</Link>
                </li>
                <li>
                  <Link to="/about" onClick={closeMenu}>About</Link>
                </li>
              </ul>
              <button className="mobile_curtain__waitlist">Join the Waitlist</button>
            </nav>
          </div>
        )}

        <Outlet />
      </div>
      <PogoChatbot />
    </main>
  );
}

export default Home;