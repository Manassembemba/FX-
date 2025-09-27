
export const en = {
  header: {
    title: "FarmXplore 🌱🌍",
    subtitle: "A NASA Space Apps Challenge Project",
  },
  footer: {
    copyright: "© 2024 FarmXplore. All rights reserved.",
  },
  levelSelection: {
    title: "Select a Challenge",
    description: "Face the challenges of modern farming. Choose a scenario to test your knowledge and decision-making skills against natural disasters powered by simulated NASA data.",
  },
  levels: {
    drought: {
      title: "The Parched Plains",
      description: "Manage a farm through a severe drought using water conservation techniques.",
      context: "Satellite data from NASA's Drought Monitor indicates your region is experiencing extreme drought (D3). Soil moisture is at an all-time low.",
      subMissions: [
        { title: "Mission 1: Assess the Impact", objective: "Identify the most critically affected zones on your farm’s 3D map." },
        { title: "Mission 2: Crop Strategy", objective: "Select drought-resistant crops suitable for the current water availability." },
        { title: "Mission 3: Smart Irrigation", objective: "Apply a simulated drip irrigation plan to conserve every drop of water." },
      ],
      quizTopic: "The signs of agricultural drought and effective water management strategies",
      reward: {
        badgeName: "Water Saver",
      },
    },
    flood: {
      title: "The Rising River",
      description: "Protect your crops and soil from a devastating flood event.",
      context: "NASA's Global Flood Monitoring system shows a high probability of river overflow in your area within the next 48 hours. Your fields are in a high-risk zone.",
      subMissions: [
        { title: "Mission 1: Identify Risk Zones", objective: "Use the 3D terrain map to pinpoint areas most vulnerable to the coming flood." },
        { title: "Mission 2: Secure Assets", objective: "Relocate valuable equipment and vulnerable livestock to higher ground." },
        { title: "Mission 3: Build Defenses", objective: "Construct a temporary mini-barrage to redirect the flow of water away from your main crops." },
      ],
      quizTopic: "Techniques for flood prevention, damage mitigation, and soil drainage",
      reward: {
        badgeName: "Flood Manager",
      },
    },
    heatwave: {
      title: "The Sunscorched Valley",
      description: "Navigate an extreme heatwave to prevent crop failure and ensure animal welfare.",
      context: "NASA's temperature anomaly data projects a prolonged heatwave with temperatures soaring 10°C above average. This poses a high risk of heat stress for crops.",
      subMissions: [
        { title: "Mission 1: Vulnerability Check", objective: "Identify which of your crops are most sensitive to extreme heat." },
        { title: "Mission 2: Protective Measures", objective: "Choose and apply the best protection techniques, such as shade cloths and targeted watering." },
        { title: "Mission 3: Adapt Schedules", objective: "Plan farm work and irrigation schedules for the cooler parts of the day to minimize water loss and heat stress." },
      ],
      quizTopic: "Methods for adapting crops and farming practices to extreme heat conditions",
      reward: {
        badgeName: "Heat Defender",
      },
    },
  },
  dataLabels: {
    soilMoisture: "Soil Moisture",
    rainfallForecast: "Rainfall Forecast",
    reservoirLevel: "Reservoir Level",
    floodRisk: "Flood Risk",
    riverLevel: "River Level",
    soilSaturation: "Soil Saturation",
    temperatureAnomaly: "Temperature Anomaly",
    evaporationRate: "Evaporation Rate",
    cropStressIndex: "Crop Stress Index",
  },
  missionView: {
    objectiveLabel: "Your Objective",
    startQuiz: "Start Quiz",
    nextMission: "Next Mission",
    readAloudAria: "Read mission briefing aloud",
    dataFeed: "Simulated NASA Data Feed:",
    yourObjective: "Your Objective",
  },
  quiz: {
    unknownError: "An unknown error occurred.",
    optionsLabel: "The options are",
    correct: "Correct!",
    incorrect: "Incorrect",
    correctAnswerIs: "The correct answer is",
    loadingTitle: "Generating Your Mission Quiz...",
    loadingSubtitle: "Please wait, preparing your assessment.",
    errorTitle: "Error Generating Quiz",
    noQuestions: "No questions available for this mission.",
    questionLabel: "Question",
    scoreLabel: "Score",
    nextQuestion: "Next Question",
    finishMission: "Finish Mission",
  },
  score: {
    title: "Mission Complete!",
    rewardUnlocked: "Reward Unlocked",
    finalScore: "Final Score:",
    messageExcellent: "Excellent work, Expert Farmer! Your knowledge is outstanding.",
    messageGood: "Good job! You have a solid understanding of the challenges.",
    messageImprovement: "There's room for improvement. Keep learning to master these challenges!",
    returnButton: "Return to Challenges",
  },
};
