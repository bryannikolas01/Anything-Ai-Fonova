import { View, Text } from "react-native";
import Svg, { Polyline } from "react-native-svg";

export function ZigZagIllustration() {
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
      <Text
        style={{
          fontFamily: "Inter_600SemiBold",
          fontSize: 11,
          color: "#B0BEC5",
          letterSpacing: 1,
          textTransform: "uppercase",
          marginBottom: 12,
          alignSelf: "flex-start",
        }}
      >
        Long-Term Trend
      </Text>
      <Svg width={260} height={80} viewBox="0 0 260 80">
        <Polyline
          points="0,65 30,50 55,58 85,38 110,48 140,28 170,35 200,18 230,22 260,8"
          fill="none"
          stroke="#6EC6FF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
      <Text
        style={{
          fontFamily: "Inter_400Regular",
          fontSize: 11,
          color: "#B0BEC5",
          marginTop: 8,
        }}
      >
        Trend direction over time
      </Text>
    </View>
  );
}
