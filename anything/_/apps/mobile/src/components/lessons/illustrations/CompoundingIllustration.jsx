import { View, Text } from "react-native";
import { AnimatedBar } from "./AnimatedBar";
import { formatCurrency } from "@/utils/lessons/formatCurrency";

export function CompoundingIllustration({ slide }) {
  return (
    <View style={{ marginBottom: 16 }}>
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
            marginBottom: 14,
          }}
        >
          Compounding Example
        </Text>
        <Text
          style={{
            fontFamily: "Inter_500Medium",
            fontSize: 15,
            color: "#3A3A4E",
            lineHeight: 24,
          }}
        >
          ${slide.params.monthly}/month · {slide.params.years} years ·{" "}
          {slide.params.rate} average annual return
        </Text>

        <View
          style={{
            height: 1,
            backgroundColor: "#E2E8F0",
            marginVertical: 14,
          }}
        />

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 13,
              color: "#8A94A6",
            }}
          >
            Total Contributed
          </Text>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 13,
              color: "#1A1A2E",
            }}
          >
            {formatCurrency(slide.contributed)}
          </Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 13,
              color: "#8A94A6",
            }}
          >
            Growth Portion
          </Text>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 13,
              color: "#2E7BC6",
            }}
          >
            ~{formatCurrency(slide.growthPortion)}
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
              fontSize: 14,
              color: "#1A1A2E",
            }}
          >
            Final Value
          </Text>
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 14,
              color: "#1A1A2E",
            }}
          >
            ~{formatCurrency(slide.finalValue)}
          </Text>
        </View>
      </View>

      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 14,
          padding: 16,
          borderWidth: 1,
          borderColor: "#F0F0F5",
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 11,
            color: "#B0BEC5",
            letterSpacing: 1,
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          Contribution vs Growth
        </Text>
        <AnimatedBar
          value={slide.contributed}
          maxValue={slide.growthPortion}
          color="#D1D5DB"
          label="Contributed"
          valueLabel={formatCurrency(slide.contributed)}
        />
        <AnimatedBar
          value={slide.growthPortion}
          maxValue={slide.growthPortion}
          color="#6EC6FF"
          label="Growth"
          valueLabel={"~" + formatCurrency(slide.growthPortion)}
        />
      </View>
    </View>
  );
}
