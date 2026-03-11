import { View, Text } from "react-native";
import { AnimatedBar } from "./AnimatedBar";

export function MarketDataIllustration({ tickers, barComparison, footnote }) {
  const maxBarValue =
    barComparison && barComparison.length > 0
      ? Math.max(...barComparison.map((b) => b.value))
      : 0;

  return (
    <View style={{ marginBottom: 16 }}>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 16,
        }}
      >
        {tickers.map((t, i) => {
          const isPositive = t.change.startsWith("+");
          return (
            <View
              key={i}
              style={{
                backgroundColor: "#F8FAFC",
                borderRadius: 12,
                padding: 14,
                width: "48%",
                flexGrow: 1,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_700Bold",
                  fontSize: 14,
                  color: "#1A1A2E",
                  marginBottom: 4,
                }}
              >
                {t.symbol}
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 13,
                  color: isPositive ? "#4CAF50" : "#EF4444",
                }}
              >
                {t.change}
              </Text>
            </View>
          );
        })}
      </View>

      {barComparison && barComparison.length > 0 && (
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
            5-Year Return Comparison
          </Text>
          {barComparison.map((bar, i) => (
            <AnimatedBar
              key={i}
              value={bar.value}
              maxValue={maxBarValue}
              color={bar.color}
              label={bar.label}
              valueLabel={"+" + bar.value.toFixed(2) + "%"}
            />
          ))}
        </View>
      )}

      {footnote && (
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 11,
            color: "#B0BEC5",
            textAlign: "center",
            lineHeight: 16,
            fontStyle: "italic",
          }}
        >
          {footnote}
        </Text>
      )}
    </View>
  );
}
