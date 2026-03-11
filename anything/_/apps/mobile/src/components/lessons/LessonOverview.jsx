import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { ArrowLeft, BookOpen, Clock, BarChart3 } from "lucide-react-native";

const MODULE_META = {
  1: {
    label: "Module 1",
    title: "Building Wealth From Scratch",
    time: "~10 min",
    level: "Beginner → Intermediate",
    description:
      "Net worth fundamentals, the four levers of wealth (Earn, Retain, Multiply, Protect), time leverage, asset bias, and how lifestyle inflation destroys financial progress. Includes two comparative scenarios with real numbers.",
    structure: [
      "10 slides covering core concepts",
      "2 comparative math scenarios with visuals",
      "5-question scenario-based quiz",
      "XP awarded upon completion",
    ],
  },
  2: {
    label: "Module 2",
    title: "How Wealth Behavior Is Built",
    time: "~8 min",
    level: "Intermediate",
    description:
      "Capital drift, behavioral psychology of spending, the instant reward trap, why willpower fails, and how to engineer automated surplus systems. Includes one comparative scenario and visual breakdowns.",
    structure: [
      "7 slides on behavioral wealth principles",
      "1 comparative math scenario with visuals",
      "5-question scenario-based quiz",
      "XP awarded upon completion",
    ],
  },
  3: {
    label: "Module 3",
    title: "Deploying Capital: The S&P 500 Strategy",
    time: "~12 min",
    level: "Beginner → Intermediate",
    description:
      "Index fund fundamentals, compounding mechanics, dollar-cost averaging, market corrections, practical application steps, and real 5-year market data. No quiz — content and visuals only.",
    structure: [
      "9 slides on capital deployment principles",
      "Compounding math with visual breakdown",
      "5-year market data with comparisons",
      "Practical application examples",
      "XP awarded upon completion",
    ],
  },
  4: {
    label: "Module 4",
    title: "Credit Cards: Tool or Trap?",
    time: "~10 min",
    level: "Beginner",
    description:
      "How credit cards actually work, APR compounding, minimum payment traps, strategic rewards usage, credit score impact, utilization rules, and when not to use credit. Includes two math visuals with real numbers.",
    structure: [
      "9 slides on credit card mechanics and strategy",
      "2 math visuals with compounding and payment breakdowns",
      "Interactive credit impact modal",
      "No quiz — content and visuals only",
      "XP awarded upon completion",
    ],
  },
  5: {
    label: "Module 5",
    title: "Security Before Scale",
    time: "~8 min",
    level: "Beginner → Intermediate",
    description:
      "Why financial stability must precede growth. Emergency fund frameworks, the cost of reactive decisions, where to store reserves, and how stability compounds confidence. Includes visuals and an interactive glossary.",
    structure: [
      "8 slides on stability and risk management",
      "3-level emergency fund framework",
      "Interactive glossary for savings vehicles",
      "No quiz — content and visuals only",
      "XP awarded upon completion",
    ],
  },
};

export function LessonOverview({ insets, router, onBeginLesson, moduleId }) {
  const id = moduleId || "1";
  const meta = MODULE_META[id] || MODULE_META["1"];

  return (
    <View
      style={{ flex: 1, backgroundColor: "#FFFFFF", paddingTop: insets.top }}
    >
      <StatusBar style="dark" />

      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 20,
          paddingVertical: 16,
          borderBottomWidth: 1,
          borderBottomColor: "#F0F0F5",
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
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 16,
            color: "#1A1A2E",
            marginLeft: 12,
          }}
        >
          {meta.label}
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 20,
          paddingBottom: insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Lesson Icon */}
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            backgroundColor: "#EBF5FF",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
          }}
        >
          <BookOpen size={36} color="#6EC6FF" />
        </View>

        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 24,
            color: "#1A1A2E",
            marginBottom: 12,
            letterSpacing: -0.3,
          }}
        >
          {meta.title}
        </Text>

        {/* Meta info */}
        <View style={{ flexDirection: "row", marginBottom: 32, gap: 20 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Clock size={14} color="#B0BEC5" />
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 13,
                color: "#B0BEC5",
                marginLeft: 6,
              }}
            >
              {meta.time}
            </Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <BarChart3 size={14} color="#B0BEC5" />
            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 13,
                color: "#B0BEC5",
                marginLeft: 6,
              }}
            >
              {meta.level}
            </Text>
          </View>
        </View>

        {/* Content Preview */}
        <View
          style={{
            backgroundColor: "#F8FAFC",
            borderRadius: 16,
            padding: 24,
            marginBottom: 16,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 15,
              color: "#1A1A2E",
              lineHeight: 24,
              marginBottom: 12,
            }}
          >
            What You Will Learn
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
              color: "#8A94A6",
              lineHeight: 22,
            }}
          >
            {meta.description}
          </Text>
        </View>

        {/* Module structure */}
        <View
          style={{
            backgroundColor: "#F8FAFC",
            borderRadius: 16,
            padding: 24,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 15,
              color: "#1A1A2E",
              marginBottom: 16,
            }}
          >
            Module Structure
          </Text>
          {meta.structure.map((item, i) => (
            <View
              key={i}
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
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
                  fontSize: 14,
                  color: "#8A94A6",
                  lineHeight: 22,
                  flex: 1,
                }}
              >
                {item}
              </Text>
            </View>
          ))}
        </View>

        {/* Start Button */}
        <TouchableOpacity
          onPress={onBeginLesson}
          activeOpacity={0.8}
          style={{
            backgroundColor: "#6EC6FF",
            borderRadius: 16,
            paddingVertical: 16,
            alignItems: "center",
            marginTop: 32,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 16,
              color: "#FFFFFF",
            }}
          >
            Begin Lesson
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
