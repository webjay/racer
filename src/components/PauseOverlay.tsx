import { memo } from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";

type Props = {
  visible: boolean;
  title: string;
  subtitle?: string;
  onPress: () => void;
};

const PauseOverlay: React.FC<Props> = ({
  visible,
  title,
  subtitle,
  onPress,
}) => {
  if (!visible) return null;
  return (
    <TouchableOpacity
      style={styles.pauseOverlay}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Text style={styles.pauseTitle}>{title}</Text>
      {subtitle ? <Text style={styles.pauseSub}>{subtitle}</Text> : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  pauseOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#00000066",
  },
  pauseTitle: {
    color: "#ffffff",
    fontSize: 22,
    fontFamily: "PressStart2P_400Regular",
    marginBottom: 8,
  },
  pauseSub: {
    color: "#cfcfcf",
    fontSize: 10,
    fontFamily: "PressStart2P_400Regular",
  },
});

export default memo(PauseOverlay);
