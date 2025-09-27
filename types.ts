
// FIX: Import FC and SVGProps types from React to resolve 'Cannot find namespace React' error.
import type { FC, SVGProps } from 'react';

export enum GameState {
  LEVEL_SELECTION,
  MISSION_BRIEFING,
  QUIZ,
  SCORE_SCREEN,
}

export interface Reward {
  badgeName: string;
  // FIX: Use imported FC and SVGProps types.
  icon: FC<SVGProps<SVGSVGElement>>;
}

export interface SubMission {
  title: string;
  objective: string;
}

export interface Level {
  id: string;
  title: string;
  description: string;
  // FIX: Use imported FC and SVGProps types.
  icon: FC<SVGProps<SVGSVGElement>>;
  color: string;
  bgColor: string;
  context: string;
  data: {
    label: string;
    value: number;
    unit: string;
    color: string;
  }[];
  subMissions: SubMission[];
  quizTopic: string;
  reward: Reward;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}
