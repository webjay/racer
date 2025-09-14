import { memo, useMemo } from "react";
import { View } from "react-native";
import { gameStyles } from "../styles/gameStyles";
import {
  ROAD_MARGIN,
  ROAD_STRIPE_GAP,
  ROAD_STRIPE_LEN,
} from "../lib/constants";

type Props = {
  height: number;
  time: number;
};

const Road: React.FC<Props> = ({ height, time }) => {
  const { count, period, scroll } = useMemo(() => {
    const p = ROAD_STRIPE_GAP + ROAD_STRIPE_LEN;
    const c = Math.ceil(height / p) + 2;
    const s = (time * 120) % p;
    return { count: c, period: p, scroll: s };
  }, [height, time]);

  return (
    <>
      <View style={[gameStyles.grass, { left: 0, width: ROAD_MARGIN }]} />
      <View style={[gameStyles.grass, { right: 0, width: ROAD_MARGIN }]} />

      <View
        style={[gameStyles.road, { left: ROAD_MARGIN, right: ROAD_MARGIN }]}
      >
        {new Array(count).fill(0).map((_, i) => (
          <View
            key={i}
            style={[gameStyles.centerStripe, { top: i * period + scroll }]}
          />
        ))}
      </View>
    </>
  );
};

export default memo(Road);
