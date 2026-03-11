import { useRef, useEffect } from "react";
import { View, Text, Animated } from "react-native";

export function AnimatedBar({ value, maxValue, color, label, valueLabel }) {
  const fillAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fillAnim.setValue(0);
    Animated.timing(fillAnim, {
      toValue: maxValue > 0 ? value / maxValue : 0,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [value, maxValue]);

  const barWidth = fillAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={{ marginBottom: 12 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_500Medium",
            fontSize: 13,
            color: "#1A1A2E",
          }}
        >
          {label}
        </Text>
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 13,
            color: "#1A1A2E",
          }}
        >
          {valueLabel}
        </Text>
      </View>
      <View
        style={{
          height: 28,
          backgroundColor: "#F0F0F5",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <Animated.View
          style={{
            height: "100%",
            width: barWidth,
            backgroundColor: color,
            borderRadius: 8,
          }}
        />
      </View>
    </View>
  );
}
