import { useState, useRef } from "react";
import { Animated } from "react-native";

export function useLessonEngine(slides, quiz) {
  const [phase, setPhase] = useState("overview");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);

  const fadeAnim = useRef(new Animated.Value(1)).current;

  const animateTransition = (callback) => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      callback();
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    });
  };

  const handleBeginLesson = () => {
    setPhase("slides");
    setCurrentSlide(0);
  };

  const handleNextSlide = () => {
    if (currentSlide < slides.length - 1) {
      animateTransition(() => setCurrentSlide(currentSlide + 1));
    } else {
      // If no quiz, skip directly to complete
      if (!quiz || quiz.length === 0) {
        animateTransition(() => setPhase("complete"));
      } else {
        animateTransition(() => {
          setPhase("quiz");
          setCurrentQuestion(0);
          setSelectedAnswer(null);
          setShowExplanation(false);
        });
      }
    }
  };

  const handlePrevSlide = () => {
    if (currentSlide > 0) {
      animateTransition(() => setCurrentSlide(currentSlide - 1));
    }
  };

  const handleCloseSlides = () => {
    if (currentSlide === 0) {
      setPhase("overview");
    } else {
      handlePrevSlide();
    }
  };

  const handleAnswerSelect = (index) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
  };

  const handleConfirmAnswer = () => {
    if (selectedAnswer === null) return;
    const isCorrect = selectedAnswer === quiz[currentQuestion].correctIndex;
    if (isCorrect) {
      setScore(score + 1);
    }
    setQuizAnswers([
      ...quizAnswers,
      { selected: selectedAnswer, correct: isCorrect },
    ]);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quiz.length - 1) {
      animateTransition(() => {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowExplanation(false);
      });
    } else {
      animateTransition(() => setPhase("complete"));
    }
  };

  return {
    phase,
    currentSlide,
    currentQuestion,
    selectedAnswer,
    showExplanation,
    score,
    quizAnswers,
    fadeAnim,
    slides,
    quiz,
    handleBeginLesson,
    handleNextSlide,
    handlePrevSlide,
    handleCloseSlides,
    handleAnswerSelect,
    handleConfirmAnswer,
    handleNextQuestion,
  };
}
