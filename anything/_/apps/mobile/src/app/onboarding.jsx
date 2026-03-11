import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { Compass, Map } from "lucide-react-native";
import useAppFonts from "../hooks/useAppFonts";

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const fontsLoaded = useAppFonts();
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);

  if (!fontsLoaded) return null;

  const handleSelect = async (mode) => {
    setSelected(mode);
    setSaving(true);

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ learning_mode: mode }),
      });

      if (!res.ok) {
        throw new Error("Failed to save learning mode");
      }

      router.replace("/(tabs)/lessons");
    } catch (err) {
      console.error("Error saving learning mode:", err);
      Alert.alert("Error", "Could not save your choice. Please try again.");
      setSaving(false);
      setSelected(null);
    }
  };

  return (
    <View
      style={{ flex: 1, backgroundColor: "#FFFFFF", paddingTop: insets.top }}
    >
      <StatusBar style="dark" />

      <View
        style={{ flex: 1, paddingHorizontal: 24, justifyContent: "center" }}
      >
        {/* Title */}
        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 28,
            color: "#1A1A2E",
            textAlign: "center",
            marginBottom: 8,
            letterSpacing: -0.5,
          }}
        >
          How do you want{"\n"}to begin?
        </Text>

        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 15,
            color: "#B0BEC5",
            textAlign: "center",
            marginBottom: 48,
          }}
        >
          Choose your learning style
        </Text>

        {/* Guided Journey Card */}
        <TouchableOpacity
          onPress={() => handleSelect("guided")}
          activeOpacity={0.7}
          disabled={saving}
          style={{
            backgroundColor: selected === "guided" ? "#EBF5FF" : "#F8FAFC",
            borderWidth: 2,
            borderColor: selected === "guided" ? "#6EC6FF" : "#F0F0F5",
            borderRadius: 20,
            padding: 24,
            marginBottom: 16,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              backgroundColor: selected === "guided" ? "#6EC6FF" : "#EBF5FF",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 16,
            }}
          >
            <Compass
              size={28}
              color={selected === "guided" ? "#FFFFFF" : "#6EC6FF"}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 18,
                color: "#1A1A2E",
                marginBottom: 4,
              }}
            >
              Guided Journey
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 14,
                color: "#8A94A6",
                lineHeight: 20,
              }}
            >
              Follow a structured path from basics to advanced
            </Text>
          </View>
        </TouchableOpacity>

        {/* Free Roam Card */}
        <TouchableOpacity
          onPress={() => handleSelect("freeroam")}
          activeOpacity={0.7}
          disabled={saving}
          style={{
            backgroundColor: selected === "freeroam" ? "#EBF5FF" : "#F8FAFC",
            borderWidth: 2,
            borderColor: selected === "freeroam" ? "#6EC6FF" : "#F0F0F5",
            borderRadius: 20,
            padding: 24,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              backgroundColor: selected === "freeroam" ? "#6EC6FF" : "#EBF5FF",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 16,
            }}
          >
            <Map
              size={28}
              color={selected === "freeroam" ? "#FFFFFF" : "#6EC6FF"}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 18,
                color: "#1A1A2E",
                marginBottom: 4,
              }}
            >
              Free Roam
            </Text>
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 14,
                color: "#8A94A6",
                lineHeight: 20,
              }}
            >
              Pick any topic and learn at your own pace
            </Text>
          </View>
        </TouchableOpacity>

        {saving && (
          <ActivityIndicator
            size="small"
            color="#6EC6FF"
            style={{ marginTop: 24 }}
          />
        )}
      </View>
    </View>
  );
}
