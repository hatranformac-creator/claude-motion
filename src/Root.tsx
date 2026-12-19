import React from 'react';
import {Composition, Still} from 'remotion';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
import {FPS, H, TL, W} from './lib';
import {BirthdayVideo} from './birthday/BirthdayVideo';
import {BTL, BFPS, BW, BH} from './birthday/lib';

export const Root: React.FC = () => (
  <>
    <Composition
      id="EffortVideo"
      component={EffortVideo}
      durationInFrames={Math.round(TL.duration * FPS)}
      fps={FPS}
      width={W}
      height={H}
    />
    <Composition
      id="BirthdayVideo"
      component={BirthdayVideo}
      durationInFrames={Math.round(BTL.duration * BFPS)}
      fps={BFPS}
      width={BW}
      height={BH}
    />
    <Still id="ArticleCover" component={ArticleCover} width={2000} height={800} />
  </>
);
