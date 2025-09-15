import { memo } from "react";
import type { FC } from "react";
import { Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { gameStyles } from "../styles/gameStyles";

type Props = {
  score: number;
  best: number;
  onPress?: () => void;
};

const Hud: FC<Props> = ({ score, best, onPress }) => {
  return (
    <SafeAreaView style={gameStyles.hud} pointerEvents="box-none">
      <Pressable
        onPress={onPress}
        disabled={!onPress}
        hitSlop={8}
        accessibilityRole={onPress ? "button" : undefined}
        accessibilityLabel={onPress ? "Pause or resume game" : undefined}
      >
        <Text style={gameStyles.hudScore}>Score {score}</Text>
        <Text style={gameStyles.hudScore}>Best {best}</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default memo(Hud);
