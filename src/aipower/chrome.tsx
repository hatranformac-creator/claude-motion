import React from 'react';
import {AC, AF, band, CAPTIONS, easeIn, easeOut, prog, SUBLINE} from './alib';
import {Mask} from '../components/primitives';

export const LEFT = 132;

/** Persistent AIPOWER footer: wordmark + gradient rule, like the brand film. */
export const Footer: React.FC<{t: number; on: number}> = ({t, on}) => {
  const k = easeOut(on);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, opacity: k}}>
      <div
        style={{
          marginLeft: LEFT,
          fontFamily: AF.sans,
          fontWeight: 700,
          fontSize: 26,
          letterSpacing: '0.14em',
          color: AC.ink,
          marginBottom: 14,
          transform: `translateY(${(1 - k) * 14}px)`,
        }}
      >
        AIPOWER
      </div>
      <div
        style={{
          height: 2,
          marginLeft: LEFT,
          width: (1920 - LEFT * 2) * band(on, 0.15, 1),
          background: `linear-gradient(90deg, ${AC.green}, ${AC.logoBlue} 55%, rgba(59,159,224,0))`,
        }}
      />
    </div>
  );
};

/** Vietnamese subtitle, bottom center. English on-screen copy stays untouched. */
export const VietCaption: React.FC<{t: number}> = ({t}) => {
  const cap = CAPTIONS.find((c) => t >= c.from - 0.35 && t <= c.to + 0.3);
  if (!cap) return null;
  const k = prog(t, cap.from - 0.35, cap.from, easeOut) * (1 - prog(t, cap.to, cap.to + 0.3, easeIn));
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 928,
        display: 'flex',
        justifyContent: 'center',
        opacity: k,
      }}
    >
      <div
        style={{
          fontFamily: AF.sans,
          fontWeight: 600,
          fontSize: 29,
          letterSpacing: '0.01em',
          color: AC.inkSoft,
          background: 'rgba(255,255,255,0.72)',
          borderRadius: 999,
          padding: '10px 30px',
          transform: `translateY(${(1 - k) * 12}px)`,
          maxWidth: 1560,
          textAlign: 'center',
        }}
      >
        {cap.text}
      </div>
    </div>
  );
};

/**
 * The film's section layout: green bar, green eyebrow label,
 * two bold dark-blue headline lines, optional muted subline.
 */
export const SectionBlock: React.FC<{
  t: number;
  eyebrow: string;
  lines: string[];
  sub?: string;
  tEyebrow: number;
  tLine1: number;
  tLine2: number;
  tSub?: number;
  tOut: number;
  size?: number;
  top?: number;
  width?: number;
  accentWord?: string;
}> = ({
  t,
  eyebrow,
  lines,
  sub,
  tEyebrow,
  tLine1,
  tLine2,
  tSub,
  tOut,
  size = 92,
  top = 330,
  width = 1100,
  accentWord,
}) => {
  const out = prog(t, tOut, tOut + 0.45, easeIn);
  const eb = prog(t, tEyebrow, tEyebrow + 0.6, easeOut);
  const barK = prog(t, tEyebrow - 0.05, tEyebrow + 0.75, easeOut);
  const subK = tSub == null ? 0 : prog(t, tSub, tSub + 0.7, easeOut);
  const blockH = size * 1.14 * lines.length + 130 + (sub ? 70 : 10);
  return (
    <div style={{position: 'absolute', left: LEFT, top, width, opacity: 1 - out * out}}>
      {/* green bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 6,
          width: 5,
          height: blockH * barK * (1 - out),
          background: `linear-gradient(180deg, ${AC.green}, rgba(61,181,74,0.12))`,
          borderRadius: 3,
        }}
      />
      <div style={{paddingLeft: 42}}>
        <div
          style={{
            fontFamily: AF.mono,
            fontWeight: 600,
            fontSize: 27,
            letterSpacing: '0.24em',
            color: AC.greenText,
            opacity: eb,
            transform: `translateX(${(1 - eb) * -26}px)`,
            marginBottom: 34,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontFamily: AF.sans,
            fontWeight: 830,
            fontSize: size,
            lineHeight: 1.12,
            letterSpacing: '-0.005em',
            color: AC.ink,
          }}
        >
          {lines.map((line, i) => (
            <div key={i}>
              <Mask k={prog(t, i === 0 ? tLine1 : tLine2, (i === 0 ? tLine1 : tLine2) + 0.85, easeOut)} out={prog(t, tOut + i * 0.06, tOut + 0.4 + i * 0.06, easeIn)}>
                {accentWord && line.includes(accentWord) ? (
                  <>
                    {line.split(accentWord)[0]}
                    <span style={{color: AC.blue}}>{accentWord}</span>
                    {line.split(accentWord)[1]}
                  </>
                ) : (
                  line
                )}
              </Mask>
            </div>
          ))}
        </div>
        {sub ? (
          <div
            style={{
              marginTop: 44,
              fontFamily: AF.mono,
              fontSize: 21,
              letterSpacing: '0.2em',
              color: AC.dim,
              opacity: subK,
              transform: `translateY(${(1 - subK) * 14}px)`,
            }}
          >
            {sub}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export {SUBLINE};
