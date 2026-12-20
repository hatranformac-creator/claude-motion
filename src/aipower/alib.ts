import {Easing, spring, SpringConfig} from 'remotion';
import timeline from '../../aipower-timeline.json';

export const ATL = timeline;
export const AFPS = ATL.fps;
export const AW = 1920;
export const AH = 1080;

/** AIPower brand palette — the only hex values the ad may use. */
export const AC = {
  bg0: '#030A18',
  bg1: '#07142E',
  panel: 'rgba(14,36,74,0.55)',
  panelLine: 'rgba(120,170,255,0.22)',
  white: '#F2F7FF',
  dim: 'rgba(205,222,248,0.66)',
  muted: 'rgba(160,185,225,0.42)',
  faint: 'rgba(140,170,220,0.16)',
  teal: '#2FE0C2',
  tealDim: 'rgba(47,224,194,0.4)',
  cyan: '#38C8F2',
  blue: '#2E7CE6',
  deep: '#0A3C8C',
  logoBlue: '#4AA8E8',
  ink: '#030A18',
};

export const AF = {
  sans: '"Inter Variable", Inter, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (x: number) => {
  const k = clamp01(x);
  return k * k * (3 - 2 * k);
};
export const band = (x: number, a: number, b: number) => smooth((x - a) / (b - a));

export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeIn = Easing.bezier(0.6, 0, 0.9, 0.35);
export const land = Easing.bezier(0.55, 0, 0.2, 1.12);

export const prog = (
  t: number,
  t0: number,
  t1: number,
  ease: (x: number) => number = easeInOut,
) => ease(clamp01((t - t0) / (t1 - t0)));

export const sp = (
  frame: number,
  startSec: number,
  config: Partial<SpringConfig> = {},
) => {
  const fr = frame - startSec * AFPS;
  if (fr <= 0) return 0;
  return spring({
    frame: fr,
    fps: AFPS,
    config: {damping: 14, mass: 0.8, stiffness: 140, ...config},
  });
};

export const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const SUBLINE = 'AI-POWERED MARKETING & CUSTOMER GROWTH';
