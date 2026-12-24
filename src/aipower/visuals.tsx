import React from 'react';
import {AC, AF, AFPS, band, easeIn, easeInOut, easeOut, lerp, prog, sp} from './alib';

/** Right-hand visual area shared by the four pillar scenes. */
const AREA = {left: 1070, top: 210, w: 730, h: 600};

const Frame: React.FC<{t: number; t0: number; tOut: number; children: React.ReactNode}> = ({
  t,
  t0,
  tOut,
  children,
}) => {
  const frame = t * AFPS;
  const k = sp(frame, t0, {damping: 16, stiffness: 120, mass: 0.9});
  const out = prog(t, tOut, tOut + 0.42, easeIn);
  return (
    <div
      style={{
        position: 'absolute',
        ...{left: AREA.left, top: AREA.top, width: AREA.w, height: AREA.h},
        opacity: k * (1 - out),
        transform: `translateY(${(1 - k) * 60 + out * -30}px) scale(${lerp(0.94, 1, k)})`,
      }}
    >
      {children}
    </div>
  );
};

const card = (extra: React.CSSProperties = {}): React.CSSProperties => ({
  background: AC.cardWhite,
  border: `1px solid ${AC.panelLine}`,
  borderRadius: 16,
  boxShadow: `0 24px 60px ${AC.shadow}`,
  ...extra,
});

/* ---------- 1 · CREATIVE STUDIO: one card fans into five ---------- */
export const CardsFan: React.FC<{t: number; t0: number; tOut: number}> = ({t, t0, tOut}) => {
  const frame = t * AFPS;
  const cards = [-2, -1, 0, 1, 2];
  return (
    <Frame t={t} t0={t0} tOut={tOut}>
      <div style={{position: 'absolute', inset: 0}}>
        {cards.map((c, i) => {
          const order = Math.abs(c);
          const k = sp(frame, t0 + 0.18 + order * 0.14, {damping: 13, stiffness: 150});
          const hero = c === 0;
          const art = [
            'radial-gradient(circle at 30% 35%, rgba(59,159,224,0.35), rgba(255,255,255,0) 55%), radial-gradient(circle at 75% 75%, rgba(61,181,74,0.22), rgba(255,255,255,0) 50%)',
            'radial-gradient(circle at 60% 30%, rgba(61,181,74,0.3), rgba(255,255,255,0) 52%), radial-gradient(circle at 25% 80%, rgba(59,159,224,0.24), rgba(255,255,255,0) 50%)',
            'radial-gradient(circle at 45% 40%, rgba(36,135,211,0.34), rgba(255,255,255,0) 55%), radial-gradient(circle at 70% 78%, rgba(61,181,74,0.26), rgba(255,255,255,0) 48%)',
            'radial-gradient(circle at 70% 35%, rgba(59,159,224,0.3), rgba(255,255,255,0) 52%), radial-gradient(circle at 30% 72%, rgba(61,181,74,0.2), rgba(255,255,255,0) 50%)',
            'radial-gradient(circle at 35% 30%, rgba(61,181,74,0.26), rgba(255,255,255,0) 50%), radial-gradient(circle at 72% 70%, rgba(36,135,211,0.28), rgba(255,255,255,0) 52%)',
          ];
          return (
            <div
              key={c}
              style={card({
                position: 'absolute',
                left: AREA.w / 2 - 105 + c * 150 * k,
                top: 150 + Math.abs(c) * 26 * k,
                width: 210,
                height: 300,
                transform: `rotate(${c * 9 * k}deg)`,
                transformOrigin: '50% 120%',
                zIndex: hero ? 5 : 4 - order,
                border: hero ? `1.5px solid ${AC.greenDim}` : `1px solid ${AC.panelLine}`,
                boxShadow: hero
                  ? `0 0 50px rgba(61,181,74,${0.3 * k}), 0 24px 60px ${AC.shadow}`
                  : `0 24px 60px ${AC.shadow}`,
                opacity: hero ? 1 : 0.5 + 0.5 * k,
              })}
            >
              {/* abstract artwork */}
              <div
                style={{
                  position: 'absolute',
                  inset: 14,
                  borderRadius: 10,
                  overflow: 'hidden',
                  background: `${art[i]}, linear-gradient(160deg, #F4FAFF, #EAF4FD)`,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 16,
                  bottom: 16,
                  right: 16,
                  height: 7,
                  borderRadius: 4,
                  background: hero ? AC.green : 'rgba(36,135,211,0.3)',
                  width: hero ? 110 : 60 + i * 14,
                }}
              />
            </div>
          );
        })}
        {/* idea spark above the hero card */}
        <div
          style={{
            position: 'absolute',
            left: AREA.w / 2 - 7,
            top: 108 - 18 * sp(frame, t0 + 0.1, {damping: 10, stiffness: 200}),
            width: 14,
            height: 14,
            borderRadius: 8,
            background: AC.green,
            boxShadow: `0 0 ${22 + 8 * Math.sin(t * 5)}px rgba(61,181,74,0.8)`,
            opacity: sp(frame, t0 + 0.08, {damping: 11, stiffness: 210}),
          }}
        />
      </div>
    </Frame>
  );
};

/* ---------- 2 · CONTENT HUB: one hub feeds every channel ---------- */
export const ChannelsArc: React.FC<{t: number; t0: number; tOut: number}> = ({t, t0, tOut}) => {
  const frame = t * AFPS;
  const cx = AREA.w / 2;
  const cy = 300;
  const chips = [
    {a: -90, r: 235},
    {a: -30, r: 235},
    {a: 30, r: 235},
    {a: 90, r: 235},
    {a: 150, r: 235},
    {a: 210, r: 235},
  ];
  const glyphs: React.ReactNode[] = [
    <polygon key="g0" points="-6,-8 8,0 -6,8" fill={AC.ink} />,
    <g key="g1">
      <rect x={-9} y={-7} width={18} height={11} rx={3} fill="none" stroke={AC.ink} strokeWidth={2.4} />
      <polygon points="-3,4 3,4 0,9" fill={AC.ink} />
    </g>,
    <g key="g2">
      <circle r={8} fill="none" stroke={AC.ink} strokeWidth={2.4} />
      <circle r={2.6} fill={AC.ink} />
    </g>,
    <g key="g3">
      <rect x={-8} y={-1} width={4.5} height={9} fill={AC.ink} />
      <rect x={-2} y={-5} width={4.5} height={13} fill={AC.ink} />
      <rect x={4} y={-9} width={4.5} height={17} fill={AC.ink} />
    </g>,
    <g key="g4">
      <rect x={-8} y={-6} width={16} height={12} rx={2.5} fill="none" stroke={AC.ink} strokeWidth={2.4} />
      <polyline points="-8,-5 0,2 8,-5" fill="none" stroke={AC.ink} strokeWidth={2.4} />
    </g>,
    <g key="g5">
      <path d="M 0 7 C -8 1, -9 -7, -4 -8 C -1 -8.6, 0 -6, 0 -5 C 0 -6, 1 -8.6, 4 -8 C 9 -7, 8 1, 0 7 Z" fill={AC.ink} />
    </g>,
  ];
  return (
    <Frame t={t} t0={t0} tOut={tOut}>
      <svg width={AREA.w} height={AREA.h} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {chips.map((ch, i) => {
          const rad = (ch.a * Math.PI) / 180;
          const x = cx + Math.cos(rad) * ch.r;
          const y = cy + Math.sin(rad) * ch.r;
          const draw = prog(t, t0 + 0.3 + i * 0.09, t0 + 0.85 + i * 0.09, easeOut);
          const sx = cx + Math.cos(rad) * 64;
          const sy = cy + Math.sin(rad) * 64;
          const ex = x - Math.cos(rad) * 52;
          const ey = y - Math.sin(rad) * 52;
          const bow = (i % 2 === 0 ? 1 : -1) * 20;
          const mx = (sx + ex) / 2 - Math.sin(rad) * bow;
          const my = (sy + ey) / 2 + Math.cos(rad) * bow;
          const path = `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`;
          const pk = (t * 0.55 + i * 0.37) % 1;
          const qx = (u: number) =>
            (1 - u) * (1 - u) * sx + 2 * (1 - u) * u * mx + u * u * ex;
          const qy = (u: number) =>
            (1 - u) * (1 - u) * sy + 2 * (1 - u) * u * my + u * u * ey;
          return (
            <g key={i}>
              <path
                d={path}
                fill="none"
                stroke="rgba(36,135,211,0.4)"
                strokeWidth={2}
                strokeDasharray="500"
                strokeDashoffset={500 * (1 - draw)}
              />
              {draw > 0.98 ? (
                <circle cx={qx(pk)} cy={qy(pk)} r={4} fill={AC.green} opacity={0.9} />
              ) : null}
            </g>
          );
        })}
      </svg>
      {/* hub */}
      <div
        style={card({
          position: 'absolute',
          left: cx - 56,
          top: cy - 56,
          width: 112,
          height: 112,
          borderRadius: 26,
          border: `1.5px solid ${AC.greenDim}`,
          transform: `scale(${sp(frame, t0 + 0.1, {damping: 12, stiffness: 170})})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 0 ${34 + 12 * Math.sin(t * 4)}px rgba(61,181,74,0.35), 0 24px 60px ${AC.shadow}`,
        })}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 18,
            background: `radial-gradient(circle at 35% 35%, ${AC.logoBlue}, ${AC.green})`,
          }}
        />
      </div>
      {chips.map((ch, i) => {
        const rad = (ch.a * Math.PI) / 180;
        const x = cx + Math.cos(rad) * ch.r;
        const y = cy + Math.sin(rad) * ch.r;
        const k = sp(frame, t0 + 0.42 + i * 0.09, {damping: 11, stiffness: 190});
        return (
          <div
            key={i}
            style={card({
              position: 'absolute',
              left: x - 37,
              top: y - 37,
              width: 74,
              height: 74,
              borderRadius: 18,
              transform: `scale(${k})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            })}
          >
            <svg width={30} height={30} viewBox="-15 -15 30 30">
              {glyphs[i]}
            </svg>
          </div>
        );
      })}
    </Frame>
  );
};

/* ---------- 3 · MARKETING INTELLIGENCE: chart that decides ---------- */
export const DataChart: React.FC<{t: number; t0: number; tOut: number}> = ({t, t0, tOut}) => {
  const frame = t * AFPS;
  const w = 660;
  const h = 420;
  const bars = [0.3, 0.42, 0.36, 0.55, 0.62, 0.78, 0.95];
  const lineY = (i: number) => h - 60 - bars[i] * (h - 150) - 36;
  const pts = bars.map((_, i) => [60 + (i * (w - 120)) / 6, lineY(i)]);
  const path = pts
    .map((p, i) =>
      i === 0
        ? `M ${p[0]} ${p[1]}`
        : `C ${pts[i - 1][0] + 45} ${pts[i - 1][1]}, ${p[0] - 45} ${p[1]}, ${p[0]} ${p[1]}`,
    )
    .join(' ');
  const draw = prog(t, t0 + 0.35, t0 + 1.35, easeOut);
  const endK = sp(frame, t0 + 1.4, {damping: 10, stiffness: 200});
  const pulse = (t * 1.2) % 1;
  return (
    <Frame t={t} t0={t0} tOut={tOut}>
      <div style={card({position: 'absolute', left: 20, top: 70, width: w, height: h, borderRadius: 22})}>
        <svg width={w} height={h} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <defs>
            <linearGradient id="chartLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={AC.logoBlue} />
              <stop offset="100%" stopColor={AC.green} />
            </linearGradient>
            <linearGradient id="chartFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(61,181,74,0.2)" />
              <stop offset="100%" stopColor="rgba(61,181,74,0)" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1={40}
              x2={w - 40}
              y1={80 + i * 90}
              y2={80 + i * 90}
              stroke="rgba(30,78,156,0.1)"
              strokeWidth={1}
            />
          ))}
          {bars.map((b, i) => {
            const bk = sp(frame, t0 + 0.3 + i * 0.09, {damping: 13, stiffness: 150});
            const bh = b * (h - 150) * bk;
            return (
              <rect
                key={i}
                x={60 + (i * (w - 120)) / 6 - 17}
                y={h - 60 - bh}
                width={34}
                height={bh}
                rx={6}
                fill={i === bars.length - 1 ? 'rgba(61,181,74,0.55)' : 'rgba(59,159,224,0.32)'}
              />
            );
          })}
          <path d={`${path} L ${pts[6][0]} ${h - 60} L ${pts[0][0]} ${h - 60} Z`} fill="url(#chartFill)" opacity={draw} />
          <path
            d={path}
            fill="none"
            stroke="url(#chartLine)"
            strokeWidth={5}
            strokeLinecap="round"
            strokeDasharray={900}
            strokeDashoffset={900 * (1 - draw)}
          />
          {pts.map((p, i) => (
            <circle
              key={i}
              cx={p[0]}
              cy={p[1]}
              r={6}
              fill="#FFFFFF"
              stroke={AC.logoBlue}
              strokeWidth={3}
              opacity={band(draw, i / 7, (i + 0.6) / 7)}
            />
          ))}
          {/* the decision point */}
          <circle cx={pts[6][0]} cy={pts[6][1]} r={10 * endK} fill={AC.green} />
          <circle
            cx={pts[6][0]}
            cy={pts[6][1]}
            r={10 + pulse * 34}
            fill="none"
            stroke={AC.green}
            strokeWidth={2.4}
            opacity={endK * (1 - pulse) * 0.85}
          />
        </svg>
      </div>
    </Frame>
  );
};

/* ---------- 4 · LOYALTY: attention becomes a relationship ---------- */
export const LoyaltyCard: React.FC<{t: number; t0: number; tOut: number}> = ({t, t0, tOut}) => {
  const frame = t * AFPS;
  const k = sp(frame, t0 + 0.12, {damping: 15, stiffness: 130, mass: 0.9});
  const chipK = sp(frame, t0 + 1.15, {damping: 10, stiffness: 210});
  const shine = prog(t, t0 + 0.7, t0 + 1.7, easeOut);
  const cx = AREA.w / 2;
  const cy = 300;
  return (
    <Frame t={t} t0={t0} tOut={tOut}>
      {/* attention pulses */}
      {[0, 1].map((i) => {
        const p = (t * 0.6 + i * 0.5) % 1;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: cx - 260 - p * 120,
              top: cy - 160 - p * 80,
              width: 520 + p * 240,
              height: 320 + p * 160,
              borderRadius: 36,
              border: `1.5px solid rgba(36,135,211,${0.3 * (1 - p) * k})`,
            }}
          />
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: cx - 230,
          top: cy - 140,
          width: 460,
          height: 280,
          borderRadius: 26,
          background: `linear-gradient(135deg, #1E4E9C 0%, #2487D3 55%, #2EA44D 100%)`,
          border: `1.5px solid rgba(255,255,255,0.4)`,
          boxShadow: `0 30px 70px rgba(28,80,160,0.3)`,
          transform: `scale(${lerp(0.9, 1, k)}) rotate(${(1 - k) * -4}deg)`,
          overflow: 'hidden',
          opacity: k,
        }}
      >
        {/* wave texture */}
        <svg width={460} height={280} style={{position: 'absolute', inset: 0}}>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M -20 ${200 - i * 36} C 120 ${160 - i * 36}, 220 ${236 - i * 30}, 480 ${170 - i * 40}`}
              fill="none"
              stroke={`rgba(255,255,255,${0.22 - i * 0.06})`}
              strokeWidth={2}
            />
          ))}
        </svg>
        {/* shine sweep */}
        <div
          style={{
            position: 'absolute',
            top: -60,
            bottom: -60,
            left: -140 + shine * 700,
            width: 120,
            transform: 'rotate(14deg)',
            background:
              'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0) 100%)',
          }}
        />
        {/* diamond */}
        <div
          style={{
            position: 'absolute',
            right: 34,
            top: 30,
            width: 40,
            height: 40,
            transform: `rotate(45deg) scale(${sp(frame, t0 + 0.5, {damping: 9, stiffness: 220})})`,
            background: `linear-gradient(135deg, #FFFFFF, #CDEBD2)`,
            borderRadius: 8,
            boxShadow: `0 0 30px rgba(255,255,255,0.7)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 34,
            top: 36,
            fontFamily: AF.mono,
            fontSize: 19,
            letterSpacing: '0.26em',
            color: 'rgba(255,255,255,0.85)',
          }}
        >
          REWARDS
        </div>
        <div
          style={{
            position: 'absolute',
            left: 34,
            bottom: 34,
            right: 34,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <div style={{fontFamily: AF.sans, fontWeight: 760, fontSize: 30, color: '#FFFFFF'}}>
            AIPOWER CLUB
          </div>
          <div style={{display: 'flex', gap: 7}}>
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 6,
                  background:
                    sp(frame, t0 + 0.7 + i * 0.16, {damping: 10, stiffness: 220}) > 0.5
                      ? '#FFFFFF'
                      : 'rgba(255,255,255,0.32)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
      {/* relationship chip */}
      <div
        style={card({
          position: 'absolute',
          left: cx + 110,
          top: cy + 104,
          padding: '16px 24px',
          borderRadius: 999,
          border: `1.5px solid ${AC.greenDim}`,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          transform: `scale(${chipK})`,
          transformOrigin: '20% 50%',
          boxShadow: `0 0 36px rgba(61,181,74,${0.3 * chipK}), 0 24px 60px ${AC.shadow}`,
        })}
      >
        <svg width={22} height={22} viewBox="-11 -11 22 22">
          <path
            d="M 0 6.5 C -8 0.5, -8.6 -6.4, -3.8 -7.4 C -1 -8, 0 -5.6, 0 -4.6 C 0 -5.6, 1 -8, 3.8 -7.4 C 8.6 -6.4, 8 0.5, 0 6.5 Z"
            fill={AC.green}
          />
        </svg>
        <span
          style={{
            fontFamily: AF.mono,
            fontWeight: 600,
            fontSize: 20,
            letterSpacing: '0.14em',
            color: AC.ink,
          }}
        >
          CUSTOMER FOR LIFE
        </span>
      </div>
    </Frame>
  );
};

/* ---------- 1b · AI STAFF CARD: the work ticks itself done ---------- */
const TASKS = ['LAUNCH POST WRITTEN', 'CUSTOMER EMAIL SENT', 'VIDEO SCRIPT READY'];

export const StaffCard: React.FC<{t: number; t0: number; tOut: number}> = ({t, t0, tOut}) => {
  const frame = t * AFPS;
  const pct = Math.round(prog(t, t0 + 1.5, t0 + 2.25, easeOut) * 100);
  return (
    <Frame t={t} t0={t0} tOut={tOut}>
      <div style={card({position: 'absolute', left: 95, top: 100, width: 540, height: 400, padding: '34px 38px'})}>
        {/* header */}
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 14,
              background: `linear-gradient(135deg, ${AC.logoBlue}, ${AC.blue})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: AF.sans,
              fontWeight: 830,
              fontSize: 23,
              color: '#FFFFFF',
              flexShrink: 0,
            }}
          >
            AI
          </div>
          <div>
            <div style={{fontFamily: AF.mono, fontSize: 15, letterSpacing: '0.2em', color: AC.dim}}>
              DIGITAL STAFF · MARKETING
            </div>
            <div style={{fontFamily: AF.sans, fontWeight: 800, fontSize: 27, color: AC.ink, marginTop: 6}}>
              5 POSTS DRAFTED TODAY
            </div>
          </div>
        </div>
        {/* task rows */}
        <div style={{marginTop: 30, display: 'flex', flexDirection: 'column', gap: 22}}>
          {TASKS.map((task, i) => {
            const rowK = sp(frame, t0 + 0.45 + i * 0.3, {damping: 14, stiffness: 160});
            const tickK = prog(t, t0 + 0.62 + i * 0.3, t0 + 0.92 + i * 0.3, easeOut);
            return (
              <div
                key={task}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  opacity: rowK,
                  transform: `translateX(${(1 - rowK) * 28}px)`,
                }}
              >
                <svg width={36} height={36} viewBox="0 0 36 36">
                  <circle cx={18} cy={18} r={16} fill={AC.green} opacity={0.14 + 0.86 * tickK} />
                  <circle cx={18} cy={18} r={16} fill="none" stroke={AC.green} strokeWidth={2.5} />
                  <path
                    d="M10.5 18.5 L15.5 23.5 L25.5 12.5"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth={3.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={22}
                    strokeDashoffset={22 * (1 - tickK)}
                  />
                </svg>
                <div style={{fontFamily: AF.mono, fontSize: 20, letterSpacing: '0.08em', color: AC.inkSoft}}>
                  {task}
                </div>
              </div>
            );
          })}
        </div>
        {/* progress */}
        <div style={{position: 'absolute', left: 38, right: 38, bottom: 34}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 10}}>
            <span style={{fontFamily: AF.mono, fontSize: 15, letterSpacing: '0.18em', color: AC.dim}}>
              TODAY&#39;S WORK
            </span>
            <span style={{fontFamily: AF.mono, fontSize: 15, letterSpacing: '0.1em', color: AC.greenText}}>
              {pct}%
            </span>
          </div>
          <div style={{height: 8, borderRadius: 999, background: AC.faint}}>
            <div
              style={{
                height: 8,
                borderRadius: 999,
                width: `${pct}%`,
                background: `linear-gradient(90deg, ${AC.logoBlue}, ${AC.green})`,
              }}
            />
          </div>
        </div>
      </div>
    </Frame>
  );
};

/* ---------- 3b · BOARD TABLE: an AI CMO takes a seat at your table ---------- */
export const BoardTable: React.FC<{t: number; t0: number; tOut: number}> = ({t, t0, tOut}) => {
  const frame = t * AFPS;
  const cx = 365;
  const cy = 300;
  const TR = 196; // table radius
  const AR = 264; // arc radius, clear of the chairs
  const CIRC = 2 * Math.PI * AR;
  const SWEEP = 150 / 360; // the arc covers 150 degrees
  const arc = prog(t, t0 + 0.55, t0 + 1.55, easeInOut);
  const badgeK = sp(frame, t0 + 1.55, {damping: 11, stiffness: 190});
  const labelK = sp(frame, t0 + 1.8, {damping: 13, stiffness: 160});
  const endAng = (-90 + arc * 150) * (Math.PI / 180);
  const endX = cx + AR * Math.cos(endAng);
  const endY = cy + AR * Math.sin(endAng);
  return (
    <Frame t={t} t0={t0} tOut={tOut}>
      {/* chairs */}
      {[-90, 0, 90, 180].map((a, i) => {
        const k = sp(frame, t0 + 0.28 + i * 0.12, {damping: 12, stiffness: 170});
        const x = cx + (TR + 38) * Math.cos((a * Math.PI) / 180);
        const y = cy + (TR + 38) * Math.sin((a * Math.PI) / 180);
        return (
          <div
            key={a}
            style={{
              position: 'absolute',
              left: x - 39,
              top: y - 25,
              width: 78,
              height: 50,
              borderRadius: 18,
              background: '#D9E7F6',
              border: `1px solid ${AC.panelLine}`,
              transform: `rotate(${a + 90}deg) scale(${k})`,
            }}
          />
        );
      })}
      {/* table */}
      <div
        style={card({
          position: 'absolute',
          left: cx - TR,
          top: cy - TR,
          width: TR * 2,
          height: TR * 2,
          borderRadius: '50%',
          background: 'linear-gradient(145deg, #FFFFFF, #EFF7FE)',
        })}
      />
      {/* center disc */}
      <div
        style={{
          position: 'absolute',
          left: cx - 96,
          top: cy - 96,
          width: 192,
          height: 192,
          borderRadius: '50%',
          background: '#FFFFFF',
          border: `1.5px solid ${AC.panelLine}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
        }}
      >
        <span style={{fontFamily: AF.sans, fontWeight: 830, fontSize: 27, color: AC.ink}}>YOUR</span>
        <span style={{fontFamily: AF.sans, fontWeight: 830, fontSize: 27, color: AC.ink}}>BUSINESS</span>
      </div>
      {/* the CMO arc draws itself a seat */}
      <svg width={730} height={600} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id="cmoArc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={AC.logoBlue} />
            <stop offset="100%" stopColor={AC.green} />
          </linearGradient>
        </defs>
        <g transform={`rotate(-90 ${cx} ${cy})`}>
          <circle
            cx={cx}
            cy={cy}
            r={AR}
            fill="none"
            stroke="url(#cmoArc)"
            strokeWidth={7}
            strokeLinecap="round"
            strokeDasharray={`${Math.max(0.001, arc) * SWEEP * CIRC} ${CIRC}`}
            style={{filter: 'drop-shadow(0 0 10px rgba(61,181,74,0.5))'}}
          />
        </g>
        {arc > 0.02 && arc < 1 ? (
          <circle cx={endX} cy={endY} r={8} fill={AC.green} style={{filter: 'drop-shadow(0 0 10px rgba(61,181,74,0.9))'}} />
        ) : null}
        {/* the badge takes its seat */}
        <g transform={`translate(${endX} ${endY}) scale(${badgeK})`} opacity={badgeK}>
          <circle r={34} fill={AC.green} style={{filter: 'drop-shadow(0 10px 24px rgba(61,181,74,0.45))'}} />
          <path
            d="M-14 8 L-5 -1 L2 5 L14 -9"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M6 -9 L14 -9 L14 -1" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      {/* badge label */}
      <div
        style={{
          position: 'absolute',
          left: endX - 110,
          top: endY + 46,
          width: 220,
          textAlign: 'center',
          opacity: labelK,
          transform: `translateY(${(1 - labelK) * 12}px)`,
        }}
      >
        <span
          style={{
            display: 'inline-block',
            padding: '9px 18px',
            borderRadius: 999,
            background: '#FFFFFF',
            border: `1px solid ${AC.panelLine}`,
            boxShadow: `0 12px 30px ${AC.shadow}`,
            fontFamily: AF.mono,
            fontSize: 16,
            letterSpacing: '0.14em',
            color: AC.greenText,
          }}
        >
          AI CMO · REVENUE
        </span>
      </div>
    </Frame>
  );
};

/* ================= isometric world versions ================= */

import {BOX_BLUE, BOX_DEEP, BOX_GREEN, BOX_WHITE, IsoBox, IsoCyl, ellipsePath, isoPt} from './iso';

const Pill: React.FC<{x: number; y: number; k: number; children: React.ReactNode; color?: string}> = ({
  x,
  y,
  k,
  children,
  color,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x - 180,
      top: y,
      width: 360,
      textAlign: 'center',
      opacity: k,
      transform: `translateY(${(1 - k) * 12}px)`,
    }}
  >
    <span
      style={{
        display: 'inline-block',
        padding: '9px 18px',
        borderRadius: 999,
        background: '#FFFFFF',
        border: `1px solid ${AC.panelLine}`,
        boxShadow: `0 12px 30px ${AC.shadow}`,
        fontFamily: AF.mono,
        fontSize: 16,
        letterSpacing: '0.14em',
        color: color || AC.greenText,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  </div>
);

/* ---------- iso 1 · AI staff platform: the work ticks itself done ---------- */
export const IsoStaff: React.FC<{t: number; t0: number; tOut: number}> = ({t, t0, tOut}) => {
  const frame = t * AFPS;
  const ox = 365;
  const oy = 368;
  const pIn = sp(frame, t0 + 0.05, {damping: 15, stiffness: 130});
  return (
    <Frame t={t} t0={t0} tOut={tOut}>
      <svg width={730} height={600} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <g transform={`translate(${ox} ${oy + (1 - pIn) * 40})`} opacity={pIn}>
          <ellipse cx={0} cy={26} rx={330} ry={160} fill="rgba(36,135,211,0.06)" />
          <IsoBox x={-175} y={-175} w={350} d={350} h={26} c={BOX_BLUE} />
          {/* the AI worker block, back corner */}
          <IsoBox x={-10} y={-158} w={84} d={84} h={66} c={BOX_DEEP} z={26} k={sp(frame, t0 + 0.3, {damping: 12, stiffness: 160})} />
          {/* three posts pop up along the front row */}
          {[0, 1, 2].map((i) => {
            const wx = -140 + i * 96;
            const wy = 128 - i * 96;
            const k = sp(frame, t0 + 0.5 + i * 0.3, {damping: 12, stiffness: 170});
            return <IsoBox key={i} x={wx - 55} y={wy - 42} w={110} d={84} h={16} c={BOX_WHITE} z={26} k={k} />;
          })}
        </g>
      </svg>
      {/* AI badge on the worker block */}
      {(() => {
        const k = sp(frame, t0 + 0.42, {damping: 12, stiffness: 160});
        const p = isoPt(32, -116, 118);
        return (
          <div
            style={{
              position: 'absolute',
              left: ox + p.x - 40,
              top: oy + p.y - 16,
              width: 80,
              textAlign: 'center',
              fontFamily: AF.sans,
              fontWeight: 830,
              fontSize: 26,
              color: '#FFFFFF',
              opacity: k,
              textShadow: '0 2px 10px rgba(30,78,156,0.35)',
            }}
          >
            AI
          </div>
        );
      })()}
      {/* green checks float above each finished post */}
      {[0, 1, 2].map((i) => {
        const wx = -140 + i * 96;
        const wy = 128 - i * 96;
        const p = isoPt(wx, wy, 86);
        const tick = prog(t, t0 + 0.68 + i * 0.3, t0 + 0.98 + i * 0.3, easeOut);
        return (
          <svg
            key={i}
            width={44}
            height={44}
            viewBox="0 0 44 44"
            style={{
              position: 'absolute',
              left: ox + p.x - 22,
              top: oy + p.y - 22 - tick * 8,
              opacity: tick,
            }}
          >
            <circle cx={22} cy={22} r={19} fill={AC.green} style={{filter: 'drop-shadow(0 8px 18px rgba(61,181,74,0.45))'}} />
            <path
              d="M13 22.5 L19 28.5 L31 15.5"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={27}
              strokeDashoffset={27 * (1 - tick)}
            />
          </svg>
        );
      })}
      <Pill x={365} y={56} k={sp(frame, t0 + 0.35, {damping: 13, stiffness: 150})} color={AC.inkSoft}>
        5 POSTS DRAFTED TODAY
      </Pill>
    </Frame>
  );
};

/* ---------- iso 2 · channel plaza: one hub, six screens on the floor ---------- */
export const IsoChannels: React.FC<{t: number; t0: number; tOut: number}> = ({t, t0, tOut}) => {
  const frame = t * AFPS;
  const ox = 365;
  const oy = 352;
  const pIn = sp(frame, t0 + 0.05, {damping: 15, stiffness: 130});
  const nodes = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (i * 60 + 15) * (Math.PI / 180);
    return {wx: 172 * Math.cos(a), wy: 172 * Math.sin(a), i};
  });
  // paint far-to-near so nearer blocks overlap correctly
  const sorted = [...nodes].sort((m, n) => m.wx + m.wy - (n.wx + n.wy));
  return (
    <Frame t={t} t0={t0} tOut={tOut}>
      <svg width={730} height={600} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <g transform={`translate(${ox} ${oy + (1 - pIn) * 40})`} opacity={pIn}>
          <ellipse cx={0} cy={18} rx={340} ry={168} fill="rgba(36,135,211,0.06)" />
          <IsoCyl x={0} y={0} r={225} h={18} c={BOX_BLUE} />
          {/* floor routes from hub to every screen */}
          {nodes.map(({wx, wy, i}) => {
            const a = isoPt(wx * 0.3, wy * 0.3, 19);
            const b = isoPt(wx * 0.82, wy * 0.82, 19);
            const draw = prog(t, t0 + 0.5 + i * 0.09, t0 + 0.95 + i * 0.09, easeOut);
            return (
              <path
                key={i}
                d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`}
                pathLength={100}
                fill="none"
                stroke="rgba(36,135,211,0.45)"
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray={`${draw * 100} 100`}
              />
            );
          })}
          {/* pulses riding the routes */}
          {nodes.map(({wx, wy, i}) => {
            const done = t > t0 + 1.1 + i * 0.09;
            if (!done) return null;
            const frac = ((t - t0) * 0.55 + i * 0.17) % 1;
            const p = isoPt(wx * (0.3 + 0.52 * frac), wy * (0.3 + 0.52 * frac), 19);
            return (
              <circle key={i} cx={p.x} cy={p.y} r={5} fill={AC.green} style={{filter: 'drop-shadow(0 0 8px rgba(61,181,74,0.8))'}} />
            );
          })}
          {/* screens, far ones first */}
          {sorted.map(({wx, wy, i}) => {
            const k = sp(frame, t0 + 0.55 + i * 0.12, {damping: 11, stiffness: 180});
            return (
              <IsoBox
                key={i}
                x={wx - 30}
                y={wy - 30}
                w={60}
                d={60}
                h={38}
                c={i % 2 ? BOX_GREEN : BOX_DEEP}
                z={18}
                k={k}
              />
            );
          })}
          {/* the hub */}
          <IsoBox x={-46} y={-46} w={92} d={92} h={60} c={BOX_WHITE} z={18} k={sp(frame, t0 + 0.28, {damping: 12, stiffness: 160})} />
        </g>
      </svg>
      {(() => {
        const k = sp(frame, t0 + 0.4, {damping: 12, stiffness: 160});
        const p = isoPt(0, 0, 78);
        return (
          <div
            style={{
              position: 'absolute',
              left: ox + p.x - 14,
              top: oy + p.y - 14,
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 35%, ${AC.logoBlue}, ${AC.green})`,
              boxShadow: '0 0 18px rgba(61,181,74,0.55)',
              opacity: k,
              transform: `scale(${k})`,
            }}
          />
        );
      })()}
      <Pill x={365} y={56} k={sp(frame, t0 + 0.8, {damping: 13, stiffness: 150})} color={AC.inkSoft}>
        ONE STORY · SIX SCREENS
      </Pill>
    </Frame>
  );
};

/* ---------- iso 3 · the round table: an AI CMO takes a seat ---------- */
export const IsoTable: React.FC<{t: number; t0: number; tOut: number}> = ({t, t0, tOut}) => {
  const frame = t * AFPS;
  const ox = 365;
  const oy = 358;
  const pIn = sp(frame, t0 + 0.05, {damping: 15, stiffness: 130});
  const topC = isoPt(0, 0, 54); // tabletop centre
  const RXa = 285;
  const RYa = 160;
  const arc = prog(t, t0 + 0.55, t0 + 1.55, easeInOut);
  const endDeg = -90 + arc * 150;
  const endX = ox + RXa * Math.cos((endDeg * Math.PI) / 180);
  const endY = oy + topC.y + RYa * Math.sin((endDeg * Math.PI) / 180);
  const badgeK = sp(frame, t0 + 1.55, {damping: 11, stiffness: 190});
  const labelK = sp(frame, t0 + 1.8, {damping: 13, stiffness: 160});
  const chairs = [
    {wx: 0, wy: -225},
    {wx: 225, wy: 0},
    {wx: 0, wy: 225},
    {wx: -225, wy: 0},
  ];
  return (
    <Frame t={t} t0={t0} tOut={tOut}>
      <svg width={730} height={600} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <g transform={`translate(${ox} ${oy + (1 - pIn) * 40})`} opacity={pIn}>
          <ellipse cx={0} cy={20} rx={345} ry={172} fill="rgba(36,135,211,0.06)" />
          <IsoCyl x={0} y={0} r={252} h={16} c={BOX_BLUE} />
          {/* far chairs behind the table */}
          {chairs.slice(0, 2).map(({wx, wy}, i) => (
            <IsoBox key={i} x={wx - 36} y={wy - 36} w={72} d={72} h={30} c={BOX_WHITE} z={16} k={sp(frame, t0 + 0.3 + i * 0.12, {damping: 12, stiffness: 170})} />
          ))}
          <IsoCyl x={0} y={0} z={16} r={140} h={38} c={BOX_WHITE} k={sp(frame, t0 + 0.2, {damping: 13, stiffness: 150})} />
          {/* near chairs in front */}
          {chairs.slice(2).map(({wx, wy}, i) => (
            <IsoBox key={i} x={wx - 36} y={wy - 36} w={72} d={72} h={30} c={BOX_WHITE} z={16} k={sp(frame, t0 + 0.54 + i * 0.12, {damping: 12, stiffness: 170})} />
          ))}
        </g>
        {/* the CMO arc rides around the table */}
        <g transform={`translate(0 0)`}>
          <path
            d={ellipsePath(ox, oy + topC.y, RXa, RYa, -90, Math.max(-89.6, endDeg))}
            fill="none"
            stroke={AC.green}
            strokeWidth={6}
            strokeLinecap="round"
            opacity={arc > 0.01 ? 1 : 0}
            style={{filter: 'drop-shadow(0 0 10px rgba(61,181,74,0.5))'}}
          />
          {arc > 0.02 && arc < 1 ? (
            <circle cx={endX} cy={endY} r={8} fill={AC.green} style={{filter: 'drop-shadow(0 0 10px rgba(61,181,74,0.9))'}} />
          ) : null}
          <g transform={`translate(${endX} ${endY}) scale(${badgeK})`} opacity={badgeK}>
            <circle r={32} fill={AC.green} style={{filter: 'drop-shadow(0 10px 24px rgba(61,181,74,0.45))'}} />
            <path d="M-13 7 L-5 -1 L2 5 L13 -8" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6 -8 L13 -8 L13 -1" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      </svg>
      {/* tabletop label */}
      <div
        style={{
          position: 'absolute',
          left: ox - 110,
          top: oy + topC.y - 30,
          width: 220,
          textAlign: 'center',
          opacity: pIn,
          fontFamily: AF.sans,
          fontWeight: 830,
          fontSize: 23,
          lineHeight: 1.25,
          color: AC.ink,
        }}
      >
        YOUR
        <br />
        BUSINESS
      </div>
      <div
        style={{
          position: 'absolute',
          left: endX - 110,
          top: endY + 44,
          width: 220,
          textAlign: 'center',
          opacity: labelK,
          transform: `translateY(${(1 - labelK) * 12}px)`,
        }}
      >
        <span
          style={{
            display: 'inline-block',
            padding: '9px 18px',
            borderRadius: 999,
            background: '#FFFFFF',
            border: `1px solid ${AC.panelLine}`,
            boxShadow: `0 12px 30px ${AC.shadow}`,
            fontFamily: AF.mono,
            fontSize: 16,
            letterSpacing: '0.14em',
            color: AC.greenText,
          }}
        >
          AI CMO · REVENUE
        </span>
      </div>
    </Frame>
  );
};

/* ---------- iso 4 · loyalty card on its pedestal, hearts rising ---------- */
export const IsoLoyalty: React.FC<{t: number; t0: number; tOut: number}> = ({t, t0, tOut}) => {
  const frame = t * AFPS;
  const ox = 365;
  const oy = 362;
  const pIn = sp(frame, t0 + 0.05, {damping: 15, stiffness: 130});
  const cardK = sp(frame, t0 + 0.35, {damping: 12, stiffness: 150});
  const chipK = sp(frame, t0 + 1.45, {damping: 11, stiffness: 180});
  const cardTop = isoPt(0, 0, 66);
  return (
    <Frame t={t} t0={t0} tOut={tOut}>
      <svg width={730} height={600} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id="cardTopIso" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E4E9C" />
            <stop offset="55%" stopColor="#2487D3" />
            <stop offset="100%" stopColor="#2EA44D" />
          </linearGradient>
        </defs>
        <g transform={`translate(${ox} ${oy + (1 - pIn) * 40})`} opacity={pIn}>
          <ellipse cx={0} cy={24} rx={330} ry={160} fill="rgba(36,135,211,0.06)" />
          <IsoBox x={-170} y={-170} w={340} d={340} h={24} c={BOX_BLUE} />
          <IsoBox x={-120} y={-120} w={240} d={240} h={18} c={BOX_WHITE} z={24} k={sp(frame, t0 + 0.2, {damping: 13, stiffness: 150})} />
          {/* the membership card */}
          <IsoBox x={-108} y={-72} w={216} d={144} h={14} c={['url(#cardTopIso)', '#1C4488', '#163A75']} z={42} k={cardK} />
          {/* four progress dots on the card */}
          {[0, 1, 2, 3].map((i) => {
            const p = isoPt(-58 + i * 44, 34, 58);
            const k = prog(t, t0 + 0.9 + i * 0.16, t0 + 1.15 + i * 0.16, easeOut);
            return <circle key={i} cx={p.x} cy={p.y} r={6 * k} fill="#FFFFFF" opacity={0.5 + 0.5 * k} />;
          })}
        </g>
        {/* hearts rise from the card */}
        {[0, 1, 2].map((i) => {
          const born = t0 + 0.7 + i * 0.42;
          const life = prog(t, born, born + 1.5);
          if (life <= 0 || life >= 1) return null;
          const p = isoPt(-40 + i * 46, -20 - i * 24, 70);
          return (
            <g
              key={i}
              transform={`translate(${ox + p.x + Math.sin((t + i) * 2.2) * 7} ${oy + p.y - life * 92}) scale(${1.6 + i * 0.2})`}
              opacity={life < 0.18 ? life / 0.18 : 1 - prog(t, born + 0.9, born + 1.5)}
            >
              <path
                d="M 0 4 C -5 -3, -12 2, 0 12 C 12 2, 5 -3, 0 4"
                fill={i === 1 ? AC.logoBlue : AC.green}
                style={{filter: 'drop-shadow(0 4px 10px rgba(61,181,74,0.35))'}}
              />
            </g>
          );
        })}
      </svg>
      {/* card label, flat on the card */}
      <div
        style={{
          position: 'absolute',
          left: ox + cardTop.x - 110,
          top: oy + cardTop.y - 14,
          width: 220,
          textAlign: 'center',
          opacity: cardK,
          fontFamily: AF.sans,
          fontWeight: 800,
          fontSize: 19,
          letterSpacing: '0.1em',
          color: '#FFFFFF',
          textShadow: '0 2px 8px rgba(20,50,100,0.4)',
        }}
      >
        AIPOWER CLUB
      </div>
      <Pill x={500} y={468} k={chipK}>
        ♥ CUSTOMER FOR LIFE
      </Pill>
    </Frame>
  );
};
