import { View, Text } from "react-native";

export function ApplicationSteps({ examples, platforms, disclaimer }) {
  return (
    <View style={{ marginBottom: 16 }}>
      {examples.map((example, i) => (
        <View
          key={i}
          style={{
            backgroundColor: "#F8FAFC",
            borderRadius: 14,
            padding: 20,
            marginBottom: 12,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 13,
              color: "#1A1A2E",
              marginBottom: 14,
            }}
          >
            {example.title}
          </Text>
          {example.steps.map((step, j) => (
            <View
              key={j}
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: j < example.steps.length - 1 ? 10 : 0,
              }}
            >
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: "#EBF5FF",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 11,
                    color: "#6EC6FF",
                  }}
                >
                  {j + 1}
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 14,
                  color: "#3A3A4E",
                  flex: 1,
                }}
              >
                {step}
              </Text>
            </View>
          ))}
        </View>
      ))}

      <View
        style={{
          backgroundColor: "#F8FAFC",
          borderRadius: 14,
          padding: 20,
          marginBottom: 12,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 11,
            color: "#B0BEC5",
            letterSpacing: 1,
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Example Platforms
        </Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {platforms.map((p, i) => (
            <View
              key={i}
              style={{
                backgroundColor: "#EBF5FF",
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 6,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 13,
                  color: "#1A6DB5",
                }}
              >
                {p}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <Text
        style={{
          fontFamily: "Inter_400Regular",
          fontSize: 11,
          color: "#B0BEC5",
          textAlign: "center",
          fontStyle: "italic",
        }}
      >
        {disclaimer}
      </Text>
    </View>
  );
}
