import {Easing, spring, SpringConfig} from 'remotion';
import timeline from '../../aipower-timeline.json';

export const ATL = timeline;
export const AFPS = ATL.fps;
export const AW = 1920;
export const AH = 1080;

/** AIPower brand palette (light theme, from the logo) — the only hex values the ad may use. */
export const AC = {
  bg0: '#FFFFFF',
  bg1: '#F2F8FF',
  panel: '#FFFFFF',
  panelLine: '#D8E8F8',
  ink: '#1E4E9C', // logo "Marketing" dark blue — headlines, labels
  inkSoft: '#2A4A7A', // captions, secondary text
  dim: 'rgba(32,64,120,0.62)',
  muted: 'rgba(32,64,120,0.38)',
  faint: 'rgba(32,64,120,0.12)',
  green: '#3DB54A', // logo ring green — marks, dots, bars
  greenText: '#2F9A3D',
  greenDim: 'rgba(61,181,74,0.4)',
  blue: '#2487D3', // accent words (darkened logo blue for contrast on white)
  logoBlue: '#3B9FE0', // logo "AI" blue — graphics only
  cardWhite: '#FFFFFF',
  shadow: 'rgba(28,80,160,0.16)',
};

/** Vietnamese subtitles, bottom captions. English on-screen copy stays as is. */
export const CAPTIONS: {from: number; to: number; text: string}[] = [
  {from: 1.7, to: 4.0, text: 'Tương lai của marketing không nằm ở thêm một công cụ.'},
  {from: 4.8, to: 7.1, text: 'Một ý tưởng. Vô vàn khả năng.'},
  {from: 7.8, to: 10.1, text: 'Mọi kênh. Một câu chuyện kết nối.'},
  {from: 10.8, to: 13.1, text: 'Từ dữ liệu đến quyết định.'},
  {from: 13.8, to: 16.0, text: 'Biến sự chú ý thành mối quan hệ.'},
  {from: 17.0, to: 21.4, text: 'Vòng lặp tăng trưởng liên tục: Sáng tạo · Phân phối · Phân tích · Tương tác · Tối ưu.'},
  {from: 22.7, to: 25.0, text: 'Từ chiến dịch đến tăng trưởng khách hàng.'},
  {from: 27.2, to: 29.7, text: 'Sáng tạo. Kết nối. Tăng trưởng.'},
];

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
