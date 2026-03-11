import { View, Text } from "react-native";

export function PaymentBreakdownIllustration({ mathExample }) {
  const interestPortion = 55;
  const principalPortion = 20;
  const totalBar = interestPortion + principalPortion;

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
          Minimum Payment Breakdown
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
            Balance
          </Text>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 13,
              color: "#1A1A2E",
            }}
          >
            {mathExample.balance}
          </Text>
        </View>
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
            APR
          </Text>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 13,
              color: "#1A1A2E",
            }}
          >
            {mathExample.apr}
          </Text>
        </View>
        <View
          style={{ height: 1, backgroundColor: "#E2E8F0", marginVertical: 8 }}
        />
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 14,
              color: "#1A1A2E",
            }}
          >
            Minimum Payment
          </Text>
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 14,
              color: "#1A1A2E",
            }}
          >
            {mathExample.minimumPayment}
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
          Where Your $75 Goes
        </Text>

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
                color: "#E53E3E",
              }}
            >
              Interest
            </Text>
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 13,
                color: "#E53E3E",
              }}
            >
              ~$55
            </Text>
          </View>
          <View
            style={{
              height: 28,
              backgroundColor: "#FEF2F2",
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            <View
              style={{
                width: `${(interestPortion / totalBar) * 100}%`,
                height: "100%",
                backgroundColor: "#E53E3E",
                borderRadius: 8,
              }}
            />
          </View>
        </View>

        <View>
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
                color: "#4CAF50",
              }}
            >
              Principal
            </Text>
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 13,
                color: "#4CAF50",
              }}
            >
              ~$20
            </Text>
          </View>
          <View
            style={{
              height: 28,
              backgroundColor: "#E8F5E9",
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            <View
              style={{
                width: `${(principalPortion / totalBar) * 100}%`,
                height: "100%",
                backgroundColor: "#4CAF50",
                borderRadius: 8,
              }}
            />
          </View>
        </View>
      </View>
    </View>
  );
}
