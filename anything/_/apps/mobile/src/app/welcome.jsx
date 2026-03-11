import { View, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Image } from "expo-image";
import { useAuth } from "@/utils/auth/useAuth";
import useAppFonts from "../hooks/useAppFonts";

const LOGO_URL =
  "https://raw.createusercontent.com/fffdee5a-cfcf-4e45-890a-46af92ce6990/";

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const { signIn, signUp } = useAuth();
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) return null;

  return (
    <View
      style={{ flex: 1, backgroundColor: "#FFFFFF", paddingTop: insets.top }}
    >
      <StatusBar style="dark" />

      {/* Top section with logo and tagline */}
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 40,
        }}
      >
        {/* Logo with soft background */}
        <View
          style={{
            width: 140,
            height: 140,
            borderRadius: 36,
            backgroundColor: "#F0F7FF",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 28,
          }}
        >
          <Image
            source={{ uri: LOGO_URL }}
            style={{
              width: 110,
              height: 110,
            }}
            contentFit="contain"
            transition={200}
          />
        </View>

        {/* App name */}
        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 36,
            color: "#1A1A2E",
            marginBottom: 12,
            letterSpacing: -0.5,
          }}
        >
          Quantiva
        </Text>

        {/* Tagline */}
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 16,
            color: "#B0BEC5",
            textAlign: "center",
            lineHeight: 24,
          }}
        >
          Master your money.{"\n"}One lesson at a time.
        </Text>
      </View>

      {/* Bottom section with buttons */}
      <View
        style={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 24 }}
      >
        {/* Continue with Google */}
        <TouchableOpacity
          onPress={() => signUp()}
          activeOpacity={0.8}
          style={{
            backgroundColor: "#FFFFFF",
            borderWidth: 1.5,
            borderColor: "#E2E8F0",
            borderRadius: 16,
            paddingVertical: 16,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 12,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 16,
              color: "#1A1A2E",
            }}
          >
            Continue with Google
          </Text>
        </TouchableOpacity>

        {/* Continue with Email */}
        <TouchableOpacity
          onPress={() => signUp()}
          activeOpacity={0.8}
          style={{
            backgroundColor: "#6EC6FF",
            borderRadius: 16,
            paddingVertical: 16,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 16,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 16,
              color: "#FFFFFF",
            }}
          >
            Continue with Email
          </Text>
        </TouchableOpacity>

        {/* Already have an account */}
        <TouchableOpacity
          onPress={() => signIn()}
          activeOpacity={0.7}
          style={{ alignItems: "center", paddingVertical: 8 }}
        >
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
              color: "#B0BEC5",
            }}
          >
            Already have an account?{" "}
            <Text style={{ color: "#6EC6FF", fontFamily: "Inter_600SemiBold" }}>
              Sign in
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
