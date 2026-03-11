import { View, Text } from "react-native";

export function CorrectionsTimeline({ events }) {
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
          marginBottom: 16,
        }}
      >
        Historical Corrections
      </Text>
      {events.map((event, i) => {
        const isLast = i === events.length - 1;
        return (
          <View key={i}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: "#EF4444",
                  marginRight: 14,
                  opacity: 0.7,
                }}
              />
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontFamily: "Inter_700Bold",
                    fontSize: 14,
                    color: "#1A1A2E",
                  }}
                >
                  {event.year}
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 13,
                    color: "#8A94A6",
                  }}
                >
                  {event.label}
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 11,
                  color: "#4CAF50",
                }}
              >
                Recovered
              </Text>
            </View>
            {!isLast && (
              <View
                style={{
                  width: 1,
                  height: 16,
                  backgroundColor: "#E2E8F0",
                  marginLeft: 4.5,
                  marginVertical: 4,
                }}
              />
            )}
          </View>
        );
      })}
    </View>
  );
}
