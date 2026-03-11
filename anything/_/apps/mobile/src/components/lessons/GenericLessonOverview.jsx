import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { ArrowLeft, BookOpen, Clock, BarChart3 } from "lucide-react-native";

export function GenericLessonOverview({ insets, router, title }) {
  const lessonTitle = title || "Lesson";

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
          Lesson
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
          {lessonTitle}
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
              ~5 min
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
              Beginner
            </Text>
          </View>
        </View>

        {/* Content Preview */}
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
              lineHeight: 24,
              marginBottom: 12,
            }}
          >
            Lesson Overview
          </Text>
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
              color: "#8A94A6",
              lineHeight: 22,
            }}
          >
            This lesson will cover core concepts and actionable steps to
            strengthen your financial foundation. Complete the lesson to earn XP
            and advance your rank.
          </Text>
        </View>

        {/* Start Button */}
        <TouchableOpacity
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
