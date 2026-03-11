import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import {
  ChevronRight,
  TrendingUp,
  PiggyBank,
  Timer,
} from "lucide-react-native";
import useAppFonts from "../../../hooks/useAppFonts";

const calculators = [
  {
    id: "compound-growth",
    title: "Compound Growth",
    subtitle: "See how your money multiplies over time",
    icon: TrendingUp,
    color: "#6EC6FF",
  },
  {
    id: "roth-ira",
    title: "Roth IRA",
    subtitle: "Plan your tax-free retirement savings",
    icon: PiggyBank,
    color: "#4CAF50",
  },
  {
    id: "start-now-vs-later",
    title: "Start Now vs Start Later",
    subtitle: "The cost of waiting to invest",
    icon: Timer,
    color: "#FF9800",
  },
];

export default function CalculatorsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) return null;

  return (
    <View
      style={{ flex: 1, backgroundColor: "#FFFFFF", paddingTop: insets.top }}
    >
      <StatusBar style="dark" />

      {/* Header */}
      <View
        style={{
          paddingHorizontal: 24,
          paddingVertical: 20,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 28,
            color: "#1A1A2E",
            letterSpacing: -0.5,
          }}
        >
          Calculators
        </Text>
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 14,
            color: "#B0BEC5",
            marginTop: 4,
          }}
        >
          Run the numbers on your financial goals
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
        {calculators.map((calc) => {
          const IconComponent = calc.icon;
          return (
            <TouchableOpacity
              key={calc.id}
              onPress={() =>
                router.push({
                  pathname: "/(tabs)/calculators/[id]",
                  params: { id: calc.id, title: calc.title },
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
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  backgroundColor: `${calc.color}15`,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 16,
                }}
              >
                <IconComponent size={24} color={calc.color} />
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
                  {calc.title}
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 13,
                    color: "#8A94A6",
                  }}
                >
                  {calc.subtitle}
                </Text>
              </View>
              <ChevronRight size={20} color="#B0BEC5" />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
