export type Car = {
  id: number;
  x: number; // center x in px
  y: number; // top y in px
  w: number;
  h: number;
  color: string;
  speed: number; // px per second downward
  vx: number; // horizontal px/s for avoidance
  scored?: boolean; // has this car already contributed to score
};

export type Player = {
  x: number; // center x
  y: number; // top y
  w: number;
  h: number;
  laneSpeed: number; // horizontal speed px/s
  forwardOffset: number; // 0..1 multiplier for scoring
};

export type GhostFrame = { t: number; x: number };
