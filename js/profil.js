/* =========================================================
   PROFIL DE L'ÉLÈVE : QUI EST L'ÉLÈVE, ET COMMENT L'APPLI LUI PARLE
   ---------------------------------------------------------
   Deux fichiers à remplir pour chaque élève :
   • profil.js  (ce fichier) : pseudo, niveau, aides dys, rubriques,
                passions, animaux guides, couleurs ;
   • contenu.js : les activités de chaque rubrique (ce qu'on travaille).
   Le reste du code ne contient AUCUN nom : il lit ces deux fichiers.

   Règles de confidentialité (le site est PUBLIC) :
   • un PSEUDO, jamais le vrai prénom + nom de famille ;
   • pas de photo, pas d'adresse, pas de nom d'école ;
   • pour l'entourage : « Mamie », « Tonton », « le grand frère »…

   Ce qu'on peut choisir :
   • univers  : 'foot' | 'karate' | 'trottinette' | 'dinosaures' | 'trail' | 'moto'
                | 'danse' | 'velo' | 'peinture' | 'musique'
                (l'objet à décorer dans la boutique et le décor)
   • passions : une liste d'univers (les problèmes, les mots et les
                autocollants mélangent ces thèmes)
   • especes des animaux : 'chat' | 'chien' | 'lapin' | 'cheval' | 'tortue' | 'oiseau' | 'humain'
     (humain = une personne de l'entourage dessinée en buste, sans photo)
   • roles des animaux : 'accueil' (celui qui t'accueille), une rubrique
     ('francais', 'maths', 'geometrie', 'histoire', 'svt'…), ou un jeu
     intégré ('mots', 'tables', 'problemes', 'parcours'), ou 'devoirs'.
     Un même animal peut avoir plusieurs rôles. S'il manque un rôle,
     c'est l'animal d'accueil qui s'en occupe.
   • appelle (facultatif) : comment ce guide appelle l'élève (« ma chérie », « champion »…)
   • presente (facultatif) : comment l'élève le présente (« mon chéri Sylvain », « Papy »…)
   • entourage : chaque personne peut avoir ses « encouragements » à elle.
   • adaptations : façons de faire, cumulables : 'moteur', 'dys', 'dyscalculie',
     'tdah', 'hpi', 'tsa', 'malvoyance', 'allophone' (par ex. ['dys', 'tdah']).
     Elles changent les devoirs et l'affichage ; l'espace parents peut les changer.
   • langue (élève allophone) : { code: 'uk-UA', nom: 'Українською', sens: 'ltr' }
     (sens 'rtl' pour l'arabe). Les consignes ont alors une « traduction ».
   • niveau : choisit aussi le TON : cycle2/cycle3 = enfantin, voix qui parlent
     tout de suite ; cycle4 = sympa, phrase rigolote du jour ;
     lycee = sobre et sérieux, blague du jour.
   • couleurs : codes couleur, par ex. '#8b5a2b' (marron).
     Aide : https://htmlcolorcodes.com/fr/
   ========================================================= */
var PROFIL = {

  id: 'evan',

  /* --- Evan : 3e, assez mince, cheveux châtain clair-blond, yeux bruns.
     Un peu timide : l'appli l'encourage sans jamais le presser. --- */
  enfant: {
    pseudo: 'Evan',
    genre: 'garçon',
    numero: 10,
    apparence: {
      peau: '#f1c7a5',
      cheveux: '#b8925e',
      coiffure: 'courts',
      yeux: '#5a3a1e',
      tshirt: '#0f766e'
    }
  },

  /* --- 3e : ton « collège », sympa, pas une appli de bébé --- */
  niveau: 'cycle4',
  classe: '3e',

  /* --- Lecture difficile : tout peut être lu à voix haute, police aérée,
     une ligne sur deux surlignée. Pas de syllabes en couleur (trop
     enfantin en 3e). Réglable dans l'espace adulte. --- */
  adaptations: ['dys'],
  aides: {
    lectureAuto: true,
    police: 'lexend',
    taille: 1.05,
    espacement: true,
    syllabes: false,
    lignesCouleur: true,
    voixDessinAnime: false
  },

  style: { guides: true },

  /* --- Les rubriques : le français d'abord (cinq tuiles),
     puis les sciences, les maths (diagnostic) et l'histoire-géo
     (là où il brille, avec ses jeux). --- */
  rubriques: {
    actives: ['francais'],
    enPlus: [
      { id: 'lire', titre: 'Lire et imaginer', icone: '👁️', couleur: '#0891b2' },
      { id: 'figures', titre: 'Figures de style', icone: '🎭', couleur: '#c026d3' },
      { id: 'analyse', titre: 'Analyser un texte', icone: '🔍', couleur: '#4f46e5' },
      { id: 'brevet', titre: 'Brevet de français', icone: '🎓', couleur: '#7c3aed' },
      { id: 'memo', titre: 'Les astuces de Malik', icone: '🧠', couleur: '#db2777' },
      { id: 'jeuxgeo', titre: 'Le Tour du monde', icone: '🏆', couleur: '#ca8a04' },
      { id: 'histoire', titre: 'Histoire-Géo', icone: '🌍', couleur: '#a16207' },
      { id: 'maths', titre: 'Maths : où j’en suis', icone: '🔢', couleur: '#ea580c' },
      { id: 'svt', titre: 'SVT', icone: '🌱', couleur: '#15803d' },
      { id: 'techno', titre: 'Technologie', icone: '⚙️', couleur: '#475569' }
    ]
  },

  appli: {
    nom: 'Le Club d’Allumette',
    nomCourt: 'Club d’Allumette',
    jeux: { mots: 'Le Vestiaire des mots', tables: '', problemes: '', parcours: '', devoirs: 'Mes devoirs' },
    adulte: 'Maman',
    ecole: 'la professeure'
  },

  /* --- Ses passions : le foot et le badminton --- */
  univers: 'foot',
  passions: ['foot'],

  /* --- Les guides ---
     Allumette = sa perruche (inventée, pas de chat : il y est allergique).
     Nom choisi par Cécile.
     Malik = son cousin : cheveux noirs bouclés en bataille, yeux bleu-vert,
     même taille et même gabarit qu'Evan. */
  animaux: [
    { id: 'malik', nom: 'Malik', espece: 'humain', roles: ['accueil', 'memo', 'brevet', 'maths', 'histoire', 'jeuxgeo', 'devoirs', 'problemes', 'tables'],
      appelle: 'cousin', presente: 'mon cousin Malik',
      couleurs: { peau: '#c69468', cheveux: '#141414', cheveux2: '#262626', coupe: 'boucles', yeux: '#3f9b8f', tshirt: '#1d4ed8', motif: '#93c5fd' },
      voix: { hauteur: 0.95, vitesse: 1.0 } },
    { id: 'allumette', nom: 'Allumette', espece: 'oiseau', roles: ['francais', 'lire', 'figures', 'analyse', 'svt', 'techno', 'mots'],
      couleurs: { pelage: '#4ade80', clair: '#fef9c3', ailes: '#15803d', bec: '#f59e0b', yeux: '#1f2937' },
      voix: { hauteur: 1.3, vitesse: 1.0 } }
  ],

  /* Encouragements : Maman et Malik. */
  entourage: [
    { nom: 'Malik', emoji: '⚽', homme: true,
      encouragements: ['Bien joué, cousin !', 'Là, t\'as mis une lucarne, cousin ! ⚽', 'Smash gagnant ! 🏸', 'Je savais que t\'allais y arriver, cousin.', 'Tranquille, t\'assures !'] },
    { nom: 'Maman', emoji: '💛', homme: false,
      encouragements: ['Bravo mon grand ! Je suis fière de toi.', 'Tu vois, tu progresses vraiment !', 'Bravo Evan, continue comme ça !'] }
  ],
  encouragements: [
    'Bien joué, @enfant !', 'But ! ⚽', 'Smash gagnant, @enfant ! 🏸', 'Volant en pleine ligne ! 🏸',
    'Tu progresses à chaque séance, @enfant.', 'Une passe décisive pour ton brevet ! ⚽'
  ],

  motsEnPlus: [],

  couleurs: { principale: '#0f766e', fond: '#f0fdfa' }
};
