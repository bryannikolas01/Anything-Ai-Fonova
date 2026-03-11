import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Target, Zap, Award } from "lucide-react-native";
import useAppFonts from "../../hooks/useAppFonts";

const challenges = [
  {
    id: "1",
    title: "7-Day Savings Sprint",
    subtitle: "Save a small amount every day for a week",
    icon: Target,
    color: "#6EC6FF",
    tag: "Beginner",
  },
  {
    id: "2",
    title: "Track Every Dollar",
    subtitle: "Log all your spending for 3 days",
    icon: Zap,
    color: "#FF9800",
    tag: "Awareness",
  },
  {
    id: "3",
    title: "No-Spend Weekend",
    subtitle: "Go an entire weekend without spending",
    icon: Award,
    color: "#4CAF50",
    tag: "Discipline",
  },
];

export default function ChallengesScreen() {
  const insets = useSafeAreaInsets();
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) return null;

  return (
    <View
      style={{ flex: 1, backgroundColor: "#FFFFFF", paddingTop: insets.top }}
    >
      <StatusBar style="dark" />

      {/* Header */}
      <View style={{ paddingHorizontal: 24, paddingVertical: 20 }}>
        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 28,
            color: "#1A1A2E",
            letterSpacing: -0.5,
          }}
        >
          Challenges
        </Text>
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 14,
            color: "#B0BEC5",
            marginTop: 4,
          }}
        >
          Put your knowledge into action
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {challenges.map((challenge) => {
          const IconComponent = challenge.icon;
          return (
            <TouchableOpacity
              key={challenge.id}
              activeOpacity={0.7}
              style={{
                backgroundColor: "#F8FAFC",
                borderRadius: 16,
                padding: 20,
                marginBottom: 12,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    backgroundColor: `${challenge.color}15`,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 14,
                  }}
                >
                  <IconComponent size={24} color={challenge.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontFamily: "Inter_600SemiBold",
                      fontSize: 16,
                      color: "#1A1A2E",
                      marginBottom: 2,
                    }}
                  >
                    {challenge.title}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 13,
                      color: "#8A94A6",
                    }}
                  >
                    {challenge.subtitle}
                  </Text>
                </View>
              </View>

              {/* Tag */}
              <View
                style={{
                  alignSelf: "flex-start",
                  backgroundColor: `${challenge.color}15`,
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 5,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_500Medium",
                    fontSize: 12,
                    color: challenge.color,
                  }}
                >
                  {challenge.tag}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Coming Soon */}
        <View
          style={{
            alignItems: "center",
            paddingTop: 24,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 13,
              color: "#B0BEC5",
            }}
          >
            More challenges coming soon
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
