import { View, Text } from "react-native";
import { InsightPanel } from "../shared/InsightPanel";

export function FrameworkSlide({ slide }) {
  return (
    <View>
      {slide.framework.map((item, i) => {
        const FrameworkIcon = item.icon;
        return (
          <View
            key={i}
            style={{
              backgroundColor: "#F8FAFC",
              borderRadius: 12,
              padding: 14,
              marginBottom: 10,
              borderLeftWidth: 3,
              borderLeftColor: "#6EC6FF",
              flexDirection: "row",
              alignItems: "flex-start",
            }}
          >
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                backgroundColor: "#EBF5FF",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <FrameworkIcon size={16} color="#6EC6FF" strokeWidth={2} />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 14,
                  color: "#1A1A2E",
                  marginBottom: 3,
                }}
              >
                {item.title}
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 13,
                  color: "#8A94A6",
                  lineHeight: 20,
                }}
              >
                {item.description}
              </Text>
            </View>
          </View>
        );
      })}
      <InsightPanel text={slide.insight} />
    </View>
  );
}
