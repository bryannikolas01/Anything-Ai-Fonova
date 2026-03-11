import { View, Text } from "react-native";

export function TimelineSplitIllustration({ left, right }) {
  const LeftIcon = left.icon;
  const RightIcon = right.icon;

  return (
    <View
      style={{
        backgroundColor: "#F8FAFC",
        borderRadius: 14,
        padding: 20,
        marginBottom: 16,
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      <View style={{ flex: 1, alignItems: "center" }}>
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: "#FFF3E0",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 8,
          }}
        >
          <LeftIcon size={20} color="#FF9800" strokeWidth={1.5} />
        </View>
        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 12,
            color: "#1A1A2E",
            letterSpacing: 0.5,
            marginBottom: 2,
          }}
        >
          {left.label}
        </Text>
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 11,
            color: "#8A94A6",
          }}
        >
          {left.sublabel}
        </Text>
      </View>

      <View
        style={{
          width: 1,
          height: 56,
          backgroundColor: "#E2E8F0",
          marginHorizontal: 12,
        }}
      />

      <View style={{ flex: 1, alignItems: "center" }}>
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: "#EBF5FF",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 8,
          }}
        >
          <RightIcon size={20} color="#6EC6FF" strokeWidth={1.5} />
        </View>
        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 12,
            color: "#1A1A2E",
            letterSpacing: 0.5,
            marginBottom: 2,
          }}
        >
          {right.label}
        </Text>
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 11,
            color: "#8A94A6",
          }}
        >
          {right.sublabel}
        </Text>
      </View>
    </View>
  );
}
