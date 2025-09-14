import { memo } from "react";
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from "react-native";

type Props = {
  running: boolean;
  onToggle: () => void;
  style?: ViewStyle;
};

const PauseButton: React.FC<Props> = ({ running, onToggle, style }) => {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={onToggle}
      style={[styles.pauseButton, style]}
    >
      <Text style={styles.pauseLabel}>{running ? "II" : "▶"}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  pauseButton: {
    backgroundColor: "#ffffff14",
    borderColor: "#ffffff22",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  pauseLabel: {
    color: "#cfcfcf",
    fontWeight: "800",
    letterSpacing: 1,
  },
});

export default memo(PauseButton);
