import React from 'react';
import {Composition, Still} from 'remotion';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
import {FPS, H, TL, W} from './lib';
import {AiPowerVideo} from './aipower/AiPowerVideo';
import {AFPS, AH, ATL, AW} from './aipower/alib';

export const Root: React.FC = () => (
  <>
    <Composition
      id="AiPower30"
      component={AiPowerVideo}
      durationInFrames={Math.round(ATL.duration * AFPS)}
      fps={AFPS}
      width={AW}
      height={AH}
    />
    <Composition
      id="EffortVideo"
      component={EffortVideo}
      durationInFrames={Math.round(TL.duration * FPS)}
      fps={FPS}
      width={W}
      height={H}
    />
    <Still id="ArticleCover" component={ArticleCover} width={2000} height={800} />
  </>
);
