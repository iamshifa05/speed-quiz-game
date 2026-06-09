import { View, Text, Pressable, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useGame } from "@/lib/game-context";
import { useColors } from "@/hooks/use-colors";
import { useEffect, useState } from "react";
import * as Haptics from "expo-haptics";
import { AdMobBanner } from "expo-ads-admob";
import { TEST_BANNER_AD_UNIT_ID } from "@/hooks/use-admob-ads";

export default function GameScreen() {
  const { state, selectAnswer, nextQuestion, endGame } = useGame();
  const colors = useColors();
  const [timeLeft, setTimeLeft] = useState(5);

  const currentQuestion = state.questions[state.currentQuestionIndex];

  // Timer logic
  useEffect(() => {
    setTimeLeft(5);
  }, [state.currentQuestionIndex]);

  useEffect(() => {
    if (state.isAnswered) {
      // Wait 1 second after answer before moving to next question
      const timer = setTimeout(() => {
        nextQuestion();
      }, 1000);
      return () => clearTimeout(timer);
    }

    if (timeLeft <= 0) {
      // Time's up, move to next question
      nextQuestion();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 0.1);
    }, 100);

    return () => clearInterval(timer);
  }, [timeLeft, state.isAnswered, nextQuestion]);

  const handleAnswerPress = (answerIndex: number) => {
    if (!state.isAnswered) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      selectAnswer(answerIndex);
    }
  };

  const timerColor = timeLeft < 2 ? "#EF4444" : "#0a7ea4";
  const displayTime = Math.max(0, Math.ceil(timeLeft));

  if (!currentQuestion) {
    return (
      <ScreenContainer className="p-6 justify-center items-center">
        <Text className="text-xl font-semibold text-foreground">Loading...</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-between">
          {/* Header */}
          <View className="flex-row justify-between items-center mb-6">
            <View>
              <Text className="text-muted text-sm">Score</Text>
              <Text className="text-2xl font-bold text-foreground">{state.currentScore}</Text>
            </View>
            <View className="items-center">
              <Text className="text-muted text-sm mb-1">Time</Text>
              <Text style={{ color: timerColor }} className="text-4xl font-bold">
                {displayTime}s
              </Text>
            </View>
            <View className="items-end">
              <Text className="text-muted text-sm">Question</Text>
              <Text className="text-2xl font-bold text-foreground">
                {state.currentQuestionIndex + 1}/{state.questions.length}
              </Text>
            </View>
          </View>

          {/* Question */}
          <View className="bg-surface rounded-2xl p-6 mb-8 border border-border">
            <Text className="text-lg font-semibold text-foreground text-center">{currentQuestion.question}</Text>
          </View>

          {/* Answer Options */}
          <View className="gap-3 mb-8">
            {currentQuestion.options.map((option, index) => {
              const isSelected = state.selectedAnswer === index;
              const isCorrect = index === currentQuestion.correctAnswer;
              const showCorrect = state.isAnswered && isCorrect;
              const showIncorrect = state.isAnswered && isSelected && !isCorrect;

              let backgroundColor = "bg-surface";
              if (showCorrect) {
                backgroundColor = "bg-success";
              } else if (showIncorrect) {
                backgroundColor = "bg-error";
              } else if (isSelected && !state.isAnswered) {
                backgroundColor = "bg-primary";
              }

              let textColor = "text-foreground";
              if (showCorrect || showIncorrect) {
                textColor = "text-background";
              } else if (isSelected && !state.isAnswered) {
                textColor = "text-background";
              }

              return (
                <Pressable
                  key={index}
                  onPress={() => handleAnswerPress(index)}
                  disabled={state.isAnswered}
                  style={({ pressed }) => [
                    {
                      opacity: pressed && !state.isAnswered ? 0.8 : 1,
                      transform: [{ scale: pressed && !state.isAnswered ? 0.98 : 1 }],
                    },
                  ]}
                  className={`${backgroundColor} rounded-xl p-4 border border-border`}
                >
                  <View className="flex-row items-center gap-3">
                    <View className="w-8 h-8 rounded-full bg-background/20 items-center justify-center">
                      <Text className={`font-bold ${textColor}`}>{String.fromCharCode(65 + index)}</Text>
                    </View>
                    <Text className={`flex-1 font-medium ${textColor}`}>{option}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>

          {/* Feedback */}
          {state.isAnswered && (
            <View className="items-center">
              <Text className={`text-lg font-semibold ${state.isCorrect ? "text-success" : "text-error"}`}>
                {state.isCorrect ? "✓ Correct!" : "✗ Incorrect"}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
      
      {/* Banner Ad */}
      <View className="mt-2">
        <AdMobBanner
          bannerSize="smartBannerPortrait"
          adUnitID={TEST_BANNER_AD_UNIT_ID}
          servePersonalizedAds={true}
          onDidFailToReceiveAdWithError={(error) => console.log("Banner ad error:", error)}
        />
      </View>
    </ScreenContainer>
  );
}
