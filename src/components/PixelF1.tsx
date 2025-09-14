import { memo } from "react";
import { View, StyleSheet } from "react-native";
import { shade } from "../lib/color";

export type PixelF1Props = {
  color: string;
  x: number; // center x in px within screen
  y: number; // top y in px within screen
  w: number;
  h: number;
  facingDown?: boolean;
};

export function PixelF1Base({
  color,
  x,
  y,
  w,
  h,
  facingDown = false,
}: PixelF1Props) {
  // Palette derived from primary color
  const body = color;
  const bodyDark = shade(color, -0.16);
  const bodyLight = shade(color, 0.12);
  const outline = "#0c1b22";
  const tire = "#0f1720";
  const tireLight = "#33414b";
  const white = "#f5f5f5";
  const glass = "#0a0a0a";
  const glassHi = "#8f989f";

  const base = {
    position: "absolute" as const,
    left: x - w / 2,
    top: y,
    width: w,
    height: h,
    transform: [facingDown ? { rotate: "180deg" } : { rotate: "0deg" }],
  };
  // Each block uses percentages within the car bounding box
  // c = color override; otherwise defaults to body color
  const blocks: { l: number; t: number; ws: number; hs: number; c?: string }[] =
    [
      // FRONT WING
      { l: 20, t: 5, ws: 60, hs: 8, c: bodyDark }, // main plane
      { l: 8, t: 3, ws: 10, hs: 14, c: outline }, // left endplate
      { l: 82, t: 3, ws: 10, hs: 14, c: outline }, // right endplate

      // NOSE + CHASSIS SPINE
      { l: 47, t: 12, ws: 6, hs: 24, c: bodyLight },
      { l: 40, t: 20, ws: 20, hs: 6, c: bodyDark }, // small crossbar

      // FRONT WHEELS
      { l: 4, t: 22, ws: 22, hs: 18, c: tire },
      { l: 74, t: 22, ws: 22, hs: 18, c: tire },
      { l: 6, t: 26, ws: 18, hs: 10, c: tireLight },
      { l: 76, t: 26, ws: 18, hs: 10, c: tireLight },

      // WHEEL ARMS
      { l: 34, t: 28, ws: 8, hs: 6, c: outline },
      { l: 58, t: 28, ws: 8, hs: 6, c: outline },

      // MID BODY + SIDEPODS
      { l: 36, t: 26, ws: 28, hs: 32, c: body },
      { l: 24, t: 34, ws: 12, hs: 18, c: bodyDark },
      { l: 64, t: 34, ws: 12, hs: 18, c: bodyDark },
      { l: 22, t: 42, ws: 56, hs: 6, c: bodyDark },

      // COCKPIT SURROUND + GLASS
      { l: 40, t: 34, ws: 20, hs: 14, c: white },
      { l: 44, t: 36, ws: 12, hs: 16, c: glass },
      { l: 50, t: 40, ws: 4, hs: 6, c: glassHi }, // tiny highlight

      // ENGINE TAIL / SPINE
      { l: 44, t: 50, ws: 12, hs: 18, c: body },

      // REAR WHEELS
      { l: 2, t: 62, ws: 26, hs: 22, c: tire },
      { l: 72, t: 62, ws: 26, hs: 22, c: tire },
      { l: 4, t: 66, ws: 22, hs: 12, c: tireLight },
      { l: 74, t: 66, ws: 22, hs: 12, c: tireLight },

      // LOWER CROSSBAR + REAR WING PILLAR
      { l: 28, t: 66, ws: 44, hs: 6, c: bodyDark },
      { l: 48, t: 70, ws: 4, hs: 10, c: outline },

      // REAR WING
      { l: 26, t: 82, ws: 48, hs: 10, c: body },
      { l: 30, t: 84, ws: 40, hs: 3, c: white },
      { l: 30, t: 88, ws: 40, hs: 3, c: white },

      // DIFFUSER TIP
      { l: 48, t: 94, ws: 4, hs: 6, c: bodyDark },
    ];
  return (
    <View style={[base, styles.pixelCar]}>
      {blocks.map((b, i) => (
        <View
          key={i}
          style={[
            styles.px,
            {
              left: `${b.l}%`,
              top: `${b.t}%`,
              width: `${b.ws}%`,
              height: `${b.hs}%`,
              backgroundColor: b.c ?? color,
            },
          ]}
        />
      ))}
    </View>
  );
}

export const PixelF1 = memo(PixelF1Base);

const styles = StyleSheet.create({
  pixelCar: {
    position: "absolute",
  },
  px: {
    position: "absolute",
    borderWidth: 0,
  },
});

export default PixelF1;
