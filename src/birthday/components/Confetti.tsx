import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BW, BH, CONFETTI_COLORS} from '../lib';
import {clamp01, rand} from '../../lib';

type PieceSpec = {
  angle: number;
  speed: number;
  size: number;
  color: string;
  spin: number;
  swayF: number;
  swayA: number;
  shape: number;
  drag: number;
  life: number;
};

const piece = (i: number): PieceSpec => ({
  // Launch upward in a wide fan.
  angle: (-90 + (rand(i * 3 + 1) - 0.5) * 150) * (Math.PI / 180),
  speed: 1050 + rand(i * 3 + 2) * 1350,
  size: 11 + rand(i * 3 + 3) * 15,
  color: CONFETTI_COLORS[Math.floor(rand(i * 5 + 4) * CONFETTI_COLORS.length)],
  spin: (rand(i * 7 + 5) - 0.5) * 900,
  swayF: 1.6 + rand(i * 7 + 6) * 2.4,
  swayA: 26 + rand(i * 7 + 7) * 44,
  shape: rand(i * 11 + 8),
  drag: 1.4 + rand(i * 11 + 9) * 1.3,
  life: 2.6 + rand(i * 13 + 10) * 1.6,
});

const PIECES = Array.from({length: 90}, (_, i) => piece(i));
const GRAVITY = 560;

/**
 * One deterministic confetti burst from (ox, oy). `t` is seconds since the
 * burst. Pieces decelerate with drag, then flutter down and fade.
 */
export const Confetti: React.FC<{t: number; ox?: number; oy?: number}> = ({
  t,
  ox = BW / 2,
  oy = BH * 0.4,
}) => {
  if (t <= 0) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {PIECES.map((p, i) => {
        const fade = clamp01((p.life - t) / 0.8);
        if (fade <= 0) return null;
        // Velocity decays with drag; integrate position in closed form.
        const decay = (1 - Math.exp(-p.drag * t)) / p.drag;
        const x =
          ox + Math.cos(p.angle) * p.speed * decay + Math.sin(t * p.swayF + i) * p.swayA * t;
        const y = oy + Math.sin(p.angle) * p.speed * decay + 0.5 * GRAVITY * t * t;
        if (y > BH + 60) return null;
        const rot = p.spin * t + i * 40;
        const round = p.shape > 0.72;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: p.size,
              height: round ? p.size : p.size * 0.62,
              background: p.color,
              borderRadius: round ? '50%' : 2,
              opacity: fade * 0.95,
              transform: `translate(${x}px, ${y}px) rotate(${rot}deg) scaleY(${
                0.25 + 0.75 * Math.abs(Math.sin(t * 5 + i))
              })`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
