import { View, Text } from "react-native";
import { Circle } from "lucide-react-native";

export function DotGridIllustration({ companies }) {
  const dots = Array.from({ length: 100 });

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
          500 Companies
        </Text>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            width: 150,
            alignSelf: "center",
            marginBottom: 16,
          }}
        >
          {dots.map((_, i) => (
            <View
              key={i}
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: "#6EC6FF",
                margin: 2.5,
                opacity: 0.5 + (i % 5) * 0.1,
              }}
            />
          ))}
        </View>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 8,
            justifyContent: "center",
          }}
        >
          {companies.map((name, i) => (
            <View
              key={i}
              style={{
                backgroundColor: "#EBF5FF",
                borderRadius: 8,
                paddingHorizontal: 10,
                paddingVertical: 5,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 12,
                  color: "#1A6DB5",
                }}
              >
                {name}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View
        style={{
          backgroundColor: "#F8FAFC",
          borderRadius: 14,
          padding: 20,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View style={{ flex: 1, alignItems: "center" }}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: "#D1D5DB",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 8,
            }}
          >
            <Circle size={16} color="#9CA3AF" strokeWidth={2} />
          </View>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 12,
              color: "#8A94A6",
            }}
          >
            1 Stock
          </Text>
        </View>

        <Text
          style={{
            fontFamily: "Inter_500Medium",
            fontSize: 12,
            color: "#D1D5DB",
            marginHorizontal: 12,
          }}
        >
          vs
        </Text>

        <View style={{ flex: 1, alignItems: "center" }}>
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              width: 40,
              height: 40,
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <View
                key={i}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: "#6EC6FF",
                  margin: 1.5,
                }}
              />
            ))}
          </View>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 12,
              color: "#6EC6FF",
            }}
          >
            Index Fund
          </Text>
        </View>
      </View>
    </View>
  );
}
