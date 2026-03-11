import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { ChevronRight } from "lucide-react-native";

export function LessonQuiz({
  insets,
  quiz,
  currentQuestion,
  selectedAnswer,
  showExplanation,
  onAnswerSelect,
  onConfirmAnswer,
  onNextQuestion,
  fadeAnim,
}) {
  const question = quiz[currentQuestion];
  const progress = (currentQuestion + 1) / quiz.length;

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
        }}
      >
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: "#EBF5FF",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 16,
              color: "#6EC6FF",
            }}
          >
            Q{currentQuestion + 1}
          </Text>
        </View>

        {/* Progress bar */}
        <View
          style={{
            flex: 1,
            marginHorizontal: 16,
            height: 4,
            backgroundColor: "#F0F0F5",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <View
            style={{
              width: `${progress * 100}%`,
              height: "100%",
              backgroundColor: "#6EC6FF",
              borderRadius: 2,
            }}
          />
        </View>

        <Text
          style={{
            fontFamily: "Inter_500Medium",
            fontSize: 13,
            color: "#B0BEC5",
          }}
        >
          {currentQuestion + 1}/{quiz.length}
        </Text>
      </View>

      {/* Question Content */}
      <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 16,
            paddingBottom: insets.bottom + 100,
          }}
          showsVerticalScrollIndicator={false}
        >
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 17,
              color: "#1A1A2E",
              lineHeight: 26,
              marginBottom: 24,
            }}
          >
            {question.question}
          </Text>

          {/* Answer Options */}
          {question.options.map((option, i) => {
            const isSelected = selectedAnswer === i;
            const isCorrect = i === question.correctIndex;
            const showCorrectHighlight = showExplanation && isCorrect;
            const showWrongHighlight =
              showExplanation && isSelected && !isCorrect;

            let bgColor = "#F8FAFC";
            let borderColor = "#F0F0F5";
            let textColor = "#1A1A2E";

            if (isSelected && !showExplanation) {
              bgColor = "#EBF5FF";
              borderColor = "#6EC6FF";
            }
            if (showCorrectHighlight) {
              bgColor = "#E8F5E9";
              borderColor = "#4CAF50";
              textColor = "#2E7D32";
            }
            if (showWrongHighlight) {
              bgColor = "#FEF2F2";
              borderColor = "#EF4444";
              textColor = "#DC2626";
            }

            return (
              <TouchableOpacity
                key={i}
                onPress={() => onAnswerSelect(i)}
                activeOpacity={showExplanation ? 1 : 0.7}
                style={{
                  backgroundColor: bgColor,
                  borderWidth: 2,
                  borderColor: borderColor,
                  borderRadius: 14,
                  padding: 16,
                  marginBottom: 10,
                  flexDirection: "row",
                  alignItems: "flex-start",
                }}
              >
                <View
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                    borderWidth: 2,
                    borderColor:
                      isSelected && !showExplanation
                        ? "#6EC6FF"
                        : showCorrectHighlight
                          ? "#4CAF50"
                          : showWrongHighlight
                            ? "#EF4444"
                            : "#D1D5DB",
                    backgroundColor:
                      isSelected && !showExplanation
                        ? "#6EC6FF"
                        : showCorrectHighlight
                          ? "#4CAF50"
                          : showWrongHighlight
                            ? "#EF4444"
                            : "transparent",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 12,
                    marginTop: 1,
                  }}
                >
                  {(isSelected || showCorrectHighlight) && (
                    <View
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: "#FFFFFF",
                      }}
                    />
                  )}
                </View>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 14,
                    color: textColor,
                    lineHeight: 22,
                    flex: 1,
                  }}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}

          {/* Explanation */}
          {showExplanation && (
            <View
              style={{
                backgroundColor: "#F8FAFC",
                borderRadius: 14,
                padding: 18,
                marginTop: 8,
                borderLeftWidth: 4,
                borderLeftColor: "#6EC6FF",
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 13,
                  color: "#6EC6FF",
                  marginBottom: 8,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                Explanation
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 14,
                  color: "#3A3A4E",
                  lineHeight: 22,
                }}
              >
                {question.explanation}
              </Text>
            </View>
          )}
        </ScrollView>
      </Animated.View>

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
        {!showExplanation ? (
          <TouchableOpacity
            onPress={onConfirmAnswer}
            activeOpacity={0.8}
            disabled={selectedAnswer === null}
            style={{
              backgroundColor: selectedAnswer !== null ? "#6EC6FF" : "#D1D5DB",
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
              Confirm Answer
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={onNextQuestion}
            activeOpacity={0.8}
            style={{
              backgroundColor: "#6EC6FF",
              borderRadius: 16,
              paddingVertical: 16,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 16,
                color: "#FFFFFF",
                marginRight: 8,
              }}
            >
              {currentQuestion === quiz.length - 1
                ? "View Results"
                : "Next Question"}
            </Text>
            <ChevronRight size={18} color="#FFFFFF" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
