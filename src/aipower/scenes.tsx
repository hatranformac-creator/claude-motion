import React from 'react';
import {AC, AF, AFPS, ATL, AW, band, easeIn, easeOut, lerp, prog, rand, sp, SUBLINE} from './alib';
import {Mask} from '../components/primitives';
import {SectionBlock} from './chrome';
import {CardsFan, ChannelsArc, DataChart, LoyaltyCard} from './visuals';

/* ---------------- s1 · hook ---------------- */
export const Hook: React.FC<{t: number}> = ({t}) => {
  const s = ATL.s1;
  if (t > s.exitEnd + 0.3) return null;
  return (
    <SectionBlock
      t={t}
      eyebrow="AIPOWER AI MARKETING"
      lines={['THE FUTURE OF MARKETING', 'IS NOT ANOTHER TOOL.']}
      accentWord="NOT ANOTHER TOOL."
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
    eyebrow: 'CREATIVE STUDIO',
    lines: ['ONE IDEA.', 'ENDLESS POSSIBILITIES.'],
    accent: 'ENDLESS',
    Visual: CardsFan,
  },
  {
    eyebrow: 'CONTENT HUB',
    lines: ['EVERY CHANNEL.', 'ONE CONNECTED STORY.'],
    accent: 'ONE',
    Visual: ChannelsArc,
  },
  {
    eyebrow: 'MARKETING INTELLIGENCE',
    lines: ['FROM DATA', 'TO DECISIONS.'],
    accent: 'DECISIONS.',
    Visual: DataChart,
  },
  {
    eyebrow: 'LOYALTY & ENGAGEMENT',
    lines: ['TURN ATTENTION', 'INTO RELATIONSHIPS.'],
    accent: 'RELATIONSHIPS.',
    Visual: LoyaltyCard,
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
            {/* progress ticks, bottom right */}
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
                    background: d === i ? AC.teal : 'rgba(160,200,255,0.3)',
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
const STEPS = ['CREATE', 'DISTRIBUTE', 'ANALYZE', 'ENGAGE', 'OPTIMIZE'];

export const LoopScene: React.FC<{t: number}> = ({t}) => {
  const s = ATL.s3;
  if (t < s.drawOn - 0.3 || t > s.exitEnd + 0.3) return null;
  const frame = t * AFPS;
  const cx = AW / 2;
  const cy = 470;
  const R = 240;
  const CIRC = 2 * Math.PI * R;
  const sweep = prog(t, s.drawOn, s.close, easeInOutCustom);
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
            <stop offset="0%" stopColor={AC.blue} />
            <stop offset="100%" stopColor={AC.teal} />
          </linearGradient>
        </defs>
        {/* faint full ring */}
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(120,170,255,0.14)" strokeWidth={3} />
        {/* drawn ring */}
        <g transform={`rotate(${-90 + spin} ${cx} ${cy})`}>
          <circle
            cx={cx}
            cy={cy}
            r={R}
            fill="none"
            stroke="url(#loopGrad)"
            strokeWidth={7}
            strokeLinecap="round"
            strokeDasharray={`${Math.max(0.001, sweep) * CIRC} ${CIRC}`}
            style={{filter: `drop-shadow(0 0 ${12 + flash * 26}px rgba(47,224,194,0.8))`}}
          />
        </g>
        {/* comet head */}
        {sweep > 0.01 && sweep < 1 ? (
          <circle
            cx={cx + R * Math.cos((-90 + sweep * 360) * (Math.PI / 180))}
            cy={cy + R * Math.sin((-90 + sweep * 360) * (Math.PI / 180))}
            r={11}
            fill={AC.teal}
            style={{filter: 'drop-shadow(0 0 18px rgba(47,224,194,1))'}}
          />
        ) : null}
        {/* shockwave on close */}
        {closed && shock < 1 ? (
          <circle
            cx={cx}
            cy={cy}
            r={R + shock * 240}
            fill="none"
            stroke={AC.teal}
            strokeWidth={2.5 * (1 - shock)}
            opacity={0.7 * (1 - shock)}
          />
        ) : null}
        {/* nodes */}
        {STEPS.map((_, i) => {
          const ang = (-90 + i * 72 + spin) * (Math.PI / 180);
          const x = cx + R * Math.cos(ang);
          const y = cy + R * Math.sin(ang);
          const k = sp(frame, s.nodes[i], {damping: 10, stiffness: 210});
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={17 * k} fill={AC.bg0} stroke={AC.teal} strokeWidth={3.5 * k} />
              <circle cx={x} cy={y} r={6 * k} fill={AC.teal} />
            </g>
          );
        })}
      </svg>
      {/* labels (do not spin — readability) */}
      {STEPS.map((label, i) => {
        const ang = (-90 + i * 72) * (Math.PI / 180);
        const lr = R + 96;
        const x = cx + lr * Math.cos(ang);
        const y = cy + lr * Math.sin(ang);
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
              color: AC.white,
              opacity: k,
              transform: `translateY(${(1 - k) * 16}px)`,
              textShadow: '0 2px 24px rgba(2,10,30,0.9)',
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
          top: cy - 74,
          width: 800,
          textAlign: 'center',
          opacity: titleK,
          transform: `scale(${lerp(0.86, 1, titleK)})`,
        }}
      >
        <div
          style={{
            fontFamily: AF.mono,
            fontSize: 22,
            letterSpacing: '0.3em',
            color: AC.teal,
            marginBottom: 18,
          }}
        >
          THE CONTINUOUS
        </div>
        <div
          style={{
            fontFamily: AF.sans,
            fontWeight: 830,
            fontSize: 64,
            letterSpacing: '0.01em',
            color: AC.white,
            textShadow: `0 0 ${30 + flash * 50}px rgba(56,200,242,0.5)`,
          }}
        >
          GROWTH LOOP
        </div>
      </div>
    </div>
  );
};

const easeInOutCustom = (x: number) => {
  // slow start, confident finish — the ring accelerates into the close
  const k = Math.min(1, Math.max(0, x));
  return k * k * (3 - 2 * k);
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
          color: AC.teal,
          opacity: eb,
          transform: `translateY(${(1 - eb) * 14}px)`,
          marginBottom: 42,
        }}
      >
        A NEW WAY TO OPERATE MARKETING
      </div>
      <div
        style={{
          fontFamily: AF.sans,
          fontWeight: 840,
          fontSize: 104,
          lineHeight: 1.12,
          color: AC.white,
          textShadow: '0 6px 60px rgba(2,10,30,0.8)',
        }}
      >
        <div>
          <Mask k={prog(t, s.line1, s.line1 + 0.85, easeOut)} out={prog(t, s.exit, s.exit + 0.4, easeIn)}>
            FROM CAMPAIGNS
          </Mask>
        </div>
        <div>
          <Mask k={prog(t, s.line2, s.line2 + 0.85, easeOut)} out={prog(t, s.exit + 0.06, s.exit + 0.46, easeIn)}>
            TO CUSTOMER <span style={{color: AC.teal}}>GROWTH.</span>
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

/* ---------------- s5 · end card ---------------- */
export const EndCard: React.FC<{t: number}> = ({t}) => {
  const s = ATL.s5;
  if (t < s.grid - 0.2) return null;
  const frame = t * AFPS;
  const gridK = prog(t, s.grid, s.grid + 0.8, easeOut);
  const markK = sp(frame, s.mark, {damping: 13, stiffness: 120, mass: 1});
  const byK = prog(t, s.by, s.by + 0.6, easeOut);
  const ruleK = prog(t, s.rule, s.rule + 0.7, easeOut);
  const breathe = 1 + 0.012 * Math.sin((t - s.mark) * 1.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: gridK}}>
      {/* fine grid like the logo-reveal asset */}
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
        <defs>
          <pattern id="endgrid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M 72 0 L 0 0 0 72" fill="none" stroke="rgba(100,150,230,0.1)" strokeWidth="1" />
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
        {/* particles */}
        {Array.from({length: 26}).map((_, i) => {
          const px = 300 + rand(i * 3 + 1) * 1320;
          const py = 220 + rand(i * 3 + 2) * 640 - ((t - s.grid) * (6 + rand(i) * 14)) % 90;
          const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * (1 + rand(i * 7)) * 2 + i));
          return (
            <circle
              key={i}
              cx={px}
              cy={py}
              r={1.1 + rand(i * 5) * 2.2}
              fill={i % 3 === 0 ? AC.teal : '#9CCDF5'}
              opacity={0.5 * tw * gridK}
            />
          );
        })}
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: 40,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            opacity: markK,
            transform: `scale(${lerp(0.9, 1, markK) * breathe}) translateY(${(1 - markK) * 30}px)`,
            fontSize: 150,
            letterSpacing: '-0.01em',
            fontFamily: AF.sans,
          }}
        >
          <span style={{fontWeight: 870, color: AC.logoBlue, textShadow: '0 0 60px rgba(74,168,232,0.55)'}}>
            AI
          </span>
          <span style={{fontWeight: 640, color: AC.white, textShadow: '0 0 70px rgba(220,240,255,0.5)'}}>
            Marketing
          </span>
        </div>
        <div
          style={{
            marginTop: 20,
            fontFamily: AF.mono,
            fontSize: 24,
            letterSpacing: '0.34em',
            color: AC.dim,
            opacity: byK,
            transform: `translateY(${(1 - byK) * 10}px)`,
          }}
        >
          BY AIPOWER
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 72}}>
          {['CREATE.', 'CONNECT.', 'GROW.'].map((w, i) => (
            <React.Fragment key={w}>
              {i > 0 ? (
                <div
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 4,
                    background: AC.teal,
                    opacity: prog(t, s.tag[i] - 0.1, s.tag[i] + 0.3, easeOut),
                  }}
                />
              ) : null}
              <div
                style={{
                  fontFamily: AF.sans,
                  fontWeight: 740,
                  fontSize: 40,
                  letterSpacing: '0.1em',
                  color: i === 2 ? AC.teal : AC.white,
                }}
              >
                <Mask k={prog(t, s.tag[i], s.tag[i] + 0.7, easeOut)}>{w}</Mask>
              </div>
            </React.Fragment>
          ))}
        </div>
        <div
          style={{
            marginTop: 54,
            height: 2,
            width: 560 * ruleK,
            background: `linear-gradient(90deg, rgba(46,124,230,0), ${AC.blue} 30%, ${AC.teal} 70%, rgba(47,224,194,0))`,
          }}
        />
      </div>
    </div>
  );
};
