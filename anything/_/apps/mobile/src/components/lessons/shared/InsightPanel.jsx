import { View, Text } from "react-native";

export function InsightPanel({ text }) {
  if (!text) return null;
  return (
    <View
      style={{
        backgroundColor: "#EBF5FF",
        borderRadius: 12,
        padding: 14,
        marginTop: 6,
        borderLeftWidth: 3,
        borderLeftColor: "#6EC6FF",
      }}
    >
      <Text
        style={{
          fontFamily: "Inter_500Medium",
          fontSize: 13,
          color: "#1A1A2E",
          lineHeight: 20,
        }}
      >
        {text}
      </Text>
    </View>
  );
}
