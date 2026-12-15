/* =========================================================
   MES DEVOIRS : le contenu de la semaine
   ---------------------------------------------------------
   Ce fichier est le SEUL à changer pour les devoirs. Le plus simple :
   envoyer une photo de l'agenda à Claude en lui demandant
   « transforme ces devoirs en exercices pour devoirs-data.js ».

   Ci-dessous : un EXEMPLE (un exercice de chaque sorte), à remplacer.
   Pour ne mettre aucun devoir : items: []

   Types d'exercice :
   • verbes   : phrases à trous. « ¤ » = un trou. Pour chaque trou :
                [début du mot, bonne fin, [fins fausses], question pour trouver le sujet,
                 le sujet, le pronom qui le remplace]
   • sujet    : encadrer le verbe (V:) et souligner le sujet (S:).
                s?: / v?: = mot accepté en plus, mais pas obligatoire.
   • mathador : nombres à combiner pour s'approcher de la cible.
   • poesie   : texte tapé par l'adulte (bouton « Pour … » de l'exercice).
   • activite : n'importe quelle consigne, avec un moteur de contenu.js :
                moteur: 'qcm' | 'trous' | 'paires' | 'ordre' | 'cartes' | 'calcul' | 'schema' | 'posee'
                + les mêmes données que dans contenu.js (questions, texte, items…).

   Champs en plus, pour tous les exercices (facultatifs) :
   • pourquoi   : à quoi sert l'exercice (affiché avec l'adaptation HPI) ;
   • defi       : une question bonus pour aller plus loin (HPI) ;
   • defiReponse: une réponse possible, montrée sur demande.
   • consigneOrigine : la consigne exacte du professeur, quand « consigne » est
                une version simplifiée (bouton « Voir la consigne d'origine ») ;
   • traduction : la consigne dans la langue de l'élève allophone
                (profil.js → langue), lue avec une voix de cette langue.

   ADAPTATIONS (profil.js → adaptations, cumulables) : Claude écrit les
   devoirs de la photo en tenant compte de chacune.
   • dys  : phrases courtes, mots simples, tout est lu à voix haute,
            peu de texte par écran, choix plutôt qu'écriture ;
   • tdah : exercices courts (6 questions au plus, sinon on coupe en deux),
            barre de progression, pause de 2 minutes proposée entre deux exercices ;
   • tsa  : consignes explicites, sans sous-entendu ni second degré ;
            le plan de chaque exercice est affiché, les devoirs se font dans l'ordre,
            pas de confettis ;
   • hpi  : on dit pourquoi on fait l'exercice, un défi bonus à la fin,
            moins de répétitions ; les QCM s'affichent en entier, d'un coup.
   • moteur : tout au toucher ; réponses dictées au micro (QCM, nombres,
            chiffres de l'opération posée, rédaction) ; boutons du côté de la
            main valide ; les calculs en « posee » plutôt qu'en ligne.
   • dyscalculie : aide-mémoire 📋 (table de Pythagore) toujours à portée,
            opérations posées guidées colonne par colonne, calculatrice 🧮
            si le PAP l'autorise (réglage de l'espace parents).
   • malvoyance : texte énorme, contraste fort, tout est lu.
   • allophone : consigne simplifiée, lue, et traduite (champ « traduction »).

   NOUVELLE SEMAINE : on DÉPLACE l'objet ci-dessous dans js/devoirs-archives.js
   (il devient un « ancien devoir », toujours jouable pour réviser),
   puis on écrit ici les nouveaux devoirs avec un nouvel id (la date du lundi).
   ========================================================= */
window.ZDEVOIRS = {
  id: 'demarrage', titre: 'Pour commencer (en attendant tes vrais devoirs)',
  items: [
    {
      id: 'homophones', type: 'activite', moteur: 'trous', pour: 'Lundi', titre: 'Échauffement : a / à, et / est',
      consigne: 'Choisis le bon mot dans chaque phrase.',
      pourquoi: 'Ce sont les fautes les plus fréquentes à la dictée du brevet.',
      phrases: [
        { t: 'Malik {a|à} rendez-vous {à|a} la salle de sport.', aide: 'Malik avait rendez-vous : « a ».' },
        { t: 'Le volant {est|et} léger {et|est} rapide.', aide: 'Le volant était léger : « est ».' },
        { t: 'Evan {a|à} gagné son match {à|a} 21 points.' }
      ]
    },
    {
      id: 'nature', type: 'activite', moteur: 'qcm', pour: 'Mercredi', titre: 'La nature des mots',
      consigne: 'Pour chaque mot, choisis sa nature.',
      questions: [
        { q: '« Le gardien plonge. » Nature de « gardien » ?', choix: ['Un nom', 'Un verbe', 'Un adjectif'] },
        { q: '« Il court vite. » Nature de « vite » ?', choix: ['Un adverbe', 'Un adjectif', 'Un nom'] },
        { q: '« Il le lance. » Nature de « le » ?', choix: ['Un pronom', 'Un déterminant', 'Un nom'] }
      ]
    },
    {
      id: 'sujet', type: 'sujet', pour: 'Vendredi', titre: 'Le verbe et le sujet',
      consigne: 'Encadre en rouge le verbe conjugué et souligne en bleu le sujet.',
      phrases: [
        'S:Le S:gardien V:plonge sur sa gauche.',
        'À la mi-temps, S:les S:joueurs V:rentrent au vestiaire.',
        'S:Mon S:cousin V:a v?:marqué deux buts.'
      ]
    }
  ]
};
