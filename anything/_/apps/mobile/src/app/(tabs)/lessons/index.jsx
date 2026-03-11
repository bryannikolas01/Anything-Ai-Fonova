import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import {
  Search,
  PlayCircle,
  ChevronRight,
  BookOpen,
  TrendingUp,
  Lock,
  CheckCircle2,
  BarChart3,
  Zap,
  Flame,
  CreditCard,
  Shield,
} from "lucide-react-native";
import useAppFonts from "../../../hooks/useAppFonts";

const lessons = [
  {
    id: "1",
    title: "Building Wealth From Scratch",
    subtitle: "Start your financial journey",
    icon: TrendingUp,
    color: "#6EC6FF",
    completed: true,
    locked: false,
    progress: 1,
  },
  {
    id: "2",
    title: "How Wealth Behavior Is Built",
    subtitle: "Capital drift and automation",
    icon: BookOpen,
    color: "#4CAF50",
    completed: true,
    locked: false,
    progress: 1,
  },
  {
    id: "3",
    title: "Deploying Capital: The S&P 500 Strategy",
    subtitle: "Index funds, compounding, and market data",
    icon: BarChart3,
    color: "#FF9800",
    completed: false,
    locked: false,
    progress: 0.5,
  },
  {
    id: "4",
    title: "Credit Cards: Tool or Trap?",
    subtitle: "APR, minimum payments, and credit strategy",
    icon: CreditCard,
    color: "#E53E3E",
    completed: false,
    locked: false,
    progress: 0,
  },
  {
    id: "5",
    title: "Security Before Scale",
    subtitle: "Emergency funds, stability, and risk insurance",
    icon: Shield,
    color: "#1A6DB5",
    completed: false,
    locked: false,
    progress: 0,
  },
];

const mockStats = {
  level: 3,
  xp: 420,
  streak: 7,
};

export default function LessonsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) return null;

  return (
    <View style={{ flex: 1 }}>
      {/* Subtle background gradient */}
      <LinearGradient
        colors={["#F0F7FF", "#F8FBFF", "#FFFFFF"]}
        locations={[0, 0.35, 0.7]}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      />

      <StatusBar style="dark" />

      {/* Header */}
      <View
        style={{
          paddingHorizontal: 24,
          paddingTop: insets.top + 20,
          paddingBottom: 20,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 30,
              color: "#1A1A2E",
              letterSpacing: -0.6,
            }}
          >
            Lessons
          </Text>
          <TouchableOpacity
            onPress={() => router.push("/(tabs)/lessons/search")}
            activeOpacity={0.7}
            style={{
              width: 42,
              height: 42,
              borderRadius: 21,
              backgroundColor: "rgba(255,255,255,0.85)",
              alignItems: "center",
              justifyContent: "center",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.06,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            <Search size={19} color="#8A94A6" />
          </TouchableOpacity>
        </View>

        {/* Stats Capsule */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            alignSelf: "flex-start",
            backgroundColor: "rgba(255,255,255,0.8)",
            borderRadius: 20,
            paddingHorizontal: 16,
            paddingVertical: 10,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 6,
            elevation: 2,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 13,
                color: "#8A94A6",
              }}
            >
              Lv{" "}
            </Text>
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 13,
                color: "#1A1A2E",
              }}
            >
              {mockStats.level}
            </Text>
          </View>

          <View
            style={{
              width: 1,
              height: 14,
              backgroundColor: "#E2E8F0",
              marginHorizontal: 12,
            }}
          />

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Zap
              size={12}
              color="#6EC6FF"
              strokeWidth={2.5}
              style={{ marginRight: 4 }}
            />
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 13,
                color: "#1A1A2E",
              }}
            >
              {mockStats.xp}
            </Text>
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 13,
                color: "#8A94A6",
                marginLeft: 2,
              }}
            >
              XP
            </Text>
          </View>

          <View
            style={{
              width: 1,
              height: 14,
              backgroundColor: "#E2E8F0",
              marginHorizontal: 12,
            }}
          />

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Flame
              size={12}
              color="#FF9800"
              strokeWidth={2.5}
              style={{ marginRight: 4 }}
            />
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 13,
                color: "#1A1A2E",
              }}
            >
              {mockStats.streak}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 8,
          paddingBottom: insets.bottom + 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Continue Card */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={{
            borderRadius: 22,
            padding: 24,
            marginBottom: 36,
            shadowColor: "#4A9FD9",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.22,
            shadowRadius: 20,
            elevation: 10,
            overflow: "hidden",
          }}
        >
          <LinearGradient
            colors={["#6EC6FF", "#5AB4F0", "#4A9FD9"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            }}
          />

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 12,
                  color: "rgba(255,255,255,0.7)",
                  marginBottom: 6,
                  textTransform: "uppercase",
                  letterSpacing: 1.2,
                }}
              >
                Continue Learning
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_700Bold",
                  fontSize: 18,
                  color: "#FFFFFF",
                  marginBottom: 4,
                  letterSpacing: -0.2,
                }}
              >
                Resume Progress
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 13,
                  color: "rgba(255,255,255,0.65)",
                }}
              >
                Momentum builds advantage.
              </Text>
            </View>
            <View
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: "rgba(255,255,255,0.18)",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PlayCircle size={28} color="#FFFFFF" />
            </View>
          </View>
        </TouchableOpacity>

        {/* Section Title */}
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 13,
            color: "#8A94A6",
            marginBottom: 18,
            textTransform: "uppercase",
            letterSpacing: 0.8,
          }}
        >
          Start Here
        </Text>

        {/* Lesson Cards */}
        {lessons.map((lesson, index) => {
          const IconComponent = lesson.icon;
          const isFirst = index === 0;

          return (
            <TouchableOpacity
              key={lesson.id}
              onPress={() => {
                if (!lesson.locked) {
                  router.push({
                    pathname: "/(tabs)/lessons/[id]",
                    params: { id: lesson.id, title: lesson.title },
                  });
                }
              }}
              activeOpacity={lesson.locked ? 1 : 0.7}
              style={{
                backgroundColor: isFirst ? "#FFFFFF" : "rgba(255,255,255,0.75)",
                borderRadius: 18,
                padding: 20,
                marginBottom: 14,
                opacity: lesson.locked ? 0.55 : 1,
                shadowColor: isFirst ? "#4A9FD9" : "#000",
                shadowOffset: { width: 0, height: isFirst ? 4 : 1 },
                shadowOpacity: isFirst ? 0.1 : 0.04,
                shadowRadius: isFirst ? 12 : 4,
                elevation: isFirst ? 6 : 2,
                borderWidth: isFirst ? 1 : 0,
                borderColor: isFirst ? "rgba(110,198,255,0.12)" : "transparent",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                {/* Icon with depth */}
                <View
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    backgroundColor: `${lesson.color}12`,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 16,
                    shadowColor: lesson.color,
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.15,
                    shadowRadius: 6,
                    elevation: 2,
                  }}
                >
                  <IconComponent
                    size={26}
                    color={lesson.color}
                    strokeWidth={1.8}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 15,
                      color: "#1A1A2E",
                      marginBottom: 3,
                      letterSpacing: -0.15,
                    }}
                  >
                    {lesson.title}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 13,
                      color: "#9CA3AF",
                    }}
                  >
                    {lesson.subtitle}
                  </Text>
                </View>

                {lesson.completed && <CheckCircle2 size={20} color="#4CAF50" />}
                {lesson.locked && <Lock size={18} color="#B0BEC5" />}
                {!lesson.locked && !lesson.completed && (
                  <ChevronRight size={18} color="#C4CDD5" />
                )}
              </View>

              {/* Progress Bar — always visible */}
              <View>
                <View
                  style={{
                    height: 3,
                    backgroundColor: lesson.locked
                      ? "#EDEFF2"
                      : `${lesson.color}15`,
                    borderRadius: 2,
                    overflow: "hidden",
                  }}
                >
                  <View
                    style={{
                      width: lesson.completed
                        ? "100%"
                        : lesson.progress > 0
                          ? `${lesson.progress * 100}%`
                          : "0%",
                      height: "100%",
                      backgroundColor: lesson.color,
                      borderRadius: 2,
                    }}
                  />
                </View>

                {lesson.progress > 0 && !lesson.completed && (
                  <Text
                    style={{
                      fontFamily: "Inter_500Medium",
                      fontSize: 11,
                      color: "#B0BEC5",
                      marginTop: 6,
                    }}
                  >
                    {Math.round(lesson.progress * 100)}% complete
                  </Text>
                )}
              </View>

              {/* Completed Badge */}
              {lesson.completed && (
                <View
                  style={{
                    backgroundColor: "#E8F5E9",
                    borderRadius: 8,
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    alignSelf: "flex-start",
                    marginTop: 10,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 11,
                      color: "#4CAF50",
                    }}
                  >
                    COMPLETED
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
