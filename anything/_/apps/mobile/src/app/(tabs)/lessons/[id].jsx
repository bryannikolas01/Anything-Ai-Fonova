import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import useAppFonts from "../../../hooks/useAppFonts";
import { useLessonEngine } from "@/hooks/useLessonEngine";
import { MODULE_1_SLIDES } from "@/data/lessons/module1Slides";
import { MODULE_1_QUIZ } from "@/data/lessons/module1Quiz";
import { MODULE_2_SLIDES } from "@/data/lessons/module2Slides";
import { MODULE_2_QUIZ } from "@/data/lessons/module2Quiz";
import { MODULE_3_SLIDES } from "@/data/lessons/module3Slides";
import { MODULE_4_SLIDES } from "@/data/lessons/module4Slides";
import { MODULE_4_QUIZ } from "@/data/lessons/module4Quiz";
import { MODULE_5_SLIDES } from "@/data/lessons/module5Slides";
import { LessonOverview } from "@/components/lessons/LessonOverview";
import { LessonSlides } from "@/components/lessons/LessonSlides";
import { LessonQuiz } from "@/components/lessons/LessonQuiz";
import { LessonComplete } from "@/components/lessons/LessonComplete";
import { GenericLessonOverview } from "@/components/lessons/GenericLessonOverview";

const MODULE_DATA = {
  1: { slides: MODULE_1_SLIDES, quiz: MODULE_1_QUIZ },
  2: { slides: MODULE_2_SLIDES, quiz: MODULE_2_QUIZ },
  3: { slides: MODULE_3_SLIDES, quiz: [] },
  4: { slides: MODULE_4_SLIDES, quiz: MODULE_4_QUIZ },
  5: { slides: MODULE_5_SLIDES, quiz: [] },
};

export default function LessonDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id, title } = useLocalSearchParams();
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) return null;

  const moduleData = MODULE_DATA[id];

  if (moduleData) {
    return (
      <ModuleLesson
        insets={insets}
        router={router}
        moduleId={id}
        slides={moduleData.slides}
        quiz={moduleData.quiz}
      />
    );
  }

  return (
    <GenericLessonOverview insets={insets} router={router} title={title} />
  );
}

function ModuleLesson({ insets, router, moduleId, slides, quiz }) {
  const {
    phase,
    currentSlide,
    currentQuestion,
    selectedAnswer,
    showExplanation,
    score,
    quizAnswers,
    fadeAnim,
    handleBeginLesson,
    handleNextSlide,
    handlePrevSlide,
    handleCloseSlides,
    handleAnswerSelect,
    handleConfirmAnswer,
    handleNextQuestion,
  } = useLessonEngine(slides, quiz);

  const hasQuiz = quiz && quiz.length > 0;

  if (phase === "overview") {
    return (
      <LessonOverview
        insets={insets}
        router={router}
        onBeginLesson={handleBeginLesson}
        moduleId={moduleId}
      />
    );
  }

  if (phase === "slides") {
    return (
      <LessonSlides
        insets={insets}
        slides={slides}
        currentSlide={currentSlide}
        onPrevSlide={handlePrevSlide}
        onNextSlide={handleNextSlide}
        onClose={handleCloseSlides}
        fadeAnim={fadeAnim}
        lastSlideLabel={hasQuiz ? "Start Quiz" : "Complete Module"}
      />
    );
  }

  if (phase === "quiz" && hasQuiz) {
    return (
      <LessonQuiz
        insets={insets}
        quiz={quiz}
        currentQuestion={currentQuestion}
        selectedAnswer={selectedAnswer}
        showExplanation={showExplanation}
        onAnswerSelect={handleAnswerSelect}
        onConfirmAnswer={handleConfirmAnswer}
        onNextQuestion={handleNextQuestion}
        fadeAnim={fadeAnim}
      />
    );
  }

  if (phase === "complete") {
    return (
      <LessonComplete
        insets={insets}
        router={router}
        score={score}
        totalQuestions={quiz.length}
        quizAnswers={quizAnswers}
        moduleId={moduleId}
      />
    );
  }

  return null;
}
