import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AC, AH, AW, lerp} from './alib';
import {BOX_BLUE, BOX_DEEP, BOX_GREEN, BOX_WHITE, IsoBox} from './iso';

/**
 * Isometric-world backdrop: white sky with a touch of blue, a faint isometric
 * diamond grid, the brand's drifting blue and green dots, and small floating
 * islands that bob in the distance. `energy` scales presence; `fade` dims the
 * world for the end card.
 */

const Island: React.FC<{t: number; phase: number; green?: boolean}> = ({t, phase, green}) => (
  <g transform={`translate(0 ${Math.sin(t * 0.55 + phase) * 9})`}>
    <IsoBox x={-80} y={-80} w={160} d={160} h={22} c={BOX_BLUE} />
    <IsoBox x={-48} y={-52} w={54} d={54} h={42} c={BOX_WHITE} z={22} />
    <IsoBox x={8} y={-4} w={42} d={42} h={30} c={green ? BOX_GREEN : BOX_DEEP} z={22} />
    <IsoBox x={-16} y={28} w={26} d={26} h={16} c={green ? BOX_DEEP : BOX_GREEN} z={22} />
  </g>
);

export const AiBackground: React.FC<{
  t: number;
  energy: number;
  shift?: number;
  fade?: number;
}> = ({t, energy, shift = 0, fade = 1}) => {
  const drift = t * 10;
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
      {/* isometric diamond grid */}
      <AbsoluteFill
        style={{
          opacity: lerp(0.55, 1, energy) * lerp(0.4, 1, fade),
          backgroundImage: [
            'repeating-linear-gradient(120deg, rgba(36,135,211,0.05) 0px, rgba(36,135,211,0.05) 1.5px, rgba(36,135,211,0) 1.5px, rgba(36,135,211,0) 52px)',
            'repeating-linear-gradient(60deg, rgba(36,135,211,0.05) 0px, rgba(36,135,211,0.05) 1.5px, rgba(36,135,211,0) 1.5px, rgba(36,135,211,0) 52px)',
          ].join(', '),
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, #000 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, #000 20%, transparent 100%)',
        }}
      />
      <svg width={AW} height={AH} style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <defs>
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
        {/* distant floating islands */}
        <g opacity={0.5 * lerp(0.6, 1, energy) * fade}>
          <g transform={`translate(${168 + shift * 0.2} 170) scale(0.72)`}>
            <Island t={t} phase={0} green />
          </g>
          <g transform={`translate(${1782 + shift * 0.12} 128) scale(0.55)`}>
            <Island t={t} phase={2.1} />
          </g>
          <g transform={`translate(${1748 + shift * 0.25} 962) scale(0.66)`}>
            <Island t={t} phase={4.4} green />
          </g>
          <g transform={`translate(${118 + shift * 0.15} 952) scale(0.5)`}>
            <Island t={t} phase={3.2} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
