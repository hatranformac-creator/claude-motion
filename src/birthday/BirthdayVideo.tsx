import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background} from '../components/Background';
import {useFonts} from '../components/useFonts';
import {Grain, band, prog, sp, easeIn} from './shared';
import {BTL} from './lib';
import {Candle} from './scenes/Candle';
import {Celebrate} from './scenes/Celebrate';
import {Wishes} from './scenes/Wishes';
import {Outro} from './scenes/Outro';

/**
 * 15 s vertical birthday piece. One flame carries the story: it lights,
 * grants the wish, bursts into confetti, and settles into the spark.
 */
export const BirthdayVideo: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Light explains the story: candle glow -> dark beat -> burst -> calm.
  const flameGlow =
    sp(frame, BTL.s1.ignite, {damping: 11, stiffness: 220, mass: 0.7}) *
    (1 - prog(t, BTL.s1.blow, BTL.s1.blow + 0.33, easeIn));
  const burstGlow = band(t, BTL.s2.burst, BTL.s2.burst + 0.5) * (1 - band(t, BTL.s2.exit, BTL.s2.exit + 1));
  const calmGlow = 0.45 * band(t, BTL.s4.spark, BTL.s4.spark + 1);
  const glow = Math.min(1, 0.72 * flameGlow + burstGlow + calmGlow);
  const glowY = t < BTL.s1.blow + 0.6 ? 40 : 46;

  // A short flash right at the burst.
  const flash = Math.max(0, 1 - (t - BTL.s2.burst) / 0.3);

  return (
    <AbsoluteFill>
      <Background t={t} glow={glow} glowY={glowY} />
      <Candle frame={frame} fps={fps} />
      <Celebrate frame={frame} fps={fps} />
      <Wishes frame={frame} fps={fps} />
      <Outro frame={frame} fps={fps} />
      {t >= BTL.s2.burst && flash > 0 ? (
        <AbsoluteFill style={{background: `rgba(240,238,230,${0.14 * flash})`}} />
      ) : null}
      <Grain frame={frame} />
    </AbsoluteFill>
  );
};
