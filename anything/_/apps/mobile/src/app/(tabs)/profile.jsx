import { useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useAuth } from "@/utils/auth/useAuth";
import useUser from "@/utils/auth/useUser";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  User,
  Mail,
  Compass,
  Map,
  LogOut,
  ChevronRight,
  X,
  Award,
  TrendingUp,
  Zap,
  Target,
} from "lucide-react-native";
import useAppFonts from "../../hooks/useAppFonts";

// Mock stats - will be replaced with real data from backend
const mockStats = {
  level: 3,
  rank: "Beginner",
  xp: 420,
  streak: 7,
};

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { signOut } = useAuth();
  const { data: user, loading: userLoading } = useUser();
  const queryClient = useQueryClient();
  const fontsLoaded = useAppFonts();
  const [modalVisible, setModalVisible] = useState(false);

  // Fetch profile with learning mode
  const { data: profileData, isLoading: profileLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const res = await fetch("/api/profile");
      if (!res.ok) throw new Error("Failed to fetch profile");
      const data = await res.json();
      return data.user;
    },
    enabled: !!user,
  });

  // Update learning mode mutation
  const updateModeMutation = useMutation({
    mutationFn: async (newMode) => {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ learning_mode: newMode }),
      });
      if (!res.ok) throw new Error("Failed to update learning mode");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      setModalVisible(false);
    },
    onError: () => {
      Alert.alert("Error", "Could not update learning mode. Please try again.");
    },
  });

  const handleSignOut = useCallback(() => {
    signOut();
  }, [signOut]);

  if (!fontsLoaded) return null;

  const isLoading = userLoading || profileLoading;
  const profile = profileData || user;
  const learningMode = profileData?.learning_mode;

  const learningModeLabel =
    learningMode === "guided"
      ? "Guided Journey"
      : learningMode === "freeroam"
        ? "Free Roam"
        : "Not set";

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
          Profile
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
        {isLoading ? (
          <View style={{ paddingTop: 60, alignItems: "center" }}>
            <ActivityIndicator size="large" color="#6EC6FF" />
          </View>
        ) : (
          <>
            {/* User Avatar & Info */}
            <View
              style={{ alignItems: "center", marginBottom: 32, marginTop: 12 }}
            >
              <View
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 40,
                  backgroundColor: "#EBF5FF",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 16,
                }}
              >
                <User size={36} color="#6EC6FF" />
              </View>
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 20,
                  color: "#1A1A2E",
                  marginBottom: 4,
                }}
              >
                {profile?.name || "Quantiva User"}
              </Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Mail size={14} color="#B0BEC5" />
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 14,
                    color: "#8A94A6",
                    marginLeft: 6,
                  }}
                >
                  {profile?.email || "No email"}
                </Text>
              </View>
            </View>

            {/* Stats Section */}
            <View
              style={{
                backgroundColor: "#F8FAFC",
                borderRadius: 20,
                padding: 20,
                marginBottom: 24,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 8,
                elevation: 2,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 16,
                  color: "#1A1A2E",
                  marginBottom: 16,
                }}
              >
                Your Stats
              </Text>

              {/* Stats Grid */}
              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                {/* Rank */}
                <View
                  style={{
                    flex: 1,
                    minWidth: "45%",
                    backgroundColor: "#FFFFFF",
                    borderRadius: 14,
                    padding: 16,
                  }}
                >
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: "#FFF4E6",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 8,
                    }}
                  >
                    <Award size={18} color="#FF9800" />
                  </View>
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 12,
                      color: "#8A94A6",
                      marginBottom: 2,
                    }}
                  >
                    Rank
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_700Bold",
                      fontSize: 18,
                      color: "#1A1A2E",
                    }}
                  >
                    {mockStats.rank}
                  </Text>
                </View>

                {/* Level */}
                <View
                  style={{
                    flex: 1,
                    minWidth: "45%",
                    backgroundColor: "#FFFFFF",
                    borderRadius: 14,
                    padding: 16,
                  }}
                >
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: "#EBF5FF",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 8,
                    }}
                  >
                    <TrendingUp size={18} color="#6EC6FF" />
                  </View>
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 12,
                      color: "#8A94A6",
                      marginBottom: 2,
                    }}
                  >
                    Level
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_700Bold",
                      fontSize: 18,
                      color: "#1A1A2E",
                    }}
                  >
                    {mockStats.level}
                  </Text>
                </View>

                {/* Total XP */}
                <View
                  style={{
                    flex: 1,
                    minWidth: "45%",
                    backgroundColor: "#FFFFFF",
                    borderRadius: 14,
                    padding: 16,
                  }}
                >
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: "#F3E5F5",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 8,
                    }}
                  >
                    <Zap size={18} color="#9C27B0" />
                  </View>
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 12,
                      color: "#8A94A6",
                      marginBottom: 2,
                    }}
                  >
                    Total XP
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_700Bold",
                      fontSize: 18,
                      color: "#1A1A2E",
                    }}
                  >
                    {mockStats.xp}
                  </Text>
                </View>

                {/* Current Streak */}
                <View
                  style={{
                    flex: 1,
                    minWidth: "45%",
                    backgroundColor: "#FFFFFF",
                    borderRadius: 14,
                    padding: 16,
                  }}
                >
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: "#FFF3E0",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 8,
                    }}
                  >
                    <Target size={18} color="#FF9800" />
                  </View>
                  <Text
                    style={{
                      fontFamily: "Inter_400Regular",
                      fontSize: 12,
                      color: "#8A94A6",
                      marginBottom: 2,
                    }}
                  >
                    Streak
                  </Text>
                  <Text
                    style={{
                      fontFamily: "Inter_700Bold",
                      fontSize: 18,
                      color: "#1A1A2E",
                    }}
                  >
                    {mockStats.streak} 🔥
                  </Text>
                </View>
              </View>
            </View>

            {/* Learning Mode Card */}
            <View
              style={{
                backgroundColor: "#F8FAFC",
                borderRadius: 16,
                padding: 20,
                marginBottom: 12,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 13,
                  color: "#B0BEC5",
                  marginBottom: 8,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                Learning Mode
              </Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: "#EBF5FF",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 12,
                  }}
                >
                  {learningMode === "guided" ? (
                    <Compass size={20} color="#6EC6FF" />
                  ) : (
                    <Map size={20} color="#6EC6FF" />
                  )}
                </View>
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 16,
                    color: "#1A1A2E",
                    flex: 1,
                  }}
                >
                  {learningModeLabel}
                </Text>
              </View>
            </View>

            {/* Switch Learning Mode - Outline Style */}
            <TouchableOpacity
              onPress={() => setModalVisible(true)}
              activeOpacity={0.7}
              style={{
                backgroundColor: "transparent",
                borderWidth: 2,
                borderColor: "#6EC6FF",
                borderRadius: 16,
                padding: 18,
                marginBottom: 12,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 15,
                  color: "#6EC6FF",
                  flex: 1,
                  textAlign: "center",
                }}
              >
                Switch Learning Mode
              </Text>
              <ChevronRight size={18} color="#6EC6FF" />
            </TouchableOpacity>

            {/* Log Out */}
            <TouchableOpacity
              onPress={handleSignOut}
              activeOpacity={0.7}
              style={{
                backgroundColor: "#FEF2F2",
                borderRadius: 16,
                padding: 20,
                marginTop: 20,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LogOut size={18} color="#EF4444" />
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 15,
                  color: "#EF4444",
                  marginLeft: 10,
                }}
              >
                Log Out
              </Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>

      {/* Switch Mode Modal - Clean formatting */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.4)",
            justifyContent: "flex-end",
          }}
        >
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              paddingHorizontal: 24,
              paddingTop: 20,
              paddingBottom: insets.bottom + 24,
            }}
          >
            {/* Modal header */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 8,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_700Bold",
                  fontSize: 20,
                  color: "#1A1A2E",
                }}
              >
                Switch Learning Mode
              </Text>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                activeOpacity={0.7}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: "#F8FAFC",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X size={18} color="#8A94A6" />
              </TouchableOpacity>
            </View>

            <Text
              style={{
                fontFamily: "Inter_400Regular",
                fontSize: 14,
                color: "#8A94A6",
                marginBottom: 24,
              }}
            >
              Choose your preferred learning path
            </Text>

            {/* Guided option */}
            <TouchableOpacity
              onPress={() => updateModeMutation.mutate("guided")}
              disabled={updateModeMutation.isPending}
              activeOpacity={0.7}
              style={{
                backgroundColor:
                  learningMode === "guided" ? "#EBF5FF" : "#F8FAFC",
                borderWidth: 2,
                borderColor: learningMode === "guided" ? "#6EC6FF" : "#F0F0F5",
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
                  borderRadius: 14,
                  backgroundColor:
                    learningMode === "guided" ? "#6EC6FF" : "#EBF5FF",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 14,
                }}
              >
                <Compass
                  size={22}
                  color={learningMode === "guided" ? "#FFFFFF" : "#6EC6FF"}
                />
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
                  Guided Journey
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 13,
                    color: "#8A94A6",
                  }}
                >
                  Structured learning path
                </Text>
              </View>
            </TouchableOpacity>

            {/* Free Roam option */}
            <TouchableOpacity
              onPress={() => updateModeMutation.mutate("freeroam")}
              disabled={updateModeMutation.isPending}
              activeOpacity={0.7}
              style={{
                backgroundColor:
                  learningMode === "freeroam" ? "#EBF5FF" : "#F8FAFC",
                borderWidth: 2,
                borderColor:
                  learningMode === "freeroam" ? "#6EC6FF" : "#F0F0F5",
                borderRadius: 16,
                padding: 20,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  backgroundColor:
                    learningMode === "freeroam" ? "#6EC6FF" : "#EBF5FF",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 14,
                }}
              >
                <Map
                  size={22}
                  color={learningMode === "freeroam" ? "#FFFFFF" : "#6EC6FF"}
                />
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
                  Free Roam
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 13,
                    color: "#8A94A6",
                  }}
                >
                  Learn at your own pace
                </Text>
              </View>
            </TouchableOpacity>

            {updateModeMutation.isPending && (
              <ActivityIndicator
                size="small"
                color="#6EC6FF"
                style={{ marginTop: 16 }}
              />
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}
