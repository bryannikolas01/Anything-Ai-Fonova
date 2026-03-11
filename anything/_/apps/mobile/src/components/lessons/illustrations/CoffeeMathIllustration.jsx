import { View, Text } from "react-native";

export function CoffeeMathIllustration({ mathLines }) {
  return (
    <View
      style={{
        backgroundColor: "#F8FAFC",
        borderRadius: 14,
        padding: 20,
        marginBottom: 16,
      }}
    >
      <Text
        style={{
          fontFamily: "Inter_600SemiBold",
          fontSize: 11,
          color: "#B0BEC5",
          letterSpacing: 1,
          textTransform: "uppercase",
          marginBottom: 14,
        }}
      >
        Capital Drift
      </Text>
      {mathLines.map((line, i) => {
        const isResult = line.startsWith("=");
        return (
          <Text
            key={i}
            style={{
              fontFamily: isResult ? "Inter_700Bold" : "Inter_500Medium",
              fontSize: isResult ? 20 : 15,
              color: isResult ? "#1A1A2E" : "#3A3A4E",
              lineHeight: isResult ? 28 : 24,
              marginBottom: 4,
            }}
          >
            {line}
          </Text>
        );
      })}
    </View>
  );
}
