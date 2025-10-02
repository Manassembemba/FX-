import React, { useEffect, useState, useMemo } from 'react';
import { Level, DroughtData } from '../types';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import SpeakerIcon from './icons/SpeakerIcon';
import { useTranslation } from '../hooks/useTranslation';
import DataMapView from './DataMapView';

interface MissionViewProps {
  level: Level;
  currentMissionIndex: number;
  onAdvance: () => void;
  droughtData: DroughtData | null;
}

const MissionView: React.FC<MissionViewProps> = ({ level, currentMissionIndex, onAdvance, droughtData }) => {
  const { speak } = useSpeechSynthesis();
  const { t, lang } = useTranslation();
  const [selectedSite, setSelectedSite] = useState<string | null>(null);
  const [validationStatus, setValidationStatus] = useState<'correct' | 'incorrect' | null>(null);

  const currentMission = level.subMissions[currentMissionIndex];

  const missionTitle = t(currentMission.title);
  const missionObjective = t(currentMission.objective);
  const missionText = `${missionTitle}. ${t('missionView.objectiveLabel')}: ${missionObjective}`;

  useEffect(() => {
    speak(missionText, lang);
    setSelectedSite(null);
    setValidationStatus(null);
  }, [speak, missionText, lang, currentMissionIndex]);

  const isLastMission = currentMissionIndex === level.subMissions.length - 1;
  
  const driestSite = useMemo(() => {
    if (!droughtData) return null;
    return droughtData.records.reduce((prev, curr) => (prev.moisture < curr.moisture ? prev : curr));
  }, [droughtData]);
  
    const processedDroughtData = useMemo(() => {
    if (!droughtData) return level.data;

    const moistureValues = droughtData.records.map(r => r.moisture);
    if (moistureValues.length === 0) return level.data;

    const avgMoisture = moistureValues.reduce((a, b) => a + b, 0) / moistureValues.length;
    const minMoisture = Math.min(...moistureValues);
    const maxMoisture = Math.max(...moistureValues);

    const getMoistureColorClass = (moisture: number, min: number, max: number): string => {
      if (max === min) return 'bg-teal-500'; // Handle case with only one value
      const normalized = (moisture - min) / (max - min);
      if (normalized < 0.33) return 'bg-amber-600';
      if (normalized < 0.66) return 'bg-teal-500';
      return 'bg-sky-500';
    };

    return level.data.map(item => {
      if (item.label === 'dataLabels.avgSoilMoisture') {
        return {
          ...item,
          value: parseFloat(avgMoisture.toFixed(3)),
          color: getMoistureColorClass(avgMoisture, minMoisture, maxMoisture),
        };
      }
      return item;
    });
  }, [droughtData, level.data]);


  const handleValidation = () => {
    if (level.id === 'drought' && currentMissionIndex === 0) {
      if(selectedSite === driestSite?.siteId) {
        setValidationStatus('correct');
        setTimeout(() => onAdvance(), 1500);
      } else {
        setValidationStatus('incorrect');
        setTimeout(() => setValidationStatus(null), 2000);
      }
    } else {
        onAdvance();
    }
  };

  const getButtonText = () => {
    if (level.id === 'drought' && currentMissionIndex === 0) {
        return t('missionView.validateSelection');
    }
    return isLastMission ? t('missionView.startLearning') : t('missionView.nextMission');
  }

  if (level.id === 'drought' && droughtData) {
    return (
      <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
        <DataMapView records={droughtData.records} selectedSite={selectedSite} onSelectSite={setSelectedSite} />
        <div className="text-center md:text-left">
          <div className="flex justify-center md:justify-start items-center gap-4">
            <h2 className={`text-3xl font-bold mb-2 ${level.color}`}>{missionTitle}</h2>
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
              {processedDroughtData.map(item => (
                <div key={item.label}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-slate-300">{t(item.label)}</span>
                    <span className={`text-sm font-bold ${level.color}`}>
                      {item.unit === '%' ? `${item.value}${item.unit}` : `${item.value} ${item.unit}`}
                    </span>
                  </div>
                  <div className="w-full bg-slate-700/50 rounded-full h-2.5">
                    <div 
                      className={`${item.color} h-2.5 rounded-full`} 
                      style={{ width: item.label === 'dataLabels.avgSoilMoisture' ? `${Math.min(item.value * 100, 100)}%` : `${item.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-green-800/20 p-6 rounded-lg border border-green-500/30">
            <h3 className="text-xl font-bold text-green-300 mb-2 uppercase tracking-wider">{t('missionView.yourObjective')}</h3>
            <p className="text-slate-300 mb-6 font-light">{missionObjective}</p>
            {validationStatus === 'correct' && <p className="text-green-400 font-bold mb-4 animate-pulse">Correct! Proceeding to next mission...</p>}
            {validationStatus === 'incorrect' && <p className="text-red-400 font-bold mb-4 animate-bounce">Incorrect selection. Please try again.</p>}
            <button
              onClick={handleValidation}
              disabled={currentMissionIndex === 0 && !selectedSite}
              className="w-full md:w-auto bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/20 pulse-button disabled:bg-slate-600 disabled:cursor-not-allowed disabled:shadow-none disabled:scale-100"
            >
              {getButtonText()}
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  // Fallback for other levels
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
          {isLastMission ? t('missionView.startLearning') : t('missionView.nextMission')}
        </button>
      </div>
    </div>
  );
};

export default MissionView;