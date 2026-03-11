import { View, Text } from "react-native";
import { Timer, TrendingUp, ArrowUpRight } from "lucide-react-native";

export function TimeLeverageIllustration() {
  return (
    <View
      style={{
        backgroundColor: "#F8FAFC",
        borderRadius: 14,
        padding: 20,
        marginBottom: 16,
        alignItems: "center",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View style={{ alignItems: "center" }}>
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: "#EBF5FF",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Timer size={24} color="#6EC6FF" strokeWidth={1.5} />
          </View>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 11,
              color: "#8A94A6",
              marginTop: 6,
            }}
          >
            Time
          </Text>
        </View>

        <ArrowUpRight size={20} color="#6EC6FF" />

        <View style={{ alignItems: "center" }}>
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: "#E8F5E9",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <TrendingUp size={24} color="#4CAF50" strokeWidth={1.5} />
          </View>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 11,
              color: "#8A94A6",
              marginTop: 6,
            }}
          >
            Growth
          </Text>
        </View>
      </View>
    </View>
  );
}
