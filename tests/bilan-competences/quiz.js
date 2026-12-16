const QUIZ_CONFIG = {
  // Remplace l'URL ci-dessous par l'URL de déploiement de ton Google Apps Script
  googleScriptUrl: "https://script.google.com/macros/s/AKfycbypujNjKGj55cxxbs_MfqUS6gxNGvyxTswniIDD3EfEagTolOuCf1TEd6uxTMTt8pBX/exec",

  badge: "Test gratuit · 3 à 5 minutes",
  title: "Votre carrière vous ressemble-t-elle encore ?",
  subtitle:
    "Faites le point sur votre situation professionnelle. Il n'y a pas de bonne ou de mauvaise réponse : répondez simplement en fonction de ce que vous ressentez aujourd'hui.",
  metaItems: [
    "15 questions",
    "Réponses confidentielles dans le cadre de cet exercice",
    "Aucun jugement"
  ],
  disclaimerSmall:
    "Ce questionnaire est un outil indicatif de réflexion conçu par Ctoncap. Il ne constitue ni une évaluation psychologique, ni un diagnostic, ni une conclusion sur la nécessité de réaliser un bilan de compétences.",
  gridDisclaimer:
    "Ce barème est un outil indicatif que nous pourrons affiner après quelques utilisations. Il ne mesure pas scientifiquement un niveau de satisfaction professionnelle.",

  choices: [
    { label: "Pas du tout", points: 0 },
    { label: "Un peu", points: 1 },
    { label: "Assez", points: 2 },
    { label: "Beaucoup", points: 3 }
  ],

  questions: [
    "Le dimanche soir, à l'idée de reprendre le travail, vous ressentez une appréhension ou une baisse d'enthousiasme.",
    "Vous avez le sentiment de fonctionner en pilote automatique dans votre poste, sans retrouver le même intérêt qu'avant.",
    "Vous ne vous reconnaissez plus complètement dans les valeurs, les décisions ou la culture de votre organisation.",
    "Votre environnement de travail, votre management ou vos relations professionnelles contribuent à votre insatisfaction.",
    "Vous avez le sentiment de donner beaucoup professionnellement, parfois au détriment de votre équilibre personnel.",
    "Vos missions actuelles ne vous stimulent plus suffisamment ou ne vous permettent plus d'apprendre.",
    "Vous avez l'impression de ne pas utiliser pleinement vos compétences ou votre potentiel.",
    "Vous avez du mal à vous projeter dans votre poste actuel dans deux ou trois ans.",
    "Vous pensez régulièrement à changer de métier, d'entreprise, de secteur ou de mode de travail.",
    "Vous avez envie d'évoluer, mais vous ne savez pas précisément dans quelle direction.",
    "Vous avez du mal à identifier ce que vous souhaitez vraiment retrouver dans votre vie professionnelle.",
    "Vous connaissez mal les possibilités professionnelles qui pourraient correspondre à vos compétences et à vos aspirations.",
    "Vous avez le sentiment que votre expérience vous enferme davantage qu'elle ne vous ouvre de nouvelles possibilités.",
    "Les contraintes financières, familiales ou de temps rendent difficile l'idée d'un changement professionnel.",
    "Vous avez besoin d'un regard extérieur pour prendre du recul, faire le tri et décider de la suite."
  ],

  profiles: [
    {
      min: 0,
      max: 12,
      name: "Situation plutôt stable",
      orientation: "Prendre du recul",
      summary:
        "Votre score reflète une dynamique professionnelle globalement stable, avec peu de signaux d'alerte marqués au moment où vous répondez.",
      nuance:
        "Un score bas ne signifie pas que tout est figé ni qu'il n'y a rien à faire évoluer. Même lorsque votre quotidien vous convient, prendre un temps d'observation régulier permet d'anticiper vos futurs besoins plutôt que d'attendre une baisse d'élan.",
      actionTip:
        "Notez ce qui vous nourrit le plus aujourd'hui (vos missions, votre autonomie, votre cadre) et ce que vous aimeriez préserver ou développer dans les prochains mois.",
      recommendation:
        "Un bilan de compétences n'est pas forcément nécessaire dans l'immédiat, mais un échange ponctuel ou un point d'étape avec CtonCap peut vous aider à garder le cap sereinement et à préparer vos prochaines évolutions."
    },
    {
      min: 13,
      max: 24,
      name: "Questionnement émergent",
      orientation: "Clarifier ses envies",
      summary:
        "Votre score traduit des premiers signaux de questionnement : une légère lassitude, un besoin de sens ou l'envie de faire le point sur ce qui compte vraiment pour vous.",
      nuance:
        "Ce stade est fréquent et tout à fait sain : il montre que vous prêtez attention à vos ressentis avant que l'inconfort ne s'installe durablement. Vous n'avez pas besoin d'avoir toutes les réponses aujourd'hui.",
      actionTip:
        "Observez sur deux ou trois semaines ce qui vous donne de l'énergie et ce qui vous en retire (charge mentale, rythme, contenu des missions ou environnement).",
      recommendation:
        "Un temps de clarification ou un échange exploratoire avec CtonCap peut vous aider à mettre des mots sur vos envies et à vérifier si un accompagnement ou un bilan de compétences serait pertinent pour vous."
    },
    {
      min: 25,
      max: 34,
      name: "Besoin de changement",
      orientation: "Explorer ses possibilités",
      summary:
        "Votre score indique un besoin d'évolution plus présent : l'écart entre votre situation actuelle, vos aspirations ou votre équilibre de vie se fait sentir plus nettement.",
      nuance:
        "Ressentir un besoin de changement ne vous oblige pas à tout remettre en cause du jour au lendemain. Une évolution durable tient compte de vos réalités concrètes (temps, finances, vie personnelle, compétences déjà acquises).",
      actionTip:
        "Listez vos points forts, ce que vous souhaitez conserver et les pistes que vous aimeriez explorer sans vous censurer dès le départ.",
      recommendation:
        "C'est un moment favorable pour ouvrir le champ des possibles dans un cadre structuré et bienveillant. Un bilan de compétences CtonCap peut vous aider à trier vos options, tester leur faisabilité et bâtir une étape réaliste."
    },
    {
      min: 35,
      max: 45,
      name: "Questionnement profond",
      orientation: "Envisager un accompagnement",
      summary:
        "Votre score reflète une période de remise en question intense ou d'usure : votre poste actuel, votre cadre ou votre trajectoire semblent appeler une clarification approfondie.",
      nuance:
        "Un score élevé exprime l'intensité de ce que vous traversez aujourd'hui, jamais une fatalité. Lorsque l'on est au cœur du sujet ou freiné par des contraintes, il est normal de manquer de recul.",
      actionTip:
        "Accordez-vous le droit de faire une pause pour distinguer l'urgence du moment de vos véritables aspirations à moyen terme, sans précipitation.",
      recommendation:
        "Vous n'avez pas à porter cette réflexion seul(e). Un accompagnement dédié — comme un bilan de compétences ou un coaching d'évolution professionnelle chez CtonCap — peut vous offrir un espace d'écoute neutre, structuré et sans jugement pour avancer pas à pas."
    }
  ]
};
