import type { FC } from "react";
import { memo } from "react";
import { View } from "react-native";
import { gameStyles } from "../styles/gameStyles";
import {
  ROAD_MARGIN,
  ROAD_STRIPE_GAP,
  ROAD_STRIPE_LEN,
} from "../lib/constants";

type Props = {
  height: number;
  stripeOffset: number;
};

const Road: FC<Props> = ({ height, stripeOffset }) => {
  const period = ROAD_STRIPE_GAP + ROAD_STRIPE_LEN;
  const count = Math.ceil(height / period) + 2;
  const scrollRaw = stripeOffset % period;
  const scroll = scrollRaw < 0 ? scrollRaw + period : scrollRaw;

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
