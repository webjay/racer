import { useCallback, useMemo, useRef } from "react";
import { View } from "react-native";
import PixelCar from "../src/components/PixelF1";
import GhostCar from "../src/components/GhostCar";
import Road from "../src/components/Road";
import Hud from "../src/components/Hud";
import PauseOverlay from "../src/components/PauseOverlay";
import { gameStyles } from "../src/styles/gameStyles";
import { PLAYER_H, TOUCH_ZONE_H } from "../src/lib/constants";
import { useGame } from "../src/hooks/useGame";

export default function IndexScreen() {
  const {
    size,
    onLayout,
    score,
    best,
    time,
    player,
    cars,
    running,
    setRunning,
    reset,
    alive,
    road,
    roadStripeOffset,
  } = useGame();

  // Ghosts disabled for now
  const prevGhost: { t: number; x: number }[] = [];

  const showOverlay = !running;
  const { overlayTitle, overlaySub } = useMemo(
    () => ({
      overlayTitle: !alive ? "Crashed" : time === 0 ? "Tap to start" : "Paused",
      overlaySub: !alive ? "Tap to restart" : time === 0 ? "" : "Tap to resume",
    }),
    [alive, time]
  );
  const onOverlayPress = useCallback(() => {
    if (!alive) {
      reset();
      setRunning(true);
    } else {
      setRunning(true);
    }
  }, [alive, reset, setRunning]);
  const onScorePress = useCallback(() => {
    if (running) {
      setRunning(false);
      return;
    }

    if (!alive) {
      reset();
    }

    setRunning(true);
  }, [alive, reset, running, setRunning]);

  const dragOffset = useRef({ x: 0, y: 0, active: false });
  const clamp = (v: number, a: number, b: number) =>
    Math.max(a, Math.min(b, v));

  const onDragStart = useCallback(
    (pageX: number, pageY: number) => {
      const px = player.current.x || (size.w > 0 ? size.w / 2 : 0);
      const py =
        player.current.y ||
        (size.h > 0 ? Math.max(10, size.h - PLAYER_H - TOUCH_ZONE_H - 12) : 0);
      dragOffset.current.x = px - pageX;
      dragOffset.current.y = py - pageY;
      dragOffset.current.active = true;
      player.current.touchSteeringActive = true;
      player.current.touchTargetX = px;
      player.current.touchThrottleActive = true;
      player.current.touchTargetY = py;
    },
    [player, size.h, size.w]
  );

  const onDragMove = useCallback(
    (pageX: number, pageY: number) => {
      if (!dragOffset.current.active) return;
      const minY = 10;
      const maxY = Math.max(minY + 10, size.h - PLAYER_H - TOUCH_ZONE_H - 12);
      const minX = road.left + player.current.w / 2 - 6;
      const maxX = road.right - player.current.w / 2 + 6;

      const nextX = clamp(pageX + dragOffset.current.x, minX, maxX);
      const nextY = clamp(pageY + dragOffset.current.y, minY, maxY);
      player.current.touchSteeringActive = true;
      player.current.touchTargetX = nextX;
      player.current.touchThrottleActive = true;
      player.current.touchTargetY = nextY;
    },
    [player, road.left, road.right, size.h]
  );

  const onDragEnd = useCallback(() => {
    dragOffset.current.active = false;
    player.current.touchSteeringActive = false;
    player.current.touchTargetX = player.current.x;
    player.current.touchThrottleActive = false;
    player.current.touchTargetY = player.current.y;
  }, []);

  return (
    <View
      style={gameStyles.root}
      onLayout={(e) =>
        onLayout(e.nativeEvent.layout.width, e.nativeEvent.layout.height)
      }
    >
      <View style={gameStyles.bg} />
      <View style={gameStyles.sun} />
      <View style={gameStyles.grid} />

      <Road height={size.h} stripeOffset={roadStripeOffset} />

      {cars.current.map((c) => (
        <PixelCar
          key={c.id}
          color={c.color}
          x={c.x}
          y={c.y}
          w={c.w}
          h={c.h}
          facingDown
        />
      ))}

      {prevGhost.length > 0 && (
        <GhostCar
          frames={prevGhost}
          time={time}
          playerY={player.current.y}
          color="#00F5D4"
        />
      )}

      {(() => {
        const fallbackX = size.w > 0 ? size.w / 2 : player.current.x;
        const minY = 10;
        const fallbackY =
          size.h > 0
            ? Math.max(minY, size.h - PLAYER_H - TOUCH_ZONE_H - 12)
            : player.current.y;
        const px = player.current.x > 0 ? player.current.x : fallbackX;
        const py = player.current.y > 0 ? player.current.y : fallbackY;
        return (
          <PixelCar
            color="#FFD166"
            x={px}
            y={py}
            w={player.current.w}
            h={player.current.h}
          />
        );
      })()}

      {(() => {
        if (!running) return null;

        const minY = 10;
        const fallbackY =
          size.h > 0
            ? Math.max(minY, size.h - PLAYER_H - TOUCH_ZONE_H - 12)
            : player.current.y;
        const px = player.current.x > 0 ? player.current.x : size.w / 2;
        const py = player.current.y > 0 ? player.current.y : fallbackY;

        // Asymmetric hitbox: wider and significantly larger below the car
        const hitScaleX = 2; // horizontal scale relative to car width
        const aboveScaleY = 0.7; // portion above the car height
        const belowScaleY = 1.7; // portion below the car height (larger)
        const hw = player.current.w * hitScaleX;
        const hitAbove = player.current.h * aboveScaleY;
        const hitBelow = player.current.h * belowScaleY;

        return (
          <View
            style={{
              position: "absolute",
              left: px - hw / 2,
              top: py - hitAbove,
              width: hw,
              height: hitAbove + hitBelow,
              backgroundColor: "transparent",
            }}
            onTouchStart={(e) => {
              const t = e.nativeEvent.touches?.[0];
              if (!t) return;
              onDragStart(t.pageX, t.pageY);
            }}
            onTouchMove={(e) => {
              const t = e.nativeEvent.touches?.[0];
              if (!t) return;
              onDragMove(t.pageX, t.pageY);
            }}
            onTouchEnd={onDragEnd}
            onTouchCancel={onDragEnd}
          />
        );
      })()}

      <Hud score={score} best={best} onPress={onScorePress} />

      <PauseOverlay
        visible={showOverlay}
        title={overlayTitle}
        subtitle={overlaySub}
        onPress={onOverlayPress}
      />
    </View>
  );
}
