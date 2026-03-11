import { View, Text } from "react-native";

export function ToolOrTrapIllustration({ badUse, goodUse, example }) {
  return (
    <View style={{ marginBottom: 16 }}>
      <View style={{ flexDirection: "row", gap: 10, marginBottom: 12 }}>
        <View
          style={{
            flex: 1,
            backgroundColor: "#FEF2F2",
            borderRadius: 14,
            padding: 16,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 12,
              color: "#E53E3E",
              marginBottom: 12,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            Trap
          </Text>
          {badUse.map((item, i) => (
            <View
              key={i}
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 8,
              }}
            >
              <View
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: 3,
                  backgroundColor: "#E53E3E",
                  marginTop: 7,
                  marginRight: 8,
                }}
              />
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 13,
                  color: "#3A3A4E",
                  flex: 1,
                  lineHeight: 20,
                }}
              >
                {item}
              </Text>
            </View>
          ))}
        </View>

        <View
          style={{
            flex: 1,
            backgroundColor: "#E8F5E9",
            borderRadius: 14,
            padding: 16,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 12,
              color: "#4CAF50",
              marginBottom: 12,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            Tool
          </Text>
          {goodUse.map((item, i) => (
            <View
              key={i}
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 8,
              }}
            >
              <View
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: 3,
                  backgroundColor: "#4CAF50",
                  marginTop: 7,
                  marginRight: 8,
                }}
              />
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 13,
                  color: "#3A3A4E",
                  flex: 1,
                  lineHeight: 20,
                }}
              >
                {item}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {example && (
        <View
          style={{
            backgroundColor: "#F8FAFC",
            borderRadius: 14,
            padding: 20,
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
            }}
          >
            Rewards Example
          </Text>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 14,
              color: "#1A1A2E",
              marginBottom: 4,
            }}
          >
            {example.card}
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 13,
              color: "#8A94A6",
              marginBottom: 12,
            }}
          >
            {example.rate} cashback on {example.category}
          </Text>
          <View
            style={{ height: 1, backgroundColor: "#E2E8F0", marginBottom: 12 }}
          />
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
                fontSize: 13,
                color: "#8A94A6",
              }}
            >
              Monthly spend
            </Text>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 13,
                color: "#1A1A2E",
              }}
            >
              {example.monthlySpend}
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
                fontSize: 13,
                color: "#8A94A6",
              }}
            >
              Monthly return
            </Text>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 13,
                color: "#4CAF50",
              }}
            >
              {example.monthlyReturn}
            </Text>
          </View>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 13,
                color: "#1A1A2E",
              }}
            >
              Annual return
            </Text>
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 13,
                color: "#4CAF50",
              }}
            >
              {example.annualReturn}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
