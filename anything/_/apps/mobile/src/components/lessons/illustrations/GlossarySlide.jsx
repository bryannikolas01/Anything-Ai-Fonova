import { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { HelpCircle, X } from "lucide-react-native";
import { ContentLines } from "../shared/ContentLines";
import { BulletList } from "../shared/BulletList";
import { InsightPanel } from "../shared/InsightPanel";

export function GlossarySlide({ slide }) {
  const [showSheet, setShowSheet] = useState(false);

  return (
    <View>
      <ContentLines lines={slide.lines} />

      <BulletList items={slide.bullets} />

      {/* Glossary trigger button */}
      <View style={{ alignItems: "flex-end", marginBottom: 16 }}>
        <TouchableOpacity
          onPress={() => setShowSheet(true)}
          activeOpacity={0.7}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: "#FFF8E1",
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.08,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <HelpCircle size={22} color="#F9A825" />
        </TouchableOpacity>
      </View>

      <ContentLines lines={slide.closingLines} />

      <InsightPanel text={slide.insight} />

      {/* Expandable bottom sheet overlay */}
      {showSheet && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: -24,
            right: -24,
            bottom: -200,
            backgroundColor: "rgba(0,0,0,0.4)",
            justifyContent: "flex-end",
            zIndex: 100,
          }}
        >
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              paddingHorizontal: 24,
              paddingTop: 20,
              paddingBottom: 40,
              maxHeight: 420,
            }}
          >
            {/* Handle bar */}
            <View
              style={{
                width: 40,
                height: 4,
                borderRadius: 2,
                backgroundColor: "#E2E8F0",
                alignSelf: "center",
                marginBottom: 16,
              }}
            />

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_700Bold",
                  fontSize: 18,
                  color: "#1A1A2E",
                  letterSpacing: -0.2,
                }}
              >
                Definitions
              </Text>
              <TouchableOpacity
                onPress={() => setShowSheet(false)}
                activeOpacity={0.7}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: "#F8FAFC",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X size={16} color="#8A94A6" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {(slide.glossaryItems || []).map((item, i) => (
                <View
                  key={i}
                  style={{
                    backgroundColor: "#F8FAFC",
                    borderRadius: 14,
                    padding: 18,
                    marginBottom: 12,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 15,
                      color: "#1A1A2E",
                      marginBottom: 6,
                    }}
                  >
                    {item.term}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 14,
                      color: "#8A94A6",
                      lineHeight: 22,
                    }}
                  >
                    {item.definition}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      )}
    </View>
  );
}
