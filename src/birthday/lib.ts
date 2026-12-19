import timeline from './timeline.json';
import {C} from '../lib';

export const BTL = timeline;
export const BFPS = BTL.fps;
export const BW = 1080;
export const BH = 1920;

/** Birthday palette: the repo's warm dark base plus confetti accents. */
export const BC = {
  ...C,
  gold: '#E3B45C',
  teal: '#7FB5A4',
  rose: '#C98A9C',
};

export const CONFETTI_COLORS = [BC.coral, BC.coralHi, BC.gold, BC.teal, BC.rose, BC.cream];
