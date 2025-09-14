import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function PrivacyPolicy() {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text accessibilityRole="header" style={styles.title}>
          Privacy Policy
        </Text>
        <Text style={styles.p}>Racer respects your privacy.</Text>
        <Text style={styles.p}>No personal information is collected.</Text>
        <Text style={styles.p}>
          The game does not require you to create an account, provide your name,
          email, or any other identifying details.
        </Text>
        <Text style={styles.p}>
          We do not share or sell any data to third parties.
        </Text>
        <Text style={styles.h2}>Analytics</Text>
        <Text style={styles.p}>
          We use Expo Application Insights to collect anonymous, aggregated
          information about app usage and performance.
        </Text>
        <Text style={[styles.p, styles.pb0]}>This may include:</Text>
        <View style={styles.list}>
          <Text style={styles.li}>• Device type and operating system</Text>
          <Text style={styles.li}>• App version</Text>
          <Text style={styles.li}>
            • Basic usage events (e.g., session start, crashes, errors)
          </Text>
        </View>
        <Text style={styles.p}>
          This information helps us improve stability and performance. It does
          not identify you personally.
        </Text>
        <Text style={styles.h2}>Children’s Privacy</Text>
        <Text style={styles.p}>
          Racer is suitable for all ages and does not knowingly collect personal
          information from children.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0a0014",
  },
  container: {
    padding: 24,
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxWidth: 840,
    backgroundColor: "#12021f",
    borderColor: "#2a0c45",
    borderWidth: 1,
    borderRadius: 12,
    padding: 24,
  },
  title: {
    color: "#E6E6FA",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 12,
  },
  h2: {
    color: "#C8A2FF",
    fontSize: 18,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 8,
  },
  p: {
    color: "#E8E8E8",
    lineHeight: 22,
    marginBottom: 12,
  },
  pb0: {
    marginBottom: 4,
  },
  list: {
    marginLeft: 8,
    marginBottom: 12,
    gap: 4,
  },
  li: {
    color: "#E8E8E8",
    lineHeight: 22,
  },
  footerRow: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  disclaimer: {
    color: "#888",
    marginTop: 12,
    fontSize: 12,
  },
});
