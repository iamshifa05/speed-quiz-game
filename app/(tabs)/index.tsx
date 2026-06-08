import { useGame } from "@/lib/game-context";
import HomeScreen from "./home-screen";
import GameScreen from "./game-screen";
import GameOverScreen from "./game-over-screen";
import SettingsScreen from "./settings-screen";

/**
 * Main App Router - Renders the appropriate screen based on game state
 */
export default function MainApp() {
  const { state } = useGame();

  switch (state.screen) {
    case "home":
      return <HomeScreen />;
    case "game":
      return <GameScreen />;
    case "gameOver":
      return <GameOverScreen />;
    case "settings":
      return <SettingsScreen />;
    default:
      return <HomeScreen />;
  }
}
