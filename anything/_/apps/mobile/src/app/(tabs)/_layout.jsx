import { Tabs } from "expo-router";
import { BookOpen, Calculator, Trophy, User } from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth: 1,
          borderTopColor: "#F0F0F5",
          paddingTop: 4,
        },
        tabBarActiveTintColor: "#6EC6FF",
        tabBarInactiveTintColor: "#B0BEC5",
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="lessons"
        options={{
          title: "Lessons",
          tabBarIcon: ({ color, focused }) => (
            <BookOpen color={color} size={focused ? 24 : 22} />
          ),
        }}
      />
      <Tabs.Screen
        name="calculators"
        options={{
          title: "Calculators",
          tabBarIcon: ({ color, focused }) => (
            <Calculator color={color} size={focused ? 24 : 22} />
          ),
        }}
      />
      <Tabs.Screen
        name="challenges"
        options={{
          title: "Challenges",
          tabBarIcon: ({ color, focused }) => (
            <Trophy color={color} size={focused ? 24 : 22} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
            <User color={color} size={focused ? 24 : 22} />
          ),
        }}
      />
    </Tabs>
  );
}
