import { View, Text, StyleSheet } from "react-native";

export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Racer</Text>
      <Text style={styles.subtitle}>Clean starter (ex-GymScript)</Text>
      <Text style={styles.body}>
        Begin building your 1980s-inspired game here. Replace this screen with
        your game loop, input handling, and rendering.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 8,
  },
  subtitle: {
    color: "#9aa0a6",
    fontSize: 16,
    marginBottom: 16,
  },
  body: {
    color: "#cfcfcf",
    textAlign: "center",
    lineHeight: 20,
  },
});

