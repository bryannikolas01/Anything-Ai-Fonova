import { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/utils/auth/useAuth";

export default function Index() {
  const { isReady, isAuthenticated, auth } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isReady) return;

    if (!isAuthenticated) {
      router.replace("/welcome");
    } else {
      // Check if user has completed onboarding (has learning_mode set)
      // We'll check via API, but for now route to tabs
      // The profile tab or lessons tab will handle the onboarding check
      checkOnboarding();
    }
  }, [isReady, isAuthenticated]);

  const checkOnboarding = async () => {
    try {
      const res = await fetch("/api/profile");
      if (res.ok) {
        const data = await res.json();
        const hasLearningMode = data.user?.learning_mode;
        if (hasLearningMode) {
          router.replace("/(tabs)/lessons");
        } else {
          router.replace("/onboarding");
        }
      } else {
        router.replace("/(tabs)/lessons");
      }
    } catch (err) {
      console.error("Error checking onboarding:", err);
      router.replace("/(tabs)/lessons");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
      }}
    >
      <ActivityIndicator size="large" color="#6EC6FF" />
    </View>
  );
}
