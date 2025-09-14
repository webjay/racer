import { View } from "react-native";
import { PLAYER_H, PLAYER_W } from "../lib/constants";

type Props = {
  frames: { t: number; x: number }[];
  time: number;
  playerY: number;
  color: string;
};

export default function GhostCar({ frames, time, playerY, color }: Props) {
  if (!frames || frames.length === 0) return null;
  // Find frame at or after time
  let x = frames[frames.length - 1].x;
  for (let i = 0; i < frames.length; i++) {
    if (frames[i].t >= time) {
      x = frames[i].x;
      break;
    }
  }
  const w = PLAYER_W;
  const h = PLAYER_H;
  return (
    <View
      style={{
        position: "absolute",
        width: w,
        height: h,
        left: x - w / 2,
        top: Math.max(0, playerY - 68),
        backgroundColor: color,
        opacity: 0.35,
      }}
    />
  );
}
