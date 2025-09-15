export const ROAD_MARGIN = 28; // grass width on each side
export const ROAD_STRIPE_GAP = 56; // px between stripes
export const ROAD_STRIPE_LEN = 28; // stripe height

export const PLAYER_W = 36;
export const PLAYER_H = 60;
export const OBSTACLE_W = 36;
export const OBSTACLE_H = 60;
export const TOUCH_ZONE_H = 84; // controller overlay height

export const PLAYER_FORWARD_SPEED = 180; // vertical px/s
export const PLAYER_FORWARD_BASE_MULT = 1.08; // base forward speed boost for the player
export const PLAYER_FORWARD_MAX_BOOST = 0.32; // additional boost when at the very front
export const INITIAL_WORLD_SPEED = 120; // px/s downward
export const WORLD_SPEED_MAX = 360; // cap
export const WORLD_SPEED_ACCEL = 8; // px/s^2
export const OBSTACLE_SPAWN_MIN_MS = 700;
export const OBSTACLE_SPAWN_MAX_MS = 1400;
export const OBSTACLE_SPAWN_FORWARD_FACTOR = 0.45; // how much spawn delay shrinks at full forward

export const COLORS_80S = [
  "#FF6EC7",
  "#00F5D4",
  "#FFD166",
  "#06D6A0",
  "#A66CFF",
  "#EF476F",
  "#118AB2",
];
