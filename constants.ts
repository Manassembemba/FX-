
import { Level } from './types';
import DroughtIcon from './components/icons/DroughtIcon';
import FloodIcon from './components/icons/FloodIcon';
import HeatwaveIcon from './components/icons/HeatwaveIcon';
import BadgeIcon from './components/icons/BadgeIcon';

export const LEVELS: Level[] = [
  {
    id: 'drought',
    title: 'levels.drought.title',
    description: 'levels.drought.description',
    icon: DroughtIcon,
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    context: 'levels.drought.context',
    data: [
      { label: 'dataLabels.soilMoisture', value: 15, unit: '%', color: 'bg-amber-500' },
      { label: 'dataLabels.rainfallForecast', value: 5, unit: '%', color: 'bg-red-500' },
      { label: 'dataLabels.reservoirLevel', value: 30, unit: '%', color: 'bg-yellow-500' },
    ],
    subMissions: [
      { title: 'levels.drought.subMissions.0.title', objective: 'levels.drought.subMissions.0.objective' },
      { title: 'levels.drought.subMissions.1.title', objective: 'levels.drought.subMissions.1.objective' },
      { title: 'levels.drought.subMissions.2.title', objective: 'levels.drought.subMissions.2.objective' },
    ],
    quizTopic: 'levels.drought.quizTopic',
    reward: {
        badgeName: 'levels.drought.reward.badgeName',
        icon: BadgeIcon,
    }
  },
  {
    id: 'flood',
    title: 'levels.flood.title',
    description: 'levels.flood.description',
    icon: FloodIcon,
    color: 'text-sky-400',
    bgColor: 'bg-sky-500/10',
    context: 'levels.flood.context',
    data: [
      { label: 'dataLabels.floodRisk', value: 85, unit: '%', color: 'bg-red-500' },
      { label: 'dataLabels.riverLevel', value: 90, unit: '% Capacity', color: 'bg-sky-500' },
      { label: 'dataLabels.soilSaturation', value: 95, unit: '%', color: 'bg-blue-500' },
    ],
    subMissions: [
        { title: 'levels.flood.subMissions.0.title', objective: 'levels.flood.subMissions.0.objective' },
        { title: 'levels.flood.subMissions.1.title', objective: 'levels.flood.subMissions.1.objective' },
        { title: 'levels.flood.subMissions.2.title', objective: 'levels.flood.subMissions.2.objective' },
    ],
    quizTopic: 'levels.flood.quizTopic',
    reward: {
        badgeName: 'levels.flood.reward.badgeName',
        icon: BadgeIcon,
    }
  },
  {
    id: 'heatwave',
    title: 'levels.heatwave.title',
    description: 'levels.heatwave.description',
    icon: HeatwaveIcon,
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    context: 'levels.heatwave.context',
    data: [
      { label: 'dataLabels.temperatureAnomaly', value: 10, unit: '°C', color: 'bg-red-600' },
      { label: 'dataLabels.evaporationRate', value: 75, unit: '% Higher', color: 'bg-orange-500' },
      { label: 'dataLabels.cropStressIndex', value: 80, unit: '/100', color: 'bg-red-500' },
    ],
    subMissions: [
        { title: 'levels.heatwave.subMissions.0.title', objective: 'levels.heatwave.subMissions.0.objective' },
        { title: 'levels.heatwave.subMissions.1.title', objective: 'levels.heatwave.subMissions.1.objective' },
        { title: 'levels.heatwave.subMissions.2.title', objective: 'levels.heatwave.subMissions.2.objective' },
    ],
    quizTopic: 'levels.heatwave.quizTopic',
    reward: {
        badgeName: 'levels.heatwave.reward.badgeName',
        icon: BadgeIcon,
    }
  },
];
