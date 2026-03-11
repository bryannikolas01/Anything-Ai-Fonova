import { View, Text } from "react-native";
import { Image } from "expo-image";
import { ContentLines } from "../shared/ContentLines";
import { BulletList } from "../shared/BulletList";
import { InsightPanel } from "../shared/InsightPanel";

export function HeroImageSlide({ slide }) {
  return (
    <View>
      {slide.heroImage && (
        <View
          style={{
            borderRadius: 16,
            overflow: "hidden",
            marginBottom: 20,
          }}
        >
          <Image
            source={{ uri: slide.heroImage }}
            style={{
              width: "100%",
              height: 200,
              borderRadius: 16,
            }}
            contentFit="cover"
            transition={200}
          />
        </View>
      )}

      <ContentLines lines={slide.lines} />

      <BulletList items={slide.bullets} />

      {slide.closingLine && (
        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 15,
            color: "#1A1A2E",
            lineHeight: 24,
            marginBottom: 14,
          }}
        >
          {slide.closingLine}
        </Text>
      )}

      <ContentLines lines={slide.closingLines} />

      {slide.quote && (
        <View
          style={{
            backgroundColor: "#F8FAFC",
            borderRadius: 14,
            padding: 20,
            marginTop: 8,
            marginBottom: 14,
            borderLeftWidth: 3,
            borderLeftColor: "#6EC6FF",
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 14,
              color: "#1A1A2E",
              lineHeight: 22,
              fontStyle: "italic",
            }}
          >
            {slide.quote}
          </Text>
        </View>
      )}

      {slide.endLabel && (
        <View
          style={{
            backgroundColor: "#EBF5FF",
            borderRadius: 12,
            padding: 16,
            marginTop: 12,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 14,
              color: "#1A6DB5",
              letterSpacing: 0.3,
            }}
          >
            {slide.endLabel}
          </Text>
        </View>
      )}

      <InsightPanel text={slide.insight} />
    </View>
  );
}
