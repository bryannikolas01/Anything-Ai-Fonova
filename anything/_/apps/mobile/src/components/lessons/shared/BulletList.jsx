import { View, Text } from "react-native";

export function BulletList({ items }) {
  if (!items || items.length === 0) return null;
  return (
    <View style={{ marginBottom: 14 }}>
      {items.map((item, i) => (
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
              width: 6,
              height: 6,
              borderRadius: 3,
              backgroundColor: "#6EC6FF",
              marginTop: 7,
              marginRight: 12,
            }}
          />
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 15,
              color: "#3A3A4E",
              lineHeight: 24,
              flex: 1,
            }}
          >
            {item}
          </Text>
        </View>
      ))}
    </View>
  );
}
