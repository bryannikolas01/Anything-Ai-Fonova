import { View, Text } from "react-native";
import { ContentLines } from "../shared/ContentLines";
import { InsightPanel } from "../shared/InsightPanel";

export function StabilityStackIllustration({ slide }) {
  const levels = slide.levels || [];

  return (
    <View>
      <View
        style={{
          marginBottom: 20,
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        {levels.map((item, i) => {
          const isTop = i === 0;
          const isBottom = i === levels.length - 1;

          return (
            <View
              key={i}
              style={{
                backgroundColor: item.color,
                paddingVertical: 20,
                paddingHorizontal: 20,
                borderTopLeftRadius: isTop ? 16 : 0,
                borderTopRightRadius: isTop ? 16 : 0,
                borderBottomLeftRadius: isBottom ? 16 : 0,
                borderBottomRightRadius: isBottom ? 16 : 0,
                borderBottomWidth: isBottom ? 0 : 1,
                borderBottomColor: "rgba(255,255,255,0.15)",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 4,
                }}
              >
                <View
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    backgroundColor: "rgba(255,255,255,0.2)",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 12,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_700Bold",
                      fontSize: 13,
                      color: "#FFFFFF",
                    }}
                  >
                    {item.level}
                  </Text>
                </View>
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 15,
                    color: "#FFFFFF",
                    flex: 1,
                  }}
                >
                  {item.label}
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 13,
                  color: "rgba(255,255,255,0.8)",
                  marginLeft: 40,
                  lineHeight: 20,
                }}
              >
                {item.purpose}
              </Text>
            </View>
          );
        })}
      </View>

      <ContentLines lines={slide.closingLines} />

      <InsightPanel text={slide.insight} />
    </View>
  );
}
