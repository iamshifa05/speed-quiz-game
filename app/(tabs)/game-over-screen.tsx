import { View, Text, Pressable, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useGame } from "@/lib/game-context";
import * as Haptics from "expo-haptics";
import { showInterstitialAd } from "@/hooks/use-admob-ads";

export default function GameOverScreen() {
  const { state, startGame, goHome } = useGame();

  const isNewHighScore = state.currentScore === state.highScore && state.currentScore > 0;
  const correctAnswers = Math.floor(state.currentScore / 10);

  const handlePlayAgainPress = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    // Show interstitial ad 50% of the time
    if (Math.random() > 0.5) {
      await showInterstitialAd();
    }
    
    startGame();
  };

  const handleHomePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    goHome();
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-between">
          {/* Header */}
          <View className="items-center mb-8">
            <Text className="text-4xl font-bold text-foreground">Game Over</Text>
          </View>

          {/* Main Content */}
          <View className="items-center gap-6">
            {/* New High Score Banner */}
            {isNewHighScore && (
              <View className="w-full bg-success rounded-2xl p-4 border border-success">
                <Text className="text-center text-background font-bold text-lg">🎉 New High Score! 🎉</Text>
              </View>
            )}

            {/* Final Score */}
            <View className="bg-surface rounded-2xl p-8 border border-border w-full items-center">
              <Text className="text-muted text-sm mb-2">Your Score</Text>
              <Text className="text-6xl font-bold text-primary">{state.currentScore}</Text>
            </View>

            {/* Stats */}
            <View className="w-full gap-4">
              <View className="bg-surface rounded-xl p-4 border border-border flex-row justify-between">
                <Text className="text-foreground font-medium">Correct Answers</Text>
                <Text className="text-foreground font-bold text-lg">{correctAnswers}/{state.questions.length}</Text>
              </View>

              <View className="bg-surface rounded-xl p-4 border border-border flex-row justify-between">
                <Text className="text-foreground font-medium">Accuracy</Text>
                <Text className="text-foreground font-bold text-lg">
                  {state.questions.length > 0 ? Math.round((correctAnswers / state.questions.length) * 100) : 0}%
                </Text>
              </View>

              <View className="bg-surface rounded-xl p-4 border border-border flex-row justify-between">
                <Text className="text-foreground font-medium">Best Score</Text>
                <Text className="text-foreground font-bold text-lg">{state.highScore}</Text>
              </View>
            </View>
          </View>

          {/* Buttons */}
          <View className="gap-3 mt-8">
            <Pressable
              onPress={handlePlayAgainPress}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.9 : 1,
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                },
              ]}
              className="w-full bg-primary rounded-full py-4 items-center"
            >
              <Text className="text-background text-lg font-bold">Play Again</Text>
            </Pressable>

            <Pressable
              onPress={handleHomePress}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
              className="w-full bg-surface rounded-full py-4 items-center border border-border"
            >
              <Text className="text-foreground text-lg font-bold">Home</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
