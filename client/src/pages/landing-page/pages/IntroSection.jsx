import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./IntroSection.css";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/* Assets: add your own files here. Nothing is invented on your behalf. */
/* ------------------------------------------------------------------ */
const VIDEO_SRC = "https://youtu.be/tLsNuFnP84c?list=RDtLsNuFnP84c"; // e.g. "/media/pogo-intro.mp4"
const VIDEO_POSTER = "https://i.pinimg.com/1200x/db/01/a9/db01a916fe352c7d3c5894d28258400d.jpg"; // e.g. "/media/pogo-intro-poster.jpg"

/* ------------------------------------------------------------------ */
/* Wave geometry                                                       */
/* ------------------------------------------------------------------ */
const W = 1440;
const H = 160;
const STEPS = 72;

/**
 * Builds a closed SVG path whose free edge is an irregular wave.
 * edge "top"    -> fill sits at the TOP of the svg (previous section colour)
 * edge "bottom" -> fill sits at the BOTTOM of the svg (next section colour)
 */
function wavePath(edge, base, amp, phase) {
  let d = "";
  for (let i = 0; i <= STEPS; i++) {
    const x = (i / STEPS) * W;
    const t = (i / STEPS) * Math.PI * 2;
    const y =
      base +
      amp *
        (0.6 * Math.sin(t + phase) +
          0.3 * Math.sin(t * 2.3 - phase * 1.4 + 1.2) +
          0.1 * Math.sin(t * 3.7 + phase * 0.7));
    d += `L${x.toFixed(1)},${y.toFixed(1)} `;
  }
  const anchor = edge === "top" ? 0 : H;
  return `M0,${anchor} ${d}L${W},${anchor} Z`;
}

// Static shapes double as the reduced-motion / no-JS-animation fallback.
const STATIC_TOP = wavePath("top", 90, 16, 0.6);
const STATIC_BOTTOM = wavePath("bottom", 82, 16, 2.1);

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
  </svg>
);
const PauseIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <rect x="6" y="5" width="4.5" height="14" rx="1.4" />
    <rect x="13.5" y="5" width="4.5" height="14" rx="1.4" />
  </svg>
);
const VolumeOnIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="stroke">
    <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" />
    <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" />
  </svg>
);
const VolumeOffIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="stroke">
    <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" />
    <path d="m16 9.5 5 5m0-5-5 5" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Helper component: wave divider                                      */
/* ------------------------------------------------------------------ */
function Wave({ edge, pathRef, waveRef, initialD }) {
  return (
    <svg
      ref={waveRef}
      className={`intro_wave intro_wave_${edge}`}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path ref={pathRef} d={initialD} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Helper component: custom video player                               */
/* ------------------------------------------------------------------ */
function NativeVideoPlayer({ src, poster }) {
  const videoRef = useRef(null);
  const hasSource = Boolean(src);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [scrubbing, setScrubbing] = useState(false);

  // Native media events -> React state. Cleaned up on unmount.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const onMeta = () => setDuration(video.duration || 0);
    const onTime = () => {
      if (!scrubbing) setCurrent(video.currentTime);
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onVolume = () => setMuted(video.muted || video.volume === 0);

    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("durationchange", onMeta);
    video.addEventListener("timeupdate", onTime);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onPause);
    video.addEventListener("volumechange", onVolume);

    // Sync in case metadata loaded before listeners attached.
    if (video.readyState >= 1) onMeta();
    onVolume();

    return () => {
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("durationchange", onMeta);
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onPause);
      video.removeEventListener("volumechange", onVolume);
    };
  }, [scrubbing]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video || !hasSource) return;
    if (video.paused) {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
  };

  const handleSeek = (event) => {
    const video = videoRef.current;
    const value = Number(event.target.value);
    setCurrent(value);
    if (video && Number.isFinite(value)) video.currentTime = value;
  };

  const progress = duration > 0 ? (current / duration) * 100 : 0;

  return (
    <div
      className={`video_frame${playing ? " is-playing" : ""}${
        hasSource ? "" : " is-empty"
      }`}
    >
      <video
        ref={videoRef}
        src={hasSource ? src : undefined}
        poster={poster || undefined}
        muted
        loop
        playsInline
        preload="metadata"
        onClick={togglePlay}
        aria-label="Pogo introduction video"
      />

      {!hasSource && (
        <div className="video_placeholder" aria-hidden="true">
          <span>Video coming soon</span>
        </div>
      )}

      <div className="video_overlay" aria-hidden="true" />

      <button
        type="button"
        className="video_play"
        onClick={togglePlay}
        disabled={!hasSource}
        aria-label={playing ? "Pause video" : "Play video"}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>

      <div className="video_bar">
        <span className="video_time" aria-hidden="true">
          {formatTime(current)}
        </span>

        <input
          type="range"
          className="video_slider"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(current, duration || 0)}
          style={{ "--progress": `${progress}%` }}
          onChange={handleSeek}
          onPointerDown={() => setScrubbing(true)}
          onPointerUp={() => setScrubbing(false)}
          onPointerCancel={() => setScrubbing(false)}
          disabled={!hasSource || !duration}
          aria-label="Seek video"
          aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
        />

        <span className="video_time" aria-hidden="true">
          {formatTime(duration)}
        </span>

        <button
          type="button"
          className="video_mute"
          onClick={toggleMute}
          disabled={!hasSource}
          aria-label={muted ? "Unmute video" : "Mute video"}
          aria-pressed={muted}
        >
          {muted ? <VolumeOffIcon /> : <VolumeOnIcon />}
        </button>
      </div>
    </div>
  );
}

/* Source detection + YouTube embed ---------------------------------- */
function detectVideoSource(url) {
  if (!url) return { type: "empty" };
  try {
    const parsed = new URL(url, window.location.origin);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be" || host.endsWith("youtube.com")) {
      let videoId = "";
      if (host === "youtu.be") {
        videoId = parsed.pathname.split("/")[1];
      } else if (parsed.pathname === "/watch") {
        videoId = parsed.searchParams.get("v");
      } else {
        videoId =
          parsed.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] || "";
      }
      return videoId ? { type: "youtube", videoId } : { type: "unsupported" };
    }

    if (/\.(mp4|webm|ogg)$/i.test(parsed.pathname)) {
      return { type: "native", url };
    }
    return { type: "unsupported" };
  } catch {
    return { type: "unsupported" };
  }
}

function YouTubePlayer({ videoId }) {
  return (
    <div className="video_frame is-embed">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&playsinline=1`}
        title="Pogo introduction video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}

function VideoPlayer({ src, poster }) {
  const source = detectVideoSource(src);

  if (source.type === "native") {
    return <NativeVideoPlayer src={source.url} poster={poster} />;
  }
  if (source.type === "youtube") {
    return <YouTubePlayer videoId={source.videoId} />;
  }
  return (
    <div className="video_frame is-empty">
      <div className="video_placeholder">
        <span>
          {source.type === "empty"
            ? "Video coming soon"
            : "This video format isn't supported."}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main section                                                        */
/* ------------------------------------------------------------------ */
function IntroSection() {
  const rootRef = useRef(null);
  const topSvgRef = useRef(null);
  const bottomSvgRef = useRef(null);
  const topPathRef = useRef(null);
  const bottomPathRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    // Animation only when the visitor has NOT asked for reduced motion.
    // Otherwise the static wave paths rendered by React stay in place.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const top = { p: 0 };
      const bottom = { p: 0 };

      const drawTop = () => {
        const p = top.p;
        // Previous colour retreats upward as the section arrives.
        topPathRef.current?.setAttribute(
          "d",
          wavePath("top", 132 - 56 * p, 12 + 10 * p, 0.6 + p * 2.4)
        );
      };
      const drawBottom = () => {
        const p = bottom.p;
        // Next colour rises into the section as the visitor leaves it.
        bottomPathRef.current?.setAttribute(
          "d",
          wavePath("bottom", 124 - 62 * p, 12 + 10 * p, 2.1 - p * 2.4)
        );
      };

      // Scroll-scrubbed: these only run while the wave is in the scroll range.
      gsap.to(top, {
        p: 1,
        ease: "none",
        onUpdate: drawTop,
        scrollTrigger: {
          trigger: topSvgRef.current,
          start: "top bottom",
          end: "bottom 30%",
          scrub: 0.8,
        },
      });

      gsap.to(bottom, {
        p: 1,
        ease: "none",
        onUpdate: drawBottom,
        scrollTrigger: {
          trigger: bottomSvgRef.current,
          start: "top bottom",
          end: "bottom 40%",
          scrub: 0.8,
        },
      });

      drawTop();
      drawBottom();

      // One gentle entrance for the content.
      gsap.from(root.querySelectorAll("#intro_caption, #intro_video"), {
        autoAlpha: 0,
        y: 32,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.14,
        scrollTrigger: { trigger: root, start: "top 65%", once: true },
      });

      return () => {
        topPathRef.current?.setAttribute("d", STATIC_TOP);
        bottomPathRef.current?.setAttribute("d", STATIC_BOTTOM);
      };
    });

    return () => mm.revert(); // kills tweens + ScrollTriggers + listeners
  }, []);

  return (
    <section id="home_pg_intro" ref={rootRef}>
      <Wave
        edge="top"
        waveRef={topSvgRef}
        pathRef={topPathRef}
        initialD={STATIC_TOP}
      />

      <section id="intro_caption">
        <span>The Pogo feeling</span>
        <h1>
          Some nights just <em>find you.</em>
        </h1>
        <p>
          It starts with a maybe, a group chat gone quiet and a street you have
          never walked down. The rest is the story you will be telling on
          Monday.
        </p>
      </section>

      <section id="intro_video">
        <VideoPlayer src={VIDEO_SRC} poster={VIDEO_POSTER} />
      </section>

      <Wave
        edge="bottom"
        waveRef={bottomSvgRef}
        pathRef={bottomPathRef}
        initialD={STATIC_BOTTOM}
      />
    </section>
  );
}

export default IntroSection;