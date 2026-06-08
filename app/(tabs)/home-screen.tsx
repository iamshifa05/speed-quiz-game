import { View, Text, Pressable, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useGame } from "@/lib/game-context";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

export default function HomeScreen() {
  const { state, startGame, goToSettings } = useGame();
  const colors = useColors();

  const handlePlayPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    startGame();
  };

  const handleSettingsPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    goToSettings();
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-between">
          {/* Header with Settings */}
          <View className="flex-row justify-between items-center mb-12">
            <Text className="text-3xl font-bold text-foreground">Speed Quiz</Text>
            <Pressable
              onPress={handleSettingsPress}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.6 : 1,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                },
              ]}
              className="p-2"
            >
              <Text className="text-2xl">⚙️</Text>
            </Pressable>
          </View>

          {/* Main Content */}
          <View className="items-center gap-8">
            {/* Logo/Icon */}
            <View className="w-24 h-24 rounded-full bg-primary items-center justify-center">
              <Text className="text-5xl">🎯</Text>
            </View>

            {/* High Score Display */}
            <View className="w-full bg-surface rounded-2xl p-6 border border-border">
              <Text className="text-center text-muted text-sm mb-2">Your Best Score</Text>
              <Text className="text-center text-4xl font-bold text-primary">{state.highScore}</Text>
            </View>

            {/* Difficulty Badge */}
            <View className="bg-primary rounded-full px-4 py-2">
              <Text className="text-background font-semibold capitalize">
                {state.difficulty === "easy" ? "Easy" : state.difficulty === "medium" ? "Medium" : "Hard"}
              </Text>
            </View>

            {/* Play Button */}
            <Pressable
              onPress={handlePlayPress}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.9 : 1,
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                },
              ]}
              className="w-full bg-primary rounded-full py-4 items-center"
            >
              <Text className="text-background text-xl font-bold">Play</Text>
            </Pressable>

            {/* Info Text */}
            <Text className="text-center text-muted text-sm">
              Answer as many questions as you can in 5 seconds each!
            </Text>
          </View>

          {/* Footer */}
          <View className="mt-8 pt-4 border-t border-border">
            <Text className="text-center text-muted text-xs">Speed Quiz v1.0</Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
