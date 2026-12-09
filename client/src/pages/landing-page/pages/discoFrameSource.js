/* ------------------------------------------------------------------ *
 * Sprite-sheet source for the disco ball.                             *
 * 1) If config.src is set -> loads that image.                        *
 * 2) Otherwise            -> PLACEHOLDER: draws every frame of a      *
 *    mirror-tile sphere (heart tiles included) into one sheet canvas. *
 * Both return the same descriptor, so the renderer never changes.     *
 * ------------------------------------------------------------------ */

const TAU = Math.PI * 2;
const LON = 72;
const LAT = 36;
const TILT = 0.3;
const cT = Math.cos(TILT);
const sT = Math.sin(TILT);

const norm = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
};
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const hash = (i, j) => {
  const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const LIGHT = norm([-0.55, 0.6, 0.58]);
const HALF = norm([LIGHT[0], LIGHT[1], LIGHT[2] + 1]);
const HEART_LONS = [0, Math.PI]; // one heart always faces the viewer

function project(lon, lat) {
  const cl = Math.cos(lat);
  const x = cl * Math.sin(lon);
  const y = Math.sin(lat);
  const z = cl * Math.cos(lon);
  return [x, y * cT - z * sT, y * sT + z * cT];
}

function inHeart(lon, lat) {
  for (const h of HEART_LONS) {
    const d = lon - h;
    const dl = Math.atan2(Math.sin(d), Math.cos(d));
    const x = dl / 0.62;
    const y = (lat - 0.1) / 0.5;
    const a = x * x + y * y - 1;
    if (a * a * a - x * x * y * y * y <= 0) return true;
  }
  return false;
}

function drawBall(ctx, size, theta) {
  const cx = size / 2;
  const cy = size / 2 + size * 0.01;
  const R = size * 0.46;

  ctx.fillStyle = "#1f2a3a"; // grout
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, TAU);
  ctx.fill();

  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(0.6, size * 0.0016);
  ctx.strokeStyle = "rgba(15,20,32,0.75)";
  const glints = [];

  for (let i = 0; i < LAT; i++) {
    const lat0 = -Math.PI / 2 + (i / LAT) * Math.PI;
    const lat1 = -Math.PI / 2 + ((i + 1) / LAT) * Math.PI;
    const latc = (lat0 + lat1) / 2;
    for (let j = 0; j < LON; j++) {
      const lon0 = (j / LON) * TAU;
      const lon1 = ((j + 1) / LON) * TAU;
      const lonc = (lon0 + lon1) / 2;

      const n = project(lonc + theta, latc);
      if (n[2] <= 0.03) continue;

      const h = hash(i, j);
      const diffuse = Math.max(0, dot(n, LIGHT));
      const pn = norm([n[0] + (h - 0.5) * 0.2, n[1] + (hash(j, i) - 0.5) * 0.2, n[2]]);
      const spec = Math.pow(Math.max(0, dot(pn, HALF)), 70);
      const sparkle =
        h > 0.9 ? Math.pow(Math.max(0, Math.sin(theta * 3 + h * 40)), 10) : 0;

      let fill;
      if (inHeart(lonc, latc)) {
        const l = Math.min(90, 32 + diffuse * 26 + spec * 34);
        fill = `hsl(203, 100%, ${l}%)`;
      } else {
        const l = clamp(
          24 + diffuse * 34 + h * 14 + spec * 40 + sparkle * 26 - (1 - n[2]) * 10,
          8,
          96
        );
        fill = `hsl(210, 14%, ${l}%)`;
      }

      ctx.beginPath();
      [[lat0, lon0], [lat0, lon1], [lat1, lon1], [lat1, lon0]].forEach(([la, lo], k) => {
        const p = project(lo + theta, la);
        const x = cx + p[0] * R;
        const y = cy - p[1] * R;
        if (k === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.stroke();

      const g = Math.max(spec, sparkle);
      if (g > 0.82) glints.push([cx + n[0] * R, cy - n[1] * R, g]);
    }
  }

  // limb darkening + soft key light
  const grad = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
  grad.addColorStop(0, "rgba(255,255,255,0.14)");
  grad.addColorStop(0.6, "rgba(255,255,255,0)");
  grad.addColorStop(1, "rgba(8,61,119,0.34)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, TAU);
  ctx.fill();

  // glints
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = Math.max(1, size * 0.004);
  ctx.lineCap = "round";
  for (const [x, y, s] of glints) {
    const r = size * 0.034 * s;
    ctx.beginPath();
    ctx.moveTo(x - r, y);
    ctx.lineTo(x + r, y);
    ctx.moveTo(x, y - r);
    ctx.lineTo(x, y + r);
    ctx.stroke();
  }

  // ink outline + hanging ring
  ctx.strokeStyle = "#17131f";
  ctx.lineWidth = size * 0.011;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, TAU);
  ctx.stroke();

  ctx.fillStyle = "#c9d3de";
  ctx.lineWidth = size * 0.008;
  ctx.beginPath();
  ctx.ellipse(cx, cy - R - size * 0.002, size * 0.03, size * 0.016, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();
}

function describe(config, source) {
  return {
    source,
    frameCount: config.frameCount,
    columns: config.columns,
    frameWidth: config.frameWidth,
    frameHeight: config.frameHeight,
    fps: config.fps,
  };
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function generatePlaceholderSheet(config, isCancelled) {
  const { frameCount, columns, frameWidth: fw, frameHeight: fh } = config;
  const rows = Math.ceil(frameCount / columns);
  const sheet = document.createElement("canvas");
  sheet.width = columns * fw;
  sheet.height = rows * fh;
  const ctx = sheet.getContext("2d");

  for (let k = 0; k < frameCount; k++) {
    if (isCancelled()) return null;
    ctx.save();
    ctx.translate((k % columns) * fw, Math.floor(k / columns) * fh);
    ctx.beginPath();
    ctx.rect(0, 0, fw, fh);
    ctx.clip();
    drawBall(ctx, fw, (k / frameCount) * TAU);
    ctx.restore();
    if (k % 3 === 2) await new Promise((r) => setTimeout(r, 0)); // stay responsive
  }
  return describe(config, sheet);
}

export async function loadSpriteSheet(config, isCancelled = () => false) {
  if (config.src) {
    try {
      return describe(config, await loadImage(config.src));
    } catch (err) {
      console.warn("[PogoDisco] Sprite sheet failed to load, using placeholder frames.", err);
    }
  }
  return generatePlaceholderSheet(config, isCancelled);
}