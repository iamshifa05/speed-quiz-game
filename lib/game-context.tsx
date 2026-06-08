import React, { createContext, useContext, useReducer, useCallback, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type Difficulty = "easy" | "medium" | "hard";

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: "math" | "general";
}

export interface GameState {
  screen: "home" | "game" | "gameOver" | "settings";
  difficulty: Difficulty;
  soundEnabled: boolean;
  highScore: number;
  currentScore: number;
  questions: Question[];
  currentQuestionIndex: number;
  selectedAnswer: number | null;
  isAnswered: boolean;
  isCorrect: boolean | null;
}

export interface GameContextType {
  state: GameState;
  startGame: () => void;
  selectAnswer: (answerIndex: number) => void;
  nextQuestion: () => void;
  endGame: () => void;
  goHome: () => void;
  goToSettings: () => void;
  setDifficulty: (difficulty: Difficulty) => void;
  toggleSound: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

type GameAction =
  | { type: "START_GAME" }
  | { type: "SELECT_ANSWER"; payload: number }
  | { type: "NEXT_QUESTION" }
  | { type: "END_GAME" }
  | { type: "GO_HOME" }
  | { type: "GO_TO_SETTINGS" }
  | { type: "SET_DIFFICULTY"; payload: Difficulty }
  | { type: "TOGGLE_SOUND" }
  | { type: "SET_HIGH_SCORE"; payload: number };

// Question database
const QUESTION_DATABASE: Question[] = [
  // Easy Math
  { id: "e1", question: "What is 2 + 3?", options: ["4", "5", "6", "7"], correctAnswer: 1, category: "math" },
  { id: "e2", question: "What is 5 + 2?", options: ["6", "7", "8", "9"], correctAnswer: 1, category: "math" },
  { id: "e3", question: "What is 10 - 3?", options: ["5", "6", "7", "8"], correctAnswer: 2, category: "math" },
  { id: "e4", question: "What is 3 × 2?", options: ["5", "6", "7", "8"], correctAnswer: 1, category: "math" },
  { id: "e5", question: "What is 8 ÷ 2?", options: ["2", "3", "4", "5"], correctAnswer: 2, category: "math" },

  // Medium Math
  { id: "m1", question: "What is 12 + 15?", options: ["25", "26", "27", "28"], correctAnswer: 2, category: "math" },
  { id: "m2", question: "What is 25 - 8?", options: ["16", "17", "18", "19"], correctAnswer: 1, category: "math" },
  { id: "m3", question: "What is 7 × 6?", options: ["40", "41", "42", "43"], correctAnswer: 2, category: "math" },
  { id: "m4", question: "What is 36 ÷ 4?", options: ["7", "8", "9", "10"], correctAnswer: 2, category: "math" },
  { id: "m5", question: "What is 15 + 18?", options: ["32", "33", "34", "35"], correctAnswer: 1, category: "math" },

  // Hard Math
  { id: "h1", question: "What is 45 × 3?", options: ["130", "135", "140", "145"], correctAnswer: 1, category: "math" },
  { id: "h2", question: "What is 144 ÷ 12?", options: ["10", "11", "12", "13"], correctAnswer: 2, category: "math" },
  { id: "h3", question: "What is 99 - 37?", options: ["60", "61", "62", "63"], correctAnswer: 2, category: "math" },
  { id: "h4", question: "What is 8 × 9?", options: ["70", "71", "72", "73"], correctAnswer: 2, category: "math" },
  { id: "h5", question: "What is 256 ÷ 16?", options: ["14", "15", "16", "17"], correctAnswer: 2, category: "math" },

  // Easy General Knowledge
  { id: "g1", question: "What is the capital of France?", options: ["London", "Paris", "Berlin", "Madrid"], correctAnswer: 1, category: "general" },
  { id: "g2", question: "What color is the sky?", options: ["Red", "Green", "Blue", "Yellow"], correctAnswer: 2, category: "general" },
  { id: "g3", question: "How many legs does a dog have?", options: ["2", "3", "4", "5"], correctAnswer: 2, category: "general" },
  { id: "g4", question: "What is the largest planet?", options: ["Earth", "Mars", "Jupiter", "Saturn"], correctAnswer: 2, category: "general" },
  { id: "g5", question: "How many continents are there?", options: ["5", "6", "7", "8"], correctAnswer: 2, category: "general" },

  // Medium General Knowledge
  { id: "gm1", question: "What is the capital of Japan?", options: ["Seoul", "Tokyo", "Bangkok", "Beijing"], correctAnswer: 1, category: "general" },
  { id: "gm2", question: "Who wrote Romeo and Juliet?", options: ["Jane Austen", "Shakespeare", "Dickens", "Tolstoy"], correctAnswer: 1, category: "general" },
  { id: "gm3", question: "What is the smallest country?", options: ["Monaco", "Vatican City", "Liechtenstein", "San Marino"], correctAnswer: 1, category: "general" },
  { id: "gm4", question: "How many strings does a guitar have?", options: ["4", "5", "6", "7"], correctAnswer: 2, category: "general" },
  { id: "gm5", question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correctAnswer: 2, category: "general" },

  // Hard General Knowledge
  { id: "gh1", question: "What is the capital of Mongolia?", options: ["Ulan Bator", "Bishkek", "Dushanbe", "Ashgabat"], correctAnswer: 0, category: "general" },
  { id: "gh2", question: "Who painted the Starry Night?", options: ["Monet", "Van Gogh", "Picasso", "Dali"], correctAnswer: 1, category: "general" },
  { id: "gh3", question: "What is the largest ocean?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correctAnswer: 3, category: "general" },
  { id: "gh4", question: "How many bones does an adult human have?", options: ["186", "206", "226", "246"], correctAnswer: 1, category: "general" },
  { id: "gh5", question: "What year did the Titanic sink?", options: ["1910", "1911", "1912", "1913"], correctAnswer: 2, category: "general" },
];

function getQuestionsByDifficulty(difficulty: Difficulty): Question[] {
  let questions: Question[] = [];

  if (difficulty === "easy") {
    questions = QUESTION_DATABASE.filter((q) => q.id.startsWith("e") || q.id.startsWith("g"));
  } else if (difficulty === "medium") {
    questions = QUESTION_DATABASE.filter((q) => q.id.startsWith("m") || q.id.startsWith("gm"));
  } else {
    questions = QUESTION_DATABASE.filter((q) => q.id.startsWith("h") || q.id.startsWith("gh"));
  }

  // Shuffle and return 10 questions
  return questions.sort(() => Math.random() - 0.5).slice(0, 10);
}

const initialState: GameState = {
  screen: "home",
  difficulty: "easy",
  soundEnabled: true,
  highScore: 0,
  currentScore: 0,
  questions: [],
  currentQuestionIndex: 0,
  selectedAnswer: null,
  isAnswered: false,
  isCorrect: null,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "START_GAME":
      return {
        ...state,
        screen: "game",
        currentScore: 0,
        questions: getQuestionsByDifficulty(state.difficulty),
        currentQuestionIndex: 0,
        selectedAnswer: null,
        isAnswered: false,
        isCorrect: null,
      };

    case "SELECT_ANSWER":
      const correctAnswerIndex = state.questions[state.currentQuestionIndex]?.correctAnswer;
      const isCorrect = action.payload === correctAnswerIndex;
      const scoreIncrease = isCorrect ? 10 : 0;

      return {
        ...state,
        selectedAnswer: action.payload,
        isAnswered: true,
        isCorrect,
        currentScore: state.currentScore + scoreIncrease,
      };

    case "NEXT_QUESTION":
      if (state.currentQuestionIndex < state.questions.length - 1) {
        return {
          ...state,
          currentQuestionIndex: state.currentQuestionIndex + 1,
          selectedAnswer: null,
          isAnswered: false,
          isCorrect: null,
        };
      } else {
        return {
          ...state,
          screen: "gameOver",
          highScore: Math.max(state.highScore, state.currentScore),
        };
      }

    case "END_GAME":
      return {
        ...state,
        screen: "gameOver",
        highScore: Math.max(state.highScore, state.currentScore),
      };

    case "GO_HOME":
      return {
        ...state,
        screen: "home",
        currentScore: 0,
        selectedAnswer: null,
        isAnswered: false,
        isCorrect: null,
      };

    case "GO_TO_SETTINGS":
      return {
        ...state,
        screen: "settings",
      };

    case "SET_DIFFICULTY":
      return {
        ...state,
        difficulty: action.payload,
        screen: "home",
      };

    case "TOGGLE_SOUND":
      return {
        ...state,
        soundEnabled: !state.soundEnabled,
      };

    case "SET_HIGH_SCORE":
      return {
        ...state,
        highScore: action.payload,
      };

    default:
      return state;
  }
}

const HIGH_SCORE_KEY = "speed_quiz_high_score";
const DIFFICULTY_KEY = "speed_quiz_difficulty";
const SOUND_KEY = "speed_quiz_sound";

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Load high score from storage on mount
  useEffect(() => {
    loadHighScore();
  }, []);

  const loadHighScore = async () => {
    try {
      const storedScore = await AsyncStorage.getItem(HIGH_SCORE_KEY);
      if (storedScore) {
        const score = parseInt(storedScore, 10);
        dispatch({ type: "SET_HIGH_SCORE", payload: score });
      }

      const storedDifficulty = await AsyncStorage.getItem(DIFFICULTY_KEY);
      if (storedDifficulty) {
        dispatch({ type: "SET_DIFFICULTY", payload: storedDifficulty as Difficulty });
      }

      const storedSound = await AsyncStorage.getItem(SOUND_KEY);
      if (storedSound === "false") {
        dispatch({ type: "TOGGLE_SOUND" });
      }
    } catch (error) {
      console.error("Failed to load settings:", error);
    }
  };

  const saveHighScore = async (score: number) => {
    try {
      await AsyncStorage.setItem(HIGH_SCORE_KEY, score.toString());
    } catch (error) {
      console.error("Failed to save high score:", error);
    }
  };

  // Save high score whenever it changes
  useEffect(() => {
    if (state.highScore > 0) {
      saveHighScore(state.highScore);
    }
  }, [state.highScore]);

  // Save difficulty whenever it changes
  useEffect(() => {
    AsyncStorage.setItem(DIFFICULTY_KEY, state.difficulty).catch((error) => {
      console.error("Failed to save difficulty:", error);
    });
  }, [state.difficulty]);

  // Save sound setting whenever it changes
  useEffect(() => {
    AsyncStorage.setItem(SOUND_KEY, state.soundEnabled.toString()).catch((error) => {
      console.error("Failed to save sound setting:", error);
    });
  }, [state.soundEnabled]);

  const startGame = useCallback(() => {
    dispatch({ type: "START_GAME" });
  }, []);

  const selectAnswer = useCallback((answerIndex: number) => {
    dispatch({ type: "SELECT_ANSWER", payload: answerIndex });
  }, []);

  const nextQuestion = useCallback(() => {
    dispatch({ type: "NEXT_QUESTION" });
  }, []);

  const endGame = useCallback(() => {
    dispatch({ type: "END_GAME" });
  }, []);

  const goHome = useCallback(() => {
    dispatch({ type: "GO_HOME" });
  }, []);

  const goToSettings = useCallback(() => {
    dispatch({ type: "GO_TO_SETTINGS" });
  }, []);

  const setDifficulty = useCallback((difficulty: Difficulty) => {
    dispatch({ type: "SET_DIFFICULTY", payload: difficulty });
  }, []);

  const toggleSound = useCallback(() => {
    dispatch({ type: "TOGGLE_SOUND" });
  }, []);

  const value: GameContextType = {
    state,
    startGame,
    selectAnswer,
    nextQuestion,
    endGame,
    goHome,
    goToSettings,
    setDifficulty,
    toggleSound,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}
