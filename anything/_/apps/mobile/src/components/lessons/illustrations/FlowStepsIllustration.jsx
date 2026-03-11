import { View, Text } from "react-native";
import { ChevronDown } from "lucide-react-native";

export function FlowStepsIllustration({ steps }) {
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
        Automation Flow
      </Text>
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <View key={i}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  backgroundColor: "#EBF5FF",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 12,
                    color: "#6EC6FF",
                  }}
                >
                  {i + 1}
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 14,
                  color: "#1A1A2E",
                  flex: 1,
                }}
              >
                {step}
              </Text>
            </View>
            {!isLast && (
              <View
                style={{
                  marginLeft: 13,
                  paddingVertical: 4,
                  alignItems: "flex-start",
                }}
              >
                <ChevronDown size={14} color="#D1D5DB" />
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}
