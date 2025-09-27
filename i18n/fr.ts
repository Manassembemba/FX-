
export const fr = {
  header: {
    title: "FarmXplore 🌱🌍",
    subtitle: "Un projet du NASA Space Apps Challenge",
  },
  footer: {
    copyright: "© 2024 FarmXplore. Tous droits réservés.",
  },
  levelSelection: {
    title: "Sélectionnez un Défi",
    description: "Relevez les défis de l'agriculture moderne. Choisissez un scénario pour tester vos connaissances et vos compétences décisionnelles face aux catastrophes naturelles, avec des données simulées de la NASA.",
  },
  levels: {
    drought: {
      title: "Les Plaines Arides",
      description: "Gérez une ferme lors d'une grave sécheresse en utilisant des techniques de conservation de l'eau.",
      context: "Les données satellite du Moniteur de Sécheresse de la NASA indiquent que votre région connaît une sécheresse extrême (D3). L'humidité du sol est à un niveau historiquement bas.",
      subMissions: [
        { title: "Mission 1 : Évaluer l'Impact", objective: "Identifiez les zones les plus critiquement affectées sur la carte 3D de votre ferme." },
        { title: "Mission 2 : Stratégie de Culture", objective: "Sélectionnez des cultures résistantes à la sécheresse adaptées à la disponibilité actuelle en eau." },
        { title: "Mission 3 : Irrigation Intelligente", objective: "Appliquez un plan d'irrigation goutte-à-goutte simulé pour conserver chaque goutte d'eau." },
      ],
      quizTopic: "Les signes de la sécheresse agricole et les stratégies efficaces de gestion de l'eau",
      reward: {
        badgeName: "Économe en Eau",
      },
    },
    flood: {
      title: "La Rivière en Crue",
      description: "Protégez vos cultures et votre sol d'une inondation dévastatrice.",
      context: "Le système mondial de surveillance des inondations de la NASA montre une forte probabilité de débordement de la rivière dans votre région dans les 48 prochaines heures. Vos champs sont en zone à haut risque.",
      subMissions: [
        { title: "Mission 1 : Identifier les Zones à Risque", objective: "Utilisez la carte de terrain 3D pour localiser les zones les plus vulnérables à l'inondation à venir." },
        { title: "Mission 2 : Sécuriser les Biens", objective: "Déplacez l'équipement de valeur et le bétail vulnérable vers des terrains plus élevés." },
        { title: "Mission 3 : Construire des Défenses", objective: "Construisez un mini-barrage temporaire pour détourner le flux d'eau loin de vos cultures principales." },
      ],
      quizTopic: "Techniques de prévention des inondations, d'atténuation des dommages et de drainage du sol",
      reward: {
        badgeName: "Gestionnaire d'Inondation",
      },
    },
    heatwave: {
      title: "La Vallée Brûlée par le Soleil",
      description: "Survivez à une canicule extrême pour éviter la perte de récoltes et assurer le bien-être des animaux.",
      context: "Les données d'anomalie de température de la NASA prévoient une vague de chaleur prolongée avec des températures dépassant de 10°C la moyenne. Cela présente un risque élevé de stress thermique pour les cultures.",
      subMissions: [
        { title: "Mission 1 : Vérification de la Vulnérabilité", objective: "Identifiez lesquelles de vos cultures sont les plus sensibles à la chaleur extrême." },
        { title: "Mission 2 : Mesures de Protection", objective: "Choisissez et appliquez les meilleures techniques de protection, comme des toiles d'ombrage et un arrosage ciblé." },
        { title: "Mission 3 : Adapter les Horaires", objective: "Planifiez les travaux agricoles et l'irrigation pendant les heures les plus fraîches de la journée pour minimiser la perte d'eau et le stress thermique." },
      ],
      quizTopic: "Méthodes d'adaptation des cultures et des pratiques agricoles aux conditions de chaleur extrême",
      reward: {
        badgeName: "Défenseur de la Chaleur",
      },
    },
  },
  dataLabels: {
    soilMoisture: "Humidité du Sol",
    rainfallForecast: "Prévisions de Pluie",
    reservoirLevel: "Niveau du Réservoir",
    floodRisk: "Risque d'Inondation",
    riverLevel: "Niveau de la Rivière",
    soilSaturation: "Saturation du Sol",
    temperatureAnomaly: "Anomalie de Température",
    evaporationRate: "Taux d'Évaporation",
    cropStressIndex: "Indice de Stress des Cultures",
  },
  missionView: {
    objectiveLabel: "Votre Objectif",
    startQuiz: "Commencer le Quiz",
    nextMission: "Mission Suivante",
    readAloudAria: "Lire le briefing de la mission à voix haute",
    dataFeed: "Flux de Données Simulées de la NASA :",
    yourObjective: "Votre Objectif",
  },
  quiz: {
    unknownError: "Une erreur inconnue est survenue.",
    optionsLabel: "Les options sont",
    correct: "Correct !",
    incorrect: "Incorrect",
    correctAnswerIs: "La bonne réponse est",
    loadingTitle: "Génération de votre quiz de mission...",
    loadingSubtitle: "Veuillez patienter, préparation de votre évaluation.",
    errorTitle: "Erreur lors de la génération du quiz",
    noQuestions: "Aucune question disponible pour cette mission.",
    questionLabel: "Question",
    scoreLabel: "Score",
    nextQuestion: "Question Suivante",
    finishMission: "Terminer la Mission",
  },
  score: {
    title: "Mission Terminée !",
    rewardUnlocked: "Récompense Débloquée",
    finalScore: "Score Final :",
    messageExcellent: "Excellent travail, Agriculteur Expert ! Vos connaissances sont exceptionnelles.",
    messageGood: "Bon travail ! Vous avez une solide compréhension des défis.",
    messageImprovement: "Il y a une marge d'amélioration. Continuez à apprendre pour maîtriser ces défis !",
    returnButton: "Retour aux Défis",
  },
};
