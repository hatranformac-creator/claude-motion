import React from 'react';

/**
 * Tiny isometric projection kit. World axes: +x runs right-down on screen,
 * +y runs left-down, +z straight up. One world unit = one pixel before projection.
 */
export const isoPt = (x: number, y: number, z: number) => ({
  x: (x - y) * 0.866,
  y: (x + y) * 0.5 - z,
});

const poly = (pts: {x: number; y: number}[]) => pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');

/* face palettes: [top, right(+x), left(+y)] */
export const BOX_BLUE = ['#EAF4FD', '#CDE1F4', '#BBD5EE'];
export const BOX_WHITE = ['#FFFFFF', '#E2EDF8', '#D3E4F4'];
export const BOX_GREEN = ['#4CC65A', '#38A947', '#2E8F3C'];
export const BOX_DEEP = ['#5FB1E8', '#2E8ED6', '#2176BC'];

/** An extruded box standing on z with its height scaled by `k` (spring pops). */
export const IsoBox: React.FC<{
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  c?: string[];
  k?: number;
  opacity?: number;
}> = ({x, y, z = 0, w, d, h, c = BOX_WHITE, k = 1, opacity = 1}) => {
  const hh = Math.max(0.001, h * k);
  const A = isoPt(x, y, z + hh);
  const B = isoPt(x + w, y, z + hh);
  const C = isoPt(x + w, y + d, z + hh);
  const D = isoPt(x, y + d, z + hh);
  const B0 = isoPt(x + w, y, z);
  const C0 = isoPt(x + w, y + d, z);
  const D0 = isoPt(x, y + d, z);
  return (
    <g opacity={opacity}>
      <polygon points={poly([B, B0, C0, C])} fill={c[1]} />
      <polygon points={poly([D, C, C0, D0])} fill={c[2]} />
      <polygon points={poly([A, B, C, D])} fill={c[0]} />
    </g>
  );
};

/** A cylinder standing on z: elliptical top plus a side wall. */
export const IsoCyl: React.FC<{
  x: number;
  y: number;
  z?: number;
  r: number;
  h: number;
  c?: string[];
  k?: number;
  opacity?: number;
}> = ({x, y, z = 0, r, h, c = BOX_WHITE, k = 1, opacity = 1}) => {
  const hh = Math.max(0.001, h * k);
  const rx = r * 1.2247;
  const ry = r * 0.7071;
  const top = isoPt(x, y, z + hh);
  const bot = isoPt(x, y, z);
  return (
    <g opacity={opacity}>
      <path
        d={`M ${top.x - rx} ${top.y} L ${bot.x - rx} ${bot.y} A ${rx} ${ry} 0 0 0 ${bot.x + rx} ${bot.y} L ${top.x + rx} ${top.y} Z`}
        fill={c[1]}
      />
      <ellipse cx={top.x} cy={top.y} rx={rx} ry={ry} fill={c[0]} />
    </g>
  );
};

/** Polyline approximation of an ellipse arc, so a sweep, its comet and its
 * nodes all share one parameterisation (SVG dash offsets measure arc length,
 * which drifts from the parameter angle on a squashed ellipse). */
export const ellipsePath = (
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fromDeg: number,
  toDeg: number,
  segs = 72,
) => {
  let d = '';
  for (let j = 0; j <= segs; j++) {
    const a = ((fromDeg + (toDeg - fromDeg) * (j / segs)) * Math.PI) / 180;
    d += `${j ? 'L' : 'M'} ${(cx + rx * Math.cos(a)).toFixed(2)} ${(cy + ry * Math.sin(a)).toFixed(2)} `;
  }
  return d;
};
