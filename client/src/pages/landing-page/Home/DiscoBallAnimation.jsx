import { useCallback, useEffect, useRef, useState } from "react";
import { loadSpriteSheet } from "./discoFrameSource";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * Canvas sprite-sheet player. Knows nothing about the page: give it a config
 * (see discoData.js) and `playing`. Swap artwork by changing the config only.
 */
function DiscoBallAnimation({ config, playing }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const sheetRef = useRef(null);
  const frameRef = useRef(config.staticFrame ?? 0);

  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const reduced = usePrefersReducedMotion();

  const draw = useCallback((frame) => {
    const canvas = canvasRef.current;
    const sheet = sheetRef.current;
    if (!canvas || !sheet || !canvas.width) return;
    const ctx = canvas.getContext("2d");
    const col = frame % sheet.columns;
    const row = Math.floor(frame / sheet.columns);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(
      sheet.source,
      col * sheet.frameWidth,
      row * sheet.frameHeight,
      sheet.frameWidth,
      sheet.frameHeight,
      0,
      0,
      canvas.width,
      canvas.height
    );
  }, []);

  // 1. load / generate the sheet
  useEffect(() => {
    let cancelled = false;
    setReady(false);
    loadSpriteSheet(config, () => cancelled).then((sheet) => {
      if (cancelled || !sheet) return;
      sheetRef.current = sheet;
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [config]);

  // 2. responsive + high-DPI backing store
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!ready || !wrap || !canvas) return undefined;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      draw(frameRef.current);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [ready, draw]);

  // 3. only animate while on screen
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  // 4. fixed-fps rAF loop
  useEffect(() => {
    if (!ready || !playing || !inView || reduced) return undefined;
    const sheet = sheetRef.current;
    const step = 1000 / (sheet.fps || 12);
    let raf;
    let last = performance.now();
    let acc = 0;

    const tick = (now) => {
      acc += now - last;
      last = now;
      if (acc >= step) {
        const advance = Math.floor(acc / step);
        acc -= advance * step;
        frameRef.current = (frameRef.current + advance) % sheet.frameCount;
        draw(frameRef.current);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready, playing, inView, reduced, draw]);

  return (
    <div ref={wrapRef} className={`disco_ball${ready ? " is-ready" : ""}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="A rotating mirrored disco ball with a heart on it"
      />
    </div>
  );
}

export default DiscoBallAnimation;