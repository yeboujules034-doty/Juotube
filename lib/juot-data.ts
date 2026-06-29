// Données simulées pour l'application Juot — aucune connexion réseau requise.

export type JuotVideo = {
  title: string
  description: string
  channel: string
  // Teinte OKLCH utilisée pour colorer le "lecteur"
  hue: number
}

export const videos: JuotVideo[] = [
  {
    title: 'Un chat qui pense être un DJ 🎧',
    description: 'Il scratche sur la table de la cuisine. Le voisinage adore.',
    channel: 'MiaouMix',
    hue: 185,
  },
  {
    title: 'Recette : pizza en 30 secondes 🍕',
    description: 'Spoiler : ça finit par une commande au resto du coin.',
    channel: 'CuisineExpress',
    hue: 25,
  },
  {
    title: 'Tutoriel : marcher sans tomber 🚶',
    description: 'Niveau expert atteint après seulement 3 chutes.',
    channel: 'LifeHacksPro',
    hue: 145,
  },
  {
    title: 'ASMR : le bruit du frigo qui s’ouvre ❄️',
    description: '10 heures de pur bonheur sonore pour s’endormir.',
    channel: 'ZenZone',
    hue: 240,
  },
  {
    title: 'Il répare son vélo... à l’envers 🔧',
    description: 'Personne ne sait pourquoi, mais ça marche.',
    channel: 'Brico&Co',
    hue: 320,
  },
  {
    title: 'Top 5 des plus belles flaques d’eau 💧',
    description: 'La numéro 3 va vous surprendre, promis.',
    channel: 'NatureWtf',
    hue: 200,
  },
  {
    title: 'Mon poisson rouge réagit à la techno 🐠',
    description: 'Il nage en rythme, on a vérifié au métronome.',
    channel: 'AquaBeats',
    hue: 95,
  },
  {
    title: 'Comment plier un t-shirt en 0,2 sec 👕',
    description: 'Technique secrète volée à un ninja du linge.',
    channel: 'PliageMaster',
    hue: 55,
  },
]

export const jokes: string[] = [
  'Pourquoi les plongeurs plongent-ils toujours en arrière ? Parce que sinon ils tombent dans le bateau ! 🤿',
  'Que dit un escargot quand il croise une limace ? « Regarde le nudiste ! » 🐌',
  'Quel est le comble pour un électricien ? De ne pas être au courant. ⚡',
  'C’est un poisson qui se cogne contre une vitre... « Dos ! » 🐟',
  'Quel est le sport le plus fruité ? La boxe, parce que tu prends des pêches. 🥊',
  'Pourquoi le café est-il allé à la police ? Parce qu’il a été agressé. ☕',
  'Que fait une fraise sur un cheval ? Tagada tagada ! 🍓',
  'Comment appelle-t-on un chat tombé dans un pot de peinture le jour de Noël ? Un chat-peint de Noël. 🎄',
  'Monsieur et Madame Térieur ont un fils, comment s’appelle-t-il ? Alain. 😎',
  'Quel est le légume préféré des marins ? Le chou-fleur... non, le poireau ! ⚓',
  'Pourquoi les abeilles ont-elles du miel collé dans les cheveux ? Parce qu’elles utilisent un peigne à miel. 🐝',
  'Deux patates attendent le bus. Une frite passe. La première dit : « Regarde, une amie qui a réussi. » 🥔',
]

// Réponses génériques du bot quand ce n'est pas une blague.
export const botReplies: string[] = [
  'Haha, j’adore ! 😄 Tu veux une blague ?',
  'Intéressant tout ça... raconte-moi en plus !',
  'Je note ça dans mon cerveau de robot 🤖',
  'On est bien d’accord, tu as totalement raison.',
  'Mmh, laisse-moi réfléchir... ok j’ai oublié, on recommence ?',
  'Tu sais quoi ? Tu es ma personne préférée de la journée. 🌟',
]
