import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AC, AH, AW, lerp} from './alib';

/**
 * Deep-navy backdrop in the AIPower brand language: horizon glow,
 * flowing blue→teal light ribbons, and a drifting particle-dot field.
 * `energy` 0..1 scales glow and ribbon brightness per scene.
 * `shift` pans the ribbon group a little so scenes don't feel frozen.
 */
export const AiBackground: React.FC<{
  t: number;
  energy: number;
  shift?: number;
  fade?: number;
}> = ({t, energy, shift = 0, fade = 1}) => {
  const drift = t * 10;
  const PATHS = [
    {d: 'M -120 1020 C 420 1090, 780 760, 1120 800 S 1760 1040, 2060 780', w: 110, go: 0.3, speed: 300, dash: 340, phase: 0},
    {d: 'M -120 880 C 520 960, 940 600, 1320 660 S 1880 880, 2120 600', w: 70, go: 0.2, speed: 230, dash: 300, phase: 900},
    {d: 'M -120 1160 C 620 1130, 1020 920, 1420 940 S 1920 1080, 2120 920', w: 44, go: 0.16, speed: 180, dash: 260, phase: 1500},
  ];
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${AC.bg0} 0%, ${AC.bg1} 55%, #04244E 130%)`,
      }}
    >
      {/* horizon glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 46% 36% at 52% 44%, rgba(120,190,255,${
            0.05 + 0.14 * energy
          }) 0%, rgba(120,190,255,0) 70%)`,
        }}
      />
      <svg
        width={AW}
        height={AH}
        style={{position: 'absolute', inset: 0, overflow: 'hidden'}}
      >
        <defs>
          <linearGradient id="ribbon" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={AC.blue} />
            <stop offset="55%" stopColor={AC.cyan} />
            <stop offset="100%" stopColor={AC.teal} />
          </linearGradient>
          <pattern
            id="aidots"
            width="34"
            height="34"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${-drift * 0.5} ${-drift * 0.9})`}
          >
            <circle cx="17" cy="17" r="1.3" fill="rgba(110,180,255,0.2)" />
          </pattern>
          <radialGradient id="dotFade" cx="50%" cy="62%" r="68%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#fff" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="dotMask">
            <rect width={AW} height={AH} fill="url(#dotFade)" />
          </mask>
        </defs>
        <rect width={AW} height={AH} fill="url(#aidots)" mask="url(#dotMask)" />
        <g
          transform={`translate(${shift - 20 + 8 * Math.sin(t * 0.21)} ${10 * Math.sin(t * 0.17)})`}
          opacity={fade}
        >
          {PATHS.map((r, i) => (
            <g key={i}>
              {/* soft glow body */}
              <path
                d={r.d}
                fill="none"
                stroke="url(#ribbon)"
                strokeWidth={r.w}
                strokeLinecap="round"
                opacity={r.go * lerp(0.5, 1, energy)}
                filter={`blur(${r.w * 0.55}px)`}
              />
              {/* continuous thin core */}
              <path
                d={r.d}
                fill="none"
                stroke="url(#ribbon)"
                strokeWidth={2.2}
                opacity={0.34 * lerp(0.6, 1, energy)}
              />
              {/* traveling light along the core */}
              <path
                d={r.d}
                fill="none"
                stroke="url(#ribbon)"
                strokeWidth={4.5}
                strokeLinecap="round"
                opacity={0.85 * lerp(0.6, 1, energy)}
                strokeDasharray={`${r.dash} 2400`}
                strokeDashoffset={-((t * r.speed + r.phase) % (r.dash + 2400))}
                style={{filter: 'drop-shadow(0 0 6px rgba(56,200,242,0.9))'}}
              />
            </g>
          ))}
        </g>
      </svg>
      {/* vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 88% 88% at 50% 50%, rgba(0,0,0,0) 52%, rgba(1,4,12,0.62) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
