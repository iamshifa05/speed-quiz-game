import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const HIGH_SCORE_KEY = "speed_quiz_high_score";

export function useHighScore() {
  const [highScore, setHighScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Load high score from storage on mount
  useEffect(() => {
    loadHighScore();
  }, []);

  const loadHighScore = async () => {
    try {
      const stored = await AsyncStorage.getItem(HIGH_SCORE_KEY);
      if (stored) {
        setHighScore(parseInt(stored, 10));
      }
    } catch (error) {
      console.error("Failed to load high score:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveHighScore = async (score: number) => {
    try {
      await AsyncStorage.setItem(HIGH_SCORE_KEY, score.toString());
      setHighScore(score);
    } catch (error) {
      console.error("Failed to save high score:", error);
    }
  };

  return { highScore, saveHighScore, isLoading };
}
