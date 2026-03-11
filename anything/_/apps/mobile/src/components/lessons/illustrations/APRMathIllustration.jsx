import { View, Text } from "react-native";
import { ArrowRight } from "lucide-react-native";

export function APRMathIllustration({ mathExample, flowSteps }) {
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
          Interest Calculation
        </Text>
        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 20,
            color: "#1A1A2E",
            marginBottom: 4,
          }}
        >
          ${mathExample.balance.toLocaleString()} balance
        </Text>
        <Text
          style={{
            fontFamily: "Inter_500Medium",
            fontSize: 14,
            color: "#8A94A6",
            marginBottom: 16,
          }}
        >
          {mathExample.apr}% APR {"≈"} {mathExample.monthlyRate} per month
        </Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 6,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 13,
              color: "#8A94A6",
            }}
          >
            Month 1
          </Text>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 13,
              color: "#1A1A2E",
            }}
          >
            {mathExample.month1Start} {"→"} {mathExample.month1End}
          </Text>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 13,
              color: "#8A94A6",
            }}
          >
            Month 2
          </Text>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 13,
              color: "#E53E3E",
            }}
          >
            {mathExample.month2Note}
          </Text>
        </View>
      </View>

      {flowSteps && flowSteps.length > 0 && (
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 14,
            padding: 16,
            borderWidth: 1,
            borderColor: "#F0F0F5",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {flowSteps.map((step, i) => {
            const isLast = i === flowSteps.length - 1;
            return (
              <View
                key={i}
                style={{ flexDirection: "row", alignItems: "center" }}
              >
                <View
                  style={{
                    backgroundColor: i % 2 === 0 ? "#FEF2F2" : "#FFF7ED",
                    borderRadius: 8,
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 11,
                      color: i % 2 === 0 ? "#E53E3E" : "#FF9800",
                    }}
                  >
                    {step}
                  </Text>
                </View>
                {!isLast && (
                  <ArrowRight
                    size={14}
                    color="#D1D5DB"
                    style={{ marginHorizontal: 6 }}
                  />
                )}
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}
