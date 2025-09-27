
import React, { useState, useCallback } from 'react';
import { GameState, Level } from './types';
import { LEVELS } from './constants';
import LevelSelectionScreen from './components/LevelSelectionScreen';
import MissionView from './components/MissionView';
import QuizView from './components/QuizView';
import ScoreView from './components/ScoreView';
import LanguageSelector from './components/LanguageSelector';
import { useTranslation } from './hooks/useTranslation';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.LEVEL_SELECTION);
  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [currentMissionIndex, setCurrentMissionIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [totalQuestions, setTotalQuestions] = useState<number>(0);
  const { t } = useTranslation();

  const selectLevel = useCallback((levelId: string) => {
    const level = LEVELS.find(l => l.id === levelId);
    if (level) {
      setCurrentLevel(level);
      setCurrentMissionIndex(0);
      setGameState(GameState.MISSION_BRIEFING);
      setScore(0);
      setTotalQuestions(0);
    }
  }, []);

  const startQuiz = useCallback(() => {
    setGameState(GameState.QUIZ);
  }, []);
  
  const advanceMission = useCallback(() => {
    if (currentLevel && currentMissionIndex < currentLevel.subMissions.length - 1) {
      setCurrentMissionIndex(prev => prev + 1);
    } else {
      startQuiz();
    }
  }, [currentLevel, currentMissionIndex, startQuiz]);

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
  }, []);

  const renderContent = () => {
    switch (gameState) {
      case GameState.LEVEL_SELECTION:
        return <LevelSelectionScreen onSelectLevel={selectLevel} />;
      case GameState.MISSION_BRIEFING:
        return currentLevel && <MissionView level={currentLevel} currentMissionIndex={currentMissionIndex} onAdvance={advanceMission} />;
      case GameState.QUIZ:
        return currentLevel && <QuizView level={currentLevel} onQuizComplete={finishQuiz} />;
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
