
import React, { useEffect } from 'react';
import { Level } from '../types';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import SpeakerIcon from './icons/SpeakerIcon';
import { useTranslation } from '../hooks/useTranslation';

interface MissionViewProps {
  level: Level;
  currentMissionIndex: number;
  onAdvance: () => void;
}

const MissionView: React.FC<MissionViewProps> = ({ level, currentMissionIndex, onAdvance }) => {
  const { speak } = useSpeechSynthesis();
  const { t, lang } = useTranslation();
  const currentMission = level.subMissions[currentMissionIndex];

  const missionTitle = t(currentMission.title);
  const missionObjective = t(currentMission.objective);
  const missionText = `${missionTitle}. ${t('missionView.objectiveLabel')}: ${missionObjective}`;

  useEffect(() => {
    speak(missionText, lang);
  }, [speak, missionText, lang]);
  
  const isLastMission = currentMissionIndex === level.subMissions.length - 1;
  const buttonText = isLastMission ? t('missionView.startQuiz') : t('missionView.nextMission');

  return (
    <div className="animate-fade-in text-center">
      <div className="flex justify-center items-center gap-4">
        <h2 className={`text-4xl font-bold mb-2 ${level.color}`}>{missionTitle}</h2>
        <button
          onClick={() => speak(missionText, lang)}
          className="p-2 rounded-full hover:bg-slate-700 transition-colors shrink-0 mb-2"
          aria-label={t('missionView.readAloudAria')}
        >
          <SpeakerIcon className="w-6 h-6 text-slate-400" />
        </button>
      </div>
      <p className="text-slate-400 mb-6 font-light">{t(level.context)}</p>
      
      <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700 mb-6 text-left">
        <h3 className="text-lg font-semibold text-slate-200 mb-4 tracking-wider uppercase">{t('missionView.dataFeed')}</h3>
        <div className="space-y-4">
          {level.data.map(item => (
            <div key={item.label}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-slate-300">{t(item.label)}</span>
                <span className={`text-sm font-bold ${level.color}`}>{item.value}{item.unit}</span>
              </div>
              <div className="w-full bg-slate-700/50 rounded-full h-2.5">
                <div className={`${item.color} h-2.5 rounded-full`} style={{ width: `${item.value}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-green-800/20 p-6 rounded-lg border border-green-500/30">
        <h3 className="text-xl font-bold text-green-300 mb-2 uppercase tracking-wider">{t('missionView.yourObjective')}</h3>
        <p className="text-slate-300 mb-6 font-light">{missionObjective}</p>
        <button
          onClick={onAdvance}
          className="w-full md:w-auto bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/20 pulse-button"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default MissionView;
