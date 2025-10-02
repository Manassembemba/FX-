
import React, { useState, useCallback } from 'react';
import { GameState, Level, DroughtData } from './types';
import { LEVELS } from './constants';
import { loadDroughtData } from './services/nasaDataService';
import LevelSelectionScreen from './components/LevelSelectionScreen';
import MissionView from './components/MissionView';
import QuizView from './components/QuizView';
import ScoreView from './components/ScoreView';
import LanguageSelector from './components/LanguageSelector';
import { useTranslation } from './hooks/useTranslation';
import LearningView from './components/LearningView';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.LEVEL_SELECTION);
  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [currentMissionIndex, setCurrentMissionIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [totalQuestions, setTotalQuestions] = useState<number>(0);
  const [droughtData, setDroughtData] = useState<DroughtData | null>(null);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const { t } = useTranslation();

  const selectLevel = useCallback((levelId: string) => {
    const level = LEVELS.find(l => l.id === levelId);
    if (level) {
      setCurrentLevel(level);
      setCurrentMissionIndex(0);
      setScore(0);
      setTotalQuestions(0);

      if (levelId === 'drought') {
        setIsLoadingData(true);
        setDroughtData(null);
        loadDroughtData().then(data => {
          setDroughtData(data);
          setIsLoadingData(false);
          setGameState(GameState.MISSION_BRIEFING);
        }).catch(error => {
          console.error("Failed to load drought data:", error);
          setIsLoadingData(false);
          // Optionally, show an error state to the user
        });
      } else {
        setDroughtData(null);
        setGameState(GameState.MISSION_BRIEFING);
      }
    }
  }, []);

  const startLearning = useCallback(() => {
    setGameState(GameState.LEARNING);
  }, []);

  const startQuiz = useCallback(() => {
    setGameState(GameState.QUIZ);
  }, []);
  
  const advanceMission = useCallback(() => {
    if (currentLevel && currentMissionIndex < currentLevel.subMissions.length - 1) {
      setCurrentMissionIndex(prev => prev + 1);
    } else {
      startLearning();
    }
  }, [currentLevel, currentMissionIndex, startLearning]);

  const finishQuiz = useCallback((finalScore: number, questionsCount: number) => {
    setScore(finalScore);
    setTotalQuestions(questionsCount);
    setGameState(GameState.SCORE_SCREEN);
  }, []);

  const restartGame = useCallback(() => {
    setGameState(GameState.LEVEL_SELECTION);
    setCurrentLevel(null);
    setCurrentMissionIndex(0);
    setScore(0);
    setTotalQuestions(0);
    setDroughtData(null);
  }, []);

  const renderContent = () => {
    if (isLoadingData) {
       return (
         <div className="flex flex-col items-center justify-center h-64">
           <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-amber-400"></div>
           <p className="mt-4 text-slate-300 font-semibold text-lg">Loading NASA Mission Data...</p>
         </div>
       );
    }

    switch (gameState) {
      case GameState.LEVEL_SELECTION:
        return <LevelSelectionScreen onSelectLevel={selectLevel} />;
      case GameState.MISSION_BRIEFING:
        return currentLevel && <MissionView level={currentLevel} currentMissionIndex={currentMissionIndex} onAdvance={advanceMission} droughtData={droughtData} />;
      case GameState.LEARNING:
        return currentLevel && <LearningView level={currentLevel} onStartQuiz={startQuiz} />;
      case GameState.QUIZ:
        return currentLevel && <QuizView level={currentLevel} onQuizComplete={finishQuiz} droughtData={droughtData} />;
      case GameState.SCORE_SCREEN:
        return currentLevel && <ScoreView score={score} totalQuestions={totalQuestions} level={currentLevel} onRestart={restartGame} />;
      default:
        return <LevelSelectionScreen onSelectLevel={selectLevel} />;
    }
  };

  return (
    <div className="bg-slate-900 text-white min-h-screen font-sans flex flex-col items-center justify-center p-4 bg-grid-slate-800/[0.2] [background-image:radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(56,189,248,0.3),rgba(255,255,255,0))]">
      <div className="w-full max-w-4xl bg-slate-900/70 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-sky-400/20 shadow-sky-500/10 relative">
        <LanguageSelector />
        <header className="p-4 bg-black/30 border-b border-sky-400/20">
          <h1 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-green-300 tracking-wider animated-text">
            {t('header.title')}
          </h1>
          <p className="text-center text-slate-400 text-sm font-medium">{t('header.subtitle')}</p>
        </header>
        <main className="p-4 sm:p-8">
          {renderContent()}
        </main>
      </div>
       <footer className="text-center text-slate-500 text-xs mt-4">
          <p>{t('footer.copyright')}</p>
        </footer>
    </div>
  );
};

export default App;
