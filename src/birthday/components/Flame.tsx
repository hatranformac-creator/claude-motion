import React from 'react';
import {BC} from '../lib';
import {clamp01, rand} from '../../lib';

/**
 * Candle flame on a wick. `k` 0→1 grows it in, `out` 0→1 is the blow-out
 * (squash sideways, then gone). `t` is seconds, drives the idle flicker.
 */
export const Flame: React.FC<{
  t: number;
  k: number;
  out?: number;
  size?: number;
}> = ({t, k, out = 0, size = 120}) => {
  // Idle flicker: layered sines plus a touch of reseeded noise. Never still.
  const n = rand(Math.floor(t * 12));
  const flicker =
    1 + 0.05 * Math.sin(t * 11.3) + 0.035 * Math.sin(t * 6.1 + 2.2) + 0.03 * (n - 0.5);
  const lean = 2.5 * Math.sin(t * 3.1) + 1.8 * Math.sin(t * 8.7 + 1);

  // Blow-out: lean hard, squash down, shrink away.
  const gone = clamp01(out);
  const scaleY = k * flicker * (1 - 0.85 * gone);
  const scaleX = k * (1 + 0.5 * gone * (1 - gone) * 4) * (1 - 0.9 * gone);
  const blowLean = lean + gone * 38;

  const glow = k * (1 - gone);

  return (
    <div style={{position: 'relative', width: size, height: size * 1.6}}>
      {/* halo */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 0,
          width: size * 3.4,
          height: size * 3.4,
          transform: 'translate(-50%, 34%)',
          background: `radial-gradient(circle, rgba(227,180,92,${0.24 * glow}) 0%, rgba(217,119,87,${
            0.1 * glow
          }) 38%, rgba(217,119,87,0) 70%)`,
          borderRadius: '50%',
        }}
      />
      <svg
        width={size}
        height={size * 1.6}
        viewBox="-30 -78 60 96"
        style={{position: 'absolute', left: 0, bottom: 0, overflow: 'visible'}}
      >
        <g
          transform={`rotate(${blowLean} 0 14) scale(${scaleX} ${scaleY})`}
          style={{transformOrigin: '0px 14px'}}
        >
          {/* outer flame */}
          <path
            d="M0 14 C -13 6 -12 -16 0 -40 C 12 -16 13 6 0 14 Z"
            fill={BC.gold}
            opacity={0.95}
          />
          {/* inner core */}
          <path
            d="M0 12 C -6.5 7 -6 -6 0 -19 C 6 -6 6.5 7 0 12 Z"
            fill={BC.cream}
            opacity={0.92}
          />
          {/* hot base */}
          <ellipse cx={0} cy={9} rx={4.6} ry={5.4} fill={BC.coral} opacity={0.65} />
        </g>
      </svg>
    </div>
  );
};

/** Three smoke wisps that rise after the blow-out. `k` 0→1 over ~1.2 s. */
export const Smoke: React.FC<{k: number; size?: number}> = ({k, size = 120}) => {
  if (k <= 0 || k >= 1) return null;
  return (
    <svg
      width={size}
      height={size * 2}
      viewBox="-30 -120 60 120"
      style={{overflow: 'visible', display: 'block'}}
    >
      {[0, 1, 2].map((i) => {
        const p = clamp01(k * 1.35 - i * 0.14);
        if (p <= 0) return null;
        const rise = p * (62 + i * 16);
        const swayAmp = 7 + i * 3;
        const sway = Math.sin(p * 6 + i * 2.1) * swayAmp * p;
        return (
          <path
            key={i}
            d={`M0 0 C ${-6 - i * 2} -14, ${6 + i * 2} -26, 0 -40`}
            fill="none"
            stroke={BC.creamDim}
            strokeWidth={2.4 - i * 0.5}
            strokeLinecap="round"
            opacity={(1 - p) * 0.55}
            transform={`translate(${sway} ${-rise}) scale(${0.8 + p * 0.9})`}
          />
        );
      })}
    </svg>
  );
};
