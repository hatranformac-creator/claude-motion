import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {AFPS, ATL, band, lerp, prog, easeInOut} from './alib';
import {Grain} from '../components/primitives';
import {useFonts} from '../components/useFonts';
import {AiBackground} from './AiBackground';
import {Footer} from './chrome';
import {EndCard, Hook, LoopScene, Pillars, PromiseScene} from './scenes';

export const AiPowerVideo: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / AFPS;

  // scene energy: calm during pillars, surges for the loop close and end card
  const energy =
    0.55 +
    0.35 * band(t, ATL.s3.riser, ATL.s3.close) -
    0.25 * band(t, ATL.s3.exit, ATL.s4.eyebrow) +
    0.2 * band(t, ATL.s5.mark, ATL.s5.mark + 1);

  // slow camera breathing per chapter
  const zoom =
    1.02 +
    0.02 * Math.sin(t * 0.14) +
    0.03 * prog(t, ATL.s3.riser, ATL.s3.close, easeInOut) -
    0.03 * prog(t, ATL.s3.exit, ATL.s4.line1, easeInOut);

  // background dims behind the end card so the wordmark owns the frame
  const endDim = band(t, ATL.s5.grid, ATL.s5.grid + 0.9);

  return (
    <AbsoluteFill style={{background: '#030A18'}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        <AiBackground t={t} energy={energy * (1 - endDim * 0.75)} shift={-t * 6} fade={1 - endDim * 0.82} />
      </AbsoluteFill>
      <Hook t={t} />
      <Pillars t={t} />
      <LoopScene t={t} />
      <PromiseScene t={t} />
      <EndCard t={t} />
      <Footer t={t} on={lerp(prog(t, 0.5, 1.4), prog(t, ATL.s5.grid, ATL.s5.grid + 0.5, easeInOut), endDim) * (1 - endDim)} />
      <Grain frame={frame} opacity={0.07} />
    </AbsoluteFill>
  );
};
