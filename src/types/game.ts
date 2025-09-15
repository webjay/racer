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
  steering: number; // current steering input -1..1
  steeringTarget: number; // desired steering input -1..1
  throttle: number; // current forward/back input -1..1
  throttleTarget: number; // desired forward/back input -1..1
  touchSteeringActive: boolean; // is a touch steering input active
  touchThrottleActive: boolean; // is a touch throttle input active
  touchTargetX: number; // desired x from touch drag while active
  touchTargetY: number; // desired y from touch drag while active
};

export type GhostFrame = { t: number; x: number };
