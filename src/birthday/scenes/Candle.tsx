import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BC, BTL} from '../lib';
import {F, Mask, prog, sp, easeIn, easeOut, clamp01} from '../shared';
import {Flame, Smoke} from '../components/Flame';

const T = BTL.s1;

/** s1: a candle rises, the flame ignites, "Make a wish." — then the blow-out. */
export const Candle: React.FC<{frame: number, fps: number}> = ({frame, fps}) => {
  const t = frame / fps;

  // Candle enters heavy and calm, then drops away after the blow-out.
  const enter = sp(frame, 0.05, {damping: 16, stiffness: 150, mass: 0.9});
  const drop = prog(t, T.blow + 0.15, T.blow + 0.5, easeIn);
  const candleY = (1 - enter) * 420 + drop * 560;
  const candleOpacity = 1 - prog(t, T.blow + 0.18, T.blow + 0.48, easeIn);

  // Flame: pops in at ignite, blows out at blow.
  const flameK = sp(frame, T.ignite, {damping: 11, stiffness: 220, mass: 0.7});
  const flameOut = prog(t, T.blow, T.blow + 0.33, easeIn);
  const smokeK = prog(t, T.blow + 0.18, T.blow + 1.35, easeOut);

  // Text
  const labelK = prog(t, T.label, T.label + 0.8, easeOut);
  const textOut = prog(t, T.exit, T.exit + 0.4, easeIn);
  const words = ['Make', 'a', 'wish.'];

  if (t > T.blow + 1.6) return null;

  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      {/* date label */}
      <div
        style={{
          position: 'absolute',
          top: 440,
          fontFamily: F.mono,
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: '0.24em',
          color: BC.muted,
          textTransform: 'uppercase',
        }}
      >
        <Mask k={labelK} out={textOut}>
          December 19
        </Mask>
      </div>

      {/* smoke stays where the flame was, independent of the dropping candle */}
      <div style={{position: 'absolute', top: 576, left: '50%', transform: 'translateX(-50%)'}}>
        <Smoke k={smokeK} size={110} />
      </div>

      {/* candle */}
      <div
        style={{
          position: 'absolute',
          top: 620,
          transform: `translateY(${candleY}px)`,
          opacity: candleOpacity,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{position: 'relative', height: 176, width: 110}}>
          <div style={{position: 'absolute', left: '50%', bottom: -12, transform: 'translateX(-50%)'}}>
            <Flame t={t} k={flameK} out={flameOut} size={110} />
          </div>
        </div>
        {/* wick */}
        <div style={{width: 5, height: 26, borderRadius: 3, background: BC.creamDim, opacity: clamp01(enter)}} />
        {/* body */}
        <div
          style={{
            width: 96,
            height: 330,
            borderRadius: 14,
            background: `linear-gradient(180deg, ${BC.cream} 0%, #D9D5C8 100%)`,
            boxShadow: `inset -14px 0 22px rgba(0,0,0,0.18), 0 0 ${60 * flameK * (1 - flameOut)}px rgba(227,180,92,${
              0.28 * flameK * (1 - flameOut)
            })`,
          }}
        />
        {/* base shadow */}
        <div
          style={{
            width: 240,
            height: 26,
            marginTop: 8,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 70%)',
          }}
        />
      </div>

      {/* the ask */}
      <div
        style={{
          position: 'absolute',
          top: 1300,
          fontFamily: F.serif,
          fontSize: 112,
          letterSpacing: '-0.02em',
          lineHeight: 1,
          color: BC.cream,
          display: 'flex',
          gap: '0.26em',
        }}
      >
        {words.map((w, i) => (
          <Mask key={w} k={prog(t, T.line + i * 0.09, T.line + i * 0.09 + 0.8, easeOut)} out={textOut}>
            <span style={w === 'wish.' ? {fontStyle: 'italic', color: BC.coral} : undefined}>{w}</span>
          </Mask>
        ))}
      </div>
    </AbsoluteFill>
  );
};
