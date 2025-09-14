import React, { memo } from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { gameStyles } from "../styles/gameStyles";

type Props = {
  score: number;
  best: number;
};

const Hud: React.FC<Props> = ({ score, best }) => {
  return (
    <SafeAreaView style={gameStyles.hud} pointerEvents="none">
      <Text style={gameStyles.hudScore}>Score {score}</Text>
      <Text style={gameStyles.hudScore}>Best {best}</Text>
    </SafeAreaView>
  );
};

export default memo(Hud);
