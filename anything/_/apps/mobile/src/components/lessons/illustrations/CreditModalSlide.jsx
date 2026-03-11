import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Pressable,
  ScrollView,
} from "react-native";
import { Info } from "lucide-react-native";

export function CreditModalSlide({
  bullets,
  modalTitle,
  modalItems,
  modalFooter,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={{ marginBottom: 16 }}>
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
        Your credit score affects
      </Text>

      {bullets.map((item, i) => (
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

      <TouchableOpacity
        onPress={() => setVisible(true)}
        activeOpacity={0.7}
        style={{
          alignSelf: "flex-end",
          marginTop: 12,
          width: 36,
          height: 36,
          borderRadius: 18,
          backgroundColor: "#FFF7ED",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Info size={18} color="#FF9800" strokeWidth={1.8} />
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <Pressable
          onPress={() => setVisible(false)}
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.45)",
            justifyContent: "center",
            alignItems: "center",
            padding: 24,
          }}
        >
          <Pressable
            onPress={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 20,
              padding: 24,
              width: "100%",
              maxHeight: "80%",
            }}
          >
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text
                style={{
                  fontFamily: "Inter_700Bold",
                  fontSize: 18,
                  color: "#1A1A2E",
                  marginBottom: 20,
                  letterSpacing: -0.2,
                }}
              >
                {modalTitle}
              </Text>

              {modalItems.map((item, i) => (
                <View key={i} style={{ marginBottom: 16 }}>
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 14,
                      color: "#1A1A2E",
                      marginBottom: 4,
                    }}
                  >
                    {item.term}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 13,
                      color: "#8A94A6",
                      lineHeight: 20,
                    }}
                  >
                    {item.definition}
                  </Text>
                </View>
              ))}

              {modalFooter && (
                <View
                  style={{
                    borderTopWidth: 1,
                    borderTopColor: "#F0F0F5",
                    paddingTop: 14,
                    marginTop: 4,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_500Medium",
                      fontSize: 12,
                      color: "#B0BEC5",
                      textAlign: "center",
                      lineHeight: 18,
                    }}
                  >
                    {modalFooter}
                  </Text>
                </View>
              )}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
