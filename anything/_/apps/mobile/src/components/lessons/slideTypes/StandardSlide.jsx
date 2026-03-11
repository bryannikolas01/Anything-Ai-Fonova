import { View, Text } from "react-native";
import { TimeLeverageIllustration } from "../illustrations/TimeLeverageIllustration";
import { ContentLines } from "../shared/ContentLines";
import { BulletList } from "../shared/BulletList";
import { InsightPanel } from "../shared/InsightPanel";

export function StandardSlide({ slide }) {
  return (
    <View>
      {slide.illustration && <TimeLeverageIllustration />}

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
