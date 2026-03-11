import { View, Text } from "react-native";
import { AlertTriangle as AlertTriangleIcon } from "lucide-react-native";

export function SelfCheckIllustration({ checkItems }) {
  return (
    <View
      style={{
        backgroundColor: "#FEF2F2",
        borderRadius: 14,
        padding: 20,
        marginBottom: 16,
      }}
    >
      <Text
        style={{
          fontFamily: "Inter_600SemiBold",
          fontSize: 11,
          color: "#E53E3E",
          letterSpacing: 1,
          textTransform: "uppercase",
          marginBottom: 14,
        }}
      >
        If you...
      </Text>
      {checkItems.map((item, i) => (
        <View
          key={i}
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <AlertTriangleIcon
            size={14}
            color="#E53E3E"
            style={{ marginRight: 10 }}
          />
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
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
  );
}
