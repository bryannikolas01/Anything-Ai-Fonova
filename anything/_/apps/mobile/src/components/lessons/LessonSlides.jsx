import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft, ChevronRight, X } from "lucide-react-native";
import { SlideRenderer } from "./slideTypes/SlideRenderer";

export function LessonSlides({
  insets,
  slides,
  currentSlide,
  onPrevSlide,
  onNextSlide,
  onClose,
  fadeAnim,
  lastSlideLabel,
}) {
  const slide = slides[currentSlide];
  const progress = (currentSlide + 1) / slides.length;
  const SlideIcon = slide.icon;
  const lastButtonText = lastSlideLabel || "Start Quiz";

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
        <TouchableOpacity
          onPress={onClose}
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
          {currentSlide === 0 ? (
            <X size={20} color="#1A1A2E" />
          ) : (
            <ChevronLeft size={20} color="#1A1A2E" />
          )}
        </TouchableOpacity>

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
          {currentSlide + 1}/{slides.length}
        </Text>
      </View>

      {/* Slide Content */}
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
          {/* Icon Header */}
          {SlideIcon && (
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: "#EBF5FF",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
              }}
            >
              <SlideIcon size={22} color="#6EC6FF" strokeWidth={1.5} />
            </View>
          )}

          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 22,
              color: "#1A1A2E",
              marginBottom: 20,
              letterSpacing: -0.3,
            }}
          >
            {slide.title}
          </Text>

          <SlideRenderer slide={slide} isVisible={true} />
        </ScrollView>
      </Animated.View>

      {/* Bottom Navigation */}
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
          onPress={onNextSlide}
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
            {currentSlide === slides.length - 1 ? lastButtonText : "Continue"}
          </Text>
          <ChevronRight size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
