import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BC, BTL, BW, BH} from '../lib';
import {F, Mask, prog, sp, easeIn, easeOut} from '../shared';
import {Confetti} from '../components/Confetti';

const T = BTL.s2;

/** s2: the burst — confetti erupts where the flame was and the title lands. */
export const Celebrate: React.FC<{frame: number, fps: number}> = ({frame, fps}) => {
  const t = frame / fps;
  if (t < T.burst) return null;

  // The one elastic accent of the piece: the title block lands with a spring.
  const land = sp(frame, T.word1, {damping: 8, stiffness: 200});
  const scale = 0.94 + 0.06 * land;

  const out = prog(t, T.exit, T.exit + 0.42, easeIn);
  const w1 = prog(t, T.word1, T.word1 + 0.85, easeOut);
  const w2 = prog(t, T.word2, T.word2 + 0.85, easeOut);
  const capK = prog(t, T.settle, T.settle + 0.7, easeOut);

  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <Confetti t={t - T.burst} ox={BW / 2} oy={BH * 0.38} />

      <div
        style={{
          position: 'absolute',
          top: 700,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${scale})`,
        }}
      >
        <div
          style={{
            fontFamily: F.serif,
            fontSize: 205,
            letterSpacing: '-0.02em',
            lineHeight: 1.04,
            color: BC.cream,
            textAlign: 'center',
          }}
        >
          <div>
            <Mask k={w1} out={out}>Happy</Mask>
          </div>
          <div>
            <Mask k={w2} out={out}>
              <span style={{fontStyle: 'italic', color: BC.coral}}>Birthday</span>
            </Mask>
          </div>
        </div>

        <div
          style={{
            marginTop: 70,
            fontFamily: F.mono,
            fontSize: 29,
            fontWeight: 600,
            letterSpacing: '0.24em',
            color: BC.muted,
            textTransform: 'uppercase',
          }}
        >
          <Mask k={capK} out={out}>It&rsquo;s your day</Mask>
        </div>
      </div>
    </AbsoluteFill>
  );
};
