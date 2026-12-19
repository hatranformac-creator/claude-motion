import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BC, BTL} from '../lib';
import {F, Mask, Spark, prog, sp, easeOut} from '../shared';

const T = BTL.s4;

/** s4: the spark blooms and the piece signs off. Holds to the end. */
export const Outro: React.FC<{frame: number, fps: number}> = ({frame, fps}) => {
  const t = frame / fps;
  if (t < T.spark - 0.1) return null;

  const sparkK = sp(frame, T.spark, {damping: 10, stiffness: 210, mass: 0.7});
  const lineK = prog(t, T.line, T.line + 0.85, easeOut);
  const footK = prog(t, T.footer, T.footer + 0.75, easeOut);
  const breathe = 1 + 0.012 * Math.sin(t * 2.1);

  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div
        style={{
          position: 'absolute',
          top: 660,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${breathe})`,
        }}
      >
        <Spark size={150} k={sparkK} rotate={8 + t * 4} color={BC.coral} weight={7} />

        <div
          style={{
            marginTop: 110,
            fontFamily: F.serif,
            fontSize: 98,
            letterSpacing: '-0.02em',
            lineHeight: 1.12,
            color: BC.cream,
            textAlign: 'center',
          }}
        >
          <div>
            <Mask k={lineK}>Make it a</Mask>
          </div>
          <div>
            <Mask k={prog(t, T.line + 0.14, T.line + 0.99, easeOut)}>
              <span style={{fontStyle: 'italic', color: BC.coral}}>good one.</span>
            </Mask>
          </div>
        </div>

        <div
          style={{
            marginTop: 96,
            fontFamily: F.mono,
            fontSize: 27,
            fontWeight: 600,
            letterSpacing: '0.24em',
            color: BC.muted,
            textTransform: 'uppercase',
          }}
        >
          <Mask k={footK}>Happy birthday &middot; Dec 19</Mask>
        </div>
      </div>
    </AbsoluteFill>
  );
};
