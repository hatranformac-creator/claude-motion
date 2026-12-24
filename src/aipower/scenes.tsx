import React from 'react';
import {Img, staticFile} from 'remotion';
import {AC, AF, AFPS, ATL, AW, easeIn, easeInOut, easeOut, lerp, prog, rand, sp, SUBLINE} from './alib';
import {Mask} from '../components/primitives';
import {SectionBlock} from './chrome';
import {IsoChannels, IsoLoyalty, IsoStaff, IsoTable} from './visuals';
import {ellipsePath} from './iso';

/* ---------------- s1 · hook ---------------- */
export const Hook: React.FC<{t: number}> = ({t}) => {
  const s = ATL.s1;
  if (t > s.exitEnd + 0.3) return null;
  return (
    <SectionBlock
      t={t}
      eyebrow="AIPOWER AI MARKETING"
      lines={['EVERY BUSINESS HAS', 'A BIGGER DESTINATION.']}
      accentWord="BIGGER DESTINATION."
      sub={SUBLINE}
      tEyebrow={s.eyebrow}
      tLine1={s.line1}
      tLine2={s.line2}
      tSub={s.sub}
      tOut={s.exit}
      size={84}
      top={320}
      width={1500}
    />
  );
};

/* ---------------- s2 · the four pillars ---------------- */
const PILLARS = [
  {
    eyebrow: 'YOUR AI MARKETING TEAM',
    lines: ['YOU DREAM IT.', 'AI CREATES IT.'],
    accent: 'CREATES IT.',
    Visual: IsoStaff,
  },
  {
    eyebrow: 'EVERY CHANNEL',
    lines: ['YOUR STORY,', 'ON EVERY SCREEN.'],
    accent: 'EVERY SCREEN.',
    Visual: IsoChannels,
  },
  {
    eyebrow: 'REVENUE, HANDLED',
    lines: ['AN AI CMO', 'AT YOUR TABLE.'],
    accent: 'YOUR TABLE.',
    Visual: IsoTable,
  },
  {
    eyebrow: 'CUSTOMERS FOR LIFE',
    lines: ['TURN CUSTOMERS', 'INTO FAMILY.'],
    accent: 'FAMILY.',
    Visual: IsoLoyalty,
  },
];

export const Pillars: React.FC<{t: number}> = ({t}) => {
  const s = ATL.s2;
  const starts = [s.p1, s.p2, s.p3, s.p4];
  return (
    <>
      {PILLARS.map((p, i) => {
        const t0 = starts[i];
        const tOut = t0 + s.out;
        if (t < t0 - 0.1 || t > tOut + 0.6) return null;
        const V = p.Visual;
        return (
          <React.Fragment key={i}>
            <SectionBlock
              t={t}
              eyebrow={p.eyebrow}
              lines={p.lines}
              accentWord={p.accent}
              tEyebrow={t0 + s.label}
              tLine1={t0 + s.line1}
              tLine2={t0 + s.line2}
              tOut={tOut}
              size={66}
              top={400}
              width={880}
            />
            <V t={t} t0={t0 + s.visual} tOut={tOut} />
            {/* progress ticks, top right */}
            <div
              style={{
                position: 'absolute',
                right: 132,
                top: 136,
                display: 'flex',
                gap: 10,
                opacity: prog(t, t0 + 0.2, t0 + 0.6, easeOut) * (1 - prog(t, tOut, tOut + 0.4, easeIn)),
              }}
            >
              {[0, 1, 2, 3].map((d) => (
                <div
                  key={d}
                  style={{
                    width: d === i ? 34 : 10,
                    height: 5,
                    borderRadius: 3,
                    background: d === i ? AC.green : 'rgba(30,78,156,0.25)',
                  }}
                />
              ))}
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

/* ---------------- s3 · the continuous growth loop (hero) ---------------- */
const STEPS = ['ASSESS', 'ANALYZE', 'POSITION', 'STRATEGIZE', 'PLAN', 'EXECUTE', 'MEASURE', 'OPTIMIZE', 'SCALE'];
const STEP_ANG = 360 / STEPS.length;

export const LoopScene: React.FC<{t: number}> = ({t}) => {
  const s = ATL.s3;
  if (t < s.drawOn - 0.3 || t > s.exitEnd + 0.3) return null;
  const frame = t * AFPS;
  const cx = AW / 2;
  const cy = 505;
  const RX = 330;
  const RY = 175;
  const sweep = prog(t, s.drawOn, s.close, easeInOut);
  const out = prog(t, s.exit, s.exitEnd, easeIn);
  const closed = t >= s.close;
  const flash = closed ? Math.max(0, 1 - (t - s.close) / 0.5) : 0;
  const shock = closed ? Math.min(1, (t - s.close) / 0.8) : 0;
  const titleK = sp(frame, s.title, {damping: 12, stiffness: 160});
  const spin = closed ? (t - s.close) * 40 : 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id="loopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={AC.logoBlue} />
            <stop offset="100%" stopColor={AC.green} />
          </linearGradient>
        </defs>
        {/* floor shadow */}
        <ellipse cx={cx} cy={cy + 16} rx={RX + 50} ry={RY + 28} fill="rgba(36,135,211,0.05)" />
        {/* faint full ring */}
        <ellipse cx={cx} cy={cy} rx={RX} ry={RY} fill="none" stroke="rgba(30,78,156,0.14)" strokeWidth={3} />
        {/* drawn ring, an ellipse lying on the world floor */}
        <path
          d={ellipsePath(cx, cy, RX, RY, -90 + spin, -90 + spin + Math.max(0.004, sweep) * 360, 96)}
          fill="none"
          stroke="url(#loopGrad)"
          strokeWidth={9}
          strokeLinecap="round"
          style={{filter: `drop-shadow(0 0 ${8 + flash * 20}px rgba(61,181,74,0.6))`}}
        />
        {/* comet head */}
        {sweep > 0.01 && sweep < 1 ? (
          <circle
            cx={cx + RX * Math.cos((-90 + sweep * 360) * (Math.PI / 180))}
            cy={cy + RY * Math.sin((-90 + sweep * 360) * (Math.PI / 180))}
            r={11}
            fill={AC.green}
            style={{filter: 'drop-shadow(0 0 14px rgba(61,181,74,0.9))'}}
          />
        ) : null}
        {/* shockwave on close */}
        {closed && shock < 1 ? (
          <ellipse
            cx={cx}
            cy={cy}
            rx={RX + shock * 240}
            ry={RY + shock * 130}
            fill="none"
            stroke={AC.green}
            strokeWidth={2.5 * (1 - shock)}
            opacity={0.6 * (1 - shock)}
          />
        ) : null}
        {/* nodes */}
        {STEPS.map((_, i) => {
          const ang = (-90 + i * STEP_ANG + spin) * (Math.PI / 180);
          const x = cx + RX * Math.cos(ang);
          const y = cy + RY * Math.sin(ang);
          const k = sp(frame, s.nodes[i], {damping: 10, stiffness: 210});
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={17 * k} fill="#FFFFFF" stroke={AC.green} strokeWidth={3.5 * k} />
              <circle cx={x} cy={y} r={6 * k} fill={AC.green} />
            </g>
          );
        })}
      </svg>
      {/* labels (do not spin — readability) */}
      {STEPS.map((label, i) => {
        const ang = (-90 + i * STEP_ANG) * (Math.PI / 180);
        const x = cx + (RX + 92) * Math.cos(ang);
        const y = cy + (RY + 56) * Math.sin(ang);
        const k = sp(frame, s.nodes[i] + 0.05, {damping: 13, stiffness: 170});
        return (
          <div
            key={label}
            style={{
              position: 'absolute',
              left: x - 130,
              top: y - 18,
              width: 260,
              textAlign: 'center',
              fontFamily: AF.mono,
              fontWeight: 600,
              fontSize: 27,
              letterSpacing: '0.22em',
              color: AC.ink,
              opacity: k,
              transform: `translateY(${(1 - k) * 16}px)`,
            }}
          >
            {label}
          </div>
        );
      })}
      {/* center title */}
      <div
        style={{
          position: 'absolute',
          left: cx - 400,
          top: cy - 52,
          width: 800,
          textAlign: 'center',
          opacity: titleK,
          transform: `scale(${lerp(0.86, 1, titleK)})`,
        }}
      >
        <div
          style={{
            fontFamily: AF.mono,
            fontSize: 19,
            letterSpacing: '0.22em',
            color: AC.greenText,
            marginBottom: 16,
          }}
        >
          9-STEP CMO LOOP
        </div>
        <div
          style={{
            fontFamily: AF.sans,
            fontWeight: 830,
            fontSize: 46,
            letterSpacing: '0.01em',
            color: AC.ink,
            textShadow: `0 0 ${flash * 40}px rgba(61,181,74,0.5)`,
          }}
        >
          ALWAYS GROWING
        </div>
      </div>
    </div>
  );
};

/* ---------------- s4 · promise ---------------- */
export const PromiseScene: React.FC<{t: number}> = ({t}) => {
  const s = ATL.s4;
  if (t < s.eyebrow - 0.3 || t > s.exitEnd + 0.3) return null;
  const out = prog(t, s.exit, s.exitEnd, easeIn);
  const eb = prog(t, s.eyebrow, s.eyebrow + 0.6, easeOut);
  const subK = prog(t, s.sub, s.sub + 0.7, easeOut);
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        opacity: 1 - out * out,
        paddingBottom: 60,
      }}
    >
      <div
        style={{
          fontFamily: AF.mono,
          fontWeight: 600,
          fontSize: 25,
          letterSpacing: '0.28em',
          color: AC.greenText,
          opacity: eb,
          transform: `translateY(${(1 - eb) * 14}px)`,
          marginBottom: 42,
        }}
      >
        FROM PROBLEM TO RESULT
      </div>
      <div
        style={{
          fontFamily: AF.sans,
          fontWeight: 840,
          fontSize: 104,
          lineHeight: 1.12,
          color: AC.ink,
        }}
      >
        <div>
          <Mask k={prog(t, s.line1, s.line1 + 0.85, easeOut)} out={prog(t, s.exit, s.exit + 0.4, easeIn)}>
            WE WALK WITH YOU,
          </Mask>
        </div>
        <div>
          <Mask k={prog(t, s.line2, s.line2 + 0.85, easeOut)} out={prog(t, s.exit + 0.06, s.exit + 0.46, easeIn)}>
            <span style={{color: AC.blue}}>EVERY STEP</span> OF THE WAY.
          </Mask>
        </div>
      </div>
      <div
        style={{
          marginTop: 46,
          fontFamily: AF.mono,
          fontSize: 21,
          letterSpacing: '0.2em',
          color: AC.dim,
          opacity: subK,
          transform: `translateY(${(1 - subK) * 12}px)`,
        }}
      >
        {SUBLINE}
      </div>
    </div>
  );
};

/* ---------------- s5 · end card: the real logo, revealed like the sting ---------------- */
const LOGO_W = 980;
const LOGO_H = (LOGO_W * 700) / 1940;
const LOGO_X = (1920 - LOGO_W) / 2;
const LOGO_Y = 400 - LOGO_H / 2 + 40;

export const EndCard: React.FC<{t: number}> = ({t}) => {
  const s = ATL.s5;
  if (t < s.grid - 0.2) return null;
  const frame = t * AFPS;
  const gridK = prog(t, s.grid, s.grid + 0.8, easeOut);
  // logo sweeps on left→right, the way the sting's light beam crosses the wordmark
  const reveal = prog(t, s.mark, s.mark + 0.95, easeOut);
  const settle = sp(frame, s.mark, {damping: 14, stiffness: 110, mass: 1});
  const ruleK = prog(t, s.rule, s.rule + 0.7, easeOut);
  const breathe = 1 + 0.008 * Math.sin((t - s.mark) * 1.6);
  const beamX = LOGO_X + reveal * (LOGO_W + 60) - 30;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: gridK}}>
      {/* fine grid like the logo-reveal asset */}
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
        <defs>
          <pattern id="endgrid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M 72 0 L 0 0 0 72" fill="none" stroke="rgba(59,159,224,0.12)" strokeWidth="1" />
          </pattern>
          <radialGradient id="endfade" cx="50%" cy="46%" r="62%">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="endmask">
            <rect width="100%" height="100%" fill="url(#endfade)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#endgrid)" mask="url(#endmask)" />
        {/* particle dust converging on the logo, then drifting (the sting's assembly) */}
        {Array.from({length: 34}).map((_, i) => {
          const sx = 240 + rand(i * 3 + 1) * 1440;
          const sy = 140 + rand(i * 3 + 2) * 760;
          const gather = prog(t, s.grid, s.mark + 0.5, easeInOut);
          const tx = 960 + (rand(i * 7 + 3) - 0.5) * LOGO_W * 0.9;
          const ty = 400 + (rand(i * 11 + 5) - 0.5) * 180;
          const px = lerp(sx, tx, gather);
          const py = lerp(sy, ty, gather) - ((t - s.grid) * (4 + rand(i) * 10)) % 60;
          const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * (1 + rand(i * 7)) * 2 + i));
          const arrive = prog(t, s.mark + 0.2, s.mark + 0.9, easeInOut);
          return (
            <circle
              key={i}
              cx={px}
              cy={py}
              r={1.4 + rand(i * 5) * 2.4}
              fill={i % 3 === 0 ? AC.green : AC.logoBlue}
              opacity={0.55 * tw * gridK * (1 - arrive * 0.8)}
            />
          );
        })}
      </svg>
      {/* the logo itself, exactly as supplied */}
      <div
        style={{
          position: 'absolute',
          left: LOGO_X,
          top: LOGO_Y,
          width: LOGO_W,
          height: LOGO_H,
          transform: `scale(${lerp(0.94, 1, settle) * breathe})`,
          opacity: settle,
          clipPath: `inset(-10% ${(1 - reveal) * 100}% -10% -2%)`,
          filter: 'drop-shadow(0 18px 44px rgba(28,80,160,0.18))',
        }}
      >
        <Img src={staticFile('aipower-logo-alpha.png')} style={{width: '100%', height: '100%'}} />
      </div>
      {/* light beam riding the reveal edge */}
      {reveal > 0.02 && reveal < 0.99 ? (
        <div
          style={{
            position: 'absolute',
            left: beamX - 36,
            top: LOGO_Y - 60,
            width: 72,
            height: LOGO_H + 120,
            background:
              'linear-gradient(90deg, rgba(59,159,224,0) 0%, rgba(59,159,224,0.4) 45%, rgba(61,181,74,0.35) 55%, rgba(61,181,74,0) 100%)',
            filter: 'blur(10px)',
          }}
        />
      ) : null}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: LOGO_Y + LOGO_H + 58,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
          {['CREATE.', 'CONNECT.', 'GROW.'].map((w, i) => (
            <React.Fragment key={w}>
              {i > 0 ? (
                <div
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 4,
                    background: AC.green,
                    opacity: prog(t, s.tag[i] - 0.1, s.tag[i] + 0.3, easeOut),
                  }}
                />
              ) : null}
              <div
                style={{
                  fontFamily: AF.sans,
                  fontWeight: 760,
                  fontSize: 40,
                  letterSpacing: '0.1em',
                  color: i === 2 ? AC.greenText : AC.ink,
                }}
              >
                <Mask k={prog(t, s.tag[i], s.tag[i] + 0.7, easeOut)}>{w}</Mask>
              </div>
            </React.Fragment>
          ))}
        </div>
        <div
          style={{
            marginTop: 44,
            height: 2,
            width: 560 * ruleK,
            background: `linear-gradient(90deg, rgba(59,159,224,0), ${AC.logoBlue} 30%, ${AC.green} 70%, rgba(61,181,74,0))`,
          }}
        />
        {/* consumer call to action */}
        <div
          style={{
            marginTop: 34,
            fontFamily: AF.mono,
            fontWeight: 600,
            fontSize: 24,
            letterSpacing: '0.3em',
            color: AC.greenText,
            opacity: prog(t, s.cta, s.cta + 0.6, easeOut),
            transform: `translateY(${(1 - prog(t, s.cta, s.cta + 0.6, easeOut)) * 12}px)`,
          }}
        >
          TALK TO AN EXPERT · AIPOWER.VN
        </div>
      </div>
    </div>
  );
};
