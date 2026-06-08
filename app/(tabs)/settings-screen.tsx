import { View, Text, Pressable, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useGame, type Difficulty } from "@/lib/game-context";
import * as Haptics from "expo-haptics";

export default function SettingsScreen() {
  const { state, setDifficulty, toggleSound, goHome } = useGame();

  const handleDifficultyPress = (difficulty: Difficulty) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setDifficulty(difficulty);
  };

  const handleSoundToggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleSound();
  };

  const handleBackPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    goHome();
  };

  const DifficultyButton = ({ level, label }: { level: Difficulty; label: string }) => {
    const isSelected = state.difficulty === level;
    return (
      <Pressable
        onPress={() => handleDifficultyPress(level)}
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.8 : 1,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
        ]}
        className={`flex-1 rounded-xl py-3 items-center border ${
          isSelected ? "bg-primary border-primary" : "bg-surface border-border"
        }`}
      >
        <Text className={`font-semibold ${isSelected ? "text-background" : "text-foreground"}`}>{label}</Text>
      </Pressable>
    );
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-between">
          {/* Header */}
          <View className="mb-8">
            <View className="flex-row items-center gap-3 mb-6">
              <Pressable
                onPress={handleBackPress}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.6 : 1,
                  },
                ]}
              >
                <Text className="text-2xl">←</Text>
              </Pressable>
              <Text className="text-3xl font-bold text-foreground">Settings</Text>
            </View>
          </View>

          {/* Settings Content */}
          <View className="gap-8">
            {/* Difficulty Section */}
            <View>
              <Text className="text-lg font-semibold text-foreground mb-4">Difficulty</Text>
              <View className="gap-3">
                <Text className="text-sm text-muted mb-2">Choose your game difficulty level:</Text>
                <View className="flex-row gap-3">
                  <DifficultyButton level="easy" label="Easy" />
                  <DifficultyButton level="medium" label="Medium" />
                  <DifficultyButton level="hard" label="Hard" />
                </View>
              </View>
            </View>

            {/* Sound Section */}
            <View>
              <Text className="text-lg font-semibold text-foreground mb-4">Sound Effects</Text>
              <Pressable
                onPress={handleSoundToggle}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
                className={`flex-row items-center justify-between p-4 rounded-xl border ${
                  state.soundEnabled ? "bg-primary border-primary" : "bg-surface border-border"
                }`}
              >
                <Text className={`font-medium ${state.soundEnabled ? "text-background" : "text-foreground"}`}>
                  {state.soundEnabled ? "Sound On" : "Sound Off"}
                </Text>
                <Text className="text-2xl">{state.soundEnabled ? "🔊" : "🔇"}</Text>
              </Pressable>
            </View>

            {/* About Section */}
            <View className="bg-surface rounded-xl p-4 border border-border">
              <Text className="text-sm font-semibold text-foreground mb-2">About</Text>
              <Text className="text-xs text-muted mb-2">Speed Quiz v1.0</Text>
              <Text className="text-xs text-muted">
                A fast-paced trivia game where you have 5 seconds to answer each question. Test your knowledge and
                beat your high score!
              </Text>
            </View>
          </View>

          {/* Footer */}
          <View className="mt-8 pt-4 border-t border-border">
            <Text className="text-center text-muted text-xs">Made with ❤️</Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
