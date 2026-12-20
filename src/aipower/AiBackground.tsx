import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AC, AH, AW, lerp} from './alib';

/**
 * Light AIPower backdrop: white with a touch of blue, flowing blue→green
 * light ribbons, and a drifting field of blue and green dots (the logo's dots).
 * `energy` 0..1 scales ribbon presence per scene; `fade` dims ribbons for the end card.
 */
export const AiBackground: React.FC<{
  t: number;
  energy: number;
  shift?: number;
  fade?: number;
}> = ({t, energy, shift = 0, fade = 1}) => {
  const drift = t * 10;
  const PATHS = [
    {d: 'M -120 1020 C 420 1090, 780 760, 1120 800 S 1760 1040, 2060 780', w: 110, go: 0.16, speed: 300, dash: 340, phase: 0},
    {d: 'M -120 880 C 520 960, 940 600, 1320 660 S 1880 880, 2120 600', w: 70, go: 0.11, speed: 230, dash: 300, phase: 900},
    {d: 'M -120 1160 C 620 1130, 1020 920, 1420 940 S 1920 1080, 2120 920', w: 44, go: 0.09, speed: 180, dash: 260, phase: 1500},
  ];
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${AC.bg0} 0%, ${AC.bg0} 45%, ${AC.bg1} 100%)`,
      }}
    >
      {/* soft sky tint, top-left */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 60% 48% at 30% 8%, rgba(59,159,224,${
            0.05 + 0.05 * energy
          }) 0%, rgba(59,159,224,0) 70%)`,
        }}
      />
      <svg
        width={AW}
        height={AH}
        style={{position: 'absolute', inset: 0, overflow: 'hidden'}}
      >
        <defs>
          <linearGradient id="ribbon" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={AC.logoBlue} />
            <stop offset="100%" stopColor={AC.green} />
          </linearGradient>
          <pattern
            id="aidotsBlue"
            width="46"
            height="46"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${-drift * 0.5} ${-drift * 0.9})`}
          >
            <circle cx="12" cy="12" r="1.7" fill="rgba(59,159,224,0.4)" />
          </pattern>
          <pattern
            id="aidotsGreen"
            width="62"
            height="62"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${drift * 0.35} ${-drift * 0.6})`}
          >
            <circle cx="40" cy="30" r="2" fill="rgba(61,181,74,0.32)" />
          </pattern>
          <radialGradient id="dotFade" cx="50%" cy="40%" r="72%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#fff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="dotMask">
            <rect width={AW} height={AH} fill="url(#dotFade)" />
          </mask>
        </defs>
        <rect width={AW} height={AH} fill="url(#aidotsBlue)" mask="url(#dotMask)" />
        <rect width={AW} height={AH} fill="url(#aidotsGreen)" mask="url(#dotMask)" />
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
                opacity={0.3 * lerp(0.6, 1, energy)}
              />
              {/* traveling light along the core */}
              <path
                d={r.d}
                fill="none"
                stroke="url(#ribbon)"
                strokeWidth={4.5}
                strokeLinecap="round"
                opacity={0.7 * lerp(0.6, 1, energy)}
                strokeDasharray={`${r.dash} 2400`}
                strokeDashoffset={-((t * r.speed + r.phase) % (r.dash + 2400))}
                style={{filter: 'drop-shadow(0 0 6px rgba(61,181,74,0.5))'}}
              />
            </g>
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
