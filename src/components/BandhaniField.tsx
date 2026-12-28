import { useEffect, useRef } from "react";

const SIZE = 760; // design units; the canvas scales to its box
const C = SIZE / 2;
const HALDI = "#F4B81C";
const WHITE = "#F3F6F1";
const LEAF = "#A3C636";

interface Dot {
  a: number;
  ring: number;
  base: number;
}

const INNER = 222;
const RINGS = 9;
const STEP = 18.5;

const dots: Dot[] = [];
for (let ring = 0; ring < RINGS; ring++) {
  const base = INNER + ring * STEP;
  const count = Math.round((2 * Math.PI * base) / 21);
  for (let i = 0; i < count; i++) {
    dots.push({ a: ((i + (ring % 2) / 2) / count) * Math.PI * 2, ring, base });
  }
}

const PALETTES = [
  [HALDI, WHITE, WHITE, LEAF],
  [LEAF, HALDI, WHITE, WHITE],
  [WHITE, WHITE, HALDI, HALDI, LEAF],
  [WHITE, LEAF, LEAF, HALDI],
];

/** Each index ties a different motif: petal count, depth and colour order. */
const motif = (index: number) => ({
  petals: 4 + ((index * 3) % 7),
  depth: 0.3 + (index % 3) * 0.06,
  notch: index % 2 ? 0.1 : 0,
  palette: PALETTES[index % PALETTES.length],
});

const radiusFor = (dot: Dot, index: number) => {
  const { petals, depth, notch } = motif(index);
  const wave = (1 - Math.cos(petals * dot.a)) / 2;
  const fine = (1 - Math.cos(petals * 2 * dot.a)) / 2;
  return INNER + (dot.base - INNER) * (1 - depth * wave - notch * fine);
};

/**
 * Outer radius of every dot. A tie takes only the cloth it has room for: dots shrink where
 * rings crowd in the valleys and swell on the petals, and one with no room is left out.
 */
const sizesFor = (radii: number[]) => {
  const x = dots.map((d, i) => Math.cos(d.a) * radii[i]);
  const y = dots.map((d, i) => Math.sin(d.a) * radii[i]);
  const kept: number[] = [];
  const near = dots.map(() => Infinity);
  dots.forEach((_, i) => {
    const gaps = kept.map((k) => Math.hypot(x[i] - x[k], y[i] - y[k]));
    if (gaps.some((g) => g < 9)) return;
    gaps.forEach((g, n) => {
      near[i] = Math.min(near[i], g);
      near[kept[n]] = Math.min(near[kept[n]], g);
    });
    kept.push(i);
  });
  const sizes = dots.map(() => 0);
  kept.forEach((i) => { sizes[i] = Math.min(dots[i].ring % 3 === 0 ? 7.6 : 5.8, near[i] * 0.44); });
  return sizes;
};

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/** Tied dots around the product ring. Changing `index` re-ties them, centre outwards. */
export const BandhaniField = ({ index, className = "" }: { index: number; className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const radii = useRef<number[] | null>(null);
  const sizes = useRef<number[] | null>(null);
  const shown = useRef(index);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const target = dots.map((dot) => radiusFor(dot, index));
    const from = radii.current ?? target;
    const targetSize = sizesFor(target);
    const fromSize = sizes.current ?? targetSize;
    const before = motif(shown.current).palette;
    const after = motif(index).palette;
    const changed = shown.current !== index;
    shown.current = index;

    const draw = (elapsed: number) => {
      const scale = canvas.width / SIZE;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, SIZE, SIZE);
      const now: number[] = [];
      const nowSize: number[] = [];
      dots.forEach((dot, i) => {
        const t = Math.min(1, Math.max(0, (elapsed - dot.ring * 45) / 700));
        const r = from[i] + (target[i] - from[i]) * easeOut(t);
        const size = fromSize[i] + (targetSize[i] - fromSize[i]) * easeOut(t);
        now.push(r);
        nowSize.push(size);
        // The cloth is pinched while it is being tied: dots tighten, then open.
        const pinch = changed ? Math.sin(Math.PI * t) : 0;
        const outer = size * (1 - pinch * 0.55);
        if (outer < 0.5) return;
        ctx.lineWidth = outer * 0.52;
        const palette = t < 0.5 ? before : after;
        ctx.strokeStyle = palette[dot.ring % palette.length];
        ctx.beginPath();
        ctx.arc(C + Math.cos(dot.a) * r, C + Math.sin(dot.a) * r, outer * 0.74, 0, Math.PI * 2);
        ctx.stroke();
      });
      radii.current = now;
      sizes.current = nowSize;
    };

    let frame = 0;
    const DONE = 700 + RINGS * 45;
    const still = !changed || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let finished = still;

    const fit = () => {
      const px = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
      if (px && canvas.width !== px) canvas.width = canvas.height = px;
      if (finished) draw(DONE);
    };
    const observer = new ResizeObserver(fit);
    observer.observe(canvas);
    fit();

    if (!still) {
      const start = performance.now();
      const tick = (time: number) => {
        const elapsed = time - start;
        draw(elapsed);
        if (elapsed < DONE) frame = requestAnimationFrame(tick);
        else finished = true;
      };
      frame = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [index]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
};
