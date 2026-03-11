import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  Search as SearchIcon,
  BookOpen,
  TrendingUp,
  Users,
} from "lucide-react-native";
import KeyboardAvoidingAnimatedView from "@/components/KeyboardAvoidingAnimatedView";
import useAppFonts from "../../../hooks/useAppFonts";

const allLessons = [
  {
    id: "1",
    title: "Building Wealth From Scratch",
    subtitle: "Start your financial journey",
    icon: TrendingUp,
    color: "#6EC6FF",
  },
  {
    id: "2",
    title: "How Money Actually Grows",
    subtitle: "Understand compound returns",
    icon: BookOpen,
    color: "#4CAF50",
  },
  {
    id: "3",
    title: "Why Some People Get Ahead",
    subtitle: "Habits of wealth builders",
    icon: Users,
    color: "#FF9800",
  },
];

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const fontsLoaded = useAppFonts();
  const [query, setQuery] = useState("");

  if (!fontsLoaded) return null;

  const lowered = query.toLowerCase();
  const filtered =
    query.length > 0
      ? allLessons.filter(
          (l) =>
            l.title.toLowerCase().includes(lowered) ||
            l.subtitle.toLowerCase().includes(lowered),
        )
      : allLessons;

  return (
    <KeyboardAvoidingAnimatedView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
    >
      <View style={{ flex: 1, paddingTop: insets.top }}>
        <StatusBar style="dark" />

        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            paddingVertical: 12,
            gap: 12,
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.7}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: "#F8FAFC",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ArrowLeft size={20} color="#1A1A2E" />
          </TouchableOpacity>

          <View
            style={{
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#F8FAFC",
              borderRadius: 14,
              paddingHorizontal: 14,
              height: 44,
            }}
          >
            <SearchIcon size={18} color="#B0BEC5" />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search lessons..."
              placeholderTextColor="#B0BEC5"
              autoFocus
              style={{
                flex: 1,
                fontFamily: "Inter_400Regular",
                fontSize: 15,
                color: "#1A1A2E",
                marginLeft: 10,
              }}
            />
          </View>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 8,
            paddingBottom: insets.bottom + 20,
          }}
          showsVerticalScrollIndicator={false}
        >
          {filtered.map((lesson) => {
            const IconComponent = lesson.icon;
            return (
              <TouchableOpacity
                key={lesson.id}
                onPress={() =>
                  router.push({
                    pathname: "/(tabs)/lessons/[id]",
                    params: { id: lesson.id, title: lesson.title },
                  })
                }
                activeOpacity={0.7}
                style={{
                  backgroundColor: "#F8FAFC",
                  borderRadius: 16,
                  padding: 20,
                  marginBottom: 12,
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: `${lesson.color}15`,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 14,
                  }}
                >
                  <IconComponent size={22} color={lesson.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 15,
                      color: "#1A1A2E",
                      marginBottom: 2,
                    }}
                  >
                    {lesson.title}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 13,
                      color: "#8A94A6",
                    }}
                  >
                    {lesson.subtitle}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}

          {filtered.length === 0 && (
            <View style={{ alignItems: "center", paddingTop: 60 }}>
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 16,
                  color: "#B0BEC5",
                }}
              >
                No lessons found
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </KeyboardAvoidingAnimatedView>
  );
}
