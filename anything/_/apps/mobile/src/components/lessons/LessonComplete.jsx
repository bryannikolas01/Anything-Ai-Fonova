import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { CheckCircle2, Unlock } from "lucide-react-native";

const MODULE_TITLES = {
  1: "Module 1: Building Wealth From Scratch",
  2: "Module 2: How Wealth Behavior Is Built",
  3: "Module 3: Deploying Capital",
  4: "Module 4: Credit Cards: Tool or Trap?",
  5: "Module 5: Security Before Scale",
};

const MODULE_COMPLETION = {
  1: { endMessage: null },
  2: { endMessage: null },
  3: { endMessage: "Foundation Assessment Unlocked" },
  4: { endMessage: null },
  5: { endMessage: null },
};

export function LessonComplete({
  insets,
  router,
  score,
  totalQuestions,
  quizAnswers,
  moduleId,
}) {
  const hasQuiz = totalQuestions > 0;
  const xpEarned = hasQuiz ? 50 + score * 10 : 50;
  const percentage = hasQuiz ? Math.round((score / totalQuestions) * 100) : 0;
  const moduleTitle = MODULE_TITLES[moduleId] || MODULE_TITLES["1"];
  const completionMeta = MODULE_COMPLETION[moduleId] || {};

  return (
    <View
      style={{ flex: 1, backgroundColor: "#FFFFFF", paddingTop: insets.top }}
    >
      <StatusBar style="dark" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 60,
          paddingBottom: insets.bottom + 24,
          alignItems: "center",
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Completion Icon */}
        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: "#EBF5FF",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
          }}
        >
          <CheckCircle2 size={40} color="#6EC6FF" />
        </View>

        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 24,
            color: "#1A1A2E",
            marginBottom: 8,
            textAlign: "center",
            letterSpacing: -0.3,
          }}
        >
          Lesson Complete.
        </Text>

        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 15,
            color: "#8A94A6",
            textAlign: "center",
            marginBottom: 40,
          }}
        >
          {moduleTitle}
        </Text>

        {/* Results Card */}
        <View
          style={{
            backgroundColor: "#F8FAFC",
            borderRadius: 20,
            padding: 24,
            width: "100%",
            marginBottom: 24,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 2,
          }}
        >
          {/* Quiz Score - only show if has quiz */}
          {hasQuiz && (
            <View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_500Medium",
                    fontSize: 14,
                    color: "#8A94A6",
                  }}
                >
                  Quiz Score
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_700Bold",
                    fontSize: 14,
                    color: "#1A1A2E",
                  }}
                >
                  {score}/{totalQuestions} ({percentage}%)
                </Text>
              </View>

              <View
                style={{
                  height: 1,
                  backgroundColor: "#E2E8F0",
                  marginBottom: 16,
                }}
              />
            </View>
          )}

          {/* XP Earned */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 14,
                color: "#8A94A6",
              }}
            >
              XP Awarded
            </Text>
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 14,
                color: "#6EC6FF",
              }}
            >
              +{xpEarned} XP
            </Text>
          </View>

          <View
            style={{
              height: 1,
              backgroundColor: "#E2E8F0",
              marginBottom: 16,
            }}
          />

          {/* Streak */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 14,
                color: "#8A94A6",
              }}
            >
              Streak
            </Text>
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 14,
                color: "#FF9800",
              }}
            >
              Maintained
            </Text>
          </View>
        </View>

        {/* Question Review - only show if has quiz */}
        {hasQuiz && (
          <View
            style={{
              width: "100%",
              marginBottom: 32,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 14,
                color: "#8A94A6",
                marginBottom: 12,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              Question Review
            </Text>
            <View
              style={{
                flexDirection: "row",
                gap: 8,
              }}
            >
              {quizAnswers.map((ans, i) => (
                <View
                  key={i}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    backgroundColor: ans.correct ? "#E8F5E9" : "#FEF2F2",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 14,
                      color: ans.correct ? "#4CAF50" : "#EF4444",
                    }}
                  >
                    {i + 1}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* End Message (e.g. "Foundation Assessment Unlocked") */}
        {completionMeta.endMessage && (
          <View
            style={{
              backgroundColor: "#EBF5FF",
              borderRadius: 14,
              padding: 18,
              width: "100%",
              marginBottom: 24,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Unlock
              size={18}
              color="#6EC6FF"
              strokeWidth={1.5}
              style={{ marginRight: 10 }}
            />
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 14,
                color: "#1A6DB5",
                letterSpacing: 0.3,
              }}
            >
              {completionMeta.endMessage}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Bottom Button */}
      <View
        style={{
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 16,
          paddingTop: 12,
          borderTopWidth: 1,
          borderTopColor: "#F0F0F5",
          backgroundColor: "#FFFFFF",
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          activeOpacity={0.8}
          style={{
            backgroundColor: "#6EC6FF",
            borderRadius: 16,
            paddingVertical: 16,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 16,
              color: "#FFFFFF",
            }}
          >
            Return to Lessons
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
