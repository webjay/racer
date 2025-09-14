import { memo } from "react";
import { View, Text } from "react-native";
import { gameStyles } from "../styles/gameStyles";

type Props = {
  enabled: boolean;
  onLeftDown: () => void;
  onLeftUp: () => void;
  onRightDown: () => void;
  onRightUp: () => void;
  onUpDown: () => void;
  onUpUp: () => void;
  onDownDown: () => void;
  onDownUp: () => void;
};

const TouchControls: React.FC<Props> = ({
  enabled,
  onLeftDown,
  onLeftUp,
  onRightDown,
  onRightUp,
  onUpDown,
  onUpUp,
  onDownDown,
  onDownUp,
}) => {
  return (
    <View
      style={gameStyles.touchRow}
      pointerEvents={enabled ? "box-none" : "none"}
    >
      <View
        style={[gameStyles.touchZone, { left: 0, width: "25%" }]}
        onTouchStart={onLeftDown}
        onTouchEnd={onLeftUp}
      >
        <Text style={gameStyles.touchLabel}>◀︎</Text>
      </View>
      <View
        style={[gameStyles.touchZone, { left: "25%", width: "25%" }]}
        onTouchStart={onDownDown}
        onTouchEnd={onDownUp}
      >
        <Text style={gameStyles.touchLabel}>▼</Text>
      </View>
      <View
        style={[gameStyles.touchZone, { left: "50%", width: "25%" }]}
        onTouchStart={onUpDown}
        onTouchEnd={onUpUp}
      >
        <Text style={gameStyles.touchLabel}>▲</Text>
      </View>
      <View
        style={[gameStyles.touchZone, { left: "75%", width: "25%" }]}
        onTouchStart={onRightDown}
        onTouchEnd={onRightUp}
      >
        <Text style={gameStyles.touchLabel}>▶︎</Text>
      </View>
    </View>
  );
};

export default memo(TouchControls);
