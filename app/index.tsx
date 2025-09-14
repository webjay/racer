import { useCallback, useMemo } from "react";
import { View, StyleSheet } from "react-native";
import PixelCar from "../src/components/PixelF1";
import GhostCar from "../src/components/GhostCar";
import Road from "../src/components/Road";
import Hud from "../src/components/Hud";
import PauseOverlay from "../src/components/PauseOverlay";
import PauseButton from "../src/components/PauseButton";
import TouchControls from "../src/components/TouchControls";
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
    input,
    running,
    setRunning,
    reset,
    alive,
  } = useGame();

  const onLeftDown = useCallback(() => (input.current.left = true), [input]);
  const onLeftUp = useCallback(() => (input.current.left = false), [input]);
  const onRightDown = useCallback(() => (input.current.right = true), [input]);
  const onRightUp = useCallback(() => (input.current.right = false), [input]);
  const onUpDown = useCallback(() => (input.current.up = true), [input]);
  const onUpUp = useCallback(() => (input.current.up = false), [input]);
  const onDownDown = useCallback(() => (input.current.down = true), [input]);
  const onDownUp = useCallback(() => (input.current.down = false), [input]);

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
  const onTogglePause = useCallback(() => setRunning((r) => !r), [setRunning]);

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

      <Road height={size.h} time={time} />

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

      <Hud score={score} best={best} />

      <View style={styles.controls}>
        <PauseButton running={running} onToggle={onTogglePause} />
      </View>

      <TouchControls
        enabled={running}
        onLeftDown={onLeftDown}
        onLeftUp={onLeftUp}
        onRightDown={onRightDown}
        onRightUp={onRightUp}
        onUpDown={onUpDown}
        onUpUp={onUpUp}
        onDownDown={onDownDown}
        onDownUp={onDownUp}
      />

      <PauseOverlay
        visible={showOverlay}
        title={overlayTitle}
        subtitle={overlaySub}
        onPress={onOverlayPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  controls: {
    position: "absolute",
    top: 8,
    right: 8,
    flexDirection: "row",
  },
});
