import { Text } from "react-native";

export function ContentLines({ lines }) {
  if (!lines || lines.length === 0) return null;
  return lines.map((line, i) => (
    <Text
      key={i}
      style={{
        fontFamily: "Inter_400Regular",
        fontSize: 15,
        color: "#3A3A4E",
        lineHeight: 24,
        marginBottom: 14,
      }}
    >
      {line}
    </Text>
  ));
}
