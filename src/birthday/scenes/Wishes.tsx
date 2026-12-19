import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BC, BTL} from '../lib';
import {F, Mask, prog, easeIn, easeOut} from '../shared';

const T = BTL.s3;

const LINES: Array<Array<{w: string; accent?: boolean}>> = [
  [{w: 'more'}, {w: 'laughter,'}],
  [{w: 'more'}, {w: 'adventures,'}],
  [{w: 'your'}, {w: 'best', accent: true}, {w: 'year'}, {w: 'yet.'}],
];

/** s3: three short wishes, staggered line by line. */
export const Wishes: React.FC<{frame: number, fps: number}> = ({frame, fps}) => {
  const t = frame / fps;
  if (t < T.enter || t > T.exit + 0.7) return null;

  const out = prog(t, T.exit, T.exit + 0.42, easeIn);
  const labelK = prog(t, T.label, T.label + 0.75, easeOut);

  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div
        style={{
          position: 'absolute',
          top: 620,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 52,
        }}
      >
        <div
          style={{
            fontFamily: F.mono,
            fontSize: 29,
            fontWeight: 600,
            letterSpacing: '0.24em',
            color: BC.muted,
            textTransform: 'uppercase',
            marginBottom: 26,
          }}
        >
          <Mask k={labelK} out={out}>Wishing you</Mask>
        </div>

        {LINES.map((line, li) => {
          const start = T.lines[li];
          return (
            <div
              key={li}
              style={{
                fontFamily: F.serif,
                fontSize: 100,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: BC.cream,
                display: 'flex',
                gap: '0.26em',
              }}
            >
              {line.map(({w, accent}, wi) => (
                <Mask
                  key={wi}
                  k={prog(t, start + wi * 0.09, start + wi * 0.09 + 0.8, easeOut)}
                  out={out}
                >
                  <span style={accent ? {fontStyle: 'italic', color: BC.coral} : undefined}>
                    {w}
                  </span>
                </Mask>
              ))}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
