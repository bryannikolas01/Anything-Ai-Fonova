import { View, Text } from "react-native";
import { ComparisonBar } from "./ComparisonBar";
import { formatCurrency } from "@/utils/lessons/formatCurrency";

export function ComparisonSlide({ slide, isVisible }) {
  return (
    <View>
      {/* Section Label */}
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
        Scenario Analysis
      </Text>

      {/* Scenario A */}
      <View
        style={{
          backgroundColor: "#F8FAFC",
          borderRadius: 14,
          padding: 16,
          marginBottom: 12,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 14,
            color: "#1A1A2E",
            marginBottom: 4,
          }}
        >
          {slide.scenarioA.label}
        </Text>
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 12,
            color: "#8A94A6",
            marginBottom: 12,
          }}
        >
          {slide.scenarioA.detail}
        </Text>

        <View style={{ marginBottom: 4 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 4,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 12,
                color: "#8A94A6",
              }}
            >
              Contributed
            </Text>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 12,
                color: "#1A1A2E",
              }}
            >
              {formatCurrency(slide.scenarioA.contributed)}
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 4,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 12,
                color: "#8A94A6",
              }}
            >
              Growth
            </Text>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 12,
                color: "#2E7BC6",
              }}
            >
              {formatCurrency(slide.scenarioA.growth)}
            </Text>
          </View>
          <View
            style={{
              height: 1,
              backgroundColor: "#E2E8F0",
              marginVertical: 6,
            }}
          />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 13,
                color: "#1A1A2E",
              }}
            >
              Final Value
            </Text>
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 13,
                color: "#1A1A2E",
              }}
            >
              {formatCurrency(slide.scenarioA.finalValue)}
            </Text>
          </View>
        </View>
      </View>

      {/* Scenario B */}
      <View
        style={{
          backgroundColor: "#F8FAFC",
          borderRadius: 14,
          padding: 16,
          marginBottom: 16,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 14,
            color: "#1A1A2E",
            marginBottom: 4,
          }}
        >
          {slide.scenarioB.label}
        </Text>
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 12,
            color: "#8A94A6",
            marginBottom: 12,
          }}
        >
          {slide.scenarioB.detail}
        </Text>

        <View style={{ marginBottom: 4 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 4,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 12,
                color: "#8A94A6",
              }}
            >
              Contributed
            </Text>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 12,
                color: "#1A1A2E",
              }}
            >
              {formatCurrency(slide.scenarioB.contributed)}
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 4,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 12,
                color: "#8A94A6",
              }}
            >
              Growth
            </Text>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 12,
                color: "#2E7BC6",
              }}
            >
              {formatCurrency(slide.scenarioB.growth)}
            </Text>
          </View>
          <View
            style={{
              height: 1,
              backgroundColor: "#E2E8F0",
              marginVertical: 6,
            }}
          />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 13,
                color: "#1A1A2E",
              }}
            >
              Final Value
            </Text>
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 13,
                color: "#1A1A2E",
              }}
            >
              {formatCurrency(slide.scenarioB.finalValue)}
            </Text>
          </View>
        </View>
      </View>

      {/* Bar Comparison */}
      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 14,
          padding: 16,
          borderWidth: 1,
          borderColor: "#F0F0F5",
          marginBottom: 12,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 11,
            color: "#B0BEC5",
            marginBottom: 12,
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          Final Value Comparison
        </Text>
        <ComparisonBar
          value={slide.scenarioA.finalValue}
          maxValue={slide.scenarioA.finalValue}
          color={slide.scenarioA.barColor}
          label={slide.scenarioA.label}
          isVisible={isVisible}
        />
        <ComparisonBar
          value={slide.scenarioB.finalValue}
          maxValue={slide.scenarioA.finalValue}
          color={slide.scenarioB.barColor}
          label={slide.scenarioB.label}
          isVisible={isVisible}
        />
      </View>

      {/* Insight Panel (changed from yellow to blue) */}
      <View
        style={{
          backgroundColor: "#EBF5FF",
          borderRadius: 12,
          padding: 14,
          borderLeftWidth: 3,
          borderLeftColor: "#6EC6FF",
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_500Medium",
            fontSize: 13,
            color: "#1A1A2E",
            lineHeight: 20,
          }}
        >
          {slide.insight}
        </Text>
      </View>
    </View>
  );
}
