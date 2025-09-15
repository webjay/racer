import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Platform } from "react-native";
import { Car, GhostFrame, Player } from "../types/game";
import {
  INITIAL_WORLD_SPEED,
  OBSTACLE_H,
  OBSTACLE_SPAWN_MAX_MS,
  OBSTACLE_SPAWN_MIN_MS,
  OBSTACLE_W,
  OBSTACLE_SPAWN_FORWARD_FACTOR,
  PLAYER_FORWARD_SPEED,
  PLAYER_FORWARD_BASE_MULT,
  PLAYER_FORWARD_MAX_BOOST,
  PLAYER_H,
  PLAYER_W,
  ROAD_MARGIN,
  TOUCH_ZONE_H,
  WORLD_SPEED_ACCEL,
  WORLD_SPEED_MAX,
} from "../lib/constants";
import { clamp, intersectsLoose, randColor, storage } from "../lib/helpers";

export function useGame() {
  useEffect(() => {
    storage
      .hydrate(["bestScore", "ghostFrames"])
      .then(() => {
        const b = storage.get<number>("bestScore");
        if (typeof b === "number") setBest(b);
      })
      .catch(() => {});
  }, []);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number>(
    storage.get<number>("bestScore") ?? 0
  );
  const [passedGhost, setPassedGhost] = useState(false);
  const [frame, setFrame] = useState(0);

  const road = useMemo(() => ({ left: ROAD_MARGIN, right: 0, width: 0 }), []);

  const player = useRef<Player>({
    x: 0,
    y: 0,
    w: PLAYER_W,
    h: PLAYER_H,
    laneSpeed: 260,
    forwardOffset: 0,
  });

  const cars = useRef<Car[]>([]);
  const worldSpeed = useRef(INITIAL_WORLD_SPEED);
  const lastTime = useRef<number | null>(null);
  const nextSpawnAt = useRef<number>(0);
  const alive = useRef(true);
  const timeAlive = useRef(0);
  const placed = useRef(false);
  const input = useRef({ left: false, right: false, up: false, down: false });

  const ghost = useRef<GhostFrame[]>([]);
  const GHOST_ENABLED = false;
  const ghostIndex = useRef(0);

  const placePlayerStart = useCallback((width: number, height: number) => {
    player.current.x = width / 2;
    const minY = 10;
    const maxY = Math.max(minY + 10, height - PLAYER_H - TOUCH_ZONE_H - 12);
    player.current.y = maxY;
    const range = Math.max(1, maxY - minY);
    player.current.forwardOffset = 1 - (player.current.y - minY) / range;
    placed.current = true;
  }, []);

  const reset = useCallback(() => {
    cars.current = [];
    worldSpeed.current = INITIAL_WORLD_SPEED;
    nextSpawnAt.current = 0;
    alive.current = true;
    timeAlive.current = 0;
    ghost.current = [];
    ghostIndex.current = 0;
    setScore(0);
    setBest((b) => {
      const persisted = storage.get<number>("bestScore");
      return typeof persisted === "number" ? Math.max(b, persisted) : b;
    });
    setPassedGhost(false);
    setRunning(true);
    placed.current = false;
    if (size.w > 0 && size.h > 0) placePlayerStart(size.w, size.h);
  }, [size.w, size.h, placePlayerStart]);

  useEffect(() => {
    const onDown = (e: any) => {
      const key = e.key ?? e.nativeEvent?.key;
      if (key === "ArrowLeft" || key === "a") input.current.left = true;
      if (key === "ArrowRight" || key === "d") input.current.right = true;
      if (key === "ArrowUp" || key === "w") input.current.up = true;
      if (key === "ArrowDown" || key === "s") input.current.down = true;
      if (key === " " && !alive.current) reset();
    };
    const onUp = (e: any) => {
      const key = e.key ?? e.nativeEvent?.key;
      if (key === "ArrowLeft" || key === "a") input.current.left = false;
      if (key === "ArrowRight" || key === "d") input.current.right = false;
      if (key === "ArrowUp" || key === "w") input.current.up = false;
      if (key === "ArrowDown" || key === "s") input.current.down = false;
    };
    if (
      Platform.OS === "web" &&
      typeof window !== "undefined" &&
      typeof window.addEventListener === "function"
    ) {
      window.addEventListener("keydown", onDown);
      window.addEventListener("keyup", onUp);
      return () => {
        window.removeEventListener("keydown", onDown);
        window.removeEventListener("keyup", onUp);
      };
    }
  }, [reset]);

  const onLayout = useCallback(
    (w: number, h: number) => {
      setSize({ w, h });
      road.right = w - ROAD_MARGIN;
      road.width = road.right - road.left;
      if (h > TOUCH_ZONE_H + PLAYER_H + 20 && !placed.current) {
        placePlayerStart(w, h);
      }
    },
    [road, placePlayerStart]
  );

  const doCrash = useCallback(() => {
    alive.current = false;
    setRunning(false);
    setBest((b) => {
      const newBest = Math.max(b, score);
      if (newBest !== b) storage.set("bestScore", newBest);
      return newBest;
    });
    if (GHOST_ENABLED) storage.set<GhostFrame[]>("ghostFrames", ghost.current);
  }, [score, GHOST_ENABLED]);

  const update = useCallback(
    (dt: number) => {
      if (!placed.current) {
        if (size.w > 0 && size.h > 0) placePlayerStart(size.w, size.h);
        else return;
      }
      if (road.width <= 0) return;
      timeAlive.current += dt;

      const prevForwardOffset = player.current.forwardOffset;
      worldSpeed.current = Math.min(
        WORLD_SPEED_MAX,
        worldSpeed.current + WORLD_SPEED_ACCEL * dt
      );

      const minY = 10;
      const maxY = Math.max(minY + 10, size.h - PLAYER_H - TOUCH_ZONE_H - 12);
      const vDir = (input.current.down ? 1 : 0) - (input.current.up ? 1 : 0);
      if (
        (timeAlive.current < 0.2 || !placed.current) &&
        !input.current.up &&
        !input.current.down
      ) {
        player.current.y = maxY;
      } else {
        const forwardSpeedMultiplier = clamp(
          PLAYER_FORWARD_BASE_MULT +
            prevForwardOffset * PLAYER_FORWARD_MAX_BOOST,
          0.6,
          2
        );
        const forwardSpeed = PLAYER_FORWARD_SPEED * forwardSpeedMultiplier;
        player.current.y = clamp(
          player.current.y + vDir * forwardSpeed * dt,
          minY,
          maxY
        );
      }
      const range = Math.max(1, maxY - minY);
      player.current.forwardOffset = 1 - (player.current.y - minY) / range;

      if (road.width > 0) {
        const dir =
          (input.current.right ? 1 : 0) - (input.current.left ? 1 : 0);
        player.current.x += dir * player.current.laneSpeed * dt;
        const minX = road.left + player.current.w / 2 - 6;
        const maxX = road.right - player.current.w / 2 + 6;
        if (player.current.x < minX || player.current.x > maxX) doCrash();
        player.current.x = clamp(player.current.x, minX, maxX);
      }

      if (nextSpawnAt.current <= 0) {
        const laneX =
          road.left +
          OBSTACLE_W / 2 +
          Math.random() * (road.width - OBSTACLE_W);
        cars.current.push({
          id: Math.random(),
          x: laneX,
          y: -OBSTACLE_H - 10,
          w: OBSTACLE_W,
          h: OBSTACLE_H,
          color: randColor(),
          speed: worldSpeed.current * (0.8 + Math.random() * 0.4),
          vx: 0,
          scored: false,
        });
        const baseSpawnMs =
          OBSTACLE_SPAWN_MIN_MS +
          Math.random() * (OBSTACLE_SPAWN_MAX_MS - OBSTACLE_SPAWN_MIN_MS);
        const spawnForwardScale = clamp(
          1 - player.current.forwardOffset * OBSTACLE_SPAWN_FORWARD_FACTOR,
          0.35,
          1
        );
        nextSpawnAt.current = (baseSpawnMs * spawnForwardScale) / 1000;
      } else nextSpawnAt.current -= dt;

      const minXCar = road.left + OBSTACLE_W / 2;
      const maxXCar = road.right - OBSTACLE_W / 2;
      for (let i = 0; i < cars.current.length; i++) {
        for (let j = i + 1; j < cars.current.length; j++) {
          const a = cars.current[i];
          const b = cars.current[j];
          const yGap = Math.abs(a.y + a.h / 2 - (b.y + b.h / 2));
          const xGap = Math.abs(a.x - b.x);
          const nearY = yGap < (a.h + b.h) * 0.7;
          const nearX = xGap < (a.w + b.w) * 0.6;
          if (nearY && nearX) {
            const dir =
              a.x === b.x
                ? Math.random() < 0.5
                  ? -1
                  : 1
                : Math.sign(a.x - b.x);
            const force = 220;
            a.vx += dir * force * dt;
            b.vx -= dir * force * dt;
          }
        }
      }
      for (const c of cars.current) {
        c.y += c.speed * dt * (0.6 + player.current.forwardOffset * 0.8);
        c.x += c.vx * dt;
        c.vx *= 0.96;
        if (c.x < minXCar) {
          c.x = minXCar;
          c.vx = Math.abs(c.vx);
        } else if (c.x > maxXCar) {
          c.x = maxXCar;
          c.vx = -Math.abs(c.vx);
        }
        const maxVx = 140;
        if (c.vx > maxVx) c.vx = maxVx;
        if (c.vx < -maxVx) c.vx = -maxVx;
        if (!c.scored && c.y > player.current.y + player.current.h) {
          c.scored = true;
          const bonus = 10 + Math.round(player.current.forwardOffset * 40);
          setScore((s) => {
            const ns = s + bonus;
            setBest((b) => {
              const nb = Math.max(b, ns);
              if (nb !== b) storage.set("bestScore", nb);
              return nb;
            });
            return ns;
          });
        }
      }
      cars.current = cars.current.filter((c) => c.y <= size.h + 60);

      for (const c of cars.current) {
        if (intersectsLoose(player.current, c, 6, 10)) {
          doCrash();
          break;
        }
      }

      if (GHOST_ENABLED) {
        ghost.current.push({ t: timeAlive.current, x: player.current.x });
        if (!passedGhost && ghostIndex.current < ghost.current.length) {
          const prev = storage.get<GhostFrame[]>("ghostFrames") ?? [];
          const prevTotal = prev.length ? prev[prev.length - 1].t : 0;
          if (prevTotal && timeAlive.current > prevTotal) setPassedGhost(true);
        }
      }
    },
    [
      doCrash,
      passedGhost,
      placePlayerStart,
      road.left,
      road.right,
      road.width,
      setBest,
      setScore,
      size.h,
      size.w,
      GHOST_ENABLED,
    ]
  );

  useEffect(() => {
    lastTime.current = null;
    let raf = 0;
    const tick = (t: number) => {
      if (!running) return;
      if (lastTime.current == null) lastTime.current = t;
      const dtMs = t - lastTime.current!;
      lastTime.current = t;
      const dt = Math.min(0.05, dtMs / 1000);
      if (alive.current) update(dt);
      setFrame((f) => (f + 1) & 0xffff);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, update]);

  return {
    size,
    setSize,
    onLayout,
    running,
    setRunning,
    score,
    best,
    passedGhost,
    frame,
    time: timeAlive.current,
    road,
    player,
    cars,
    input,
    reset,
    alive: alive.current,
  };
}
