import { useEffect, useRef } from "react";

export interface CinematicCanvasProps {
  sequenceId: string;
  time: number;
  playing?: boolean;
  duration?: number;
  reduced?: boolean;
  locale?: string;
}

export function hasCinematicCanvas(sequenceId: string): boolean {
  return sequenceId === "seq_prologue_alert";
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface ProjPt {
  x: number;
  y: number;
  z: number;
  s: number;
}

type MaybeProj = ProjPt | null;
type RngFn = () => number;

interface Camera3D {
  pos: Vec3;
  target: Vec3;
  fov: number;
  roll: number;
}

interface Basis3D {
  right: Vec3;
  up: Vec3;
  forward: Vec3;
}

// 5 Architectural Archetypes inspired by Tokyo-3 (Evangelion) & Niihama City (Ghost in the Shell):
// 0: Tokyo-3 Retractable Armored Fortress Monolith (sloped bunker skirt, gunmetal armor collar, recessed rail channel)
// 1: Niihama Twin-Core Skybridge Arcology (paired slender glass towers, mid-air lit skybridges, rooftop derrick crane)
// 2: Chamfered Octagonal Corporate Spire (8-sided faceted glass tower, external glowing elevator spine, dish mast)
// 3: Stepped Brutalist Ziggurat & Exoskeleton Megablock (3-tier setback pyramid, diagonal steel mega-bracing)
// 4: Inner-Core Cylindrical Cryo/AG Sub-Station (octagonal reactor dome, pipe collar, vertical plasma gauge)
interface CityBuilding {
  x: number;
  z: number;
  rad: number;
  yaw: number;
  w: number;
  d: number;
  h: number;
  archetype: number;
  palette: number;
  hasSpire: boolean;
  hasCrane: boolean;
  hasNeonSign: boolean;
  warmRatio: number;
  seed: number;
}

interface LowRiseBlock {
  x: number;
  z: number;
  rad: number;
  yaw: number;
  w: number;
  d: number;
  h: number;
  palette: number;
  seed: number;
}

interface SpinnerTraffic {
  ringR: number;
  y: number;
  angle0: number;
  speed: number;
  isPolice: boolean;
  color: string;
}

interface HeroSpinner {
  startT: number;
  endT: number;
  p0: Vec3;
  p1: Vec3;
  p2: Vec3;
  bank: number;
}

interface CloudTuft {
  cx: number;
  cy: number;
  rMain: number;
  knuckles: { dx: number; dy: number; r: number }[];
}

interface CloudCluster {
  ang: number;
  dist: number;
  y: number;
  scale: number;
  isAnvil: boolean;
  seed: number;
  tufts: CloudTuft[];
}

interface HorizonRidge {
  depthFrac: number;
  yOff: number;
  amp: number;
  puffs: { u: number; dy: number; rx: number; ry: number }[];
}

interface DomeTri {
  a: Vec3;
  b: Vec3;
  c: Vec3;
  normal: Vec3;
  center: Vec3;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

function seededRandom(seed: number): RngFn {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function norm(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function add(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

// Reusable 128x128 35mm Kodak 5296 celluloid grain tile (allocated lazily once)
let cachedGrainCanvas: HTMLCanvasElement | null = null;
function getFilmGrainTile(): HTMLCanvasElement | null {
  if (cachedGrainCanvas) return cachedGrainCanvas;
  if (typeof document === "undefined") return null;
  const tile = document.createElement("canvas");
  tile.width = 128;
  tile.height = 128;
  const gctx = tile.getContext("2d");
  if (!gctx) return null;
  const img = gctx.createImageData(128, 128);
  const rng = seededRandom(19895296);
  const data = img.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (rng() + rng() - 1) * 128 + 128;
    const v = clamp(Math.round(n), 0, 255);
    data[i] = v;
    data[i + 1] = clamp(v - 4, 0, 255);
    data[i + 2] = clamp(v + 6, 0, 255);
    data[i + 3] = 18;
  }
  gctx.putImageData(img, 0, 0);
  cachedGrainCanvas = tile;
  return tile;
}

// Deterministic Tokyo-3 x Niihama x Canonical Rifa 3D World (allocated once)
const WORLD = (() => {
  const rng = seededRandom(19892088);
  const buildings: CityBuilding[] = [];
  const lowBlocks: LowRiseBlock[] = [];

  const rings = [
    { r: 132, count: 14, minH: 34, maxH: 62, minW: 16, maxW: 22, inner: true },
    { r: 168, count: 18, minH: 84, maxH: 166, minW: 18, maxW: 28, inner: false },
    { r: 240, count: 28, minH: 64, maxH: 146, minW: 20, maxW: 32, inner: false },
    { r: 324, count: 36, minH: 42, maxH: 112, minW: 19, maxW: 32, inner: false },
    { r: 398, count: 28, minH: 26, maxH: 74, minW: 17, maxW: 28, inner: false },
  ];

  const isNearAvenue = (ang: number, margin: number): boolean => {
    const mod60 = ((ang % (Math.PI / 3)) + Math.PI / 3) % (Math.PI / 3);
    return mod60 < margin || mod60 > Math.PI / 3 - margin;
  };

  for (const ring of rings) {
    for (let i = 0; i < ring.count; i++) {
      const baseAng = (i / ring.count) * Math.PI * 2 + ring.r * 0.013;
      if (isNearAvenue(baseAng, 0.075)) continue;
      const ang = baseAng + (rng() - 0.5) * 0.055;
      const rad = ring.r + (rng() - 0.5) * 18;
      const h = lerp(ring.minH, ring.maxH, Math.pow(rng(), 0.85));
      let archetype = 0;
      if (ring.inner) {
        archetype = i % 3 === 0 ? 0 : 4;
      } else {
        const pick = rng();
        if (pick < 0.30) archetype = 0;
        else if (pick < 0.56 && h > 68) archetype = 1;
        else if (pick < 0.78) archetype = 2;
        else archetype = 3;
      }
      const w = lerp(ring.minW, ring.maxW, rng()) * (archetype === 1 ? 1.28 : 1.0);
      const d = lerp(ring.minW * 0.85, ring.maxW * 0.95, rng());
      const yaw = ang + (rng() > 0.45 ? Math.PI * 0.5 : 0);
      buildings.push({
        x: Math.cos(ang) * rad,
        z: Math.sin(ang) * rad,
        rad,
        yaw,
        w,
        d,
        h,
        archetype,
        palette: Math.floor(rng() * 3), // 0: Niihama Teal-Glass, 1: Tokyo-3 Titanium-Gunmetal, 2: Brutalist Mauve-Slate
        hasSpire: h > 76 && rng() > 0.32,
        hasCrane: archetype === 1 && rng() > 0.46,
        hasNeonSign: (archetype === 1 || archetype === 3) && h > 72 && rng() > 0.52,
        warmRatio: rng(),
        seed: Math.floor(rng() * 100000),
      });
    }
  }

  // Dense Niihama / GeoFront low-rise urban podium carpet (145 blocks filling city sectors)
  const carpetRings = [
    { r: 150, count: 20 },
    { r: 204, count: 30 },
    { r: 274, count: 38 },
    { r: 358, count: 44 },
    { r: 418, count: 32 },
  ];
  for (const cr of carpetRings) {
    for (let i = 0; i < cr.count; i++) {
      const ang = (i / cr.count) * Math.PI * 2 + (rng() - 0.5) * 0.09;
      if (isNearAvenue(ang, 0.055)) continue;
      const rad = cr.r + (rng() - 0.5) * 20;
      lowBlocks.push({
        x: Math.cos(ang) * rad,
        z: Math.sin(ang) * rad,
        rad,
        yaw: ang,
        w: lerp(12, 24, rng()),
        d: lerp(10, 20, rng()),
        h: lerp(7, 21, rng()),
        palette: i % 3,
        seed: Math.floor(rng() * 100000),
      });
    }
  }

  // Orbital RPD & civilian flying spinner sky-lanes
  const traffic: SpinnerTraffic[] = [];
  for (let i = 0; i < 56; i++) {
    const lane = i % 4;
    const ringR = lane === 0 ? 152 : lane === 1 ? 214 : lane === 2 ? 298 : 386;
    const dir = lane % 2 === 0 ? 1 : -1;
    const isPolice = i % 4 === 0;
    traffic.push({
      ringR: ringR + (rng() - 0.5) * 12,
      y: lerp(24, 138, rng()),
      angle0: rng() * Math.PI * 2,
      speed: dir * lerp(0.18, 0.38, rng()),
      isPolice,
      color: isPolice ? "#63ebff" : i % 3 === 0 ? "#ffc46b" : "#ff6e84",
    });
  }

  // Hero foreground 3D RPD SP-4 Spinners banking across the urban canyon at crisp mid-foreground scale in Shot 2!
  const heroSpinners: HeroSpinner[] = [
    {
      startT: 3.95,
      endT: 5.55,
      p0: { x: 560, y: 148, z: -360 },
      p1: { x: 410, y: 168, z: -95 },
      p2: { x: 185, y: 196, z: 215 },
      bank: -0.38,
    },
    {
      startT: 4.85,
      endT: 6.42,
      p0: { x: 470, y: 152, z: 330 },
      p1: { x: 395, y: 176, z: 35 },
      p2: { x: 175, y: 206, z: -235 },
      bank: 0.34,
    },
  ];

  // Build multi-tuft 1989 Studio Ghibli / Gainax cumulonimbus (`入道雲`) where EACH overlapping billow tuft
  // has its own crisp cauliflower knuckles, sunlit rim crescent, mauve mid-body, and deep internal shadow fold!
  const buildCloudTufts = (isAnvil: boolean): CloudTuft[] => {
    const tufts: CloudTuft[] = [];
    // Asymmetric Kazuo Oga / Hiromasa Ogura mass hierarchy:
    // 3 broad primary gouache cloud chambers (`大塊`) + asymmetric medium/small billowing tufts (`中塊・小塊`)!
    const layout: [number, number, number][] = isAnvil
      ? [
          // Wind-sheared anvil crown + grand primary central cloud chamber
          [-0.38, 0.90, 0.26],
          [0.28, 0.86, 0.22],
          [-0.04, 0.94, 0.38],
          // Broad calm central volume chambers (prevents repetitive petal/scale look!)
          [-0.18, 0.56, 0.44],
          [0.18, 0.52, 0.40],
          // Asymmetric secondary flank billows
          [-0.48, 0.36, 0.25],
          [0.44, 0.32, 0.23],
          [0.04, 0.34, 0.34],
          // Cloud-sea horizon pedestal billows
          [-0.66, 0.10, 0.24],
          [-0.26, 0.12, 0.36],
          [0.22, 0.11, 0.35],
          [0.64, 0.08, 0.22],
        ]
      : [
          [-0.14, 0.32, 0.38],
          [0.22, 0.28, 0.32],
          [-0.58, 0.10, 0.22],
          [-0.18, 0.14, 0.34],
          [0.26, 0.12, 0.31],
          [0.62, 0.08, 0.20],
        ];

    for (const [bx, by, br] of layout) {
      const cx = bx + (rng() - 0.5) * 0.08;
      const cy = by + (rng() - 0.5) * 0.06;
      const rMain = br * lerp(0.88, 1.14, rng());
      const knuckles: { dx: number; dy: number; r: number }[] = [];
      const kCnt = 5 + Math.floor(rng() * 3);
      for (let k = 0; k < kCnt; k++) {
        // Cluster asymmetrical medium & micro cauliflower knuckles around the upper 210 degrees of each tuft
        const a = lerp(-0.22, Math.PI + 0.22, k / (kCnt - 1)) + (rng() - 0.5) * 0.28;
        const dist = rMain * lerp(0.55, 0.86, rng());
        const kr = rMain * lerp(0.32, 0.62, rng());
        knuckles.push({
          dx: Math.cos(a) * dist,
          dy: Math.sin(a) * dist * 0.92,
          r: kr,
        });
      }
      tufts.push({ cx, cy, rMain, knuckles });
    }
    return tufts;
  };

  // 26 Sculpted 3D Horizon Cumulonimbus & Stratocumulus Cloud Masses ringing Sky-City Rifa
  const clouds: CloudCluster[] = [];
  for (let i = 0; i < 26; i++) {
    const ang = (i / 26) * Math.PI * 2 + (rng() - 0.5) * 0.08;
    const isAnvil = i % 3 === 0;
    const dist = isAnvil ? lerp(1440, 1920, rng()) : lerp(1120, 1780, rng());
    const y = isAnvil ? lerp(-170, -85, rng()) : lerp(-225, -145, rng());
    const scale = isAnvil ? lerp(255, 395, rng()) : lerp(195, 310, rng());
    clouds.push({
      ang,
      dist,
      y,
      scale,
      isAnvil,
      seed: Math.floor(rng() * 10000),
      tufts: buildCloudTufts(isAnvil),
    });
  }

  // 5 Asymmetric Multi-Scale Perspective Cloud-Sea Horizon Ridges (`雲海`) — organic irregular swells, NOT uniform sine waves!
  const horizonRidges: HorizonRidge[] = [];
  for (let layer = 0; layer < 5; layer++) {
    const df = layer / 4;
    const cnt = 46 - layer * 5;
    const rpuffs: { u: number; dy: number; rx: number; ry: number }[] = [];
    for (let k = 0; k <= cnt; k++) {
      const u = k / cnt;
      // Multi-harmonic irregular swell envelope so cloudbanks cluster organically with calm mist troughs between them
      const env =
        0.45 +
        0.35 * Math.sin(u * Math.PI * 2.3 + layer * 2.1) +
        0.25 * Math.cos(u * Math.PI * 5.7 - layer * 1.3);
      rpuffs.push({
        u: u + (rng() - 0.5) * (0.7 / cnt),
        dy: Math.max(0.08, env) * lerp(0.3, 1.15, rng()),
        rx: (lerp(0.65, 1.65, rng()) / cnt) * (0.85 + 0.5 * Math.max(0, env)),
        ry: lerp(0.38, 1.15, rng()) * Math.max(0.35, env),
      });
    }
    horizonRidges.push({
      depthFrac: df,
      yOff: Math.pow(df, 1.75),
      amp: lerp(8, 42, df),
      puffs: rpuffs,
    });
  }

  // Precompute True 3D Triangulated Geodesic Crystal Sphere (288 staggered triangles!)
  const domeTris: DomeTri[] = [];
  const domeR = 47;
  const domeCy = 248;
  const latBands = 8;
  const lonSegs = 18;
  const ringVerts: Vec3[][] = [];
  for (let i = 0; i <= latBands; i++) {
    const phi = lerp(-1.12, 1.18, i / latBands);
    const cp = Math.cos(phi);
    const sp = Math.sin(phi);
    const twist = (i % 2) * ((Math.PI * 2) / lonSegs) * 0.5;
    const row: Vec3[] = [];
    for (let j = 0; j < lonSegs; j++) {
      const th = (j / lonSegs) * Math.PI * 2 + twist;
      row.push({
        x: cp * Math.cos(th) * domeR,
        y: domeCy + sp * domeR,
        z: cp * Math.sin(th) * domeR,
      });
    }
    ringVerts.push(row);
  }
  const pushTri = (a: Vec3, b: Vec3, c: Vec3) => {
    const center = {
      x: (a.x + b.x + c.x) / 3,
      y: (a.y + b.y + c.y) / 3,
      z: (a.z + b.z + c.z) / 3,
    };
    const outward = norm({ x: center.x, y: center.y - domeCy, z: center.z });
    let n = norm(cross(sub(b, a), sub(c, a)));
    if (dot(n, outward) < 0) n = { x: -n.x, y: -n.y, z: -n.z };
    domeTris.push({ a, b, c, normal: n, center });
  };
  for (let i = 0; i < latBands; i++) {
    const r0 = ringVerts[i];
    const r1 = ringVerts[i + 1];
    for (let j = 0; j < lonSegs; j++) {
      const jNext = (j + 1) % lonSegs;
      if (i % 2 === 0) {
        pushTri(r0[j], r0[jNext], r1[j]);
        pushTri(r1[j], r0[jNext], r1[jNext]);
      } else {
        pushTri(r0[j], r1[jNext], r1[j]);
        pushTri(r0[j], r0[jNext], r1[jNext]);
      }
    }
  }

  const stars: { u: number; v: number; r: number; a: number; tint: string }[] = [];
  for (let i = 0; i < 135; i++) {
    stars.push({
      u: rng(),
      v: rng() * 0.56,
      r: lerp(0.5, 1.8, rng()),
      a: lerp(0.24, 0.9, rng()),
      tint: i % 5 === 0 ? "#ffd9b8" : i % 3 === 0 ? "#bfeaff" : "#eef8ff",
    });
  }

  return { buildings, lowBlocks, traffic, heroSpinners, clouds, horizonRidges, domeTris, stars };
})();

const KEY_LIGHT = norm({ x: -0.68, y: 0.48, z: -0.55 });

function cameraBasis(cam: Camera3D): Basis3D {
  const forward = norm(sub(cam.target, cam.pos));
  let right = norm(cross(forward, { x: 0, y: 1, z: 0 }));
  let up = cross(right, forward);
  if (Math.abs(cam.roll) > 0.0001) {
    const cr = Math.cos(cam.roll);
    const sr = Math.sin(cam.roll);
    const r2 = {
      x: right.x * cr + up.x * sr,
      y: right.y * cr + up.y * sr,
      z: right.z * cr + up.z * sr,
    };
    const u2 = {
      x: -right.x * sr + up.x * cr,
      y: -right.y * sr + up.y * cr,
      z: -right.z * sr + up.z * cr,
    };
    right = r2;
    up = u2;
  }
  return { right, up, forward };
}

function project(
  p: Vec3,
  cam: Camera3D,
  basis: Basis3D,
  w: number,
  h: number,
): MaybeProj {
  const rel = sub(p, cam.pos);
  const z = dot(rel, basis.forward);
  if (z < 12) return null;
  const xCam = dot(rel, basis.right);
  const yCam = dot(rel, basis.up);
  const focal = (w * 0.5) / Math.tan((cam.fov * Math.PI) / 360);
  const s = focal / z;
  return {
    x: w * 0.5 + xCam * s,
    y: h * 0.5 - yCam * s,
    z,
    s,
  };
}

function computeCamera(t: number, reduced: boolean): Camera3D {
  // Shot 1 (0..3.8s): Cloudbreak Grand Wide — frames ENTIRE floating island, full hanging keel + cyan rings & full spire apex!
  if (t < 3.8) {
    const u = smoothstep(0, 3.8, t);
    const ang = lerp(-0.96, -0.42, u);
    const rad = lerp(1460, 1060, u);
    return {
      pos: {
        x: Math.cos(ang) * rad,
        y: lerp(155, 232, u),
        z: Math.sin(ang) * rad,
      },
      target: { x: 0, y: lerp(132, 186, u), z: 0 },
      fov: lerp(56, 51, u),
      roll: reduced ? 0 : lerp(-0.045, -0.012, u),
    };
  }
  // Shot 2 (3.8..6.5s): Tokyo-3 / Niihama Urban Canyon Banking Orbit & Foreground RPD Spinner Flyby (full spire apex visible!)
  if (t < 6.5) {
    const u = smoothstep(3.8, 6.5, t);
    const ang = lerp(-0.42, 0.52, u);
    const rad = lerp(955, 895, u);
    return {
      pos: {
        x: Math.cos(ang) * rad,
        y: lerp(192, 238, u),
        z: Math.sin(ang) * rad,
      },
      target: { x: 0, y: lerp(212, 222, u), z: 0 },
      fov: lerp(52, 50, u),
      roll: reduced ? 0 : lerp(0.036, -0.024, u),
    };
  }
  // Shot 3 (6.5..10.0s): CODE CRIMSON Signal-Hijack Impact & VT-12 Gunship Siege Pullback (full spire beacon visible!)
  if (t < 10.0) {
    const u = smoothstep(6.5, 10.0, t);
    const ang = lerp(0.52, 1.08, u);
    const rad = lerp(920, 1120, u);
    const shakeMag = reduced ? 0 : Math.max(0, 1 - (t - 6.5) / 0.78) * 14;
    return {
      pos: {
        x: Math.cos(ang) * rad + Math.sin(t * 78) * shakeMag,
        y: lerp(252, 376, u) + Math.cos(t * 94) * shakeMag * 0.65,
        z: Math.sin(ang) * rad,
      },
      target: { x: 0, y: lerp(214, 180, u), z: 0 },
      fov: lerp(51, 54, u),
      roll: reduced ? 0 : Math.sin(t * 52) * shakeMag * 0.0024,
    };
  }
  // Shot 4 (10.0..14.0s): H.E.R.U. 3D MAGI Hologram — smoothly frames Tower on Right Third for Asymmetric `7 DAYS` Cinema Lock!
  const u = smoothstep(10.0, 14.0, t);
  const panLeft = smoothstep(10.8, 11.85, t);
  const ang = lerp(1.08, 1.62, u);
  const rad = lerp(1040, 985, u);
  const lockShake = reduced ? 0 : Math.max(0, 1 - (t - 10.0) / 0.55) * 9;
  // Camera right vector in XZ plane is (sin(ang), 0, -cos(ang)); shifting target by -right*138 places Tower cleanly at x ~ 62%!
  const shiftMag = lerp(0, 138, panLeft);
  const rx = Math.sin(ang);
  const rz = -Math.cos(ang);
  return {
    pos: {
      x: Math.cos(ang) * rad + Math.sin(t * 82) * lockShake,
      y: lerp(395, 448, u),
      z: Math.sin(ang) * rad,
    },
    target: {
      x: -rx * shiftMag,
      y: lerp(176, 184, u),
      z: -rz * shiftMag,
    },
    fov: lerp(54, 51, u),
    roll: 0,
  };
}

function localWireframeMix(worldRadius: number, t: number): number {
  if (t < 9.95) return 0;
  const scanFront = (t - 9.95) * 490;
  return smoothstep(worldRadius - 35, worldRadius + 55, scanFront);
}

function drawPolygon(
  ctx: CanvasRenderingContext2D,
  pts: { x: number; y: number }[],
  fill?: string | CanvasGradient,
  stroke?: string,
  lineWidth = 1.2,
): void {
  if (pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function draw3DRing(
  ctx: CanvasRenderingContext2D,
  cam: Camera3D,
  basis: Basis3D,
  w: number,
  h: number,
  radius: number,
  y: number,
  segments: number,
  stroke: string,
  lineWidth: number,
  dash?: number[],
): void {
  ctx.save();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  let started = false;
  for (let i = 0; i <= segments; i++) {
    const ang = (i / segments) * Math.PI * 2;
    const p = project(
      { x: Math.cos(ang) * radius, y, z: Math.sin(ang) * radius },
      cam,
      basis,
      w,
      h,
    );
    if (!p) {
      started = false;
      continue;
    }
    if (!started) {
      ctx.moveTo(p.x, p.y);
      started = true;
    } else {
      ctx.lineTo(p.x, p.y);
    }
  }
  ctx.stroke();
  ctx.restore();
}

function drawAnamorphicFlare(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  colorCore: string,
  colorOuter: string,
  alpha: number,
): void {
  if (alpha <= 0.01 || rx < 2) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const g = ctx.createLinearGradient(x - rx, y, x + rx, y);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(0.35, colorOuter);
  g.addColorStop(0.5, colorCore);
  g.addColorStop(0.65, colorOuter);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, Math.max(1.2, ry), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Oriented, optionally tapered 3D architectural prism (authentic Hiroshi Kato Tokyo-3 & Hiromasa Ogura Niihama detailing!)
function drawOrientedPrism(
  ctx: CanvasRenderingContext2D,
  cx: number,
  y0: number,
  cz: number,
  bw: number,
  bh: number,
  bd: number,
  yaw: number,
  topScale: number,
  cam: Camera3D,
  basis: Basis3D,
  w: number,
  h: number,
  towerCenterZ: number,
  alertMix: number,
  wireMix: number,
  palette: number,
  seed: number,
  warmRatio: number,
  detailMode: number,
): void {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const hw0 = bw * 0.5;
  const hd0 = bd * 0.5;
  const hw1 = hw0 * topScale;
  const hd1 = hd0 * topScale;
  const y1 = y0 + bh;

  const toWorld = (lx: number, ly: number, lz: number): Vec3 => ({
    x: cx + lx * cy - lz * sy,
    y: ly,
    z: cz + lx * sy + lz * cy,
  });

  const corners: Vec3[] = [
    toWorld(-hw0, y0, -hd0),
    toWorld(hw0, y0, -hd0),
    toWorld(hw0, y0, hd0),
    toWorld(-hw0, y0, hd0),
    toWorld(-hw1, y1, -hd1),
    toWorld(hw1, y1, -hd1),
    toWorld(hw1, y1, hd1),
    toWorld(-hw1, y1, hd1),
  ];

  const P: ProjPt[] = [];
  for (let i = 0; i < 8; i++) {
    const p = project(corners[i], cam, basis, w, h);
    if (!p) return;
    P.push(p);
  }

  const originW = toWorld(0, 0, 0);
  const dirF = norm(sub(toWorld(0, 0, -1), originW));
  const dirR = norm(sub(toWorld(1, 0, 0), originW));
  const dirB = norm(sub(toWorld(0, 0, 1), originW));
  const dirL = norm(sub(toWorld(-1, 0, 0), originW));
  const midY = (y0 + y1) * 0.5;
  const mhW = (hw0 + hw1) * 0.5;
  const mhD = (hd0 + hd1) * 0.5;

  const faces: {
    idx: [number, number, number, number];
    normal: Vec3;
    center: Vec3;
    top: boolean;
  }[] = [
    { idx: [0, 1, 5, 4], normal: dirF, center: toWorld(0, midY, -mhD), top: false },
    { idx: [1, 2, 6, 5], normal: dirR, center: toWorld(mhW, midY, 0), top: false },
    { idx: [2, 3, 7, 6], normal: dirB, center: toWorld(0, midY, mhD), top: false },
    { idx: [3, 0, 4, 7], normal: dirL, center: toWorld(-mhW, midY, 0), top: false },
    { idx: [4, 5, 6, 7], normal: { x: 0, y: 1, z: 0 }, center: { x: cx, y: y1, z: cz }, top: true },
  ];

  const depthDelta = P[0].z - towerCenterZ;
  const fogAmt = wireMix > 0.5 ? 0 : clamp((depthDelta - 80) / 520, 0, 0.52);

  const strokeCol =
    wireMix > 0.35
      ? seed % 5 === 0
        ? `rgba(255, 198, 102, ${lerp(0.38, 0.84, wireMix)})`
        : `rgba(88, 232, 255, ${lerp(0.36, 0.88, wireMix)})`
      : fogAmt > 0.24
        ? alertMix > 0.5
          ? "#260b16"
          : "#1d1f38"
        : "#080c15";
  const strokeW = wireMix > 0.5 ? 0.95 : detailMode === 0 && bh < 24 ? 0.9 : 1.2;

  for (const f of faces) {
    if (dot(f.normal, sub(cam.pos, f.center)) <= 0 && wireMix < 0.78) continue;
    const pts = [P[f.idx[0]], P[f.idx[1]], P[f.idx[2]], P[f.idx[3]]];
    const ndl = dot(f.normal, KEY_LIGHT);

    let fill: string;
    if (wireMix > 0.75) {
      fill = "rgba(5, 18, 32, 0.42)";
    } else if (alertMix > 0.5) {
      // Gunmetal armor collars stay darker than main glass/concrete walls
      if (detailMode === 3) {
        fill = f.top ? "#3e1423" : ndl > 0.25 ? "#31101d" : "#18070f";
      } else {
        fill = f.top
          ? "#5e2035"
          : ndl > 0.32
            ? "#49192b"
            : ndl > -0.15
              ? "#2a0f1e"
              : "#150812";
      }
    } else if (detailMode === 3) {
      // Sleek Tokyo-3 Dark Gunmetal-Titanium Armor Collar (replaces gaudy yellow stripes!)
      fill = f.top
        ? "#3d4863"
        : ndl > 0.28
          ? "#38415b"
          : ndl > -0.15
            ? "#1e273d"
            : "#101626";
    } else if (palette === 0) {
      // Family 0: Niihama Teal-Slate Curtain Wall Glass (*Ghost in the Shell*)
      fill = f.top
        ? "#4b657d"
        : ndl > 0.32
          ? "#425c75"
          : ndl > -0.15
            ? "#20344c"
            : "#111d2e";
    } else if (palette === 1) {
      // Family 1: Tokyo-3 Titanium-Indigo Armored Concrete (*Evangelion*)
      fill = f.top
        ? "#5b5e82"
        : ndl > 0.32
          ? "#574d6c"
          : ndl > -0.15
            ? "#2a3554"
            : "#141c30";
    } else {
      // Family 2: Warm Twilight Mauve-Concrete Megablock (*Akira / Patlabor 2*)
      fill = f.top
        ? "#685876"
        : ndl > 0.32
          ? "#654c66"
          : ndl > -0.15
            ? "#322c4a"
            : "#18162b";
    }

    drawPolygon(ctx, pts, fill, strokeCol, strokeW);

    // Crisp 1989 cel sunlit bevel rim along upper/left lit edge
    if (!f.top && wireMix < 0.45 && ndl > 0.24 && bh > 18) {
      ctx.strokeStyle =
        alertMix > 0.5
          ? "rgba(255, 124, 142, 0.68)"
          : "rgba(255, 202, 144, 0.62)";
      ctx.lineWidth = Math.max(0.95, pts[0].s * 1.0);
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[3].x, pts[3].y);
      ctx.lineTo(pts[2].x, pts[2].y);
      ctx.stroke();
    }

    // Refined Tokyo-3 Mechanical Armor Collar Detail (razor-thin amber trim seam + recessed armor vents + red corner lock LED!)
    if (!f.top && detailMode === 3 && wireMix < 0.5 && pts[0].s > 0.85) {
      const facePxW = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      if (facePxW > 8) {
        // Fine 1px top amber/crimson mechanical trim pinstripe
        ctx.strokeStyle =
          alertMix > 0.5
            ? "rgba(255, 96, 118, 0.78)"
            : "rgba(245, 182, 84, 0.65)";
        ctx.lineWidth = Math.max(0.85, pts[0].s * 0.9);
        ctx.beginPath();
        ctx.moveTo(lerp(pts[0].x, pts[3].x, 0.82), lerp(pts[0].y, pts[3].y, 0.82));
        ctx.lineTo(lerp(pts[1].x, pts[2].x, 0.82), lerp(pts[1].y, pts[2].y, 0.82));
        ctx.stroke();

        // Dark vertical hydraulic lock slots
        ctx.strokeStyle = "rgba(6, 9, 16, 0.75)";
        ctx.lineWidth = Math.max(0.9, pts[0].s * 1.1);
        ctx.beginPath();
        for (const sf of [0.28, 0.5, 0.72]) {
          ctx.moveTo(
            lerp(lerp(pts[0].x, pts[1].x, sf), lerp(pts[3].x, pts[2].x, sf), 0.18),
            lerp(lerp(pts[0].y, pts[1].y, sf), lerp(pts[3].y, pts[2].y, sf), 0.18),
          );
          ctx.lineTo(
            lerp(lerp(pts[0].x, pts[1].x, sf), lerp(pts[3].x, pts[2].x, sf), 0.68),
            lerp(lerp(pts[0].y, pts[1].y, sf), lerp(pts[3].y, pts[2].y, sf), 0.68),
          );
        }
        ctx.stroke();
      }
    }

    // Jewel-like Multi-Bay Micro-Window Tapestry & Tokyo-3 Armored Rail Grooves!
    if (!f.top && (detailMode === 1 || detailMode === 2) && wireMix < 0.58 && pts[0].s > 0.68) {
      const facePxW = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      if (facePxW > 7) {
        if (detailMode === 1 && facePxW > 12) {
          const rL0 = { x: lerp(pts[0].x, pts[1].x, 0.44), y: lerp(pts[0].y, pts[1].y, 0.44) };
          const rR0 = { x: lerp(pts[0].x, pts[1].x, 0.56), y: lerp(pts[0].y, pts[1].y, 0.56) };
          const rR1 = { x: lerp(pts[3].x, pts[2].x, 0.56), y: lerp(pts[3].y, pts[2].y, 0.56) };
          const rL1 = { x: lerp(pts[3].x, pts[2].x, 0.44), y: lerp(pts[3].y, pts[2].y, 0.44) };
          drawPolygon(
            ctx,
            [rL0, rR0, rR1, rL1],
            alertMix > 0.5 ? "rgba(11, 4, 8, 0.76)" : "rgba(7, 11, 22, 0.74)",
          );
        }

        const mullionCols = detailMode === 2 ? [0.2, 0.4, 0.6, 0.8] : [0.32, 0.68];
        ctx.strokeStyle =
          alertMix > 0.5 ? "rgba(16, 5, 11, 0.52)" : "rgba(8, 13, 25, 0.50)";
        ctx.lineWidth = Math.max(0.6, pts[0].s * 0.68);
        ctx.beginPath();
        for (const mf of mullionCols) {
          ctx.moveTo(lerp(pts[0].x, pts[1].x, mf), lerp(pts[0].y, pts[1].y, mf));
          ctx.lineTo(lerp(pts[3].x, pts[2].x, mf), lerp(pts[3].y, pts[2].y, mf));
        }
        ctx.stroke();

        const rows = Math.min(16, Math.max(4, Math.floor(bh / (detailMode === 2 ? 7.8 : 10.5))));
        const bays: [number, number][] =
          detailMode === 2
            ? [
                [0.05, 0.17],
                [0.23, 0.37],
                [0.43, 0.57],
                [0.63, 0.77],
                [0.83, 0.95],
              ]
            : [
                [0.08, 0.24],
                [0.28, 0.39],
                [0.61, 0.72],
                [0.76, 0.92],
              ];
        for (let r = 1; r <= rows; r++) {
          const frac = r / (rows + 1);
          const ax = lerp(pts[0].x, pts[3].x, frac);
          const ay = lerp(pts[0].y, pts[3].y, frac);
          const bx = lerp(pts[1].x, pts[2].x, frac);
          const by = lerp(pts[1].y, pts[2].y, frac);

          if (r % 5 === 0) {
            ctx.strokeStyle = "#070b14";
            ctx.lineWidth = Math.max(1.2, pts[0].s * 1.85);
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
            continue;
          }
          if ((seed + r * 11) % 6 === 0) continue;
          const hash = (seed + r * 17) % 10;
          const isWarm = hash / 10 < warmRatio * 0.68 + 0.22;
          const isMint = !isWarm && hash % 2 === 0;
          ctx.strokeStyle =
            alertMix > 0.5
              ? isWarm
                ? "rgba(255, 188, 102, 0.82)"
                : "rgba(255, 86, 114, 0.70)"
              : isWarm
                ? "rgba(255, 222, 148, 0.86)"
                : isMint
                  ? "rgba(148, 252, 224, 0.72)"
                  : "rgba(116, 228, 255, 0.72)";
          ctx.lineWidth = Math.max(0.85, pts[0].s * 1.15);
          ctx.beginPath();
          for (let bi = 0; bi < bays.length; bi++) {
            if ((seed + r * 13 + bi * 7) % 4 === 0) continue;
            const s0 = bays[bi][0];
            const s1 = bays[bi][1];
            ctx.moveTo(lerp(ax, bx, s0), lerp(ay, by, s0));
            ctx.lineTo(lerp(ax, bx, s1), lerp(ay, by, s1));
          }
          ctx.stroke();
        }
      }
    }

    // Subtle window light strip on low-rise carpet podiums
    if (!f.top && detailMode === 0 && bh >= 10 && bh <= 24 && wireMix < 0.5 && pts[0].s > 0.95) {
      const ax = lerp(pts[0].x, pts[3].x, 0.58);
      const ay = lerp(pts[0].y, pts[3].y, 0.58);
      const bx = lerp(pts[1].x, pts[2].x, 0.58);
      const by = lerp(pts[1].y, pts[2].y, 0.58);
      ctx.strokeStyle =
        alertMix > 0.5
          ? "rgba(255, 128, 140, 0.44)"
          : seed % 2 === 0
            ? "rgba(255, 212, 138, 0.48)"
            : "rgba(112, 226, 255, 0.42)";
      ctx.lineWidth = Math.max(0.8, pts[0].s * 0.95);
      ctx.beginPath();
      ctx.moveTo(lerp(ax, bx, 0.16), lerp(ay, by, 0.16));
      ctx.lineTo(lerp(ax, bx, 0.84), lerp(ay, by, 0.84));
      ctx.stroke();
    }

    // Multi-plane atmospheric perspective glaze on distant skyline!
    if (fogAmt > 0.03 && wireMix < 0.5) {
      drawPolygon(
        ctx,
        pts,
        alertMix > 0.5
          ? `rgba(104, 22, 44, ${fogAmt})`
          : `rgba(112, 72, 112, ${fogAmt})`,
      );
    }
  }
}

// 8-Sided Faceted Octagonal Prism (Chamfered Corporate Spires & Cryo Reactor Domes)
function drawOctagonalPrism(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cz: number,
  y0: number,
  y1: number,
  r0: number,
  r1: number,
  rotOffset: number,
  cam: Camera3D,
  basis: Basis3D,
  w: number,
  h: number,
  towerCenterZ: number,
  alertMix: number,
  wireMix: number,
  drawGlassBands: boolean,
  seed: number,
): void {
  const sides = 8;
  const lo: MaybeProj[] = [];
  const hi: MaybeProj[] = [];
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + rotOffset;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    lo.push(project({ x: cx + ca * r0, y: y0, z: cz + sa * r0 }, cam, basis, w, h));
    hi.push(project({ x: cx + ca * r1, y: y1, z: cz + sa * r1 }, cam, basis, w, h));
  }
  if (lo.some((p) => !p) || hi.some((p) => !p)) return;
  const L = lo as ProjPt[];
  const H = hi as ProjPt[];
  const fogAmt = wireMix > 0.5 ? 0 : clamp((L[0].z - towerCenterZ - 80) / 520, 0, 0.5);
  const stroke =
    wireMix > 0.35
      ? `rgba(88, 232, 255, ${lerp(0.38, 0.86, wireMix)})`
      : "#080c15";

  for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides;
    const ma = ((i + 0.5) / sides) * Math.PI * 2 + rotOffset;
    const fn = { x: Math.cos(ma), y: (r0 - r1) / Math.max(8, y1 - y0), z: Math.sin(ma) };
    const fc = {
      x: cx + Math.cos(ma) * ((r0 + r1) * 0.5),
      y: (y0 + y1) * 0.5,
      z: cz + Math.sin(ma) * ((r0 + r1) * 0.5),
    };
    if (dot(fn, sub(cam.pos, fc)) <= 0 && wireMix < 0.78) continue;
    const ndl = dot(norm(fn), KEY_LIGHT);
    const fill =
      wireMix > 0.75
        ? "rgba(6, 22, 38, 0.44)"
        : alertMix > 0.5
          ? ndl > 0.25
            ? "#4d1a2d"
            : ndl > -0.2
              ? "#2c101f"
              : "#160812"
          : ndl > 0.25
            ? "#4c6082"
            : ndl > -0.2
              ? "#263858"
              : "#131e34";
    const pts = [L[i], L[j], H[j], H[i]];
    drawPolygon(ctx, pts, fill, stroke, wireMix > 0.5 ? 0.95 : 1.12);

    if (drawGlassBands && wireMix < 0.55 && L[i].s > 0.74) {
      const bh = y1 - y0;
      const rows = Math.min(13, Math.max(3, Math.floor(bh / 9.5)));
      ctx.lineWidth = Math.max(0.85, L[i].s * 1.1);
      for (let r = 1; r <= rows; r++) {
        if (r % 4 === 0 || (seed + r * 7 + i) % 3 === 0) continue;
        const fr = r / (rows + 1);
        ctx.strokeStyle =
          alertMix > 0.5
            ? (r + i) % 2 === 0
              ? "rgba(255, 184, 100, 0.76)"
              : "rgba(255, 92, 118, 0.66)"
            : (r + i) % 2 === 0
              ? "rgba(128, 238, 255, 0.74)"
              : "rgba(255, 222, 148, 0.78)";
        ctx.beginPath();
        ctx.moveTo(lerp(L[i].x, H[i].x, fr), lerp(L[i].y, H[i].y, fr));
        ctx.lineTo(lerp(L[j].x, H[j].x, fr), lerp(L[j].y, H[j].y, fr));
        ctx.stroke();
      }
    }
    if (fogAmt > 0.03 && wireMix < 0.5) {
      drawPolygon(
        ctx,
        pts,
        alertMix > 0.5
          ? `rgba(104, 22, 44, ${fogAmt})`
          : `rgba(112, 72, 112, ${fogAmt})`,
      );
    }
  }
  drawPolygon(
    ctx,
    H,
    wireMix > 0.75
      ? "rgba(8, 26, 44, 0.48)"
      : alertMix > 0.5
        ? "#612136"
        : "#5a678a",
    stroke,
    1.05,
  );
}

// Render all 5 Tokyo-3 & Niihama 3D Building Archetypes!
function drawCityBuilding(
  ctx: CanvasRenderingContext2D,
  b: CityBuilding,
  cam: Camera3D,
  basis: Basis3D,
  w: number,
  h: number,
  t: number,
  towerCenterZ: number,
  alertMix: number,
  wireMix: number,
): void {
  const cy = Math.cos(b.yaw);
  const sy = Math.sin(b.yaw);
  let apexY = b.h;

  if (b.archetype === 0) {
    // ARCHETYPE 0: Tokyo-3 Retractable Armored Fortress Monolith (`兵装ビル`)
    const skirtH = Math.min(16, b.h * 0.16);
    drawOrientedPrism(
      ctx, b.x, 0, b.z, b.w * 1.28, skirtH, b.d * 1.28, b.yaw, 0.85,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, b.palette, b.seed + 3, b.warmRatio, 3,
    );
    drawOrientedPrism(
      ctx, b.x, skirtH, b.z, b.w, b.h - skirtH, b.d, b.yaw, 0.96,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, b.palette, b.seed, b.warmRatio, 1,
    );
    const shY = b.h * 0.76;
    drawOrientedPrism(
      ctx, b.x, shY, b.z, b.w * 1.10, b.h * 0.08, b.d * 1.06, b.yaw, 0.94,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, b.palette, b.seed + 19, b.warmRatio, 3,
    );
    const capH = b.h * 0.13;
    drawOrientedPrism(
      ctx, b.x, b.h, b.z, b.w * 0.70, capH, b.d * 0.70, b.yaw, 0.68,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, b.palette, b.seed + 29, b.warmRatio, 0,
    );
    apexY = b.h + capH;
  } else if (b.archetype === 1) {
    // ARCHETYPE 1: Niihama Twin-Core Skybridge Arcology (*Ghost in the Shell*)
    const podH = Math.min(15, b.h * 0.14);
    drawOrientedPrism(
      ctx, b.x, 0, b.z, b.w * 1.10, podH, b.d * 1.08, b.yaw, 0.95,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, b.palette, b.seed + 5, b.warmRatio, 0,
    );
    const sep = b.w * 0.31;
    const twW = b.w * 0.38;
    const hA = b.h;
    const hB = b.h * 0.88;
    const xA = b.x - cy * sep;
    const zA = b.z - sy * sep;
    const xB = b.x + cy * sep;
    const zB = b.z + sy * sep;
    const pA = project({ x: xA, y: hA * 0.5, z: zA }, cam, basis, w, h);
    const pB = project({ x: xB, y: hB * 0.5, z: zB }, cam, basis, w, h);
    const drawTwinA = () =>
      drawOrientedPrism(
        ctx, xA, podH, zA, twW, hA - podH, b.d * 0.92, b.yaw, 0.98,
        cam, basis, w, h, towerCenterZ, alertMix, wireMix, b.palette, b.seed + 11, b.warmRatio, 2,
      );
    const drawTwinB = () =>
      drawOrientedPrism(
        ctx, xB, podH, zB, twW, hB - podH, b.d * 0.92, b.yaw, 0.98,
        cam, basis, w, h, towerCenterZ, alertMix, wireMix, b.palette, b.seed + 23, b.warmRatio, 2,
      );
    const drawSkybridges = () => {
      for (const bf of [0.48, 0.72]) {
        drawOrientedPrism(
          ctx, b.x, b.h * bf, b.z, sep * 1.55, 5.2, b.d * 0.42, b.yaw, 1.0,
          cam, basis, w, h, towerCenterZ, alertMix, wireMix, b.palette, b.seed + 41, 1.0, 3,
        );
      }
    };
    if (pA && pB && pA.z > pB.z) {
      drawTwinA();
      drawSkybridges();
      drawTwinB();
    } else {
      drawTwinB();
      drawSkybridges();
      drawTwinA();
    }
    // Rooftop mechanical cooling unit + Niihama lattice derrick crane
    drawOrientedPrism(
      ctx, xB, hB, zB, twW * 0.52, 6.5, b.d * 0.44, b.yaw, 0.9,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, b.palette, b.seed + 59, b.warmRatio, 0,
    );
    if (b.hasCrane) {
      const cBase = project({ x: xA, y: hA, z: zA }, cam, basis, w, h);
      const cMast = project({ x: xA, y: hA + 15, z: zA }, cam, basis, w, h);
      const cTip = project(
        { x: xA + cy * 17, y: hA + 22, z: zA + sy * 17 },
        cam,
        basis,
        w,
        h,
      );
      if (cBase && cMast && cTip && cBase.z < 980) {
        ctx.strokeStyle =
          wireMix > 0.5
            ? "rgba(88, 232, 255, 0.85)"
            : alertMix > 0.5
              ? "#ff8496"
              : "#d6a86c";
        ctx.lineWidth = Math.max(0.95, cBase.s * 1.05);
        ctx.beginPath();
        ctx.moveTo(cBase.x, cBase.y);
        ctx.lineTo(cMast.x, cMast.y);
        ctx.lineTo(cTip.x, cTip.y);
        ctx.lineTo(cBase.x, cBase.y);
        ctx.stroke();
      }
    }
    apexY = hA;
  } else if (b.archetype === 2) {
    // ARCHETYPE 2: Chamfered Octagonal Corporate Spire + Glowing Glass Elevator Spine
    const rMain = Math.min(b.w, b.d) * 0.54;
    drawOctagonalPrism(
      ctx, b.x, b.z, 0, b.h * 0.82, rMain * 1.08, rMain * 0.96, b.yaw,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, true, b.seed,
    );
    drawOctagonalPrism(
      ctx, b.x, b.z, b.h * 0.82, b.h, rMain * 0.72, rMain * 0.52, b.yaw,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, false, b.seed + 17,
    );
    const toCenter = norm({ x: -b.x, y: 0, z: -b.z });
    const e0 = project(
      { x: b.x + toCenter.x * rMain, y: 8, z: b.z + toCenter.z * rMain },
      cam,
      basis,
      w,
      h,
    );
    const e1 = project(
      { x: b.x + toCenter.x * (rMain * 0.94), y: b.h * 0.8, z: b.z + toCenter.z * (rMain * 0.94) },
      cam,
      basis,
      w,
      h,
    );
    if (e0 && e1 && e0.z < 920 && wireMix < 0.7) {
      ctx.strokeStyle =
        alertMix > 0.5 ? "rgba(255, 118, 134, 0.78)" : "rgba(138, 240, 255, 0.78)";
      ctx.lineWidth = Math.max(1.05, e0.s * 1.4);
      ctx.beginPath();
      ctx.moveTo(e0.x, e0.y);
      ctx.lineTo(e1.x, e1.y);
      ctx.stroke();
      const carU = 0.5 + 0.45 * Math.sin(t * 0.7 + b.seed);
      ctx.fillStyle = "#fff6d6";
      ctx.beginPath();
      ctx.arc(lerp(e0.x, e1.x, carU), lerp(e0.y, e1.y, carU), Math.max(1.2, e0.s * 1.7), 0, Math.PI * 2);
      ctx.fill();
    }
    apexY = b.h;
  } else if (b.archetype === 3) {
    // ARCHETYPE 3: Stepped Brutalist Ziggurat & Exoskeleton Megablock
    const h1 = b.h * 0.46;
    const h2 = b.h * 0.32;
    const h3 = b.h * 0.22;
    drawOrientedPrism(
      ctx, b.x, 0, b.z, b.w * 1.16, h1, b.d * 1.16, b.yaw, 0.88,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, b.palette, b.seed, b.warmRatio, 2,
    );
    drawOrientedPrism(
      ctx, b.x, h1, b.z, b.w * 0.84, h2, b.d * 0.84, b.yaw, 0.88,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, b.palette, b.seed + 13, b.warmRatio, 1,
    );
    drawOrientedPrism(
      ctx, b.x, h1 + h2, b.z, b.w * 0.54, h3, b.d * 0.54, b.yaw, 0.82,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, b.palette, b.seed + 27, b.warmRatio, 2,
    );
    apexY = b.h;
  } else {
    // ARCHETYPE 4: Inner-Core Cylindrical Cryo / Anti-Gravity Sub-Station Dome
    const rCyl = Math.min(b.w, b.d) * 0.56;
    drawOctagonalPrism(
      ctx, b.x, b.z, 0, b.h * 0.72, rCyl * 1.06, rCyl, b.yaw,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, false, b.seed,
    );
    drawOctagonalPrism(
      ctx, b.x, b.z, b.h * 0.72, b.h, rCyl * 0.92, rCyl * 0.38, b.yaw,
      cam, basis, w, h, towerCenterZ, alertMix, wireMix, false, b.seed + 9,
    );
    apexY = b.h;
  }

  // Vertical Glowing Niihama Cyber-Signboard Strip on Flank of Select Commercial Arcologies!
  if (b.hasNeonSign && wireMix < 0.62) {
    const sx = b.x + cy * (b.w * 0.52);
    const sz = b.z + sy * (b.w * 0.52);
    const s0 = project({ x: sx, y: b.h * 0.42, z: sz }, cam, basis, w, h);
    const s1 = project({ x: sx, y: b.h * 0.74, z: sz }, cam, basis, w, h);
    if (s0 && s1 && s0.z < 920) {
      ctx.strokeStyle =
        alertMix > 0.5
          ? "rgba(255, 84, 114, 0.88)"
          : b.seed % 2 === 0
            ? "rgba(92, 242, 255, 0.86)"
            : "rgba(255, 134, 176, 0.84)";
      ctx.lineWidth = Math.max(1.4, s0.s * 2.1);
      ctx.beginPath();
      ctx.moveTo(s0.x, s0.y);
      ctx.lineTo(s1.x, s1.y);
      ctx.stroke();
    }
  }

  // Rooftop Aviation Beacon Mast
  if (b.hasSpire) {
    const p0 = project({ x: b.x, y: apexY, z: b.z }, cam, basis, w, h);
    const p1 = project({ x: b.x, y: apexY + 23, z: b.z }, cam, basis, w, h);
    if (p0 && p1 && p0.z < 1200) {
      ctx.strokeStyle =
        wireMix > 0.5 ? "rgba(88, 232, 255, 0.85)" : "#121a2b";
      ctx.lineWidth = Math.max(0.85, p0.s * 1.0);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
      const pulse = 0.55 + 0.45 * Math.sin(t * 5.5 + b.seed);
      ctx.fillStyle =
        alertMix > 0.5
          ? `rgba(255, 68, 92, ${0.65 + 0.35 * pulse})`
          : `rgba(255, 96, 108, ${0.55 + 0.4 * pulse})`;
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, Math.max(1.25, p1.s * 1.8), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

// Authentic 1989 Studio Ghibli / Gainax / Production I.G 4-Tier Clipped Nicker-Gouache Cloud Sea (`雲海` + `入道雲`)!
function drawGouacheCloudSea(
  ctx: CanvasRenderingContext2D,
  cam: Camera3D,
  basis: Basis3D,
  w: number,
  h: number,
  t: number,
  reduced: boolean,
  alertMix: number,
  globalWire: number,
): void {
  if (globalWire >= 0.92) return;
  const fade = 1 - globalWire * 0.92;

  // Compute true projected horizon line Y
  const horizonRef = project(
    {
      x: cam.target.x - cam.pos.x * 2.5,
      y: -155,
      z: cam.target.z - cam.pos.z * 2.5,
    },
    cam,
    basis,
    w,
    h,
  );
  const horizonY = horizonRef
    ? clamp(horizonRef.y, h * 0.48, h * 0.76)
    : h * 0.62;

  // 1. Blazing Sunset / Crimson Horizon Solar Halation Glow
  const sunP = project({ x: -980, y: 35, z: -1240 }, cam, basis, w, h);
  const hx = sunP ? clamp(sunP.x, w * 0.16, w * 0.84) : w * 0.72;
  const hy = clamp(horizonY - h * 0.03, h * 0.38, h * 0.72);
  const sunR = w * 0.45;
  const sg = ctx.createRadialGradient(hx, hy, sunR * 0.02, hx, hy, sunR);
  if (alertMix > 0.5) {
    sg.addColorStop(0, `rgba(255, 146, 158, ${0.65 * fade})`);
    sg.addColorStop(0.28, `rgba(224, 38, 72, ${0.38 * fade})`);
    sg.addColorStop(0.65, `rgba(92, 14, 36, ${0.18 * fade})`);
    sg.addColorStop(1, "rgba(42, 8, 20, 0)");
  } else {
    sg.addColorStop(0, `rgba(255, 242, 186, ${0.80 * fade})`);
    sg.addColorStop(0.22, `rgba(252, 158, 102, ${0.46 * fade})`);
    sg.addColorStop(0.55, `rgba(164, 72, 104, ${0.22 * fade})`);
    sg.addColorStop(1, "rgba(28, 22, 48, 0)");
  }
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, w, h);

  // 2. Crisp Hand-Brushed High-Altitude Twilight Cirrus Wisps (`巻雲`)
  for (let i = 0; i < 6; i++) {
    const cx = ((i * 0.19 + 0.11 + (reduced ? 0 : t * 0.0018)) % 1.15) * w - w * 0.05;
    const cy = h * (0.20 + (i % 3) * 0.065);
    const rw = w * (0.11 + (i % 2) * 0.06);
    ctx.fillStyle =
      alertMix > 0.5
        ? "rgba(255, 118, 138, 0.11)"
        : "rgba(255, 206, 154, 0.14)";
    ctx.beginPath();
    ctx.moveTo(cx - rw, cy + 2);
    ctx.quadraticCurveTo(cx - rw * 0.25, cy - 5, cx + rw, cy);
    ctx.quadraticCurveTo(cx + rw * 0.1, cy + 3, cx - rw, cy + 2);
    ctx.fill();
  }

  // 3. Distant Towering Anvil Cumulonimbus & Sculpted Cauliflower Cloud Banks (drawn behind near cloud-sea swells!)
  // Uses Nonzero-Winding Multi-Circle Union + Clip + 4 Crisp Cel-Gouache Tonal Layers = ZERO internal ring/worm seams!
  const projectedClouds: { z: number; cp: ProjPt; c: CloudCluster }[] = [];
  for (const c of WORLD.clouds) {
    const driftAng = c.ang + (reduced ? 0 : t * 0.0045);
    const cp = project(
      {
        x: Math.cos(driftAng) * c.dist,
        y: c.y,
        z: Math.sin(driftAng) * c.dist,
      },
      cam,
      basis,
      w,
      h,
    );
    if (!cp || cp.z > 3500) continue;
    projectedClouds.push({ z: cp.z, cp, c });
  }
  projectedClouds.sort((a, b) => b.z - a.z);

  for (const item of projectedClouds) {
    const { cp, c } = item;
    const sc = c.scale * cp.s;
    if (sc < 18 || sc > w * 0.72) continue;

    // Direction toward the horizon sun from this cloud's screen position
    const sunDx = clamp((hx - cp.x) / (w * 0.45), -1, 1);
    const rimSignX = sunDx >= 0 ? 1 : -1;
    const rimStrength = 0.55 + 0.45 * (1 - Math.min(1, Math.abs(hx - cp.x) / (w * 0.75)));
    const baseBottomY = cp.y + sc * 0.28;
    const topApexY = cp.y - sc * (c.isAnvil ? 1.32 : 0.68);

    const traceTuft = (tf: CloudTuft, ox: number, oy: number, rMul = 1.0) => {
      const tx = cp.x + tf.cx * sc + ox;
      const ty = cp.y - tf.cy * sc + oy;
      const rm = tf.rMain * sc * rMul;
      ctx.moveTo(tx + rm, ty);
      ctx.arc(tx, ty, rm, 0, Math.PI * 2);
      for (const kn of tf.knuckles) {
        const kx = tx + kn.dx * sc;
        const ky = ty - kn.dy * sc;
        const kr = kn.r * sc * rMul;
        ctx.moveTo(kx + kr, ky);
        ctx.arc(kx, ky, kr, 0, Math.PI * 2);
      }
    };

    ctx.save();
    // 1. Clip to the unified outer silhouette of all tufts combined (crisp cauliflower outline!)
    ctx.beginPath();
    for (const tf of c.tufts) traceTuft(tf, 0, 0, 1.0);
    ctx.clip();

    // Foundation deep atmospheric shadow wash across entire cloud mass
    const gBase = ctx.createLinearGradient(0, topApexY, 0, baseBottomY);
    if (alertMix > 0.5) {
      gBase.addColorStop(0, "#3a1023");
      gBase.addColorStop(1, "#180610");
    } else {
      gBase.addColorStop(0, "#352c54");
      gBase.addColorStop(1, "#181b36");
    }
    ctx.fillStyle = gBase;
    ctx.fillRect(cp.x - sc * 1.5, topApexY - sc * 0.3, sc * 3.0, baseBottomY - topApexY + sc * 0.6);

    // 2. Sculpt EACH overlapping billow tuft back-to-front with 4-step Gouache Crescent Carving!
    // Every tuft gets a delicate 12% sunlit rim crescent, warm terracotta-rose upper dome,
    // dusty mauve-violet mid-belly, and deep Prussian shadow fold — creating rich 3D internal cloud crevices!
    const tuftMidGrad = ctx.createLinearGradient(0, topApexY, 0, baseBottomY);
    if (alertMix > 0.5) {
      tuftMidGrad.addColorStop(0, "#962849");
      tuftMidGrad.addColorStop(0.55, "#681933");
      tuftMidGrad.addColorStop(1, "#380d1e");
    } else {
      tuftMidGrad.addColorStop(0, "#b86b6d");
      tuftMidGrad.addColorStop(0.5, "#7e4e6e");
      tuftMidGrad.addColorStop(1, "#44355c");
    }

    const tuftShadowGrad = ctx.createLinearGradient(0, topApexY, 0, baseBottomY);
    if (alertMix > 0.5) {
      tuftShadowGrad.addColorStop(0, "#54152b");
      tuftShadowGrad.addColorStop(0.55, "#360d1d");
      tuftShadowGrad.addColorStop(1, "#1d0711");
    } else {
      tuftShadowGrad.addColorStop(0, "#5a436b");
      tuftShadowGrad.addColorStop(0.55, "#362f56");
      tuftShadowGrad.addColorStop(1, "#1d203e");
    }

    for (const tf of c.tufts) {
      const tr = tf.rMain * sc;
      // Subtle gouache crease cast onto underlying chamber (gentle 0.18 alpha, never harsh dark outlines!)
      ctx.beginPath();
      traceTuft(tf, -rimSignX * tr * 0.11, tr * 0.13, 1.02);
      ctx.fillStyle = alertMix > 0.5 ? "rgba(26, 6, 15, 0.20)" : "rgba(24, 22, 48, 0.19)";
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      traceTuft(tf, 0, 0, 1.0);
      ctx.clip();

      // Selective Sunward Rim Lighting: ONLY outer sun-facing flanks & topmost anvil crowns catch bright gold-cream!
      const catchesDirectSun =
        tf.cy > (c.isAnvil ? 0.78 : 0.28) || tf.cx * rimSignX > 0.14;
      const catchesWarmShoulder =
        catchesDirectSun || tf.cy > 0.42 || tf.cx * rimSignX > -0.10;

      if (catchesDirectSun) {
        ctx.fillStyle =
          alertMix > 0.5
            ? `rgba(255, 192, 204, ${0.88 * rimStrength})`
            : `rgba(255, 236, 184, ${0.92 * rimStrength})`;
        ctx.fillRect(cp.x - sc * 1.4, topApexY - sc * 0.3, sc * 2.8, baseBottomY - topApexY + sc * 0.5);

        ctx.beginPath();
        traceTuft(tf, -rimSignX * tr * 0.075, tr * 0.065, 0.985);
        ctx.fillStyle = alertMix > 0.5 ? "#df466a" : "#ee9e70";
        ctx.fill();
      } else if (catchesWarmShoulder) {
        ctx.fillStyle = alertMix > 0.5 ? "#bf3458" : "#d8846e";
        ctx.fillRect(cp.x - sc * 1.4, topApexY - sc * 0.3, sc * 2.8, baseBottomY - topApexY + sc * 0.5);
      } else {
        ctx.fillStyle = tuftMidGrad;
        ctx.fillRect(cp.x - sc * 1.4, topApexY - sc * 0.3, sc * 2.8, baseBottomY - topApexY + sc * 0.5);
      }

      // Gouache mauve-rose mid-body
      ctx.beginPath();
      traceTuft(tf, -rimSignX * tr * 0.18, tr * 0.16, 0.97);
      ctx.fillStyle = tuftMidGrad;
      ctx.fill();

      // Velvet Prussian-indigo / wine shadow belly
      ctx.beginPath();
      traceTuft(tf, -rimSignX * tr * 0.38, tr * 0.34, 0.95);
      ctx.fillStyle = tuftShadowGrad;
      ctx.fill();

      ctx.restore();
    }

    // 3. Soft horizon mist wash melting the lower 30% of the cloud tower into the infinite Cloud Sea!
    const mistY0 = cp.y - sc * 0.22;
    const gMist = ctx.createLinearGradient(0, mistY0, 0, baseBottomY);
    if (alertMix > 0.5) {
      gMist.addColorStop(0, "rgba(48, 11, 26, 0)");
      gMist.addColorStop(0.68, "rgba(44, 10, 24, 0.78)");
      gMist.addColorStop(1, "rgba(28, 7, 16, 0.98)");
    } else {
      gMist.addColorStop(0, "rgba(58, 44, 78, 0)");
      gMist.addColorStop(0.68, "rgba(46, 38, 68, 0.78)");
      gMist.addColorStop(1, "rgba(24, 25, 48, 0.98)");
    }
    ctx.fillStyle = gMist;
    ctx.fillRect(cp.x - sc * 1.5, mistY0, sc * 3.0, baseBottomY - mistY0 + sc * 0.2);

    ctx.restore();
  }

  // 4. Infinite Perspective Horizontal Cloud-Sea Deck (`雲海`) stretching 0..w from Horizon to Bottom!
  for (const ridge of WORLD.horizonRidges) {
    const df = ridge.depthFrac;
    const baseLineY = lerp(horizonY + 4, h * 0.91, ridge.yOff);
    const ampPx = ridge.amp * (h / 720);
    const driftPx = reduced ? 0 : t * (2.5 + df * 9);

    const traceRidge = (offX: number, offY: number, rMul: number) => {
      ctx.beginPath();
      ctx.rect(-20, baseLineY, w + 40, h - baseLineY + 20);
      for (const pf of ridge.puffs) {
        const px = (((pf.u * (w + 160) + driftPx) % (w + 160)) - 80) + offX;
        const py = baseLineY - pf.dy * ampPx * 0.55 + offY;
        const rx = pf.rx * w * rMul;
        const ry = pf.ry * ampPx * rMul;
        ctx.moveTo(px + rx, py);
        ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
      }
    };

    ctx.save();
    traceRidge(0, 0, 1.0);
    ctx.clip();

    // Rim highlight across the entire upper contour of this cloud-sea shelf!
    const gShelfRim = ctx.createLinearGradient(0, baseLineY - ampPx * 1.5, 0, h);
    if (alertMix > 0.5) {
      gShelfRim.addColorStop(0, df < 0.4 ? "#ff889c" : "#c43458");
      gShelfRim.addColorStop(0.22, df < 0.4 ? "#7d1e3a" : "#591329");
      gShelfRim.addColorStop(1, "#16050e");
    } else {
      gShelfRim.addColorStop(0, df < 0.4 ? "#ffd396" : "#d88372");
      gShelfRim.addColorStop(0.20, df < 0.4 ? "#9a586d" : "#664369");
      gShelfRim.addColorStop(0.55, "#2b284b");
      gShelfRim.addColorStop(1, "#13172e");
    }
    ctx.fillStyle = gShelfRim;
    ctx.fillRect(0, baseLineY - ampPx * 2, w, h - (baseLineY - ampPx * 2));

    // Inner shadow shelf shifted slightly down & away from sun for crisp anime gouache ridge layering!
    traceRidge(hx > w * 0.5 ? -8 : 8, ampPx * 0.28, 0.94);
    const gShelfBody = ctx.createLinearGradient(0, baseLineY - ampPx, 0, h);
    if (alertMix > 0.5) {
      gShelfBody.addColorStop(0, df < 0.5 ? "#521428" : "#360c1b");
      gShelfBody.addColorStop(1, "#12040b");
    } else {
      gShelfBody.addColorStop(0, df < 0.5 ? "#4d3a62" : "#322b50");
      gShelfBody.addColorStop(0.6, "#1e203e");
      gShelfBody.addColorStop(1, "#101428");
    }
    ctx.fillStyle = gShelfBody;
    ctx.fill();

    ctx.restore();
  }

  ctx.restore();
}

function drawForegroundCloudbreak(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  reduced: boolean,
): void {
  if (reduced || t > 1.35) return;
  const u = smoothstep(0, 1.35, t);
  const alpha = (1 - u) * 0.86;
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const slide = u * w * 0.54;

  // Sculpted multi-knuckle foreground twilight cloud wings parting left & right (matches horizon gouache clouds!)
  const wingTufts: [number, number, number][] = [
    [0.02, 0.88, 0.11],
    [0.14, 0.85, 0.13],
    [0.28, 0.87, 0.10],
    [0.04, 0.72, 0.12],
    [0.17, 0.75, 0.10],
    [0.03, 0.56, 0.10],
    [0.11, 0.62, 0.085],
    [0.01, 0.42, 0.08],
  ];

  for (const side of [-1, 1]) {
    const traceWing = (ox: number, oy: number) => {
      ctx.beginPath();
      for (let i = 0; i < wingTufts.length; i++) {
        const [fx, fy, fr] = wingTufts[i];
        const cx = (side < 0 ? fx * w - slide : w - fx * w + slide) + ox;
        const cy = fy * h + oy;
        const r = fr * w;
        ctx.moveTo(cx + r, cy);
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        // Crisp asymmetric cauliflower knuckles around each foreground tuft
        for (let k = 0; k < 5; k++) {
          const a = -Math.PI * 0.85 + (k / 4) * Math.PI * 1.35 + i * 0.3;
          const kr = r * (0.36 + (k % 2) * 0.16);
          const kx = cx + Math.cos(a) * r * 0.72;
          const ky = cy + Math.sin(a) * r * 0.72;
          ctx.moveTo(kx + kr, ky);
          ctx.arc(kx, ky, kr, 0, Math.PI * 2);
        }
      }
    };

    ctx.save();
    traceWing(0, 0);
    ctx.clip();
    // Sunlit inner rim catching twilight glow
    ctx.fillStyle = "#f4ad7c";
    ctx.fillRect(0, 0, w, h);
    // Gouache mauve-rose mid-body
    traceWing(side * 9, 8);
    ctx.fillStyle = "#6c486e";
    ctx.fill();
    // Deep twilight indigo shadow core
    traceWing(side * 22, 19);
    ctx.fillStyle = "#1f2140";
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

// Floating Fortress Keel, Concentric Anti-Gravity Plasma Rings, Outrigger Piers & Niihama Canal Deck!
function drawFloatingKeelAndCityDeck(
  ctx: CanvasRenderingContext2D,
  cam: Camera3D,
  basis: Basis3D,
  w: number,
  h: number,
  t: number,
  alertMix: number,
): void {
  const segs = 24;
  const outerR = 442;
  const rimWire = localWireframeMix(outerR, t);
  const midWire = localWireframeMix(240, t);
  const coreWire = localWireframeMix(60, t);

  const keelTip = project({ x: 0, y: -146, z: 0 }, cam, basis, w, h);
  const deckTop: MaybeProj[] = [];
  const deckBot: MaybeProj[] = [];
  const keelUpper: MaybeProj[] = [];
  const keelLower: MaybeProj[] = [];

  for (let i = 0; i < segs; i++) {
    const ang = (i / segs) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    deckTop.push(project({ x: ca * outerR, y: 0, z: sa * outerR }, cam, basis, w, h));
    deckBot.push(project({ x: ca * (outerR - 12), y: -22, z: sa * (outerR - 12) }, cam, basis, w, h));
    keelUpper.push(project({ x: ca * 302, y: -58, z: sa * 302 }, cam, basis, w, h));
    keelLower.push(project({ x: ca * 134, y: -104, z: sa * 134 }, cam, basis, w, h));
  }

  const inkRim = rimWire > 0.45 ? "rgba(88, 232, 255, 0.78)" : "#070b14";
  const inkMid = midWire > 0.45 ? "rgba(88, 232, 255, 0.74)" : "#070b14";

  for (let i = 0; i < segs; i++) {
    const j = (i + 1) % segs;
    const ma = ((i + 0.5) / segs) * Math.PI * 2;
    const faceN = { x: Math.cos(ma), y: -0.38, z: Math.sin(ma) };
    const faceC = { x: Math.cos(ma) * 340, y: -42, z: Math.sin(ma) * 340 };
    if (dot(faceN, sub(cam.pos, faceC)) <= 0 && rimWire < 0.75) continue;
    const ndl = dot(norm(faceN), KEY_LIGHT);

    if (deckTop[i] && deckTop[j] && deckBot[j] && deckBot[i]) {
      const rimFill =
        rimWire > 0.75
          ? "rgba(7, 26, 44, 0.46)"
          : alertMix > 0.5
            ? ndl > 0.1
              ? "#461829"
              : i % 2 === 0
                ? "#2c0f1b"
                : "#1d0a13"
            : ndl > 0.1
              ? "#465170"
              : i % 2 === 0
                ? "#283552"
                : "#19233a";
      drawPolygon(
        ctx,
        [deckTop[i]!, deckTop[j]!, deckBot[j]!, deckBot[i]!],
        rimFill,
        inkRim,
        1.15,
      );
    }
    if (deckBot[i] && deckBot[j] && keelUpper[j] && keelUpper[i]) {
      const fill2 =
        midWire > 0.75
          ? "rgba(6, 20, 36, 0.38)"
          : alertMix > 0.5
            ? ndl > 0.15
              ? "#2e101d"
              : "#180912"
            : ndl > 0.15
              ? "#24314c"
              : "#121a2d";
      drawPolygon(
        ctx,
        [deckBot[i]!, deckBot[j]!, keelUpper[j]!, keelUpper[i]!],
        fill2,
        inkMid,
        1.0,
      );
    }
    if (keelUpper[i] && keelUpper[j] && keelLower[j] && keelLower[i]) {
      const fill3 =
        coreWire > 0.75
          ? "rgba(6, 18, 32, 0.34)"
          : alertMix > 0.5
            ? "#140710"
            : "#0d1424";
      drawPolygon(
        ctx,
        [keelUpper[i]!, keelUpper[j]!, keelLower[j]!, keelLower[i]!],
        fill3,
        inkMid,
        0.95,
      );
    }
    if (keelLower[i] && keelLower[j] && keelTip) {
      drawPolygon(
        ctx,
        [keelLower[i]!, keelLower[j]!, keelTip],
        coreWire > 0.75 ? "rgba(6, 18, 30, 0.32)" : "#090e1a",
        inkMid,
        0.9,
      );
    }
  }

  // Concentric Glowing Anti-Gravity Levitation Rings beneath the Keel (`bg_skycity_map.jpg`!)
  const underCol =
    alertMix > 0.5 && coreWire < 0.7
      ? "rgba(255, 84, 108, 0.88)"
      : "rgba(96, 238, 255, 0.88)";
  draw3DRing(ctx, cam, basis, w, h, 244, -74, 48, underCol, 2.8);
  draw3DRing(ctx, cam, basis, w, h, 152, -108, 40, underCol, 2.3);

  if (keelTip) {
    const pulse = 0.86 + 0.14 * Math.sin(t * 7.5);
    const pr = Math.max(22, keelTip.s * 135 * pulse);
    const pg = ctx.createRadialGradient(
      keelTip.x,
      keelTip.y,
      pr * 0.06,
      keelTip.x,
      keelTip.y,
      pr,
    );
    if (alertMix > 0.5 && coreWire < 0.7) {
      pg.addColorStop(0, "rgba(255, 118, 136, 0.86)");
      pg.addColorStop(0.45, "rgba(218, 32, 62, 0.32)");
      pg.addColorStop(1, "rgba(218, 32, 62, 0)");
    } else {
      pg.addColorStop(0, "rgba(154, 250, 255, 0.86)");
      pg.addColorStop(0.45, "rgba(44, 182, 232, 0.32)");
      pg.addColorStop(1, "rgba(44, 182, 232, 0)");
    }
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(keelTip.x, keelTip.y, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Upper Circular GeoFront City Deck Plate
  const topPoly = deckTop.filter((p): p is ProjPt => p !== null);
  if (topPoly.length >= 3) {
    drawPolygon(
      ctx,
      topPoly,
      rimWire > 0.75
        ? "rgba(5, 18, 34, 0.68)"
        : alertMix > 0.5
          ? "#1b0b16"
          : "#121b2e",
      rimWire > 0.4
        ? "rgba(88, 232, 255, 0.88)"
        : alertMix > 0.5
          ? "rgba(255, 86, 110, 0.76)"
          : "rgba(116, 214, 250, 0.62)",
      2.1,
    );
  }

  // Niihama Glowing Cyan Coolant Canals & Tokyo-3 GeoFront Sector Seams!
  for (const canalR of [148, 206, 268, 352]) {
    const cw = localWireframeMix(canalR, t);
    draw3DRing(
      ctx,
      cam,
      basis,
      w,
      h,
      canalR,
      1.2,
      56,
      cw > 0.45
        ? "rgba(88, 232, 255, 0.48)"
        : alertMix > 0.5
          ? "rgba(255, 76, 102, 0.42)"
          : "rgba(72, 212, 242, 0.36)",
      canalR === 206 || canalR === 352 ? 2.4 : 1.4,
    );
  }

  for (let s = 0; s < 12; s++) {
    const ang = (s / 12) * Math.PI * 2;
    const pA = project({ x: Math.cos(ang) * 68, y: 1.5, z: Math.sin(ang) * 68 }, cam, basis, w, h);
    const pB = project({ x: Math.cos(ang) * 438, y: 1.5, z: Math.sin(ang) * 438 }, cam, basis, w, h);
    if (pA && pB) {
      ctx.strokeStyle =
        rimWire > 0.45
          ? "rgba(88, 232, 255, 0.36)"
          : s % 2 === 0
            ? alertMix > 0.5
              ? "rgba(255, 136, 148, 0.52)"
              : "rgba(255, 204, 136, 0.48)"
            : "rgba(62, 96, 136, 0.32)";
      ctx.lineWidth = s % 2 === 0 ? Math.max(1.6, pA.s * 3.4) : 1.0;
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.stroke();
    }
  }

  // 6 Extended Aerospace Outrigger Docking Piers jutting beyond the island rim
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const pierX = Math.cos(ang) * 468;
    const pierZ = Math.sin(ang) * 468;
    drawOrientedPrism(
      ctx,
      pierX,
      -8,
      pierZ,
      18,
      11,
      76,
      ang + Math.PI * 0.5,
      0.80,
      cam,
      basis,
      w,
      h,
      1100,
      alertMix,
      rimWire,
      1,
      500 + b,
      0.8,
      3,
    );
    const tipP = project(
      { x: Math.cos(ang) * 508, y: 5, z: Math.sin(ang) * 508 },
      cam,
      basis,
      w,
      h,
    );
    if (tipP) {
      ctx.fillStyle = alertMix > 0.5 ? "#ff4e66" : "#66eeff";
      ctx.beginPath();
      ctx.arc(tipP.x, tipP.y, Math.max(1.8, tipP.s * 2.8), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Elevated Circular Niihama Expressways + Warm Sodium Streetlamp Beads
  for (const road of [
    { r: 288, y: 12 },
    { r: 382, y: 9 },
  ]) {
    const rw = localWireframeMix(road.r, t);
    draw3DRing(
      ctx,
      cam,
      basis,
      w,
      h,
      road.r,
      road.y,
      64,
      rw > 0.45 ? "rgba(88, 232, 255, 0.62)" : "rgba(54, 74, 106, 0.82)",
      3.0,
    );
    if (rw < 0.72) {
      for (let i = 0; i < 44; i++) {
        const ang = (i / 44) * Math.PI * 2;
        const lp = project(
          { x: Math.cos(ang) * road.r, y: road.y + 2, z: Math.sin(ang) * road.r },
          cam,
          basis,
          w,
          h,
        );
        if (!lp || lp.z > 1350) continue;
        ctx.fillStyle =
          alertMix > 0.5
            ? "rgba(255, 126, 138, 0.86)"
            : "rgba(255, 218, 140, 0.86)";
        ctx.beginPath();
        ctx.arc(lp.x, lp.y, Math.max(0.95, lp.s * 1.7), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const agWire = localWireframeMix(188, t);
  draw3DRing(
    ctx,
    cam,
    basis,
    w,
    h,
    188,
    3,
    56,
    agWire > 0.5 && alertMix > 0.5
      ? "rgba(255, 78, 102, 0.94)"
      : alertMix > 0.5
        ? "rgba(255, 74, 96, 0.92)"
        : "rgba(116, 236, 255, 0.82)",
    2.4,
  );
}

// 3D Thick Armored Magnetic Containment Torus Ring (split into back/front halves for true 3D wrapping!)
function drawArmoredTorusHalf(
  ctx: CanvasRenderingContext2D,
  cam: Camera3D,
  basis: Basis3D,
  w: number,
  h: number,
  towerZ: number,
  drawBackHalf: boolean,
  radius: number,
  centerY: number,
  tiltX: number,
  tiltZ: number,
  thickR: number,
  thickY: number,
  t: number,
  spinSpeed: number,
  alertMix: number,
  wireMix: number,
): void {
  const segs = 36;
  const ringPt = (ang: number, rOff: number, yOff: number): Vec3 => {
    const r = radius + rOff;
    const x = Math.cos(ang) * r;
    const z = Math.sin(ang) * r;
    const y = centerY + yOff + x * tiltZ + z * tiltX;
    return { x, y, z };
  };

  const spin = t * spinSpeed;
  const stroke =
    wireMix > 0.45
      ? "rgba(88, 232, 255, 0.88)"
      : alertMix > 0.5
        ? "#1c0610"
        : "#090f1c";

  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2 + spin;
    const a1 = ((i + 1) / segs) * Math.PI * 2 + spin;
    const midA = (a0 + a1) * 0.5;
    const mc = project(ringPt(midA, 0, 0), cam, basis, w, h);
    if (!mc) continue;
    const isBack = mc.z > towerZ;
    if (isBack !== drawBackHalf) continue;

    const pOutTop0 = project(ringPt(a0, thickR * 0.5, thickY * 0.5), cam, basis, w, h);
    const pOutTop1 = project(ringPt(a1, thickR * 0.5, thickY * 0.5), cam, basis, w, h);
    const pOutBot1 = project(ringPt(a1, thickR * 0.5, -thickY * 0.5), cam, basis, w, h);
    const pOutBot0 = project(ringPt(a0, thickR * 0.5, -thickY * 0.5), cam, basis, w, h);
    const pInTop0 = project(ringPt(a0, -thickR * 0.5, thickY * 0.5), cam, basis, w, h);
    const pInTop1 = project(ringPt(a1, -thickR * 0.5, thickY * 0.5), cam, basis, w, h);

    if (!pOutTop0 || !pOutTop1 || !pOutBot1 || !pOutBot0 || !pInTop0 || !pInTop1) continue;

    const ndl = Math.cos(midA) * KEY_LIGHT.x + Math.sin(midA) * KEY_LIGHT.z;
    const topFill =
      wireMix > 0.72
        ? "rgba(8, 32, 52, 0.52)"
        : alertMix > 0.5
          ? i % 3 === 0
            ? "#78243c"
            : "#521729"
          : i % 3 === 0
            ? "#687b9e"
            : "#495b7d";
    const sideFill =
      wireMix > 0.72
        ? "rgba(6, 22, 38, 0.48)"
        : alertMix > 0.5
          ? ndl > 0
            ? "#441322"
            : "#240913"
          : ndl > 0
            ? "#36486b"
            : "#1a253d";

    drawPolygon(ctx, [pInTop0, pInTop1, pOutTop1, pOutTop0], topFill, stroke, 0.95);
    drawPolygon(ctx, [pOutTop0, pOutTop1, pOutBot1, pOutBot0], sideFill, stroke, 0.95);

    ctx.strokeStyle =
      wireMix > 0.5
        ? "rgba(116, 244, 255, 0.92)"
        : alertMix > 0.5
          ? "rgba(255, 96, 126, 0.95)"
          : "rgba(118, 240, 255, 0.90)";
    ctx.lineWidth = Math.max(1.2, mc.s * 1.6);
    ctx.beginPath();
    ctx.moveTo((pOutTop0.x + pOutBot0.x) * 0.5, (pOutTop0.y + pOutBot0.y) * 0.5);
    ctx.lineTo((pOutTop1.x + pOutBot1.x) * 0.5, (pOutTop1.y + pOutBot1.y) * 0.5);
    ctx.stroke();

    if (i % 3 === 0 && wireMix < 0.75) {
      ctx.fillStyle = alertMix > 0.5 ? "#ffd47e" : "#ffe0a6";
      ctx.beginPath();
      ctx.arc(mc.x, mc.y, Math.max(1.4, mc.s * 2.1), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawPlasmaLightningBolt(
  ctx: CanvasRenderingContext2D,
  pts: ProjPt[],
  seed: number,
  t: number,
  jitterPx: number,
  isPrimary: boolean,
): void {
  if (pts.length < 2) return;
  const tick = Math.floor(t * 24);
  const rng = seededRandom(seed + tick * 7919);
  const jPts: { x: number; y: number }[] = [];
  for (let i = 0; i < pts.length; i++) {
    const edge = i === 0 || i === pts.length - 1 ? 0.2 : 1.0;
    jPts.push({
      x: pts[i].x + (rng() - 0.5) * jitterPx * edge,
      y: pts[i].y + (rng() - 0.5) * jitterPx * edge,
    });
  }
  ctx.strokeStyle = isPrimary
    ? "rgba(255, 58, 118, 0.78)"
    : "rgba(255, 74, 132, 0.48)";
  ctx.lineWidth = isPrimary ? 4.2 : 2.2;
  ctx.beginPath();
  ctx.moveTo(jPts[0].x, jPts[0].y);
  for (let i = 1; i < jPts.length; i++) ctx.lineTo(jPts[i].x, jPts[i].y);
  ctx.stroke();

  ctx.strokeStyle = isPrimary ? "#ffe8f2" : "rgba(255, 214, 232, 0.85)";
  ctx.lineWidth = isPrimary ? 1.55 : 0.95;
  ctx.beginPath();
  ctx.moveTo(jPts[0].x, jPts[0].y);
  for (let i = 1; i < jPts.length; i++) ctx.lineTo(jPts[i].x, jPts[i].y);
  ctx.stroke();
}

// Solid 3D Extruded Cathedral Flying-Buttress Fin (3D flank walls + outer spine anchored into tower core!)
function drawSolidButtressFin(
  ctx: CanvasRenderingContext2D,
  ang: number,
  cam: Camera3D,
  basis: Basis3D,
  w: number,
  h: number,
  alertMix: number,
  wireMix: number,
): void {
  const ca = Math.cos(ang);
  const sa = Math.sin(ang);
  const px = -sa;
  const pz = ca;
  const halfT = 5.2;

  // Profile stations from ground (y=0) up to tower waist (y=118)
  const prof: [number, number, number][] = [
    [36, 98, 0],
    [36, 91, 28],
    [35, 68, 68],
    [34, 38, 118],
  ];

  const stroke =
    wireMix > 0.4 ? "rgba(88, 232, 255, 0.82)" : "#080c15";
  const sw = wireMix > 0.5 ? 0.95 : 1.15;

  // Check visibility of left flank, right flank, and outer spine using exact 3D face normals!
  const nLeft = { x: px, y: 0, z: pz };
  const nRight = { x: -px, y: 0, z: -pz };
  const nOuter = norm({ x: ca, y: 0.45, z: sa });
  const cMid = { x: ca * 64, y: 54, z: sa * 64 };
  if (dot({ x: ca, y: 0.15, z: sa }, sub(cam.pos, cMid)) < -40 && wireMix < 0.75) {
    return;
  }

  for (let side of [-1, 1]) {
    const nSide = side > 0 ? nLeft : nRight;
    const fc = { x: cMid.x + px * halfT * side, y: 54, z: cMid.z + pz * halfT * side };
    if (dot(nSide, sub(cam.pos, fc)) <= 0 && wireMix < 0.78) continue;
    const ndl = dot(nSide, KEY_LIGHT);
    const fill =
      wireMix > 0.75
        ? "rgba(8, 28, 48, 0.42)"
        : alertMix > 0.5
          ? ndl > 0.2
            ? "#5c1f33"
            : "#2a0e1a"
          : ndl > 0.2
            ? "#687092"
            : "#2b3a59";
    const poly: ProjPt[] = [];
    for (let k = 0; k < prof.length; k++) {
      const p = project(
        {
          x: ca * prof[k][1] + px * halfT * side,
          y: prof[k][2],
          z: sa * prof[k][1] + pz * halfT * side,
        },
        cam,
        basis,
        w,
        h,
      );
      if (!p) return;
      poly.push(p);
    }
    for (let k = prof.length - 1; k >= 0; k--) {
      const p = project(
        {
          x: ca * prof[k][0] + px * halfT * side,
          y: prof[k][2],
          z: sa * prof[k][0] + pz * halfT * side,
        },
        cam,
        basis,
        w,
        h,
      );
      if (!p) return;
      poly.push(p);
    }
    drawPolygon(ctx, poly, fill, stroke, sw);
  }

  // Outer stepped spine face
  if (dot(nOuter, sub(cam.pos, cMid)) > 0 || wireMix >= 0.78) {
    const ndl = dot(nOuter, KEY_LIGHT);
    const spineFill =
      wireMix > 0.75
        ? "rgba(10, 34, 56, 0.48)"
        : alertMix > 0.5
          ? ndl > 0
            ? "#742840"
            : "#3d1424"
          : ndl > 0
            ? "#848aa8"
            : "#435375";
    for (let k = 0; k < prof.length - 1; k++) {
      const r0 = prof[k][1];
      const y0 = prof[k][2];
      const r1 = prof[k + 1][1];
      const y1 = prof[k + 1][2];
      const q0 = project({ x: ca * r0 + px * halfT, y: y0, z: sa * r0 + pz * halfT }, cam, basis, w, h);
      const q1 = project({ x: ca * r0 - px * halfT, y: y0, z: sa * r0 - pz * halfT }, cam, basis, w, h);
      const q2 = project({ x: ca * r1 - px * halfT, y: y1, z: sa * r1 - pz * halfT }, cam, basis, w, h);
      const q3 = project({ x: ca * r1 + px * halfT, y: y1, z: sa * r1 + pz * halfT }, cam, basis, w, h);
      if (q0 && q1 && q2 && q3) {
        drawPolygon(ctx, [q0, q1, q2, q3], spineFill, stroke, sw);
      }
    }
  }
}

// Canonical Central Control Tower (matching `bg_rpd_tower_siege.jpg` 1:1!)
function drawCanonicalControlTower(
  ctx: CanvasRenderingContext2D,
  cam: Camera3D,
  basis: Basis3D,
  w: number,
  h: number,
  t: number,
  reduced: boolean,
  alertMix: number,
  wireMix: number,
): void {
  const tc = project({ x: 0, y: 185, z: 0 }, cam, basis, w, h);
  if (!tc) return;

  // STEP A: Back halves of Twin 3D Armored Magnetic Containment Torus Rings
  drawArmoredTorusHalf(
    ctx, cam, basis, w, h, tc.z, true,
    82, 236, 0.11, -0.08, 6.8, 5.2, t, 0.24, alertMix, wireMix,
  );
  drawArmoredTorusHalf(
    ctx, cam, basis, w, h, tc.z, true,
    118, 184, -0.09, 0.10, 7.6, 5.8, t, -0.18, alertMix, wireMix,
  );

  const sides = 8;
  const ringPts = (r: number, y: number): MaybeProj[] => {
    const arr: MaybeProj[] = [];
    for (let i = 0; i < sides; i++) {
      const ang = (i / sides) * Math.PI * 2 + Math.PI / 8;
      arr.push(
        project({ x: Math.cos(ang) * r, y, z: Math.sin(ang) * r }, cam, basis, w, h),
      );
    }
    return arr;
  };

  const rBase = ringPts(56, 0);
  const rStep1 = ringPts(46, 56);
  const rWaist0 = ringPts(36, 110);
  const rWaist1 = ringPts(33, 156);
  const rChalice = ringPts(54, 206);
  const rCollar = ringPts(46, 214);

  const drawOctTier = (
    lo: MaybeProj[],
    hi: MaybeProj[],
    midR: number,
    midY: number,
    slopeY: number,
    drawChannel: boolean,
    isGroundBase: boolean,
  ) => {
    for (let i = 0; i < sides; i++) {
      const j = (i + 1) % sides;
      const p0 = lo[i];
      const p1 = lo[j];
      const p2 = hi[j];
      const p3 = hi[i];
      if (!p0 || !p1 || !p2 || !p3) continue;
      const ma = ((i + 0.5) / sides) * Math.PI * 2 + Math.PI / 8;
      const fn = norm({ x: Math.cos(ma), y: slopeY, z: Math.sin(ma) });
      const fc = { x: Math.cos(ma) * midR, y: midY, z: Math.sin(ma) * midR };
      if (dot(fn, sub(cam.pos, fc)) <= 0 && wireMix < 0.78) continue;
      const ndl = dot(fn, KEY_LIGHT);

      const fill =
        wireMix > 0.75
          ? "rgba(8, 28, 48, 0.46)"
          : alertMix > 0.5
            ? ndl > 0.22
              ? "#622338"
              : ndl > -0.22
                ? "#361323"
                : "#190813"
            : ndl > 0.22
              ? "#6d7496"
              : ndl > -0.22
                ? "#34466a"
                : "#16213a";
      const stroke =
        wireMix > 0.35
          ? `rgba(88, 232, 255, ${lerp(0.45, 0.94, wireMix)})`
          : "#080c15";
      drawPolygon(ctx, [p0, p1, p2, p3], fill, stroke, wireMix > 0.5 ? 1.2 : 1.4);

      if (drawChannel && wireMix < 0.62) {
        const c0 = { x: lerp(p0.x, p1.x, 0.34), y: lerp(p0.y, p1.y, 0.34) };
        const c1 = { x: lerp(p0.x, p1.x, 0.66), y: lerp(p0.y, p1.y, 0.66) };
        const c2 = { x: lerp(p3.x, p2.x, 0.66), y: lerp(p3.y, p2.y, 0.66) };
        const c3 = { x: lerp(p3.x, p2.x, 0.34), y: lerp(p3.y, p2.y, 0.34) };
        drawPolygon(
          ctx,
          [c0, c1, c2, c3],
          alertMix > 0.5 ? "rgba(15, 5, 11, 0.80)" : "rgba(9, 14, 26, 0.80)",
        );
        // Warm illuminated grand cathedral entrance portal at ground tier (`bg_rpd_tower_siege.jpg`!)
        if (isGroundBase) {
          const g2 = { x: lerp(c1.x, c2.x, 0.36), y: lerp(c1.y, c2.y, 0.36) };
          const g3 = { x: lerp(c0.x, c3.x, 0.36), y: lerp(c0.y, c3.y, 0.36) };
          drawPolygon(
            ctx,
            [c0, c1, g2, g3],
            alertMix > 0.5
              ? "rgba(255, 128, 114, 0.82)"
              : "rgba(255, 222, 148, 0.86)",
          );
        }
        ctx.strokeStyle =
          alertMix > 0.5
            ? "rgba(255, 140, 154, 0.74)"
            : "rgba(255, 222, 156, 0.74)";
        ctx.lineWidth = Math.max(1.0, p0.s * 1.25);
        ctx.beginPath();
        ctx.moveTo(lerp(c0.x, c3.x, 0.2), lerp(c0.y, c3.y, 0.2));
        ctx.lineTo(lerp(c0.x, c3.x, 0.88), lerp(c0.y, c3.y, 0.88));
        ctx.stroke();
      }
    }
  };

  // Back buttress fins first, then octagonal shaft, then front buttress fins!
  const buttressOrder: { z: number; ang: number }[] = [];
  for (let b = 0; b < 8; b++) {
    const ang = (b / 8) * Math.PI * 2;
    const bp = project({ x: Math.cos(ang) * 68, y: 50, z: Math.sin(ang) * 68 }, cam, basis, w, h);
    if (bp) buttressOrder.push({ z: bp.z, ang });
  }
  buttressOrder.sort((a, b) => b.z - a.z);

  for (const bf of buttressOrder) {
    if (bf.z > tc.z) {
      drawSolidButtressFin(ctx, bf.ang, cam, basis, w, h, alertMix, wireMix);
    }
  }

  drawOctTier(rBase, rStep1, 51, 28, 0.16, true, true);
  drawOctTier(rStep1, rWaist0, 41, 83, 0.18, true, false);
  drawOctTier(rWaist0, rWaist1, 34, 133, 0.06, true, false);
  drawOctTier(rWaist1, rChalice, 44, 181, -0.38, true, false);
  drawOctTier(rChalice, rCollar, 50, 210, 0.45, false, false);

  for (const bf of buttressOrder) {
    if (bf.z <= tc.z) {
      drawSolidButtressFin(ctx, bf.ang, cam, basis, w, h, alertMix, wireMix);
    }
  }

  // Upper 8 chalice cradle ribs cupping the geodesic sphere (y = 148..209)
  for (let b = 0; b < 8; b++) {
    const ang = (b / 8) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const finC = { x: ca * 48, y: 180, z: sa * 48 };
    if (dot({ x: ca, y: -0.2, z: sa }, sub(cam.pos, finC)) <= 0 && wireMix < 0.78) {
      continue;
    }
    const pa = -sa * 3.4;
    const pb = ca * 3.4;
    const cPts = [
      project({ x: ca * 35 + pa, y: 148, z: sa * 35 + pb }, cam, basis, w, h),
      project({ x: ca * 58 + pa * 1.15, y: 208, z: sa * 58 + pb * 1.15 }, cam, basis, w, h),
      project({ x: ca * 58 - pa * 1.15, y: 208, z: sa * 58 - pb * 1.15 }, cam, basis, w, h),
      project({ x: ca * 35 - pa, y: 148, z: sa * 35 - pb }, cam, basis, w, h),
    ];
    if (cPts.every((p) => p !== null)) {
      const ndl = ca * KEY_LIGHT.x + sa * KEY_LIGHT.z;
      drawPolygon(
        ctx,
        cPts as ProjPt[],
        wireMix > 0.75
          ? "rgba(8, 30, 50, 0.45)"
          : alertMix > 0.5
            ? ndl > 0
              ? "#6e263c"
              : "#3d1424"
            : ndl > 0
              ? "#7a82a2"
              : "#445476",
        wireMix > 0.4 ? "rgba(88, 232, 255, 0.85)" : "#080c15",
        1.15,
      );
    }
  }

  // Warm illuminated 360-degree Observation Gallery Window Collar
  draw3DRing(
    ctx,
    cam,
    basis,
    w,
    h,
    53,
    208,
    36,
    alertMix > 0.5 ? "rgba(255, 178, 188, 0.95)" : "rgba(255, 228, 158, 0.94)",
    2.6,
    [6, 4],
  );

  // STEP C: True 3D Triangulated Geodesic Crystal Sphere (288 real 3D triangles!)
  const domeCy = 248;
  const domeR = 47;
  const dc = project({ x: 0, y: domeCy, z: 0 }, cam, basis, w, h);
  if (dc) {
    const rPx = domeR * dc.s;
    const glowR = rPx * (alertMix > 0.5 ? 2.75 : 2.15);
    const g = ctx.createRadialGradient(dc.x, dc.y, rPx * 0.08, dc.x, dc.y, glowR);
    if (alertMix > 0.5 && wireMix < 0.72) {
      g.addColorStop(0, "rgba(255, 106, 128, 0.90)");
      g.addColorStop(0.38, "rgba(226, 28, 62, 0.42)");
      g.addColorStop(1, "rgba(226, 28, 62, 0)");
    } else if (wireMix >= 0.72) {
      g.addColorStop(0, "rgba(255, 86, 112, 0.65)");
      g.addColorStop(0.45, "rgba(88, 232, 255, 0.26)");
      g.addColorStop(1, "rgba(8, 22, 38, 0)");
    } else {
      g.addColorStop(0, "rgba(255, 222, 162, 0.68)");
      g.addColorStop(0.42, "rgba(96, 212, 248, 0.32)");
      g.addColorStop(1, "rgba(16, 28, 52, 0)");
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(dc.x, dc.y, glowR, 0, Math.PI * 2);
    ctx.fill();

    const spinA = reduced ? 0.2 : t * (wireMix > 0.5 ? 0.38 : 0.12);
    const cs = Math.cos(spinA);
    const ss = Math.sin(spinA);
    const rotY = (v: Vec3): Vec3 => ({
      x: v.x * cs - v.z * ss,
      y: v.y,
      z: v.x * ss + v.z * cs,
    });

    const visTris: {
      z: number;
      pts: [ProjPt, ProjPt, ProjPt];
      n: Vec3;
      c: Vec3;
    }[] = [];

    for (const tri of WORLD.domeTris) {
      const ra = rotY(tri.a);
      const rb = rotY(tri.b);
      const rc = rotY(tri.c);
      const rn = rotY(tri.normal);
      const rcent = rotY(tri.center);
      const facing = dot(rn, sub(cam.pos, rcent));
      if (facing <= 0 && wireMix < 0.82) continue;
      const pa = project(ra, cam, basis, w, h);
      const pb = project(rb, cam, basis, w, h);
      const pc = project(rc, cam, basis, w, h);
      if (!pa || !pb || !pc) continue;
      visTris.push({
        z: (pa.z + pb.z + pc.z) / 3,
        pts: [pa, pb, pc],
        n: rn,
        c: rcent,
      });
    }
    visTris.sort((a, b) => b.z - a.z);

    if (wireMix < 0.78) {
      ctx.fillStyle = alertMix > 0.5 ? "#2e0815" : "#11243d";
      ctx.beginPath();
      ctx.arc(dc.x, dc.y, rPx * 0.96, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const vt of visTris) {
      const viewDir = norm(sub(cam.pos, vt.c));
      const ndv = Math.max(0, dot(vt.n, viewDir));
      const ndl = dot(vt.n, KEY_LIGHT);
      const specBand = Math.abs(ndl - 0.58) < 0.14 || ndl > 0.84;

      let triFill: string;
      let triStroke: string;
      if (wireMix > 0.75) {
        triFill = ndv > 0.55 ? "rgba(255, 64, 92, 0.22)" : "rgba(10, 26, 44, 0.18)";
        triStroke = "rgba(255, 92, 118, 0.86)";
      } else if (alertMix > 0.5) {
        if (specBand) {
          triFill = "rgba(255, 218, 228, 0.95)";
        } else if (ndv > 0.68 || ndl > 0.42) {
          triFill = "rgba(255, 86, 116, 0.91)";
        } else if (ndv > 0.36 || ndl > 0.0) {
          triFill = "rgba(214, 28, 66, 0.89)";
        } else {
          triFill = "rgba(108, 12, 34, 0.93)";
        }
        triStroke = "#2b0612";
      } else {
        if (specBand) {
          triFill = "rgba(234, 252, 255, 0.93)";
        } else if (ndl > 0.38) {
          triFill = "rgba(136, 232, 255, 0.85)";
        } else if (ndv > 0.52) {
          triFill = "rgba(74, 178, 224, 0.83)";
        } else if (ndl > -0.2) {
          triFill = "rgba(36, 98, 148, 0.87)";
        } else {
          triFill = "rgba(16, 46, 82, 0.93)";
        }
        triStroke = "#09182b";
      }
      drawPolygon(
        ctx,
        vt.pts,
        triFill,
        triStroke,
        wireMix > 0.5 ? 0.85 : Math.max(0.75, dc.s * 0.62),
      );
    }

    const cg = ctx.createRadialGradient(dc.x, dc.y, 1, dc.x, dc.y, rPx * 0.58);
    cg.addColorStop(
      0,
      alertMix > 0.5 ? "rgba(255, 232, 238, 0.56)" : "rgba(255, 236, 184, 0.45)",
    );
    cg.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(dc.x, dc.y, rPx * 0.58, 0, Math.PI * 2);
    ctx.fill();
  }

  // STEP D: Canonical Upper Fluted Spire continuing ABOVE the Geodesic Sphere
  const rCap0 = ringPts(24, 289);
  const rCap1 = ringPts(19, 300);
  const rSpireMid = ringPts(12, 344);
  const rSpireTop = ringPts(5, 374);
  drawOctTier(rCap0, rCap1, 21, 294, 0.35, false, false);
  drawOctTier(rCap1, rSpireMid, 15, 322, 0.14, true, false);
  drawOctTier(rSpireMid, rSpireTop, 8, 359, 0.2, false, false);

  for (let a = 0; a < 4; a++) {
    const ang = (a / 4) * Math.PI * 2 + Math.PI / 4;
    const arm0 = project({ x: Math.cos(ang) * 5, y: 360, z: Math.sin(ang) * 5 }, cam, basis, w, h);
    const arm1 = project({ x: Math.cos(ang) * 23, y: 364, z: Math.sin(ang) * 23 }, cam, basis, w, h);
    if (arm0 && arm1) {
      ctx.strokeStyle = wireMix > 0.45 ? "rgba(88, 232, 255, 0.9)" : "#121c2e";
      ctx.lineWidth = Math.max(1.2, arm0.s * 1.35);
      ctx.beginPath();
      ctx.moveTo(arm0.x, arm0.y);
      ctx.lineTo(arm1.x, arm1.y);
      ctx.stroke();
    }
  }
  const needle0 = project({ x: 0, y: 374, z: 0 }, cam, basis, w, h);
  const needle1 = project({ x: 0, y: 398, z: 0 }, cam, basis, w, h);
  if (needle0 && needle1) {
    ctx.strokeStyle =
      wireMix > 0.5 ? "#5ce8ff" : alertMix > 0.5 ? "#ff7086" : "#c6f4ff";
    ctx.lineWidth = Math.max(1.5, needle0.s * 1.7);
    ctx.beginPath();
    ctx.moveTo(needle0.x, needle0.y);
    ctx.lineTo(needle1.x, needle1.y);
    ctx.stroke();

    const blink = 0.55 + 0.45 * Math.sin(t * 9.5);
    ctx.fillStyle = `rgba(255, 76, 102, ${blink})`;
    ctx.beginPath();
    ctx.arc(needle1.x, needle1.y, Math.max(2.6, needle1.s * 3.3), 0, Math.PI * 2);
    ctx.fill();
    drawAnamorphicFlare(
      ctx,
      needle1.x,
      needle1.y,
      needle1.s * 34 * blink,
      needle1.s * 2.3,
      "rgba(255, 226, 234, 0.95)",
      "rgba(255, 64, 96, 0.45)",
      blink * 0.78,
    );
  }

  // STEP E: Front halves of Twin 3D Armored Magnetic Containment Torus Rings
  drawArmoredTorusHalf(
    ctx, cam, basis, w, h, tc.z, false,
    82, 236, 0.11, -0.08, 6.8, 5.2, t, 0.24, alertMix, wireMix,
  );
  drawArmoredTorusHalf(
    ctx, cam, basis, w, h, tc.z, false,
    118, 184, -0.09, 0.10, 7.6, 5.8, t, -0.18, alertMix, wireMix,
  );

  // STEP F: Crackling Branching Pink-Crimson Plasma Lightning wrapping both rings in Shot 3!
  if (alertMix > 0.35 && wireMix < 0.78 && !reduced) {
    for (let arcIdx = 0; arcIdx < 5; arcIdx++) {
      const baseA = (arcIdx / 5) * Math.PI * 2 + t * 1.1;
      const ringChoice = arcIdx % 2 === 0;
      const r = ringChoice ? 84 : 120;
      const cy = ringChoice ? 236 : 184;
      const tx = ringChoice ? 0.11 : -0.09;
      const tz = ringChoice ? -0.08 : 0.10;
      const arcPts: ProjPt[] = [];
      for (let s = 0; s <= 8; s++) {
        const a = baseA + (s / 8) * 1.05;
        const wx = Math.cos(a) * r;
        const wz = Math.sin(a) * r;
        const wy = cy + wx * tz + wz * tx;
        const p = project({ x: wx, y: wy, z: wz }, cam, basis, w, h);
        if (p) arcPts.push(p);
      }
      drawPlasmaLightningBolt(ctx, arcPts, 700 + arcIdx * 31, t, 11, true);
    }
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 - t * 0.85;
      const pHi = project({ x: Math.cos(a) * 82, y: 236, z: Math.sin(a) * 82 }, cam, basis, w, h);
      const pMid = project({ x: Math.cos(a + 0.14) * 102, y: 210, z: Math.sin(a + 0.14) * 102 }, cam, basis, w, h);
      const pLo = project({ x: Math.cos(a + 0.06) * 118, y: 184, z: Math.sin(a + 0.06) * 118 }, cam, basis, w, h);
      if (pHi && pMid && pLo) {
        drawPlasmaLightningBolt(ctx, [pHi, pMid, pLo], 910 + k * 53, t, 13, false);
      }
    }
  }
}

// 3D RPD SP-4 "Skyward" Spinner Vehicle (true multi-faceted 1989 Bubblegum Crisis / Blade Runner police wedge!)
function draw3DSpinner(
  ctx: CanvasRenderingContext2D,
  pos: Vec3,
  fwdDir: Vec3,
  bankAngle: number,
  scaleMul: number,
  isPolice: boolean,
  cam: Camera3D,
  basis: Basis3D,
  w: number,
  h: number,
  t: number,
  wireMix: number,
): void {
  const cp = project(pos, cam, basis, w, h);
  if (!cp || cp.z > 1350) return;

  const fwd = norm(fwdDir);
  let right = norm(cross(fwd, { x: 0, y: 1, z: 0 }));
  let up = cross(right, fwd);
  if (Math.abs(bankAngle) > 0.001) {
    const cb = Math.cos(bankAngle);
    const sb = Math.sin(bankAngle);
    const r2 = { x: right.x * cb + up.x * sb, y: right.y * cb + up.y * sb, z: right.z * cb + up.z * sb };
    const u2 = { x: -right.x * sb + up.x * cb, y: -right.y * sb + up.y * cb, z: -right.z * sb + up.z * cb };
    right = r2;
    up = u2;
  }

  const L = 9.0 * scaleMul;
  const W = 4.4 * scaleMul;
  const H = 2.0 * scaleMul;
  const local = (f: number, r: number, u: number): MaybeProj =>
    project(
      {
        x: pos.x + fwd.x * f + right.x * r + up.x * u,
        y: pos.y + fwd.y * f + right.y * r + up.y * u,
        z: pos.z + fwd.z * f + right.z * r + up.z * u,
      },
      cam,
      basis,
      w,
      h,
    );

  const noseL = local(L, -W * 0.36, -H * 0.1);
  const noseR = local(L, W * 0.36, -H * 0.1);
  const fL = local(L * 0.32, -W * 0.88, 0.05 * H);
  const fR = local(L * 0.32, W * 0.88, 0.05 * H);
  const rL = local(-L * 0.92, -W, H * 0.22);
  const rR = local(-L * 0.92, W, H * 0.22);
  const bL = local(-L * 0.88, -W * 0.86, -H * 0.35);
  const bR = local(-L * 0.88, W * 0.86, -H * 0.35);
  const cabFL = local(L * 0.24, -W * 0.48, H * 0.86);
  const cabFR = local(L * 0.24, W * 0.48, H * 0.86);
  const cabRL = local(-L * 0.52, -W * 0.56, H * 0.88);
  const cabRR = local(-L * 0.52, W * 0.56, H * 0.88);
  const thL0 = local(-L * 0.94, -W * 0.48, -H * 0.08);
  const thL1 = local(-L * 1.55, -W * 0.50, -H * 0.22);
  const thR0 = local(-L * 0.94, W * 0.48, -H * 0.08);
  const thR1 = local(-L * 1.55, W * 0.50, -H * 0.22);

  if (
    !noseL || !noseR || !fL || !fR || !rL || !rR || !bL || !bR ||
    !cabFL || !cabFR || !cabRL || !cabRR || !thL0 || !thL1 || !thR0 || !thR1
  ) {
    return;
  }

  const drawThrusters = () => {
    for (const [pA, pB] of [
      [thL0, thL1],
      [thR0, thR1],
    ]) {
      const dx = pB.x - pA.x;
      const dy = pB.y - pA.y;
      const len = Math.hypot(dx, dy) || 1;
      const halfW = clamp(pA.s * 1.35 * scaleMul, 1.4, 5.2);
      const nx = (-dy / len) * halfW;
      const ny = (dx / len) * halfW;
      const tg = ctx.createLinearGradient(pA.x, pA.y, pB.x, pB.y);
      tg.addColorStop(0, "rgba(232, 254, 255, 0.96)");
      tg.addColorStop(0.45, "rgba(72, 226, 255, 0.62)");
      tg.addColorStop(1, "rgba(72, 226, 255, 0)");
      drawPolygon(
        ctx,
        [
          { x: pA.x - nx, y: pA.y - ny },
          { x: pA.x + nx, y: pA.y + ny },
          { x: pB.x, y: pB.y },
        ],
        tg,
      );
    }
  };

  const rearIsCloser = thL0.z < noseL.z;
  if (!rearIsCloser) drawThrusters();

  const ink = wireMix > 0.5 ? "rgba(88, 232, 255, 0.92)" : "#070b14";
  // Lower dark gunmetal chassis skirt
  drawPolygon(
    ctx,
    [noseL, noseR, fR, rR, bR, bL, rL, fL],
    wireMix > 0.7 ? "rgba(8, 28, 46, 0.58)" : isPolice ? "#162033" : "#2e2a40",
    ink,
    1.15,
  );
  // Upper wedge hood & deck
  drawPolygon(
    ctx,
    [noseL, noseR, fR, rR, rL, fL],
    wireMix > 0.7 ? "rgba(10, 34, 54, 0.52)" : isPolice ? "#24334f" : "#443c59",
    ink,
    1.1,
  );
  // White RPD police flank door stripe on visible side
  const leftVis = dot(right, sub(cam.pos, pos)) < 0;
  if (leftVis) {
    drawPolygon(
      ctx,
      [fL, rL, bL],
      wireMix > 0.7 ? "rgba(12, 38, 60, 0.45)" : isPolice ? "#dcebf8" : "#564c68",
      ink,
      0.95,
    );
    drawPolygon(ctx, [fL, cabFL, cabRL, rL], wireMix > 0.7 ? "rgba(88,232,255,0.24)" : "#56b8dc", ink, 0.95);
  } else {
    drawPolygon(
      ctx,
      [fR, rR, bR],
      wireMix > 0.7 ? "rgba(12, 38, 60, 0.45)" : isPolice ? "#dcebf8" : "#564c68",
      ink,
      0.95,
    );
    drawPolygon(ctx, [fR, cabFR, cabRR, rR], wireMix > 0.7 ? "rgba(88,232,255,0.24)" : "#56b8dc", ink, 0.95);
  }
  // Windshield & dark armored cabin roof
  drawPolygon(
    ctx,
    [noseL, noseR, cabFR, cabFL],
    wireMix > 0.7 ? "rgba(88, 232, 255, 0.30)" : "#7ad8f8",
    ink,
    0.95,
  );
  drawPolygon(
    ctx,
    [cabFL, cabFR, cabRR, cabRL],
    wireMix > 0.7 ? "rgba(10, 32, 50, 0.55)" : isPolice ? "#dcebf8" : "#322c46",
    ink,
    0.95,
  );

  if (rearIsCloser) drawThrusters();

  // Compact low-profile RPD roof strobe bar (strictly clamped to realistic 2..4px beacon size!)
  if (isPolice) {
    const barL = local(-L * 0.12, -W * 0.38, H * 0.98);
    const barR = local(-L * 0.12, W * 0.38, H * 0.98);
    if (barL && barR) {
      const flashRed = Math.sin(t * 24 + pos.x) > 0;
      const rBeacon = clamp(cp.s * 0.95 * scaleMul, 1.5, 3.8);
      const flareW = clamp(cp.s * 9.5 * scaleMul, 8, 26);

      ctx.strokeStyle = "#080c15";
      ctx.lineWidth = Math.max(1.4, rBeacon * 0.9);
      ctx.beginPath();
      ctx.moveTo(barL.x, barL.y);
      ctx.lineTo(barR.x, barR.y);
      ctx.stroke();

      for (const [pt, isRedSide] of [
        [barL, true],
        [barR, false],
      ] as [ProjPt, boolean][]) {
        const active = isRedSide ? flashRed : !flashRed;
        ctx.fillStyle = isRedSide ? "#ff385c" : "#38c8ff";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, active ? rBeacon : rBeacon * 0.65, 0, Math.PI * 2);
        ctx.fill();
        if (active) {
          drawAnamorphicFlare(
            ctx,
            pt.x,
            pt.y,
            flareW,
            Math.max(1.2, rBeacon * 0.55),
            "#ffffff",
            isRedSide ? "rgba(255, 56, 92, 0.72)" : "rgba(56, 200, 255, 0.72)",
            0.82,
          );
        }
      }
    }
  }
}

// 3D Armored VT-12 "Peregrine" Twin-Ducted Tilt-Rotor Gunship (`bg_rpd_tower_siege.jpg`!)
function drawVT12Gunship(
  ctx: CanvasRenderingContext2D,
  index: number,
  cam: Camera3D,
  basis: Basis3D,
  w: number,
  h: number,
  t: number,
  reduced: boolean,
  alertMix: number,
  wireMix: number,
): MaybeProj {
  const ang = (index / 4) * Math.PI * 2 + 0.35 + (reduced ? 0 : t * 0.32);
  const orbitR = 236 + (index % 2) * 26;
  const pos: Vec3 = {
    x: Math.cos(ang) * orbitR,
    y: 268 + Math.sin(t * 1.8 + index * 1.7) * 8,
    z: Math.sin(ang) * orbitR,
  };
  const cp = project(pos, cam, basis, w, h);
  if (!cp) return null;

  const fwd = norm({
    x: -Math.sin(ang) * 0.62 - Math.cos(ang) * 0.78,
    y: -0.09,
    z: Math.cos(ang) * 0.62 - Math.sin(ang) * 0.78,
  });
  const right = norm(cross(fwd, { x: 0, y: 1, z: 0 }));
  const up = cross(right, fwd);
  const sc = 1.36;

  const localW = (f: number, r: number, u: number): Vec3 => ({
    x: pos.x + (fwd.x * f + right.x * r + up.x * u) * sc,
    y: pos.y + (fwd.y * f + right.y * r + up.y * u) * sc,
    z: pos.z + (fwd.z * f + right.z * r + up.z * u) * sc,
  });

  // 1. Volumetric Searchlight Cone locked onto the Geodesic Sphere
  const pNose = project(localW(17, 0, -2.5), cam, basis, w, h);
  const targetDome = project(
    {
      x: Math.cos(ang) * 36,
      y: 238 + Math.sin(t * 1.5 + index) * 12,
      z: Math.sin(ang) * 36,
    },
    cam,
    basis,
    w,
    h,
  );
  if (pNose && targetDome && wireMix < 0.8) {
    const beamAlpha = alertMix * (1 - wireMix * 0.85);
    const dx = targetDome.x - pNose.x;
    const dy = targetDome.y - pNose.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const spread = Math.max(12, targetDome.s * 21);
    const bg = ctx.createLinearGradient(pNose.x, pNose.y, targetDome.x, targetDome.y);
    bg.addColorStop(0, `rgba(255, 242, 194, ${0.66 * beamAlpha})`);
    bg.addColorStop(0.55, `rgba(255, 196, 120, ${0.22 * beamAlpha})`);
    bg.addColorStop(1, "rgba(255, 110, 128, 0)");
    drawPolygon(
      ctx,
      [
        { x: pNose.x - nx * 2, y: pNose.y - ny * 2 },
        { x: pNose.x + nx * 2, y: pNose.y + ny * 2 },
        { x: targetDome.x + nx * spread, y: targetDome.y + ny * spread },
        { x: targetDome.x - nx * spread, y: targetDome.y - ny * spread },
      ],
      bg,
    );
  }

  // 2. Faceted 3D Armored Gunship Fuselage + Sloped Amber Canopy + Stub Wings + Twin Canted V-Tails
  const pNoseTip = project(localW(18, 0, -1.8), cam, basis, w, h);
  const pCanL = project(localW(9, -3.6, 2.8), cam, basis, w, h);
  const pCanR = project(localW(9, 3.6, 2.8), cam, basis, w, h);
  const pSpine = project(localW(-2, 0, 4.2), cam, basis, w, h);
  const pBodyL = project(localW(2, -6.2, 0.6), cam, basis, w, h);
  const pBodyR = project(localW(2, 6.2, 0.6), cam, basis, w, h);
  const pBelly = project(localW(4, 0, -2.8), cam, basis, w, h);
  const pTail = project(localW(-19, 0, 2.6), cam, basis, w, h);
  const pTailBase = project(localW(-14, 0, 3.0), cam, basis, w, h);
  const pVTailL = project(localW(-21, -7.2, 9.6), cam, basis, w, h);
  const pVTailR = project(localW(-21, 7.2, 9.6), cam, basis, w, h);

  const stroke = wireMix > 0.45 ? "#ffd06b" : "#080c15";
  if (
    pNoseTip && pCanL && pCanR && pSpine && pBodyL && pBodyR &&
    pBelly && pTail && pTailBase && pVTailL && pVTailR
  ) {
    const hullDark = wireMix > 0.72 ? "rgba(22, 22, 12, 0.58)" : "#232f47";
    const hullLit = wireMix > 0.72 ? "rgba(36, 32, 18, 0.54)" : "#435578";
    // Lower fuselage belly & flanks
    drawPolygon(ctx, [pNoseTip, pBodyR, pTail, pBodyL], hullDark, stroke, 1.2);
    // Upper armored fuselage spine
    drawPolygon(ctx, [pCanL, pCanR, pBodyR, pTail, pBodyL], hullLit, stroke, 1.05);
    // Faceted armored amber cockpit canopy glass (crisp polygon, NO oversized dots!)
    drawPolygon(
      ctx,
      [pNoseTip, pCanR, pSpine, pCanL],
      wireMix > 0.7 ? "rgba(255, 212, 120, 0.42)" : "#e8a85a",
      stroke,
      0.95,
    );
    // Twin canted V-tail fins
    drawPolygon(ctx, [pTail, pVTailL, pTailBase], hullDark, stroke, 1.05);
    drawPolygon(ctx, [pTail, pVTailR, pTailBase], hullLit, stroke, 1.05);
  }

  // 3. Port & Starboard Wing Pylons + Armored Duct Shrouds + Glowing Amber Spinning Rotor Discs!
  for (const side of [-1, 1]) {
    const wingRoot = project(localW(2.5, side * 5.8, 1.6), cam, basis, w, h);
    const hubW = localW(2.5, side * 16.2, 2.2);
    const hubP = project(hubW, cam, basis, w, h);
    if (wingRoot && hubP) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = Math.max(1.8, cp.s * 2.6);
      ctx.beginPath();
      ctx.moveTo(wingRoot.x, wingRoot.y);
      ctx.lineTo(hubP.x, hubP.y);
      ctx.stroke();
    }

    const outerPts: ProjPt[] = [];
    const innerPts: ProjPt[] = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const pOut = project(
        {
          x: hubW.x + (right.x * ca * 8.2 + fwd.x * sa * 8.2) * sc,
          y: hubW.y + 0.5,
          z: hubW.z + (right.z * ca * 8.2 + fwd.z * sa * 8.2) * sc,
        },
        cam,
        basis,
        w,
        h,
      );
      const pIn = project(
        {
          x: hubW.x + (right.x * ca * 6.4 + fwd.x * sa * 6.4) * sc,
          y: hubW.y + 0.35,
          z: hubW.z + (right.z * ca * 6.4 + fwd.z * sa * 6.4) * sc,
        },
        cam,
        basis,
        w,
        h,
      );
      if (pOut) outerPts.push(pOut);
      if (pIn) innerPts.push(pIn);
    }
    if (outerPts.length >= 10 && innerPts.length >= 10) {
      drawPolygon(
        ctx,
        outerPts,
        wireMix > 0.72 ? "rgba(24, 24, 14, 0.42)" : "#1c263b",
        stroke,
        1.15,
      );
      drawPolygon(
        ctx,
        innerPts,
        wireMix > 0.72
          ? "rgba(255, 198, 88, 0.28)"
          : "rgba(255, 188, 78, 0.88)",
        wireMix > 0.45 ? "#ffd478" : "#ffdf9a",
        0.85,
      );
      // Spinning turbine blade cross inside rotor duct
      const bladeA = t * 26 + side * 0.9;
      const b0 = project(
        {
          x: hubW.x + (right.x * Math.cos(bladeA) + fwd.x * Math.sin(bladeA)) * 6.0 * sc,
          y: hubW.y + 0.4,
          z: hubW.z + (right.z * Math.cos(bladeA) + fwd.z * Math.sin(bladeA)) * 6.0 * sc,
        },
        cam,
        basis,
        w,
        h,
      );
      const b1 = project(
        {
          x: hubW.x - (right.x * Math.cos(bladeA) + fwd.x * Math.sin(bladeA)) * 6.0 * sc,
          y: hubW.y + 0.4,
          z: hubW.z - (right.z * Math.cos(bladeA) + fwd.z * Math.sin(bladeA)) * 6.0 * sc,
        },
        cam,
        basis,
        w,
        h,
      );
      if (b0 && b1) {
        ctx.strokeStyle = "rgba(42, 24, 10, 0.55)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(b0.x, b0.y);
        ctx.lineTo(b1.x, b1.y);
        ctx.stroke();
      }
    }
  }

  // Subtle 1.6px red tail navigation beacon
  if (pTail && Math.sin(t * 11 + index * 2) > -0.3) {
    ctx.fillStyle = "#ff4662";
    ctx.beginPath();
    ctx.arc(pTail.x, pTail.y, clamp(cp.s * 1.4, 1.3, 2.6), 0, Math.PI * 2);
    ctx.fill();
  }

  return cp;
}

// Tokyo-3 MAGI / Ghost in the Shell Tactical Hologram HUD (Shot 4)
function drawMagiTacticalHud(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  barH: number,
  t: number,
  wireMix: number,
  domeCenter: MaybeProj,
  critNodes: { x: number; y: number; num: number }[],
  vtPts: { x: number; y: number; id: number }[],
): void {
  if (wireMix <= 0.12) return;
  ctx.save();
  ctx.globalAlpha = wireMix;

  // 1. Rotating H.E.R.U. Azimuth Reticle centered directly on the 3D Tower Geodesic Core!
  const cx = domeCenter ? domeCenter.x : w * 0.6;
  const cy = domeCenter ? domeCenter.y + h * 0.08 : h * 0.5;
  const rad = Math.min(w, h) * 0.34;
  ctx.strokeStyle = "rgba(88, 232, 255, 0.26)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(cx, cy, rad, 0, Math.PI * 2);
  ctx.stroke();
  for (let deg = 0; deg < 360; deg += 15) {
    const ar = ((deg + t * 6) * Math.PI) / 180;
    const rIn = deg % 45 === 0 ? rad - 11 : rad - 5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ar) * rIn, cy + Math.sin(ar) * rIn);
    ctx.lineTo(cx + Math.cos(ar) * rad, cy + Math.sin(ar) * rad);
    ctx.stroke();
  }

  // 2. Tokyo-3 MAGI Hexagonal `EMERGENCY` Honeycomb Cells in top-left corner
  const drawHex = (hx: number, hy: number, hr: number, fill: string, stroke: string) => {
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      pts.push({ x: hx + Math.cos(a) * hr, y: hy + Math.sin(a) * hr });
    }
    drawPolygon(ctx, pts, fill, stroke, 1.1);
  };
  const hexR = Math.round(h * 0.021);
  const hexOffsets = [
    [0, 0],
    [1.75, 0],
    [0.88, 1.52],
    [2.63, 1.52],
  ];
  for (let k = 0; k < hexOffsets.length; k++) {
    const pulse = 0.45 + 0.45 * Math.sin(t * 7 + k * 1.4);
    drawHex(
      w * 0.048 + hexOffsets[k][0] * hexR,
      barH + h * 0.038 + hexOffsets[k][1] * hexR,
      hexR * 0.92,
      k % 2 === 0
        ? `rgba(255, 64, 92, ${0.26 * pulse})`
        : "rgba(88, 232, 255, 0.10)",
      k % 2 === 0 ? "rgba(255, 88, 114, 0.78)" : "rgba(88, 232, 255, 0.52)",
    );
  }
  ctx.font = `700 ${Math.round(h * 0.015)}px monospace`;
  ctx.fillStyle = "#ff869c";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("MAGI // H.E.R.U. HARMONIC LOCK", w * 0.038, barH + h * 0.102);
  ctx.fillStyle = "#84ecff";
  ctx.fillText("ROOT-0 PHASE DRIFT: +14.82% [CRITICAL]", w * 0.038, barH + h * 0.125);

  // 3. Bottom-Left Live Harmonic Phase-Drift Oscilloscope Box (`sketch_heru_telemetry.svg`!)
  const boxX = Math.round(w * 0.038);
  const boxW = Math.round(w * 0.23);
  const boxH = Math.round(h * 0.12);
  const boxY = Math.round(h - barH - boxH - h * 0.026);
  ctx.fillStyle = "rgba(4, 14, 26, 0.84)";
  ctx.strokeStyle = "rgba(88, 232, 255, 0.65)";
  ctx.lineWidth = 1.25;
  ctx.fillRect(boxX, boxY, boxW, boxH);
  ctx.strokeRect(boxX, boxY, boxW, boxH);
  ctx.fillStyle = "#84ecff";
  ctx.font = `600 ${Math.round(h * 0.0135)}px monospace`;
  ctx.fillText("AG 10-12 RESONANCE WAVE", boxX + 9, boxY + 14);

  for (const isErr of [false, true]) {
    ctx.strokeStyle = isErr ? "#ff5270" : "rgba(88, 232, 255, 0.65)";
    ctx.lineWidth = isErr ? 1.7 : 1.1;
    ctx.beginPath();
    for (let px = 8; px <= boxW - 8; px += 3) {
      const u = px / boxW;
      const wy = isErr
        ? Math.sin(u * 18 + t * 9) * (boxH * 0.22) +
          Math.cos(u * 37 - t * 14) * (boxH * 0.11)
        : Math.sin(u * 14 + t * 4) * (boxH * 0.12);
      const yy = boxY + boxH * 0.62 + wy;
      if (px === 8) ctx.moveTo(boxX + px, yy);
      else ctx.lineTo(boxX + px, yy);
    }
    ctx.stroke();
  }

  // 4. High-Contrast Opaque-Backed Elbow Callouts onto Overloaded AG-10 / AG-11 / AG-12 Nodes!
  ctx.font = `700 ${Math.round(h * 0.015)}px monospace`;
  const sortedCrit = [...critNodes].sort((a, b) => a.y - b.y);
  for (let idx = 0; idx < sortedCrit.length; idx++) {
    const cp = sortedCrit[idx];
    const bs = 10;
    ctx.strokeStyle = "#ff4e6a";
    ctx.lineWidth = 1.7;
    ctx.strokeRect(cp.x - bs, cp.y - bs, bs * 2, bs * 2);

    const elbowX = cp.x - 24;
    const elbowY = cp.y + (idx - 1) * 22;
    const tagW = 98;
    const tagH = 18;
    ctx.beginPath();
    ctx.moveTo(cp.x - bs, cp.y);
    ctx.lineTo(elbowX, elbowY);
    ctx.lineTo(elbowX - 12, elbowY);
    ctx.stroke();

    const tx = elbowX - 12 - tagW;
    const ty = elbowY - tagH * 0.5;
    ctx.fillStyle = "rgba(22, 5, 14, 0.90)";
    ctx.fillRect(tx, ty, tagW, tagH);
    ctx.strokeStyle = "rgba(255, 86, 114, 0.85)";
    ctx.lineWidth = 1.1;
    ctx.strokeRect(tx, ty, tagW, tagH);
    ctx.fillStyle = "#ffb0bd";
    ctx.textAlign = "center";
    ctx.fillText(`AG-${cp.num} FAULT`, tx + tagW * 0.5, elbowY + 0.5);
  }

  // 5. VT-12 #1..#4 Gunship Vector Callout Tags (suppress behind 07 DAYS plaque!)
  ctx.font = `600 ${Math.round(h * 0.0135)}px monospace`;
  const plaqueActive = t >= 11.05;
  const plX0 = w * 0.03;
  const plX1 = w * 0.45;
  const plY0 = barH + h * 0.14;
  const plY1 = barH + h * 0.43;
  for (const vp of vtPts) {
    if (vp.y < barH + 18 || vp.y > h - barH - 18) continue;
    if (plaqueActive && vp.x + 76 > plX0 && vp.x - 12 < plX1 && vp.y + 12 > plY0 && vp.y - 12 < plY1) {
      continue;
    }
    ctx.strokeStyle = "rgba(255, 208, 108, 0.82)";
    ctx.lineWidth = 1.15;
    ctx.strokeRect(vp.x - 9, vp.y - 9, 18, 18);
    ctx.fillStyle = "rgba(16, 14, 8, 0.78)";
    ctx.fillRect(vp.x + 12, vp.y - 8, 66, 16);
    ctx.fillStyle = "#ffd685";
    ctx.textAlign = "left";
    ctx.fillText(`VT-12 #${vp.id}`, vp.x + 15, vp.y + 0.5);
  }

  ctx.restore();
}

export function renderPrologueAlert(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  reduced: boolean,
  locale: string,
): void {
  // Exact 6.50s synchronization with `stinger_a_break.ogg` and exact 10.0s sync with `stinger_c_duel_hit.ogg`!
  const alertMix = smoothstep(6.46, 6.54, t);
  const globalWire = smoothstep(9.98, 10.85, t);
  const cam = computeCamera(t, reduced);
  const basis = cameraBasis(cam);
  const barH = Math.round(h * 0.105);

  // 1. Rich 1989 OVA Theatrical Twilight / Crimson Siege / MAGI Hologram Sky Gradient
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  if (globalWire > 0.78) {
    sky.addColorStop(0, "#02060e");
    sky.addColorStop(0.55, "#051224");
    sky.addColorStop(1, "#081d34");
  } else if (alertMix > 0.5) {
    sky.addColorStop(0, "#060410");
    sky.addColorStop(0.38, "#1f0819");
    sky.addColorStop(0.72, "#541127");
    sky.addColorStop(1, "#962438");
  } else {
    sky.addColorStop(0, "#060d20");
    sky.addColorStop(0.34, "#15254a");
    sky.addColorStop(0.62, "#4b355c");
    sky.addColorStop(0.84, "#ad5b5e");
    sky.addColorStop(1, "#eb9d64");
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // 2. Twinkling Celestial Starfield
  for (const s of WORLD.stars) {
    const tw = 0.68 + 0.32 * Math.sin(t * 2.6 + s.u * 43);
    ctx.globalAlpha = s.a * tw * (1 - globalWire * 0.55);
    ctx.fillStyle = s.tint;
    ctx.beginPath();
    ctx.arc(s.u * w, s.v * h, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 3. Painterly 1989 Nicker-Gouache Sunset/Crimson Cloud Ocean & Towering Anvil Pillars
  drawGouacheCloudSea(ctx, cam, basis, w, h, t, reduced, alertMix, globalWire);

  // 4. Sweeping Ground Anti-Air Crimson Perimeter Searchlights (Shot 3)
  if (alertMix > 0.05 && globalWire < 0.85) {
    const ba = alertMix * (1 - globalWire * 0.85);
    for (const o of [
      { x: -295, z: -140, ph: 0 },
      { x: 295, z: -135, ph: 2.1 },
      { x: -195, z: 265, ph: 4.0 },
      { x: 210, z: 255, ph: 5.2 },
    ]) {
      const p0 = project({ x: o.x, y: 12, z: o.z }, cam, basis, w, h);
      const sway = reduced ? 0 : Math.sin(t * 1.5 + o.ph) * 165;
      const p1 = project(
        { x: o.x * 0.25 + sway, y: 560, z: o.z * 0.25 },
        cam,
        basis,
        w,
        h,
      );
      if (!p0 || !p1) continue;
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const grad = ctx.createLinearGradient(p0.x, p0.y, p1.x, p1.y);
      grad.addColorStop(0, `rgba(255, 72, 98, ${0.34 * ba})`);
      grad.addColorStop(0.55, `rgba(210, 28, 56, ${0.11 * ba})`);
      grad.addColorStop(1, "rgba(255, 72, 98, 0)");
      drawPolygon(
        ctx,
        [
          { x: p0.x - nx * 5, y: p0.y - ny * 5 },
          { x: p0.x + nx * 5, y: p0.y + ny * 5 },
          { x: p1.x + nx * 54, y: p1.y + ny * 54 },
          { x: p1.x - nx * 54, y: p1.y - ny * 54 },
        ],
        grad,
      );
    }
  }

  // 5. Floating Fortress Mechanical Keel, Concentric Anti-Gravity Rings, Outrigger Piers & Niihama Canals
  drawFloatingKeelAndCityDeck(ctx, cam, basis, w, h, t, alertMix);

  // 6. 12 Phase-Locked AG Nodes + Jagged Plasma Overload Arcs on AG-10 / AG-11 / AG-12!
  const critScreenPts: { x: number; y: number; num: number }[] = [];
  const coreBaseP = project({ x: 0, y: 128, z: 0 }, cam, basis, w, h);
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.42;
    const np = project(
      { x: Math.cos(ang) * 188, y: 6, z: Math.sin(ang) * 188 },
      cam,
      basis,
      w,
      h,
    );
    if (!np) continue;
    const isCrit = alertMix > 0.35 && i >= 9;
    if (isCrit) critScreenPts.push({ x: np.x, y: np.y, num: i + 1 });
    const r = Math.max(2.4, np.s * (isCrit ? 8.2 : 4.8));
    ctx.fillStyle = isCrit ? "#ff4662" : "#5ce8ff";
    ctx.beginPath();
    ctx.arc(np.x, np.y, r, 0, Math.PI * 2);
    ctx.fill();

    if (isCrit && coreBaseP && !reduced) {
      const midP: ProjPt = {
        x: lerp(np.x, coreBaseP.x, 0.48),
        y: lerp(np.y, coreBaseP.y, 0.48) - 18,
        z: (np.z + coreBaseP.z) * 0.5,
        s: np.s,
      };
      drawPlasmaLightningBolt(ctx, [np, midP, coreBaseP], 300 + i * 29, t, 14, false);
    }
  }

  // 7. Depth-Sorted Low-Rise Carpet + 5-Archetype Tokyo-3/Niihama Skyline + Canonical Control Tower!
  const tcCenter = project({ x: 0, y: 150, z: 0 }, cam, basis, w, h);
  const towerCenterZ = tcCenter ? tcCenter.z : 880;
  const drawables: { z: number; draw: () => void }[] = [];

  for (const lb of WORLD.lowBlocks) {
    const cp = project({ x: lb.x, y: lb.h * 0.5, z: lb.z }, cam, basis, w, h);
    if (!cp || cp.z > 1750) continue;
    const lw = localWireframeMix(lb.rad, t);
    if (lw > 0.75 && lb.seed % 2 === 0) continue;
    drawables.push({
      z: cp.z,
      draw: () =>
        drawOrientedPrism(
          ctx, lb.x, 0, lb.z, lb.w, lb.h, lb.d, lb.yaw, 0.96,
          cam, basis, w, h, towerCenterZ, alertMix, lw, lb.palette, lb.seed, 0.6, 0,
        ),
    });
  }

  for (const b of WORLD.buildings) {
    const cp = project({ x: b.x, y: b.h * 0.5, z: b.z }, cam, basis, w, h);
    if (!cp) continue;
    const bw = localWireframeMix(b.rad, t);
    drawables.push({
      z: cp.z,
      draw: () =>
        drawCityBuilding(ctx, b, cam, basis, w, h, t, towerCenterZ, alertMix, bw),
    });
  }

  if (tcCenter) {
    const twWire = localWireframeMix(45, t);
    drawables.push({
      z: tcCenter.z,
      draw: () =>
        drawCanonicalControlTower(
          ctx, cam, basis, w, h, t, reduced, alertMix, twWire,
        ),
    });
  }

  drawables.sort((a, b) => b.z - a.z);
  for (const d of drawables) d.draw();

  // 8. Orbital Sky-Lane Spinner Streams
  for (let i = 0; i < WORLD.traffic.length; i++) {
    const car = WORLD.traffic[i];
    const a1 = car.angle0 + (reduced ? 0 : t * car.speed);
    const a0 = a1 - car.speed * 0.22;
    const pos1 = {
      x: Math.cos(a1) * car.ringR,
      y: car.y,
      z: Math.sin(a1) * car.ringR,
    };
    const pos0 = {
      x: Math.cos(a0) * car.ringR,
      y: car.y,
      z: Math.sin(a0) * car.ringR,
    };
    const p0 = project(pos0, cam, basis, w, h);
    const p1 = project(pos1, cam, basis, w, h);
    if (!p0 || !p1) continue;
    const cw = localWireframeMix(car.ringR, t);

    const tg = ctx.createLinearGradient(p0.x, p0.y, p1.x, p1.y);
    tg.addColorStop(0, "rgba(0,0,0,0)");
    tg.addColorStop(
      1,
      alertMix > 0.5 && cw < 0.6 ? "rgba(255, 134, 152, 0.85)" : car.color,
    );
    ctx.strokeStyle = tg;
    ctx.lineWidth = Math.max(1.2, p1.s * 2.1);
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.stroke();

    if (p1.z < 760 && i % 2 === 0) {
      draw3DSpinner(
        ctx,
        pos1,
        sub(pos1, pos0),
        car.speed > 0 ? -0.22 : 0.22,
        1.0,
        car.isPolice,
        cam,
        basis,
        w,
        h,
        t,
        cw,
      );
    } else {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, Math.max(1.2, p1.s * 1.6), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 9. Hero Foreground 3D RPD SP-4 Spinners Banking Across Urban Canyon in Shot 2!
  for (const hs of WORLD.heroSpinners) {
    if (t < hs.startT || t > hs.endT) continue;
    const u = clamp((t - hs.startT) / (hs.endT - hs.startT), 0, 1);
    const bez = (s: number): Vec3 => {
      const m = 1 - s;
      return add(
        add(
          { x: hs.p0.x * m * m, y: hs.p0.y * m * m, z: hs.p0.z * m * m },
          { x: hs.p1.x * 2 * m * s, y: hs.p1.y * 2 * m * s, z: hs.p1.z * 2 * m * s },
        ),
        { x: hs.p2.x * s * s, y: hs.p2.y * s * s, z: hs.p2.z * s * s },
      );
    };
    const cur = bez(u);
    const prev = bez(Math.max(0, u - 0.04));

    ctx.strokeStyle = "rgba(104, 236, 255, 0.52)";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    let started = false;
    for (let k = 0; k <= 9; k++) {
      const su = Math.max(0, u - k * 0.025);
      const tp = project(bez(su), cam, basis, w, h);
      if (!tp) continue;
      if (!started) {
        ctx.moveTo(tp.x, tp.y);
        started = true;
      } else {
        ctx.lineTo(tp.x, tp.y);
      }
    }
    ctx.stroke();

    draw3DSpinner(
      ctx,
      cur,
      sub(cur, prev),
      hs.bank,
      1.25,
      true,
      cam,
      basis,
      w,
      h,
      t,
      0,
    );
  }

  // 10. 4 Circling 3D Armored VT-12 "Peregrine" Tilt-Rotor Gunships (Shot 3 & Shot 4)!
  const vtPts: { x: number; y: number; id: number }[] = [];
  if (alertMix > 0.2) {
    const gunWire = localWireframeMix(235, t);
    for (let g = 0; g < 4; g++) {
      const gp = drawVT12Gunship(
        ctx, g, cam, basis, w, h, t, reduced, alertMix, gunWire,
      );
      if (gp) vtPts.push({ x: gp.x, y: gp.y, id: g + 1 });
    }
  }

  // 11. 1989 Sakuga Impact Flash, Radial Shock Spikes & Expanding Double 3D Shockwave (t = 6.48..8.7s)!
  if (t >= 6.5 && t <= 8.7) {
    const u = (t - 6.5) / 2.2;
    const ease = 1 - (1 - u) * (1 - u);
    draw3DRing(
      ctx,
      cam,
      basis,
      w,
      h,
      lerp(48, 660, ease),
      lerp(248, 28, u),
      72,
      `rgba(255, 88, 118, ${(1 - u) * 0.95})`,
      lerp(6.5, 1.4, u),
    );
    draw3DRing(
      ctx,
      cam,
      basis,
      w,
      h,
      lerp(32, 480, ease),
      lerp(248, 115, u),
      56,
      `rgba(255, 214, 226, ${(1 - u) * 0.65})`,
      lerp(3.2, 0.9, u),
      [14, 8],
    );
  }

  const domeScreen = project({ x: 0, y: 248, z: 0 }, cam, basis, w, h);
  if (!reduced && t >= 6.48 && t <= 6.78) {
    const imp = Math.max(0, 1 - (t - 6.48) / 0.3);
    if (domeScreen) {
      ctx.save();
      ctx.strokeStyle = `rgba(255, 236, 242, ${imp * 0.90})`;
      for (let k = 0; k < 18; k++) {
        const a = (k / 18) * Math.PI * 2 + 0.13;
        const r0 = 36 + (k % 3) * 18;
        const r1 = 230 + (k % 4) * 145;
        ctx.lineWidth = k % 2 === 0 ? 3.4 * imp : 1.7 * imp;
        ctx.beginPath();
        ctx.moveTo(domeScreen.x + Math.cos(a) * r0, domeScreen.y + Math.sin(a) * r0);
        ctx.lineTo(domeScreen.x + Math.cos(a) * r1, domeScreen.y + Math.sin(a) * r1);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.fillStyle = `rgba(255, 72, 102, ${imp * 0.36})`;
    ctx.fillRect(0, 0, w, h);
    for (let g = 0; g < 6; g++) {
      const gy = ((Math.sin(t * 95 + g * 11) * 0.5 + 0.5) * h) | 0;
      ctx.fillStyle =
        g % 2 === 0
          ? "rgba(88, 232, 255, 0.25)"
          : "rgba(255, 72, 102, 0.30)";
      ctx.fillRect(0, gy, w, 4 + (g % 3) * 4);
    }
  }

  // 12. 3D Cylindrical H.E.R.U. Cyan Scan Ring Expanding Across Sky-City Rifa (t = 9.95..11.25s)!
  if (t >= 9.95 && t <= 11.25) {
    const scanR = (t - 9.95) * 490;
    const fadeScan = 1 - smoothstep(10.85, 11.25, t);
    draw3DRing(
      ctx,
      cam,
      basis,
      w,
      h,
      scanR,
      8,
      72,
      `rgba(186, 252, 255, ${0.95 * fadeScan})`,
      4.5,
    );
    draw3DRing(
      ctx,
      cam,
      basis,
      w,
      h,
      Math.max(4, scanR - 24),
      52,
      64,
      `rgba(88, 232, 255, ${0.52 * fadeScan})`,
      2.0,
      [12, 6],
    );
  }

  // 13. Shot 3 RPD-CH00 Signal Hijack Terminal Alert Badge (t = 6.62..9.88s)
  if (t >= 6.62 && t <= 9.88) {
    const badgeA = smoothstep(6.62, 6.9, t) * (1 - smoothstep(9.55, 9.88, t));
    ctx.save();
    ctx.globalAlpha = badgeA;
    const bx = Math.round(w * 0.038);
    const by = barH + Math.round(h * 0.032);
    const bw = Math.round(w * 0.255);
    const bh = Math.round(h * 0.095);
    ctx.fillStyle = "rgba(22, 5, 13, 0.84)";
    ctx.strokeStyle = "rgba(255, 84, 110, 0.88)";
    ctx.lineWidth = 1.4;
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeRect(bx, by, bw, bh);
    ctx.fillStyle = "#ff5c78";
    ctx.fillRect(bx, by, 5, bh);
    ctx.font = `700 ${Math.round(h * 0.0155)}px monospace`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ff9eab";
    ctx.fillText("▲ RPD-CH00 // SIGNAL HIJACK", bx + 13, by + bh * 0.28);
    ctx.strokeStyle = "#ffd27d";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let px = 14; px < bw - 12; px += 4) {
      const amp =
        (0.25 + 0.75 * Math.abs(Math.sin(px * 0.19 + t * 16))) * (bh * 0.22);
      ctx.moveTo(bx + px, by + bh * 0.68 - amp);
      ctx.lineTo(bx + px, by + bh * 0.68 + amp);
    }
    ctx.stroke();
    ctx.restore();
  }

  // 14. Shot 4 Tokyo-3 MAGI / GitS Tactical Hologram HUD
  drawMagiTacticalHud(
    ctx, w, h, barH, t, t >= 10.0 ? smoothstep(9.98, 10.45, t) : 0, domeScreen, critScreenPts, vtPts,
  );

  // 15. Foreground Cloudbreak Curtain (t = 0..1.55s)
  drawForegroundCloudbreak(ctx, w, h, t, reduced);

  // 16. 35mm Kodak Celluloid Film Grain + CRT Phosphor Scanlines + Optical Gate Vignette
  const grain = getFilmGrainTile();
  if (grain) {
    ctx.save();
    const ox = reduced ? 0 : -((Math.floor(t * 24) * 37) % 128);
    const oy = reduced ? 0 : -((Math.floor(t * 24) * 53) % 128);
    const pat = ctx.createPattern(grain, "repeat");
    if (pat) {
      ctx.translate(ox, oy);
      ctx.fillStyle = pat;
      ctx.fillRect(-ox, -oy + barH, w, h - barH * 2);
    }
    ctx.restore();
  }

  ctx.fillStyle = "#04070d";
  ctx.fillRect(0, 0, w, barH);
  ctx.fillRect(0, h - barH, w, barH);

  ctx.fillStyle = "rgba(0, 0, 0, 0.13)";
  for (let y = barH; y < h - barH; y += 4) ctx.fillRect(0, y, w, 1);

  const vig = ctx.createRadialGradient(
    w * 0.5,
    h * 0.5,
    w * 0.30,
    w * 0.5,
    h * 0.5,
    w * 0.70,
  );
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(2,5,12,0.54)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, barH, w, h - barH * 2);

  // Top Letterbox Telemetry Stamp (snaps cleanly at 6.50s & 10.00s!)
  ctx.font = `600 ${Math.round(h * 0.0195)}px monospace`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = t >= 6.5 ? "#ff7288" : "#9ae6ff";
  const topLeft =
    t >= 10.0
      ? "H.E.R.U. // 3D AG-12 WIREFRAME LOCK"
      : t >= 6.5
        ? "CODE CRIMSON // RPD-CH00 SIGNAL HIJACK"
        : "SKY-CITY RIFA // ALT 11,200M · NE-2088";
  ctx.fillText(topLeft, Math.round(w * 0.038), barH * 0.52);

  ctx.textAlign = "right";
  ctx.fillStyle = "#ffca6b";
  ctx.fillText(`REC ${t.toFixed(2)}s`, Math.round(w * 0.962), barH * 0.52);

  // Bottom Letterbox Localized Subtitles
  const isEn = locale.toLowerCase().startsWith("en");
  const isJa = locale.toLowerCase().startsWith("ja");
  let caption = "";
  if (t >= 0.4 && t < 3.65) {
    caption = isEn
      ? "SKY-CITY RIFA — ALTITUDE 11,200M · 12-RING ANTI-GRAVITY DECK"
      : isJa
        ? "天空都市リファ — 高度 11,200m・十二環反重力デッキ"
        : "天空城瑞法 — 海拔 11,200 米 · 十二环反重力浮空甲板";
  } else if (t >= 3.9 && t < 6.42) {
    caption = isEn
      ? "CENTRAL CONTROL TOWER · CLOUDSPIRE CORE NOMINAL"
      : isJa
        ? "中央制御塔・クラウドスパイア中枢 正常稼働中"
        : "中央控制塔 · 云端穹顶算力中枢运转正常";
  } else if (t >= 6.55 && t < 9.9) {
    caption = isEn
      ? 'INTERCEPTED: "Within seven days, reason ends — this city shall fall."'
      : isJa
        ? "傍受予告状：「七日以内に理性は終わり、この都は必ず墜ちる。」"
        : "加密拦截预告函：「致天空城瑞法：七日之内，理性终结，此城必将坠落。」";
  } else if (t >= 10.1 && t < 13.75) {
    caption = isEn
      ? "H.E.R.U. DETECTOR ONLINE — ANOMALY LOCKED ON AG-RINGS 10–12"
      : isJa
        ? "H.E.R.U. 探知機起動 — 反重力環 10〜12 に異常をロック"
        : "H.E.R.U. 探测器启动 — 锁定反重力环 10–12 异常谐波";
  }
  if (caption) {
    ctx.textAlign = "center";
    ctx.font = `600 ${Math.round(h * 0.0245)}px sans-serif`;
    ctx.fillStyle = t >= 6.55 && t < 9.9 ? "#ffa4b2" : "#eaf8ff";
    ctx.fillText(caption, w * 0.5, h - barH * 0.48);
  }

  // 17. Asymmetric Cinema-Scope MAGI Double-Ruled "07 DAYS" Lock Plaque (Left Stage, Zero Obstruction of 3D Tower!)
  if (t >= 11.05) {
    const aIn = smoothstep(11.05, 11.65, t);
    const aOut = 1 - smoothstep(13.35, 13.94, t);
    const alpha = aIn * aOut;
    ctx.save();
    ctx.globalAlpha = alpha;

    const pw = Math.round(w * 0.40);
    const ph = Math.round(h * 0.245);
    const px = Math.round(w * 0.038);
    const py = Math.round(barH + h * 0.165);
    const pcx = px + pw * 0.5;

    ctx.fillStyle = "rgba(6, 8, 18, 0.94)";
    ctx.fillRect(px, py, pw, ph);
    ctx.strokeStyle = "rgba(255, 78, 106, 0.94)";
    ctx.lineWidth = 2.0;
    ctx.strokeRect(px, py, pw, ph);
    ctx.strokeStyle = "rgba(88, 232, 255, 0.48)";
    ctx.lineWidth = 1.0;
    ctx.strokeRect(px + 6, py + 6, pw - 12, ph - 12);

    // Tactical leader line linking Warning Plaque directly to the Geodesic Core on the right!
    if (domeScreen) {
      ctx.strokeStyle = "rgba(255, 86, 114, 0.62)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(px + pw, py + ph * 0.35);
      ctx.lineTo(domeScreen.x - domeScreen.s * 54, domeScreen.y);
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(255, 62, 92, 0.22)";
    ctx.fillRect(px + 7, py + 7, pw - 14, Math.round(ph * 0.22));
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${Math.round(h * 0.018)}px monospace`;
    ctx.fillStyle = "#ff94a6";
    ctx.fillText("▲  WARNING // CODE CRIMSON  ▲", pcx, py + ph * 0.18);

    drawAnamorphicFlare(
      ctx,
      pcx,
      py + ph * 0.56,
      pw * 0.68,
      h * 0.015,
      "rgba(255, 224, 232, 0.65)",
      "rgba(255, 58, 92, 0.35)",
      alpha,
    );

    ctx.shadowColor = "rgba(255, 58, 90, 0.92)";
    ctx.shadowBlur = 24;
    ctx.font = `800 ${Math.round(h * 0.098)}px monospace`;
    ctx.fillStyle = "#fff4f6";
    ctx.fillText("07 DAYS", pcx, py + ph * 0.56);

    ctx.shadowBlur = 8;
    ctx.font = `600 ${Math.round(h * 0.0205)}px monospace`;
    ctx.fillStyle = "#ffd175";
    ctx.fillText(
      isEn
        ? "COUNTDOWN INITIATED · RPD-HERU"
        : isJa
          ? "カウントダウン開始 · RPD-HERU"
          : "坠落倒计时启动 · RPD-HERU",
      pcx,
      py + ph * 0.86,
    );
    ctx.restore();
  }

  // 18. Cinema Fade-In & Fade-Out
  const fade =
    t < 0.38
      ? 1 - t / 0.38
      : t > 13.42
        ? clamp((t - 13.42) / 0.58, 0, 1)
        : 0;
  if (fade > 0.001) {
    ctx.fillStyle = `rgba(4, 7, 13, ${fade})`;
    ctx.fillRect(0, 0, w, h);
  }
}

export function CinematicCanvas({
  sequenceId,
  time,
  playing = false,
  duration = 14,
  reduced = false,
  locale = "zh-CN",
}: CinematicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const clockRef = useRef<{
    anchorTime: number;
    anchorPerf: number;
    renderedTime: number;
  }>({
    anchorTime: time,
    anchorPerf: typeof performance !== "undefined" ? performance.now() : 0,
    renderedTime: time,
  });

  useEffect(() => {
    const now = typeof performance !== "undefined" ? performance.now() : 0;
    const prev = clockRef.current.renderedTime;
    clockRef.current.anchorTime = time;
    clockRef.current.anchorPerf = now;
    if (!playing || reduced || Math.abs(time - prev) > 0.26 || time < prev - 0.08) {
      clockRef.current.renderedTime = time;
    }
  }, [time, playing, reduced]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const drawAt = (sampleTime: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(640, Math.round((rect.width || 1280) * dpr));
      const h = Math.max(360, Math.round((rect.height || 720) * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      if (sequenceId === "seq_prologue_alert") {
        renderPrologueAlert(ctx, w, h, sampleTime, reduced, locale);
      }
    };

    if (!playing || reduced) {
      drawAt(time);
      return;
    }

    let rafId = 0;
    let active = true;
    const loop = (now: number) => {
      if (!active) return;
      const elapsed = Math.max(0, (now - clockRef.current.anchorPerf) / 1000);
      const projected = clamp(
        clockRef.current.anchorTime + Math.min(elapsed, 0.22),
        0,
        duration,
      );
      const smoothT = Math.max(clockRef.current.renderedTime, projected);
      clockRef.current.renderedTime = smoothT;
      drawAt(smoothT);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);
    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
    };
  }, [sequenceId, playing, duration, reduced, locale, time]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        zIndex: 1,
      }}
    />
  );
}
