import { COLORS_80S } from "./constants";
import kv from "./storage";

export const randColor = () => COLORS_80S[Math.floor(Math.random() * COLORS_80S.length)];

export const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

export function intersects(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number }
) {
  const ax1 = a.x - a.w / 2;
  const ax2 = a.x + a.w / 2;
  const ay1 = a.y;
  const ay2 = a.y + a.h;
  const bx1 = b.x - b.w / 2;
  const bx2 = b.x + b.w / 2;
  const by1 = b.y;
  const by2 = b.y + b.h;
  return ax1 < bx2 && ax2 > bx1 && ay1 < by2 && ay2 > by1;
}

// A looser collision test that allows a small "scratch" margin around cars.
// padX and padY are pixels trimmed from each side of the bounding box.
export function intersectsLoose(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number },
  padX = 6,
  padY = 10
) {
  const aw2 = Math.max(1, a.w / 2 - padX);
  const bw2 = Math.max(1, b.w / 2 - padX);
  // vertical padding applied directly below using padY

  const ax1 = a.x - aw2;
  const ax2 = a.x + aw2;
  const ay1 = a.y + padY; // trim top
  const ay2 = a.y + a.h - padY; // trim bottom
  const bx1 = b.x - bw2;
  const bx2 = b.x + bw2;
  const by1 = b.y + padY;
  const by2 = b.y + b.h - padY;

  return ax1 < bx2 && ax2 > bx1 && ay1 < by2 && ay2 > by1;
}

// Cross-platform cached storage backed by src/lib/storage
const memoryStore: Record<string, string> = {};
export const storage = {
  get<T>(key: string): T | null {
    try {
      const v = memoryStore[key];
      return v ? (JSON.parse(v) as T) : null;
    } catch {
      return null as any;
    }
  },
  set<T>(key: string, value: T) {
    try {
      const serialized = JSON.stringify(value);
      memoryStore[key] = serialized;
      void kv.setItem(key, serialized);
    } catch {}
  },
  async hydrate(keys: string[]) {
    try {
      for (const key of keys) {
        const v = await kv.getItem(key);
        if (v != null) memoryStore[key] = v;
      }
    } catch {}
  },
};
