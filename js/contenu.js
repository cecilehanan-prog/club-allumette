/* =========================================================
   CONTENU : LES ACTIVITÉS D'EVAN (3e, brevet)
   ---------------------------------------------------------
   Priorité absolue : le français (5 tuiles), avec des aides pour
   « voir » ce qu'on lit et des astuces pour retenir.
   Puis SVT, technologie, maths (diagnostic) et l'histoire-géo,
   où Evan brille (tuile de jeux « Le Tour du monde »).

   Sources : programmes de cycle 4 (2020) et fiches de
   bibliotheque-programmes (3e.md, methodes/brevet.md,
   rediger-un-recit.md, commentaire-litteraire.md,
   developpement-construit.md).
   Les textes de lecture sont écrits pour l'appli (pas d'extraits
   protégés). Les citations d'auteurs sont des classiques du
   domaine public, vérifiées.

   En plus du canevas (appli d'Evan seulement) :
   • texte : un texte qui reste affiché au-dessus de chaque question
     (qcm, trous, schéma, rédaction…), repliable d'un toucher.
   ========================================================= */

/* ---------- Dessins : la carte de France ---------- */
var EVAN_SVG = (function () {
  const P = (lon, lat) => [Math.round((lon + 5.2) * 16.6), Math.round((51.4 - lat) * 24)];
  const poly = (l) => l.map(([lo, la]) => P(lo, la).join(',')).join(' ');
  const FRANCE = [[2.55, 51.09], [2.9, 50.7], [3.6, 50.45], [4.2, 50.0], [4.85, 50.15], [5.4, 49.6], [6.2, 49.5], [6.75, 49.17], [7.6, 49.05], [8.2, 48.97],
    [7.8, 48.5], [7.55, 47.6], [7.0, 47.45], [6.9, 47.3], [6.1, 46.6], [6.15, 46.15], [6.8, 46.4], [7.0, 45.9], [6.65, 45.1], [7.05, 44.7], [6.9, 44.3], [7.5, 43.78],
    [7.0, 43.55], [6.6, 43.2], [6.0, 43.1], [5.4, 43.2], [4.8, 43.4], [4.0, 43.55], [3.5, 43.28], [3.05, 42.9], [3.15, 42.43], [2.5, 42.35], [1.7, 42.5], [0.7, 42.8],
    [-0.3, 42.8], [-1.4, 43.05], [-1.78, 43.37], [-1.45, 43.6], [-1.2, 44.6], [-1.1, 45.5], [-1.2, 46.2], [-2.0, 46.8], [-2.2, 47.25], [-3.0, 47.5], [-4.3, 47.8],
    [-4.6, 48.3], [-4.75, 48.55], [-4.0, 48.72], [-3.0, 48.82], [-2.0, 48.65], [-1.6, 48.65], [-1.6, 49.2], [-1.95, 49.7], [-1.25, 49.7], [-1.1, 49.35], [-0.2, 49.3],
    [0.2, 49.45], [1.2, 49.95], [1.6, 50.4], [1.6, 50.9]];
  const CORSE = [[9.4, 43.0], [9.55, 42.5], [9.4, 41.6], [9.2, 41.37], [8.8, 41.6], [8.6, 41.9], [8.6, 42.3], [8.9, 42.6], [9.3, 42.75]];
  const carte = `<svg viewBox="0 0 330 262" xmlns="http://www.w3.org/2000/svg"><rect width="330" height="262" fill="#dbeafe"/>
    <polygon points="${poly(FRANCE)}" fill="#fef3c7" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="${poly(CORSE)}" fill="#fef3c7" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/></svg>`;
  /* un point de la carte : { x, y, bonne, aide } */
  const pt = (lon, lat, bonne, aide) => { const [x, y] = P(lon, lat); return { x, y, bonne, aide }; };
  return { carte, pt };
})();

/* ---------- Dessins : les scènes à reconstituer d'après un texte ---------- */
var EVAN_SCENES = {
  /* Plan du gymnase, vu de haut. L'entrée est en bas. */
  gymnase: `<svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="260" fill="#f8fafc"/>
    <rect x="15" y="15" width="270" height="230" fill="#fde68a" stroke="#334155" stroke-width="5"/>
    <rect x="20" y="20" width="260" height="38" fill="#cbd5e1"/><path d="M20 30 H280 M20 40 H280 M20 50 H280" stroke="#94a3b8" stroke-width="2"/>
    <rect x="95" y="75" width="110" height="140" fill="#86efac" stroke="#fff" stroke-width="3"/><path d="M95 110 H205 M95 180 H205 M150 75 V110 M150 180 V215" stroke="#fff" stroke-width="2"/>
    <path d="M85 145 H215" stroke="#475569" stroke-width="5" stroke-dasharray="4 3"/>
    <rect x="35" y="110" width="22" height="70" rx="3" fill="#a8a29e"/>
    <rect x="17" y="120" width="8" height="45" fill="#1f2937"/>
    <rect x="215" y="240" width="50" height="10" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>
    <circle cx="255" cy="215" r="9" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
    <text x="150" y="257" font-size="10" text-anchor="middle" fill="#334155" font-family="Arial">tu entres par ici ⬆</text></svg>`,
  /* Paysage : premier plan en bas, arrière-plan en haut. */
  port: `<svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="260" fill="#fde7c7"/>
    <circle cx="55" cy="55" r="20" fill="#fb923c"/>
    <path d="M0 110 L60 60 L105 95 L150 40 L205 90 L250 55 L300 100 V130 H0 Z" fill="#94a3b8"/>
    <path d="M45 72 L60 60 L74 71 Z M137 52 L150 40 L163 52 Z M240 63 L250 55 L260 63 Z" fill="#fff"/>
    <path d="M0 175 Q80 110 170 120 Q230 125 300 160 V185 H0 Z" fill="#a3e635"/>
    ${[[70, 150], [90, 140], [110, 146], [130, 136], [150, 142], [170, 138], [100, 160], [140, 158]].map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="13" fill="#fff" stroke="#78716c"/>`).join('')}
    <rect x="118" y="105" width="14" height="28" fill="#fff" stroke="#78716c"/><path d="M116 105 L125 82 L134 105 Z" fill="#78716c"/>
    <path d="M225 165 L270 160 L285 175 L215 178 Z" fill="#57534e"/>
    <rect x="243" y="110" width="12" height="50" fill="#fff" stroke="#b91c1c" stroke-width="2"/><rect x="243" y="122" width="12" height="9" fill="#dc2626"/><rect x="243" y="142" width="12" height="9" fill="#dc2626"/><rect x="241" y="102" width="16" height="9" fill="#fde047" stroke="#57534e"/>
    <rect y="178" width="300" height="82" fill="#38bdf8"/><path d="M20 200 Q60 190 100 200" stroke="#fdba74" stroke-width="4" fill="none"/>
    <rect x="0" y="232" width="300" height="12" fill="#a8a29e"/>
    ${[60, 120, 180].map(x => `<path d="M${x} 222 h40 l-8 10 h-24 z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>`).join('')}</svg>`,
  /* La pièce abandonnée, vue de la porte : le fond en haut, l'entrée en bas. */
  piece: `<svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="260" fill="#1f2937"/>
    <path d="M40 30 H260 L290 250 H10 Z" fill="#57534e"/><rect x="40" y="30" width="220" height="80" fill="#78716c"/>
    <path d="M125 110 V60 H175 V110 Z" fill="#292524" stroke="#a8a29e" stroke-width="4"/><rect x="118" y="52" width="64" height="9" fill="#a8a29e"/>
    <rect x="62" y="45" width="22" height="62" fill="#44403c" stroke="#a8a29e" stroke-width="2"/><circle cx="73" cy="60" r="8" fill="#e7e5e4"/><path d="M73 60 V53" stroke="#111" stroke-width="2"/>
    <path d="M85 140 H215 L225 185 H75 Z" fill="#7c5a3a" stroke="#3f2a1a" stroke-width="2"/>
    ${[110, 150, 190].map(x => `<ellipse cx="${x}" cy="162" rx="11" ry="6" fill="#e7e5e4"/>`).join('')}
    <path d="M262 70 L278 74 L282 140 L266 136 Z" fill="#cbd5e1" stroke="#a8a29e" stroke-width="2"/><path d="M268 95 L278 105 L272 112" stroke="#1f2937" stroke-width="2" fill="none"/>
    <path d="M266 110 L150 230" stroke="#fef08a" stroke-width="10" opacity=".25"/>
    <rect x="125" y="215" width="50" height="28" fill="#3f2a1a" stroke="#a16207" stroke-width="2"/><path d="M125 215 L118 200 L168 200 L175 215" fill="#57534e" stroke="#a16207" stroke-width="2"/></svg>`,
  /* De la cellule au gène (SVT) */
  adn: `<svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="260" fill="#f0fdf4"/>
    <ellipse cx="70" cy="80" rx="58" ry="48" fill="#fef9c3" stroke="#a16207" stroke-width="3"/><circle cx="78" cy="78" r="20" fill="#c4b5fd" stroke="#6d28d9" stroke-width="3"/>
    <path d="M100 70 L160 40 M100 92 L160 125" stroke="#64748b" stroke-dasharray="4 3"/>
    <path d="M182 50 L218 110 M218 50 L182 110" stroke="#7c3aed" stroke-width="12" stroke-linecap="round"/>
    <path d="M200 120 L200 150" stroke="#64748b" stroke-dasharray="4 3"/>
    ${Array.from({ length: 9 }, (_, i) => { const y = 160 + i * 10, dx = Math.sin(i * 0.8) * 22; return `<circle cx="${200 - dx}" cy="${y}" r="3.5" fill="#2563eb"/><circle cx="${200 + dx}" cy="${y}" r="3.5" fill="#dc2626"/><path d="M${200 - dx} ${y} H${200 + dx}" stroke="#94a3b8" stroke-width="2"/>`; }).join('')}
    <rect x="168" y="186" width="64" height="32" fill="none" stroke="#16a34a" stroke-width="3" stroke-dasharray="5 3" rx="6"/></svg>`
};

window.ZCONTENU = {

  /* ===================== FRANÇAIS : GRAMMAIRE ET ORTHOGRAPHE ===================== */
  francais: [
    { id: 'classes', type: 'qcm', titre: 'La nature des mots', notion: 'Grammaire : les classes de mots',
      rappel: 'La nature (ou classe) d’un mot ne change jamais : c’est sa « carte d’identité » dans le dictionnaire. Nom, verbe, adjectif, déterminant, pronom, adverbe, préposition, conjonction.',
      paliers: [
        { questions: [
          { q: '« Le gardien plonge. » Quelle est la nature de « gardien » ?', choix: ['Un nom', 'Un verbe', 'Un adjectif'], explication: 'On peut mettre « le » devant : c’est un nom.' },
          { q: '« Evan court vite. » Quelle est la nature de « vite » ?', choix: ['Un adverbe', 'Un adjectif', 'Un verbe'], explication: 'Il précise le verbe et ne s’accorde jamais : c’est un adverbe.' },
          { q: '« Une raquette légère. » Quelle est la nature de « légère » ?', choix: ['Un adjectif', 'Un nom', 'Un adverbe'], explication: 'Il décrit le nom raquette et s’accorde avec lui : adjectif.' },
          { q: '« Il le lance. » Quelle est la nature de « le » ?', choix: ['Un pronom', 'Un déterminant', 'Un nom'], explication: '« le » remplace un nom (le volant) devant un verbe : c’est un pronom. Devant un nom, ce serait un déterminant.' },
          { q: '« Malik joue avec son cousin. » Quelle est la nature de « avec » ?', choix: ['Une préposition', 'Une conjonction', 'Un adverbe'], explication: 'À, de, avec, pour, sans, dans… : des prépositions. Elles introduisent un groupe de mots.' }] },
        { questions: [
          { q: '« Il pleut, mais le match continue. » Quelle est la nature de « mais » ?', choix: ['Une conjonction de coordination', 'Une préposition', 'Un adverbe'], explication: 'Mais, ou, et, donc, or, ni, car : les conjonctions de coordination.' },
          { q: '« Je sais que tu vas gagner. » Quelle est la nature de « que » ?', choix: ['Une conjonction de subordination', 'Un pronom relatif', 'Un adverbe'], explication: 'Ici, « que » relie le verbe « sais » à la proposition qui suit, sans remplacer de nom : conjonction de subordination.' },
          { q: '« Le joueur que tu vois est mon cousin. » Quelle est la nature de « que » ?', choix: ['Un pronom relatif', 'Une conjonction de subordination', 'Un déterminant'], explication: 'Il remplace « le joueur » : c’est un pronom relatif.' },
          { q: '« Leurs maillots sont neufs. » Quelle est la nature de « Leurs » ?', choix: ['Un déterminant possessif', 'Un pronom personnel', 'Un adjectif'], explication: 'Devant un nom (maillots), c’est un déterminant possessif.' },
          { q: '« Courir me fait du bien. » Quelle est la nature de « Courir » ?', choix: ['Un verbe à l’infinitif', 'Un nom', 'Un adverbe'], explication: 'C’est un verbe à l’infinitif, ici sujet de « fait ».' }] },
        { questions: [
          { q: '« Tout le monde est arrivé. » Nature de « Tout » ?', choix: ['Un déterminant (indéfini)', 'Un adverbe', 'Un pronom'], explication: 'Il accompagne le groupe nominal « le monde » : déterminant indéfini.' },
          { q: '« Ils sont tout contents. » Nature de « tout » ?', choix: ['Un adverbe', 'Un déterminant', 'Un pronom'], explication: 'Il veut dire « tout à fait » et modifie l’adjectif : adverbe.' },
          { q: '« Le vaincu salue le vainqueur. » Nature de « vaincu » ?', choix: ['Un nom (adjectif employé comme nom)', 'Un verbe conjugué', 'Un adverbe'], explication: 'Avec le déterminant « le », vaincu devient un nom.' },
          { q: '« Dont », dans « le match dont je parle », est…', choix: ['Un pronom relatif', 'Une préposition', 'Une conjonction de coordination'], explication: 'Qui, que, quoi, dont, où, lequel : les pronoms relatifs.' }] }
      ] },
    { id: 'fonctions', type: 'qcm', titre: 'Les fonctions dans la phrase', notion: 'Grammaire : sujet, COD, COI, attribut, CC',
      rappel: 'La fonction, c’est le rôle du mot dans CETTE phrase. Sujet : qui est-ce qui ? COD : verbe + quoi ? / qui ? COI : verbe + à quoi ? de quoi ? Attribut : après être, paraître, sembler, devenir, rester… Complément circonstanciel : où ? quand ? comment ? pourquoi ? (on peut le déplacer ou le supprimer).',
      paliers: [
        { questions: [
          { q: '« Malik frappe le ballon. » Fonction de « le ballon » ?', choix: ['COD', 'Sujet', 'COI'], explication: 'Malik frappe quoi ? le ballon : COD.' },
          { q: '« Le volant passe au-dessus du filet. » Fonction de « Le volant » ?', choix: ['Sujet', 'COD', 'Attribut du sujet'], explication: 'Qui est-ce qui passe ? Le volant : sujet.' },
          { q: '« Evan parle à son entraîneur. » Fonction de « à son entraîneur » ?', choix: ['COI', 'COD', 'Complément circonstanciel'], explication: 'Il parle à qui ? avec « à » : COI.' },
          { q: '« Le terrain est glissant. » Fonction de « glissant » ?', choix: ['Attribut du sujet', 'COD', 'Épithète'], explication: 'Après le verbe « être », il dit comment est le sujet : attribut du sujet.' },
          { q: '« Samedi, nous jouons à Lyon. » Fonction de « Samedi » ?', choix: ['Complément circonstanciel de temps', 'Sujet', 'COD'], explication: 'Quand ? Samedi. On peut le déplacer : CC de temps.' }] },
        { questions: [
          { q: '« Ils ont gagné grâce à leur défense. » Fonction de « grâce à leur défense » ?', choix: ['CC de cause', 'CC de but', 'COI'], explication: 'Pourquoi ont-ils gagné ? À cause de… grâce à… : la cause.' },
          { q: '« Il s’entraîne pour progresser. » Fonction de « pour progresser » ?', choix: ['CC de but', 'CC de cause', 'COD'], explication: 'Dans quel but ? pour… : le but.' },
          { q: '« Le capitaine semble fatigué. » Fonction de « fatigué » ?', choix: ['Attribut du sujet', 'COD', 'Complément du nom'], explication: '« sembler » est un verbe d’état : attribut.' },
          { q: '« Un maillot en coton » : fonction de « en coton » ?', choix: ['Complément du nom', 'COD', 'CC de manière'], explication: 'Il complète le nom « maillot » : complément du nom.' },
          { q: '« La raquette neuve d’Evan » : fonction de « neuve » ?', choix: ['Épithète du nom', 'Attribut du sujet', 'COD'], explication: 'Collé au nom, sans verbe : épithète.' }] },
        { questions: [
          { q: '« Le but a été marqué par l’attaquant. » Fonction de « par l’attaquant » ?', choix: ['Complément d’agent', 'COI', 'CC de moyen'], explication: 'Phrase passive : celui qui fait l’action est le complément d’agent.' },
          { q: '« On l’a élu capitaine. » Fonction de « capitaine » ?', choix: ['Attribut du COD', 'COD', 'Attribut du sujet'], explication: 'Il dit ce qu’est devenu « l’ » (le COD) : attribut du COD.' },
          { q: '« Il donne son maillot à Malik. » Fonction de « son maillot » et de « à Malik » ?', choix: ['COD et COS (second complément)', 'COI et COD', 'Sujet et COI'], explication: 'Donner quelque chose (COD) à quelqu’un (COS, ou COI second).' },
          { q: '« Bien que fatigué, il a terminé la course. » Fonction de « Bien que fatigué » ?', choix: ['CC de concession (d’opposition)', 'CC de cause', 'CC de temps'], explication: 'Bien que, même si, malgré : une opposition, une concession.' }] }
      ] },
    { id: 'subordonnees', type: 'qcm', titre: 'Les propositions subordonnées', notion: 'Grammaire : la phrase complexe',
      rappel: 'Une phrase complexe a plusieurs verbes conjugués, donc plusieurs propositions. RELATIVE : commence par qui, que, dont, où, lequel… et complète un NOM. COMPLÉTIVE : commence par « que » et complète un VERBE (je pense que…). CIRCONSTANCIELLE : quand, parce que, pour que, si, bien que… et donne une circonstance.',
      paliers: [
        { questions: [
          { q: 'Combien de propositions ? « Le match commence et les supporters chantent. »', choix: ['Deux', 'Une', 'Trois'], explication: 'Deux verbes conjugués : commence, chantent. Donc deux propositions.' },
          { q: '« Le joueur qui porte le numéro 10 est rapide. » La subordonnée est…', choix: ['Relative', 'Complétive', 'Circonstancielle'], explication: '« qui » remplace « le joueur » et complète ce nom : relative.' },
          { q: '« Je pense que nous allons gagner. » La subordonnée est…', choix: ['Complétive', 'Relative', 'Circonstancielle'], explication: 'Elle complète le verbe « pense » : complétive (COD).' },
          { q: '« Quand l’arbitre siffle, le match commence. » La subordonnée est…', choix: ['Circonstancielle de temps', 'Relative', 'Complétive'], explication: '« Quand » : une circonstance de temps.' }] },
        { questions: [
          { q: '« Il a perdu parce qu’il était blessé. » La subordonnée exprime…', choix: ['La cause', 'La conséquence', 'Le but'], explication: 'Parce que, puisque, comme : la cause.' },
          { q: '« Il s’entraîne pour que son équipe gagne. » La subordonnée exprime…', choix: ['Le but', 'La cause', 'Le temps'], explication: 'Pour que, afin que (+ subjonctif) : le but.' },
          { q: '« Il a tant couru qu’il est épuisé. » La subordonnée exprime…', choix: ['La conséquence', 'La cause', 'L’opposition'], explication: 'Si… que, tant… que, si bien que : la conséquence.' },
          { q: '« Si tu révises, tu réussiras. » La subordonnée exprime…', choix: ['La condition (hypothèse)', 'Le temps', 'La cause'], explication: 'Si + condition : hypothèse.' },
          { q: '« Le stade où nous jouons est immense. » Que complète la relative ?', choix: ['Le nom « stade »', 'Le verbe « est »', 'L’adjectif « immense »'], explication: 'Une relative complète toujours un nom, son antécédent.' }] },
        { questions: [
          { q: '« Bien qu’il pleuve, nous jouerons. » La subordonnée exprime…', choix: ['L’opposition (concession)', 'La cause', 'La condition'], explication: 'Bien que, quoique, même si : la concession.' },
          { q: '« Je me demande s’il viendra. » Cette subordonnée est…', choix: ['Interrogative indirecte', 'Circonstancielle de condition', 'Relative'], explication: 'Après « se demander », « si » introduit une question indirecte.' },
          { q: '« Le livre dont je t’ai parlé est passionnant. » Fonction de la relative ?', choix: ['Complément de l’antécédent « livre »', 'COD de « est »', 'Sujet'], explication: 'La relative complète l’antécédent « livre ».' },
          { q: '« Qu’il gagne ou qu’il perde, il reste calme. » La subordonnée exprime…', choix: ['L’opposition', 'Le but', 'Le temps'], explication: 'Que… ou que… : peu importe la situation, c’est une concession.' }] }
      ] },
    { id: 'passive', type: 'trous', titre: 'Voix active, voix passive', notion: 'Grammaire : la voix passive',
      rappel: 'Voix active : le sujet FAIT l’action (L’arbitre siffle la faute). Voix passive : le sujet SUBIT l’action (La faute est sifflée par l’arbitre). On garde le temps du verbe actif sur l’auxiliaire « être », et le participe s’accorde avec le sujet.',
      paliers: [
        { phrases: [
          { t: 'Le gardien arrête le tir. → Le tir {est arrêté|arrête|a arrêté} par le gardien.', aide: 'Présent actif → « est » + participe passé.' },
          { t: 'Malik marque le but. → Le but {est marqué|marque|était marqué} par Malik.' },
          { t: 'Les supporters encouragent l’équipe. → L’équipe {est encouragée|est encouragé|encourage} par les supporters.', aide: 'L’équipe est féminin : on accorde le participe.' }] },
        { phrases: [
          { t: 'L’arbitre a sifflé la fin. → La fin {a été sifflée|est sifflée|a sifflé} par l’arbitre.', aide: 'Passé composé actif → « a été » + participe.' },
          { t: 'Le coach choisira les joueurs. → Les joueurs {seront choisis|sont choisis|seront choisi} par le coach.', aide: 'Futur actif → « seront ». Et joueurs : masculin pluriel.' },
          { t: 'Le public applaudissait les athlètes. → Les athlètes {étaient applaudis|sont applaudis|étaient applaudi} par le public.' }] },
        { phrases: [
          { t: 'La nouvelle salle {a été inaugurée|a inauguré|est inauguré} hier par la maire.', aide: 'La salle subit l’action : passif, féminin.' },
          { t: 'Quelle phrase est à la voix passive ? {Les vestiaires sont nettoyés chaque soir.|Les joueurs sont partis tôt.|Le match est fini depuis une heure.}', aide: 'Cherche celle où on peut ajouter « par quelqu’un ».' },
          { t: 'Les règles du badminton {ont été fixées|ont fixé|ont été fixé} au XIXe siècle.' }] }
      ] },
    { id: 'discours', type: 'trous', titre: 'Du discours direct au discours indirect', notion: 'Grammaire : le discours rapporté',
      rappel: 'Discours direct : on recopie les paroles, avec guillemets. Discours indirect : on les intègre avec « que » ou « si », sans guillemets. On change les pronoms (je → il), parfois les temps (au passé : présent → imparfait, futur → conditionnel) et les mots de temps (demain → le lendemain).',
      paliers: [
        { phrases: [
          { t: 'Malik dit : « Je suis prêt. » → Malik dit qu’{il est|je suis|il était} prêt.', aide: 'Verbe introducteur au présent : le temps ne change pas. « je » devient « il ».' },
          { t: 'Evan demande : « Tu viens ? » → Evan demande {si|que|qu’} je viens.', aide: 'Une question fermée devient « si ».' },
          { t: 'Le coach affirme : « Nous gagnerons. » → Le coach affirme qu’{ils gagneront|nous gagnerons|ils gagneraient}.' }] },
        { phrases: [
          { t: 'Malik a dit : « Je suis prêt. » → Malik a dit qu’il {était|est|sera} prêt.', aide: 'Verbe introducteur au passé : le présent devient imparfait.' },
          { t: 'Il a promis : « Je viendrai demain. » → Il a promis qu’il {viendrait|viendra|vient} {le lendemain|demain|hier}.', aide: 'Futur → conditionnel ; demain → le lendemain.' },
          { t: 'Elle a demandé : « Où est le gymnase ? » → Elle a demandé {où était|où est|qu’était} le gymnase.' }] },
        { phrases: [
          { t: 'Il a avoué : « J’ai perdu mes clés hier. » → Il a avoué qu’il {avait perdu|a perdu|perdait} ses clés {la veille|hier|le lendemain}.', aide: 'Passé composé → plus-que-parfait ; hier → la veille.' },
          { t: 'L’entraîneur nous a ordonné : « Courez ! » → L’entraîneur nous a ordonné {de courir|que courez|si nous courons}.', aide: 'Un ordre devient « de + infinitif ».' },
          { t: 'Elle s’est exclamée : « Ici, tout est calme ! » → Elle s’est exclamée que, {là|ici|demain}, tout {était|est|sera} calme.' }] }
      ] },
    { id: 'temps', type: 'qcm', titre: 'Les temps et les modes', notion: 'Conjugaison',
      rappel: 'Les temps simples : présent, imparfait, passé simple, futur, conditionnel présent. Les temps composés (auxiliaire + participe) : passé composé, plus-que-parfait, passé antérieur, futur antérieur. Les modes : indicatif (le réel), subjonctif (souhait, doute : « que je sois »), impératif (ordre), conditionnel (hypothèse).',
      paliers: [
        { questions: [
          { q: '« Il marquait souvent. » Quel temps ?', choix: ['Imparfait', 'Passé simple', 'Passé composé'], explication: 'Terminaison -ait : imparfait (action qui dure ou se répète).' },
          { q: '« Soudain, il tira. » Quel temps ?', choix: ['Passé simple', 'Imparfait', 'Présent'], explication: 'Action soudaine et brève dans un récit : passé simple.' },
          { q: '« Nous gagnerons. » Quel temps ?', choix: ['Futur simple', 'Conditionnel présent', 'Présent'], explication: '-rons : futur. Le conditionnel serait « gagnerions ».' },
          { q: '« J’ai couru. » Quel temps ?', choix: ['Passé composé', 'Plus-que-parfait', 'Passé simple'], explication: 'Auxiliaire au présent (ai) + participe : passé composé.' }] },
        { questions: [
          { q: '« Il avait couru. » Quel temps ?', choix: ['Plus-que-parfait', 'Passé composé', 'Imparfait'], explication: 'Auxiliaire à l’imparfait (avait) + participe : plus-que-parfait.' },
          { q: '« Si j’étais rapide, je gagnerais. » Mode de « gagnerais » ?', choix: ['Conditionnel', 'Indicatif futur', 'Subjonctif'], explication: 'Une hypothèse avec « si » + imparfait : conditionnel.' },
          { q: '« Il faut que tu viennes. » Mode de « viennes » ?', choix: ['Subjonctif', 'Indicatif', 'Impératif'], explication: 'Après « il faut que » : subjonctif.' },
          { q: '« Passe-moi le ballon ! » Mode ?', choix: ['Impératif', 'Subjonctif', 'Indicatif'], explication: 'Un ordre, sans sujet exprimé : impératif.' }] },
        { questions: [
          { q: '« Quand il eut fini, il partit. » Temps de « eut fini » ?', choix: ['Passé antérieur', 'Plus-que-parfait', 'Passé composé'], explication: 'Auxiliaire au passé simple (eut) + participe : passé antérieur.' },
          { q: '« Demain, j’aurai terminé. » Temps ?', choix: ['Futur antérieur', 'Conditionnel passé', 'Passé composé'], explication: 'Auxiliaire au futur (aurai) + participe : futur antérieur.' },
          { q: '« J’aurais aimé jouer. » Temps ?', choix: ['Conditionnel passé', 'Futur antérieur', 'Plus-que-parfait'], explication: 'Auxiliaire au conditionnel (aurais) + participe : conditionnel passé.' },
          { q: 'Dans un récit au passé, quel temps pour décrire le décor ?', choix: ['L’imparfait', 'Le passé simple', 'Le futur'], explication: 'Imparfait = arrière-plan, décor ; passé simple = actions de premier plan.' }] }
      ] },
    { id: 'participe', type: 'trous', titre: 'L’accord du participe passé', notion: 'Orthographe grammaticale',
      rappel: 'Avec ÊTRE : accord avec le sujet (Elles sont parties). Avec AVOIR : pas d’accord avec le sujet ! On accorde seulement avec le COD s’il est placé AVANT le verbe (Les buts qu’il a marqués). Infinitif ou participe ? Remplace par « vendre / vendu ».',
      paliers: [
        { phrases: [
          { t: 'Les joueuses sont {arrivées|arrivé|arrivés} en retard.', aide: 'Avec « être », on accorde avec le sujet : les joueuses.' },
          { t: 'Malik a {marqué|marqués|marquée} deux buts.', aide: 'Avec « avoir », le COD (deux buts) est après : pas d’accord.' },
          { t: 'Il faut {jouer|joué|jouez} collectif.', aide: 'Remplace par « vendre » : il faut vendre → infinitif.' },
          { t: 'Le match est {terminé|terminer|terminés}.', aide: 'Remplace : le match est vendu → participe passé.' }] },
        { phrases: [
          { t: 'Les buts qu’il a {marqués|marqué|marquées} étaient magnifiques.', aide: '« qu’ » = les buts, COD placé AVANT « a » : accord masculin pluriel.' },
          { t: 'La raquette ? Je l’ai {cassée|cassé|cassés}.', aide: '« l’ » = la raquette, COD placé avant : féminin.' },
          { t: 'Elles ont {gagné|gagnées|gagnés} la finale.', aide: 'COD après le verbe : pas d’accord avec avoir.' },
          { t: 'Quelles médailles as-tu {gagnées|gagné|gagnés} ?', aide: 'Quelles médailles = COD placé avant.' }] },
        { phrases: [
          { t: 'Elles se sont {lavé|lavées|lavés} les mains.', aide: 'Verbe pronominal : se laver QUOI ? les mains (COD après) → pas d’accord.' },
          { t: 'Elles se sont {lavées|lavé|lavés} avant le match.', aide: 'Elles ont lavé qui ? se (= elles), placé avant : accord.' },
          { t: 'Ils se sont {parlé|parlés|parlée} après la défaite.', aide: 'Parler À quelqu’un : « se » est COI, donc pas d’accord.' },
          { t: 'Les efforts qu’il a {fallu|fallus|fallue} ont payé.', aide: '« falloir » est impersonnel : jamais d’accord.' }] }
      ] },
    { id: 'homophones', type: 'trous', titre: 'Les homophones', notion: 'Orthographe : les mots qui se prononcent pareil',
      rappel: 'a / à → « avait ». et / est → « était ». son / sont → « étaient ». ces / ses → ses = les siens. c’est / s’est → « cela est » ou verbe en se. on / ont → « avaient ». ou / où → « ou bien » ; où = le lieu, le temps.',
      paliers: [
        { phrases: [
          { t: 'Evan {a|à} rendez-vous {à|a} 18 heures.', aide: 'Evan avait rendez-vous : « a ».' },
          { t: 'Le terrain {est|et} sec {et|est} rapide.', aide: 'Le terrain était sec : « est ».' },
          { t: 'Les joueurs {sont|son} prêts avec {son|sont} coach.', aide: 'Ils étaient prêts : « sont ».' },
          { t: '{On|Ont} dit qu’ils {ont|on} gagné.', aide: 'Ils avaient gagné : « ont ». « On » = il, quelqu’un.' },
          { t: 'Tu préfères le foot {ou|où} le badminton ? Je ne sais pas {où|ou} est le gymnase.', aide: 'Ou bien le badminton ? → ou. Le lieu → où.' }] },
        { phrases: [
          { t: 'Malik range {ses|ces|c’est} chaussures dans {son|sont} sac.', aide: 'Les siennes : « ses ».' },
          { t: '{Ces|Ses|C’est} volants-là sont abîmés.', aide: 'On les montre (ces volants-là) : « ces ».' },
          { t: '{C’est|S’est|Ses} mon cousin qui {s’est|c’est|ses} blessé.', aide: 'Cela est mon cousin → c’est. Il s’est blessé (se blesser) → s’est.' },
          { t: 'Il {peut|peu|peux} gagner, même s’il dort {peu|peut|peux}.', aide: 'Il pouvait gagner → peut. Peu = pas beaucoup.' },
          { t: 'Je {leur|leurs} ai prêté {leurs|leur} raquettes.', aide: '« leur » devant un verbe = lui (invariable). Devant un nom pluriel : leurs.' }] },
        { phrases: [
          { t: '{Quel|Qu’elle|Quelle} belle action ! Je crois {qu’elle|quelle|quel} va marquer.', aide: 'Qu’il va marquer → qu’elle. Devant un nom : quel / quelle.' },
          { t: 'Il est parti {sans|s’en|sang} dire au revoir, et il {s’en|sans|cent} souvient encore.', aide: 'Se souvenir de cela → s’en. Sans = le contraire de avec.' },
          { t: 'Il n’aime {ni|n’y} le froid {ni|n’y} la pluie, et il {n’y|ni} va jamais.', aide: 'N’y = ne… y (il ne va pas là-bas).' },
          { t: '{Quoique|Quoi que} fatigué, il a joué. {Quoi que|Quoique} tu dises, je viendrai.', aide: 'Quoique = bien que. Quoi que = quelle que soit la chose que.' },
          { t: 'Je {mangerai|mangerais} des pâtes demain. Si j’avais faim, je {mangerais|mangerai}.', aide: 'Remplace par « nous » : nous mangerons (futur → -ai), nous mangerions (conditionnel → -ais).' }] }
      ] },
    { id: 'conjugaison', type: 'trous', titre: 'Conjuguer sans faute', notion: 'Conjugaison : imparfait, passé simple, présent',
      rappel: 'Passé simple : 1er groupe -ai, -as, -a, -âmes, -âtes, -èrent. Autres groupes : -is ou -us (il prit, il courut, il vint). Imparfait : -ais, -ais, -ait, -ions, -iez, -aient.',
      paliers: [
        { phrases: [
          { t: 'Hier, nous {jouions|jouons|jouerons} au parc quand il {commença|commencait|commence} à pleuvoir.', aide: 'Commença : avec une cédille devant A.' },
          { t: 'Ils {coururent|courèrent|courirent} jusqu’au vestiaire.', aide: 'Courir : ils coururent (passé simple en -urent).' },
          { t: 'Je {pris|prit|prenai} mon sac et je {partis|partit|partai}.', aide: 'Avec « je » : -s.' }] },
        { phrases: [
          { t: 'Il {vint|venut|vena} me voir et me {tendit|tenda|tendut} la main.' },
          { t: 'Nous {voulions|voulons|voullions} gagner, mais nous {perdîmes|perdâmes|perdimes}.', aide: 'Passé simple de perdre avec nous : -îmes.' },
          { t: 'Elle {appela|appella|appellât} son cousin.', aide: 'Appeler : un seul L au passé simple.' }] },
        { phrases: [
          { t: 'Il faut que tu {sois|soit|es} à l’heure et que nous {ayons|ayions|avons} nos affaires.', aide: 'Subjonctif : que tu sois, que nous ayons (pas de I après le Y).' },
          { t: 'Quand il {eut|eût|eu} fini, il {s’assit|s’assied|s’asseya}.' },
          { t: 'Si tu {venais|viendrais|viens} samedi, nous {jouerions|jouerons|jouions} ensemble.', aide: 'Si + imparfait, puis conditionnel. Jamais de conditionnel après si.' }] }
      ] },
    { id: 'mots-pieges', type: 'orthographe', titre: 'Les mots pièges du brevet', notion: 'Orthographe lexicale',
      mots: [
        { id: 'neanmoins', s: 'n[é]-an-moin(s)', e: '⚖️', ph: 'Il était fatigué ; néanmoins, il a joué.', hint: 'Néanmoins : N É, puis A N, et un S muet.' },
        { id: 'quelquefois', s: '[qu]el-[qu]e-foi(s)', e: '🔂', ph: 'Quelquefois, Malik vient au gymnase.', hint: 'Deux fois Q U, et fois avec son S.' },
        { id: 'davantage', s: 'da-v[an]-ta-ge', e: '➕', ph: 'Il faut s’entraîner davantage.', hint: 'Davantage s’écrit en un seul mot.' },
        { id: 'parmi', s: 'par-mi', e: '👥', ph: 'Il est parmi les meilleurs.', hint: 'Parmi n’a jamais de S.' },
        { id: 'malgre', s: 'mal-gr[é]', e: '🌧️', ph: 'Nous avons joué malgré la pluie.', hint: 'Malgré finit par un É.' },
        { id: 'aussitot', s: 'au-[ss]i-t[ô](t)', e: '⚡', ph: 'Il est reparti aussitôt.', hint: 'Deux S, un accent circonflexe sur le O, un T muet.' },
        { id: 'conscience', s: 'con-[sc]i-[en][ce]', e: '🧠', ph: 'Il a pris conscience de ses progrès.', hint: 'S C au milieu, et E N C E à la fin.' },
        { id: 'atmosphere', s: 'at-mo-s[ph]è-re', e: '🌫️', ph: 'Une atmosphère étrange régnait.', hint: 'P H fait F.' },
        { id: 'apparaitre', s: 'a[pp]a-r[aî]-tre', e: '👻', ph: 'On vit apparaître une silhouette.', hint: 'Deux P, un R, et l’accent sur le I (on peut aussi l’écrire sans).' },
        { id: 'silhouette', s: 'sil-[h]ou-e[tt]e', e: '🕴️', ph: 'Une silhouette se découpait dans la nuit.', hint: 'Un H caché après le L, et deux T.' }
      ] },
    { id: 'lexique', type: 'paires', titre: 'Les mots et leur famille', notion: 'Lexique : préfixes, suffixes, étymologie',
      consigne: 'Relie chaque préfixe ou racine à son sens.',
      paliers: [
        { paires: [['in- / im- (impossible)', 'le contraire'], ['re- (refaire)', 'de nouveau'], ['pré- (prévoir)', 'avant'], ['-able (jouable)', 'qu’on peut'], ['-eur (joueur)', 'celui qui fait']] },
        { paires: [['bio- (biologie)', 'la vie'], ['géo- (géographie)', 'la terre'], ['-logie', 'l’étude, la science'], ['chrono- (chronomètre)', 'le temps'], ['auto- (autobiographie)', 'soi-même']] },
        { paires: [['hydro- (hydraulique)', 'l’eau'], ['-phobe (claustrophobe)', 'qui a peur de'], ['anthropo- (anthropologie)', 'l’être humain'], ['poly- (polygone)', 'plusieurs'], ['-cide (insecticide)', 'qui tue']] }
      ] }
  ],

  /* ===================== LIRE ET IMAGINER : VOIR CE QU'ON LIT ===================== */
  lire: [
    { id: 'methode-voir', type: 'cartes', titre: 'Ma méthode pour « voir » un texte', notion: 'Méthode : faire le film dans sa tête',
      rappel: 'Une description, c’est un plan à reconstruire. Comme un coach qui dessine la tactique au tableau : on place d’abord le décor, puis les éléments, puis on ajoute couleurs, sons et ambiance.',
      cartes: [
        { recto: 'Étape 1 : quand je lis une description, je cherche d’abord…', verso: 'OÙ on est (une salle, une plage, une ville) et QUI regarde. C’est le cadre du dessin.' },
        { recto: 'Étape 2 : quels mots me disent où placer les choses ?', verso: 'Les indicateurs de lieu : à gauche, à droite, au fond, au centre, devant, derrière, au-dessus, au premier plan, à l’arrière-plan.' },
        { recto: 'Étape 3 : je relève les éléments un par un…', verso: 'Je fais une liste : chaque nom d’objet ou de personne = un élément à placer sur mon schéma.' },
        { recto: 'Étape 4 : je fais un schéma rapide.', verso: 'Un rectangle pour le lieu, des ronds ou des croix pour les éléments, une flèche pour celui qui regarde. Pas besoin de savoir dessiner !' },
        { recto: 'Étape 5 : j’ajoute les cinq sens.', verso: 'Couleurs et lumière (la vue), bruits (l’ouïe), odeurs (l’odorat), matières et température (le toucher), goûts.' },
        { recto: 'Étape 6 : je trouve l’ambiance.', verso: 'Un seul adjectif : calme, inquiétante, joyeuse, triste… et je cherche deux mots du texte qui le prouvent.' },
        { recto: '« Au premier plan » veut dire…', verso: 'Le plus près de celui qui regarde (en bas d’une image).' },
        { recto: '« À l’arrière-plan » veut dire…', verso: 'Le plus loin, au fond (en haut d’une image de paysage).' }
      ] },
    { id: 'scenes', type: 'schema', titre: 'Reconstruis la scène', notion: 'Compréhension : du texte au schéma',
      consigne: 'Lis le texte. Puis retrouve chaque élément sur le dessin, grâce aux mots qui disent où il est.',
      paliers: [
        { texteTitre: 'Le gymnase (texte écrit pour l’appli)', svg: EVAN_SCENES.gymnase,
          texte: 'Quand j’entre dans le gymnase, le terrain de badminton est juste devant moi, au centre de la salle. Le filet le coupe en deux.\n\nTout au fond, contre le mur, les gradins montent en escalier. Sur la gauche du terrain, le banc des joueurs attend, couvert de sacs. Collé au mur de gauche, derrière le banc, le tableau d’affichage montre le score.\n\nÀ droite, juste à côté de la porte vitrée par laquelle je suis entré, ronronne une fontaine à eau.',
          points: [{ x: 150, y: 38, bonne: 'Gradins', aide: 'Tout au fond, contre le mur.' }, { x: 120, y: 145, bonne: 'Filet', aide: 'Il coupe le terrain en deux.' },
            { x: 46, y: 145, bonne: 'Banc', aide: 'Sur la gauche du terrain.' }, { x: 21, y: 100, bonne: 'Tableau', aide: 'Collé au mur de gauche, derrière le banc.' },
            { x: 240, y: 245, bonne: 'Porte', aide: 'Celle par laquelle tu es entré, en bas.' }, { x: 255, y: 205, bonne: 'Fontaine', aide: 'À droite, à côté de la porte.' }],
          intrus: ['Vestiaire', 'Panier'] },
        { texteTitre: 'Le petit port (texte écrit pour l’appli)', svg: EVAN_SCENES.port,
          texte: 'Au premier plan, trois barques bleues dorment le long du quai de pierre. Derrière le port, au second plan, le village grimpe sur la colline : ses maisons blanches se serrent autour d’une église au clocher pointu.\n\nÀ droite du village, un phare rayé de rouge et de blanc se dresse sur les rochers.\n\nTout au fond, à l’arrière-plan, des montagnes aux sommets enneigés ferment l’horizon. Dans le ciel, à gauche, le soleil se couche et teinte l’eau d’orange.',
          points: [{ x: 140, y: 225, bonne: 'Barques', aide: 'Au premier plan, le long du quai.' }, { x: 40, y: 238, bonne: 'Quai', aide: 'Les barques sont rangées le long de lui.' },
            { x: 125, y: 92, bonne: 'Clocher', aide: 'Au milieu des maisons blanches, pointu.' }, { x: 249, y: 135, bonne: 'Phare', aide: 'À droite du village, sur les rochers.' },
            { x: 150, y: 55, bonne: 'Montagnes', aide: 'Tout au fond, à l’arrière-plan.' }, { x: 55, y: 55, bonne: 'Soleil', aide: 'Dans le ciel, à gauche.' }],
          intrus: ['Forêt', 'Pont'] },
        { texteTitre: 'La pièce abandonnée (texte écrit pour l’appli)', svg: EVAN_SCENES.piece,
          texte: 'La porte grinça. Face à moi, contre le mur du fond, une cheminée éteinte bâillait comme une bouche noire. Sur sa gauche, une haute horloge immobile marquait minuit depuis des années.\n\nUne longue table occupait le milieu de la pièce ; on y avait laissé trois assiettes, comme si les convives allaient revenir.\n\nLe seul rayon de lumière tombait d’une fenêtre étroite, sur le mur de droite, dont un carreau était brisé. À mes pieds, juste devant moi, une trappe entrouverte laissait monter une odeur de terre humide.',
          points: [{ x: 150, y: 85, bonne: 'Cheminée', aide: 'Face à toi, contre le mur du fond, comme une bouche noire.' }, { x: 73, y: 90, bonne: 'Horloge', aide: 'À gauche de la cheminée, haute et immobile.' },
            { x: 150, y: 140, bonne: 'Table', aide: 'Au milieu de la pièce.' }, { x: 110, y: 162, bonne: 'Assiettes', aide: 'Posées sur la table.' },
            { x: 272, y: 120, bonne: 'Fenêtre', aide: 'Sur le mur de droite, avec un carreau brisé.' }, { x: 150, y: 229, bonne: 'Trappe', aide: 'À tes pieds, juste devant toi.' }],
          intrus: ['Escalier', 'Lit', 'Miroir'] }
      ] },
    { id: 'indices', type: 'qcm', titre: 'Relève les indices', notion: 'Compréhension : lire entre les lignes',
      consigne: 'Le texte reste affiché en haut. Pour chaque question, cherche le mot qui prouve ta réponse.',
      paliers: [
        { texteTitre: 'Le petit port', texte: 'Au premier plan, trois barques bleues dorment le long du quai de pierre. Derrière le port, au second plan, le village grimpe sur la colline : ses maisons blanches se serrent autour d’une église au clocher pointu.\n\nÀ droite du village, un phare rayé de rouge et de blanc se dresse sur les rochers.\n\nTout au fond, à l’arrière-plan, des montagnes aux sommets enneigés ferment l’horizon. Dans le ciel, à gauche, le soleil se couche et teinte l’eau d’orange.',
          questions: [
            { q: 'Quel élément est le plus proche de celui qui regarde ?', choix: ['Les barques', 'Le phare', 'Les montagnes'], aide: 'Cherche « au premier plan ».', explication: '« Au premier plan » = le plus près : les barques.' },
            { q: 'À quel moment de la journée sommes-nous ?', choix: ['Le soir', 'Le matin', 'À midi'], aide: 'Que fait le soleil ?', explication: '« le soleil se couche » : c’est le soir.' },
            { q: '« trois barques bleues dorment » : que veut dire « dorment » ici ?', choix: ['Elles sont immobiles, au calme', 'Des marins dorment dedans', 'Elles coulent'], explication: 'C’est une personnification : les barques ne bougent pas, tout est calme.' },
            { q: 'Quelle est l’ambiance de cette description ?', choix: ['Calme et paisible', 'Inquiétante', 'Agitée et bruyante'], explication: 'Barques qui dorment, soleil couchant, lumière orange : une ambiance paisible.' },
            { q: '« le village grimpe sur la colline » : comment sont placées les maisons ?', choix: ['Elles montent sur la pente', 'Elles sont au bord de l’eau', 'Elles sont toutes au sommet'], explication: '« grimpe » : les maisons s’étagent sur la pente.' }] },
        { texteTitre: 'Le nouveau gardien (texte écrit pour l’appli)', texte: 'Le nouveau gardien entra dans le vestiaire en baissant la tête pour ne pas heurter le haut de la porte. Ses gants, énormes, pendaient au bout de ses bras comme deux pelles.\n\nIl ne dit pas un mot. Il posa son sac dans un coin, s’assit sur le banc et laça ses chaussures avec une lenteur appliquée, double nœud, triple nœud. Quand le capitaine lui tendit la main, il sursauta, puis la serra en rougissant jusqu’aux oreilles.',
          questions: [
            { q: 'Comment est le gardien physiquement ?', choix: ['Très grand', 'Petit et rapide', 'Gros et lent'], aide: 'Pourquoi baisse-t-il la tête en passant la porte ?', explication: 'Il doit baisser la tête pour passer la porte : il est très grand.' },
            { q: '« comme deux pelles » : quelle figure, et que montre-t-elle ?', choix: ['Une comparaison : ses mains sont immenses', 'Une métaphore : il travaille au jardin', 'Une hyperbole : il a froid'], explication: 'Le mot « comme » : une comparaison qui montre la taille de ses mains.' },
            { q: 'Quel trait de caractère montre « il ne dit pas un mot… il rougit » ?', choix: ['Il est timide', 'Il est en colère', 'Il est prétentieux'], explication: 'Silence, sursaut, rougeur : des indices de timidité. Le texte ne le dit pas : on le déduit.' },
            { q: '« double nœud, triple nœud » montre qu’il est…', choix: ['Soigneux, il veut bien faire', 'Pressé', 'Maladroit'], explication: 'Il prend son temps et vérifie : il est appliqué, sans doute un peu stressé.' },
            { q: 'Pourquoi l’auteur ne dit-il jamais « il est timide » ?', choix: ['Pour que le lecteur le devine grâce aux indices', 'Parce qu’il a oublié', 'Parce que le gardien n’est pas timide'], explication: 'On montre au lieu de dire : le lecteur fait le portrait lui-même.' }] },
        { texteTitre: 'La pièce abandonnée', texte: 'La porte grinça. Face à moi, contre le mur du fond, une cheminée éteinte bâillait comme une bouche noire. Sur sa gauche, une haute horloge immobile marquait minuit depuis des années.\n\nUne longue table occupait le milieu de la pièce ; on y avait laissé trois assiettes, comme si les convives allaient revenir.\n\nLe seul rayon de lumière tombait d’une fenêtre étroite, sur le mur de droite, dont un carreau était brisé. À mes pieds, juste devant moi, une trappe entrouverte laissait monter une odeur de terre humide.',
          questions: [
            { q: 'Quels sens sont utilisés dans ce texte ?', choix: ['La vue, l’ouïe et l’odorat', 'Seulement la vue', 'Le goût et le toucher'], aide: 'Cherche un bruit et une odeur.', explication: 'La porte grinça (ouïe), la cheminée, la lumière (vue), l’odeur de terre (odorat).' },
            { q: '« une cheminée éteinte bâillait comme une bouche noire » : quel effet ?', choix: ['La pièce semble vivante et menaçante', 'La pièce semble chaude et accueillante', 'On apprend que quelqu’un dort'], explication: 'Comparaison + personnification : la cheminée devient une bouche prête à avaler. C’est inquiétant.' },
            { q: 'Quel indice montre que la pièce est abandonnée depuis longtemps ?', choix: ['L’horloge marque minuit depuis des années', 'Il y a trois assiettes', 'La porte s’ouvre'], explication: 'L’horloge arrêtée « depuis des années ».' },
            { q: 'À quel registre appartient ce texte ?', choix: ['Fantastique (ou inquiétant)', 'Comique', 'Lyrique'], explication: 'Mystère, obscurité, objets étranges : l’ambiance du registre fantastique.' },
            { q: '« comme si les convives allaient revenir » : que ressent le narrateur ?', choix: ['Un malaise : quelqu’un pourrait surgir', 'De la joie : il va dîner', 'De l’ennui'], explication: 'Les assiettes laissées créent l’impression d’une présence invisible.' }] }
      ] },
    { id: 'cinq-sens', type: 'paires', titre: 'Les cinq sens dans un texte', notion: 'Compréhension : les sensations',
      consigne: 'Relie chaque passage au sens qu’il fait travailler.',
      paires: [['La porte grinça.', 'L’ouïe'], ['Une odeur de terre humide', 'L’odorat'], ['Des chiffres rouges sur le tableau', 'La vue'], ['Le sable brûlant sous ses pieds', 'Le toucher'], ['Le goût salé des larmes', 'Le goût']] },
    { id: 'plans', type: 'ordre', titre: 'Du plus proche au plus loin', notion: 'Se repérer dans une description',
      consigne: 'Range les éléments du plus proche au plus loin de celui qui regarde.',
      series: [
        ['Au premier plan : les barques', 'Au second plan : le village', 'À l’arrière-plan : les montagnes'],
        ['À mes pieds : la trappe', 'Au milieu de la pièce : la table', 'Contre le mur du fond : la cheminée'],
        ['Devant moi : la ligne de fond de court', 'Au centre : le filet', 'Tout au fond : les gradins']
      ] },
    { id: 'film', type: 'redaction', titre: 'Le film dans ma tête', notion: 'Méthode : visualiser avant de répondre',
      consigne: 'On reprend la pièce abandonnée, étape par étape. Tu peux aussi faire ton schéma sur une feuille.',
      texteTitre: 'La pièce abandonnée', texte: 'La porte grinça. Face à moi, contre le mur du fond, une cheminée éteinte bâillait comme une bouche noire. Sur sa gauche, une haute horloge immobile marquait minuit depuis des années.\n\nUne longue table occupait le milieu de la pièce ; on y avait laissé trois assiettes, comme si les convives allaient revenir.\n\nLe seul rayon de lumière tombait d’une fenêtre étroite, sur le mur de droite, dont un carreau était brisé. À mes pieds, juste devant moi, une trappe entrouverte laissait monter une odeur de terre humide.',
      etapes: [
        { titre: 'Le cadre', consigne: 'Où sommes-nous ? Qui regarde, et d’où ?', mots: ['une pièce', 'le narrateur', 'depuis la porte'], aide: 'Exemple : On est dans une vieille pièce. Le narrateur est à la porte.', lignes: 2 },
        { titre: 'Les éléments', consigne: 'Fais la liste des objets, avec leur place.', mots: ['au fond', 'à gauche', 'au milieu', 'à droite', 'devant'], aide: 'Une ligne par objet : la cheminée, au fond…', lignes: 5 },
        { titre: 'Les sensations', consigne: 'Qu’est-ce qu’on voit, entend, sent ?', mots: ['grincement', 'obscurité', 'odeur', 'humide'], lignes: 3 },
        { titre: 'L’ambiance', consigne: 'Un adjectif pour l’ambiance, et deux mots du texte qui le prouvent.', mots: ['inquiétante', 'mystérieuse', 'parce que'], aide: 'Exemple : L’ambiance est inquiétante, car la cheminée « bâillait » et l’horloge est « immobile ».', lignes: 3 }
      ],
      checklist: ['J’ai placé au moins 5 éléments', 'J’ai utilisé des mots de lieu', 'J’ai cité le texte entre guillemets', 'J’ai relu mes phrases'] },
    { id: 'decrire', type: 'redaction', titre: 'À toi de faire voir', notion: 'Écriture : décrire un lieu',
      consigne: 'Décris ton terrain de foot ou ton gymnase pour que Malik puisse le dessiner sans l’avoir vu.',
      etapes: [
        { titre: 'Où tu te places', consigne: 'D’où regardes-tu ? Qu’est-ce qu’il y a juste devant toi ?', debut: 'Quand j’arrive, ', mots: ['devant moi', 'au premier plan'], lignes: 2 },
        { titre: 'Le centre', consigne: 'Qu’y a-t-il au milieu ?', mots: ['au centre', 'le filet', 'la ligne médiane', 'le rond central'], lignes: 2 },
        { titre: 'Les côtés et le fond', consigne: 'À gauche, à droite, au fond ?', mots: ['à gauche', 'à droite', 'au fond', 'contre le mur'], lignes: 3 },
        { titre: 'Les sensations', consigne: 'Un bruit, une odeur, une lumière.', mots: ['le crissement des baskets', 'l’odeur de l’herbe', 'les projecteurs'], lignes: 3 }
      ],
      checklist: ['On peut faire un plan avec mon texte', 'J’ai utilisé au moins 4 mots de lieu', 'J’ai mis au moins deux sensations', 'J’ai écouté mon texte'] }
  ],

  /* ===================== FIGURES DE STYLE (toutes celles du programme) ===================== */
  figures: [
    { id: 'fiches', type: 'cartes', titre: 'Les fiches des figures', notion: 'À retenir : définition, exemple, astuce',
      rappel: 'Chaque carte : le nom de la figure, un exemple, et un truc pour s’en souvenir. Les cartes reviennent tant que tu ne les sais pas.',
      cartes: [
        { recto: 'Comparaison', verso: 'Rapproche deux choses AVEC un mot outil : comme, tel, pareil à, ressembler à. « Il fonce comme une fusée. » Astuce : Comparaison = Comme (deux C).' },
        { recto: 'Métaphore', verso: 'Une image SANS mot outil. « Ce gardien est un mur. » Astuce : la Métaphore Mélange directement les deux choses.' },
        { recto: 'Personnification', verso: 'Donne à une chose des actions ou des sentiments humains. « Le vent hurle. » Astuce : on en fait une PERSONNE.' },
        { recto: 'Hyperbole', verso: 'Une exagération. « Je meurs de faim. » Astuce : HYPER = trop, comme un hypermarché.' },
        { recto: 'Litote', verso: 'Dire moins pour faire entendre plus. « Va, je ne te hais point » (Corneille) = je t’aime. « Ce n’est pas mal » = c’est très bien.' },
        { recto: 'Euphémisme', verso: 'Adoucir une réalité dure ou triste. « Il nous a quittés » = il est mort. Astuce : EU = bien, en grec : on dit les choses « gentiment ».' },
        { recto: 'Antithèse', verso: 'Deux idées opposées dans la même phrase. « Je vis, je meurs » (Louise Labé).' },
        { recto: 'Oxymore', verso: 'Deux mots contraires COLLÉS dans le même groupe. « Cette obscure clarté qui tombe des étoiles » (Corneille). Astuce : antithèse = contraires dans la phrase ; oxymore = contraires collés.' },
        { recto: 'Anaphore', verso: 'Le même mot répété en DÉBUT de phrases ou de vers. « Rome, l’unique objet… Rome, à qui… Rome qui… » (Corneille). Effet : insistance, rythme.' },
        { recto: 'Gradation', verso: 'Des mots de plus en plus forts (ou faibles), comme un escalier. « Va, cours, vole, et nous venge » (Corneille).' },
        { recto: 'Énumération (accumulation)', verso: 'Une liste de mots ou de groupes. « Des maillots, des chaussettes, des gourdes, des sacs traînaient partout. » Effet : abondance, désordre.' },
        { recto: 'Périphrase', verso: 'Remplacer un mot par une expression qui le désigne. « Le roi des animaux » = le lion. « La Ville lumière » = Paris. Astuce : PÉRI = autour : on tourne autour du mot.' },
        { recto: 'Métonymie', verso: 'Désigner une chose par une autre qui lui est liée. « Boire un verre » (le contenu), « Le stade se lève » (les spectateurs).' },
        { recto: 'Chiasme', verso: 'Deux groupes construits en miroir (A B B A). « Il faut manger pour vivre et non pas vivre pour manger » (Molière). Astuce : comme la lettre grecque χ, en croix.' },
        { recto: 'Allitération', verso: 'Répétition d’un son CONSONNE. « Pour qui sont ces serpents qui sifflent sur vos têtes ? » (Racine) : le S siffle comme les serpents.' },
        { recto: 'Assonance', verso: 'Répétition d’un son VOYELLE. « Les sanglots longs des violons de l’automne » (Verlaine) : le son « on » rend la mélancolie.' },
        { recto: 'Parallélisme', verso: 'Deux phrases ou groupes construits pareil. « Il attaque à droite, il défend à gauche. »' },
        { recto: 'Ironie (antiphrase)', verso: 'Dire le contraire de ce qu’on pense pour se moquer. Après une passe ratée : « Bravo, quelle passe magnifique ! »' }
      ] },
    { id: 'reconnaitre', type: 'qcm', titre: 'Reconnais la figure', notion: 'Identifier une figure de style',
      paliers: [
        { questions: [
          { q: '« Il dribble comme un magicien. »', choix: ['Comparaison', 'Métaphore', 'Personnification'], explication: 'Le mot outil « comme » : comparaison.' },
          { q: '« Ce joueur est une flèche. »', choix: ['Métaphore', 'Comparaison', 'Hyperbole'], explication: 'Une image, sans mot outil : métaphore.' },
          { q: '« Le ballon caresse le filet. »', choix: ['Personnification', 'Comparaison', 'Litote'], explication: 'Le ballon fait un geste humain : personnification.' },
          { q: '« J’ai couru des milliers de kilomètres ce matin ! »', choix: ['Hyperbole', 'Euphémisme', 'Métaphore'], explication: 'Une énorme exagération : hyperbole.' },
          { q: '« Le volant, tel un oiseau blanc, survole le filet. »', choix: ['Comparaison', 'Métaphore', 'Anaphore'], explication: '« tel » est un mot outil de comparaison.' }] },
        { questions: [
          { q: '« Il n’est pas bête. » (pour dire qu’il est très intelligent)', choix: ['Litote', 'Hyperbole', 'Ironie'], explication: 'Dire moins pour faire entendre plus : litote.' },
          { q: '« Il dribble, il accélère, il frappe, il marque ! »', choix: ['Gradation', 'Antithèse', 'Chiasme'], explication: 'Les actions montent jusqu’au but : gradation (c’est aussi une énumération).' },
          { q: '« Un silence assourdissant »', choix: ['Oxymore', 'Antithèse', 'Hyperbole'], explication: 'Deux mots contraires collés : oxymore.' },
          { q: '« Ici, la joie ; là-bas, la tristesse. »', choix: ['Antithèse', 'Oxymore', 'Litote'], explication: 'Deux idées opposées dans la phrase, pas collées : antithèse.' },
          { q: '« Nous jouerons. Nous lutterons. Nous gagnerons. »', choix: ['Anaphore', 'Allitération', 'Périphrase'], explication: '« Nous » répété en tête de chaque phrase : anaphore.' },
          { q: '« Il nous a quittés l’hiver dernier. »', choix: ['Euphémisme', 'Litote', 'Métonymie'], explication: 'On adoucit l’idée de la mort : euphémisme.' }] },
        { questions: [
          { q: '« Le pays du Soleil-Levant » (le Japon)', choix: ['Périphrase', 'Métonymie', 'Métaphore'], explication: 'Une expression à la place du nom : périphrase.' },
          { q: '« Tout le stade chante. »', choix: ['Métonymie', 'Hyperbole', 'Personnification'], explication: 'Le stade = les supporters qui sont dedans : métonymie.' },
          { q: '« Il faut manger pour vivre et non pas vivre pour manger. » (Molière)', choix: ['Chiasme', 'Parallélisme', 'Antithèse'], explication: 'Manger / vivre / vivre / manger : en miroir, A B B A.' },
          { q: '« Pour qui sont ces serpents qui sifflent sur vos têtes ? » (Racine)', choix: ['Allitération en S', 'Assonance en I', 'Anaphore'], explication: 'Le son consonne S répété imite le sifflement : allitération.' },
          { q: '« Les sanglots longs des violons de l’automne » (Verlaine)', choix: ['Assonance en « on »', 'Allitération en L', 'Chiasme'], explication: 'Le son voyelle « on » répété : assonance.' },
          { q: 'Après un but contre son camp : « Génial, vraiment bravo ! »', choix: ['Ironie (antiphrase)', 'Litote', 'Hyperbole'], explication: 'On dit le contraire de ce qu’on pense : ironie.' }] }
      ] },
    { id: 'figure-exemple', type: 'paires', titre: 'Chaque figure à son exemple', notion: 'Figures de style',
      paliers: [
        { paires: [['Comparaison', 'Rapide comme l’éclair'], ['Métaphore', 'Une pluie de buts'], ['Personnification', 'Le vent gémit'], ['Hyperbole', 'Je te l’ai dit cent fois']] },
        { paires: [['Litote', 'Ce n’est pas mauvais'], ['Oxymore', 'Une douce violence'], ['Anaphore', 'Toujours lui, toujours lui…'], ['Gradation', 'Un pas, une course, un sprint'], ['Euphémisme', 'Les personnes âgées']] },
        { paires: [['Périphrase', 'L’astre du jour'], ['Métonymie', 'Boire un verre'], ['Chiasme', 'Un pour tous, tous pour un'], ['Allitération', 'Tic-tac, toc, la pendule tape'], ['Antithèse', 'Il était le jour, elle était la nuit']] }
      ] },
    { id: 'effets', type: 'qcm', titre: 'À quoi sert la figure ?', notion: 'Interpréter : l’effet sur le lecteur',
      rappel: 'Au brevet, nommer la figure ne suffit pas : il faut dire son EFFET. « Cette comparaison montre que… », « Cette hyperbole souligne… ».',
      questions: [
        { q: '« Le gardien est un mur. » Quel effet ?', choix: ['Il est impossible à battre', 'Il est immobile et bête', 'Il est très grand'], explication: 'La métaphore du mur montre qu’on ne peut pas passer : il arrête tout.' },
        { q: 'Une énumération de bruits (cris, klaxons, sifflets, chants) crée…', choix: ['Une impression de vacarme et d’agitation', 'Une ambiance calme', 'Un effet comique seulement'], explication: 'L’accumulation donne l’impression que tout arrive en même temps.' },
        { q: 'Une personnification de la nuit (« la nuit avale la ville ») rend la nuit…', choix: ['Menaçante, comme un monstre', 'Rassurante', 'Ridicule'], explication: '« avale » fait de la nuit un être qui dévore : elle devient inquiétante.' },
        { q: 'Une anaphore dans un discours sert à…', choix: ['Insister et marteler une idée', 'Rendre le texte flou', 'Raccourcir le texte'], explication: 'La répétition en début de phrase fixe l’idée dans la tête de celui qui écoute.' },
        { q: 'Une antithèse « riche / pauvre » dans un texte qui dénonce sert à…', choix: ['Montrer l’injustice par le contraste', 'Décrire un paysage', 'Faire rire'], explication: 'Opposer les deux fait ressortir l’inégalité.' }
      ] },
    { id: 'creer', type: 'redaction', titre: 'Commente un match en figures', notion: 'Écriture : créer ses figures',
      consigne: 'Tu es commentateur. Écris une phrase par figure, sur un match de foot ou de badminton.',
      etapes: [
        { titre: 'Une comparaison', consigne: 'Avec « comme » ou « tel ».', debut: 'Il s’envole ', mots: ['comme', 'tel', 'pareil à'], lignes: 2 },
        { titre: 'Une métaphore', consigne: 'Une image sans mot outil.', mots: ['est un', 'une fusée', 'un mur', 'un éclair'], lignes: 2 },
        { titre: 'Une hyperbole', consigne: 'Exagère !', mots: ['des milliers', 'jamais vu', 'à la vitesse de la lumière'], lignes: 2 },
        { titre: 'Une personnification', consigne: 'Le ballon, le volant ou le filet devient vivant.', mots: ['le ballon', 'le filet', 'pleure', 'danse'], lignes: 2 },
        { titre: 'Une gradation', consigne: 'Trois mots de plus en plus forts.', mots: ['il marche, il court, il vole'], lignes: 2 }
      ],
      checklist: ['J’ai écrit les 5 figures', 'J’ai vérifié le mot outil de ma comparaison', 'Pas de mot outil dans ma métaphore', 'J’ai relu mes accords'] }
  ],

  /* ===================== ANALYSER UN TEXTE : LECTURE ANALYTIQUE ET COMMENTAIRE ===================== */
  analyse: [
    { id: 'trio', type: 'ordre', titre: 'Répondre à une question d’analyse', notion: 'Méthode : je relève, je nomme, j’interprète',
      rappel: 'Une bonne réponse d’analyse a toujours le même ordre : l’idée, la citation entre guillemets, le procédé nommé, puis l’effet. Exemple : « Le narrateur a peur. En effet, l’énumération “cris, ombres, craquements” accumule les menaces et fait monter la tension. »',
      consigne: 'Remets les morceaux de la réponse dans le bon ordre.',
      series: [
        ['Je reprends les mots de la question', 'Je cite le texte entre guillemets', 'Je nomme le procédé', 'J’explique l’effet produit'],
        ['Le personnage est timide.', 'En effet, « il rougit jusqu’aux oreilles ».', 'C’est une hyperbole,', 'qui montre à quel point il est gêné.'],
        ['La pièce paraît menaçante.', 'La cheminée « bâillait comme une bouche noire » :', 'cette comparaison personnifie la cheminée', 'et la transforme en monstre prêt à avaler le narrateur.']
      ] },
    { id: 'narrateur', type: 'qcm', titre: 'Qui raconte ? Qui voit ?', notion: 'Énonciation et point de vue',
      rappel: 'Narrateur interne : un personnage raconte (je) ou on ne sait que ce qu’il voit et pense. Point de vue externe : on voit de l’extérieur, comme une caméra, sans connaître les pensées. Omniscient : le narrateur sait tout, même les pensées de tous.',
      questions: [
        { q: '« J’entrai dans le vestiaire, le cœur battant. » Le narrateur est…', choix: ['Un personnage de l’histoire (interne)', 'Extérieur à l’histoire', 'L’auteur qui parle au lecteur'], explication: '« je » participe à l’action : narrateur personnage, point de vue interne.' },
        { q: '« Un homme entra. Il posa son sac et sortit sans un mot. » Le point de vue est…', choix: ['Externe', 'Interne', 'Omniscient'], explication: 'On ne connaît ni son nom ni ses pensées : comme une caméra, point de vue externe.' },
        { q: '« Evan pensait à sa défaite, tandis que Malik, lui, se réjouissait en secret. » Le point de vue est…', choix: ['Omniscient', 'Externe', 'Interne'], explication: 'On connaît les pensées des deux personnages : omniscient.' },
        { q: 'Dans une autobiographie, le narrateur est…', choix: ['L’auteur lui-même, qui raconte sa vie', 'Un personnage inventé', 'Toujours à la 3e personne'], explication: 'Auteur = narrateur = personnage principal : c’est le pacte autobiographique.' },
        { q: 'À quoi sert le point de vue interne ?', choix: ['À partager les émotions du personnage', 'À tout savoir sur tout le monde', 'À rester neutre'], explication: 'On vit l’histoire de l’intérieur, avec ses peurs et ses doutes.' }
      ] },
    { id: 'registres', type: 'paires', titre: 'Les registres', notion: 'L’effet que veut produire le texte',
      rappel: 'Le registre, c’est l’émotion visée. Comique : faire rire. Tragique : un destin auquel on n’échappe pas. Pathétique : faire pitié. Lyrique : exprimer ses sentiments. Épique : grandir un héros. Fantastique : hésiter entre réel et surnaturel. Satirique : se moquer pour dénoncer.',
      paliers: [
        { paires: [['Comique', 'Faire rire'], ['Pathétique', 'Faire pitié, émouvoir'], ['Lyrique', 'Exprimer ses sentiments'], ['Épique', 'Grandir un héros']] },
        { paires: [['Tragique', 'Un destin auquel on n’échappe pas'], ['Fantastique', 'Hésiter entre réel et surnaturel'], ['Satirique', 'Se moquer pour dénoncer'], ['Polémique', 'Attaquer, combattre une idée']] },
        { paires: [['« Ô douleur ! mon cœur se brise… »', 'Lyrique'], ['Un combat où le héros affronte cent ennemis', 'Épique'], ['Un orphelin qui grelotte dans la neige', 'Pathétique'], ['Un portrait ridicule d’un ministre vaniteux', 'Satirique']] }
      ] },
    { id: 'procedes', type: 'cartes', titre: 'Les outils de l’analyse', notion: 'Procédé → effet',
      cartes: [
        { recto: 'Champ lexical', verso: 'Mots d’un même thème. Effet : installe une ambiance (champ lexical de la peur → angoisse).' },
        { recto: 'Phrases courtes', verso: 'Rythme rapide, tension, action ou émotion forte.' },
        { recto: 'Phrases longues', verso: 'Lenteur, description, rêverie ou étouffement.' },
        { recto: 'Ponctuation expressive (! … ?)', verso: 'Montre l’émotion : surprise, colère, hésitation.' },
        { recto: 'Passé simple / imparfait', verso: 'Passé simple : actions de premier plan. Imparfait : décor, habitudes, arrière-plan.' },
        { recto: 'Présent de narration', verso: 'Un récit au passé raconté au présent : on revit la scène en direct.' },
        { recto: 'Pronoms (je, nous, vous)', verso: 'Qui parle et à qui ? « nous » rassemble, « vous » implique le lecteur.' },
        { recto: 'Modalisation (peut-être, sans doute, hélas)', verso: 'Montre ce que pense celui qui parle : doute, certitude, regret.' },
        { recto: 'Vocabulaire péjoratif / mélioratif', verso: 'Péjoratif : dévalorise (« un bavard »). Mélioratif : valorise (« un orateur »).' }
      ] },
    { id: 'citer', type: 'qcm', titre: 'Bien citer le texte', notion: 'Méthode : la citation',
      questions: [
        { q: 'Comment présente-t-on une citation ?', choix: ['Entre guillemets, avec la ligne', 'En gras', 'On la recopie sans rien'], explication: 'Entre guillemets « … », suivie de la ligne : (l. 4).' },
        { q: 'La citation est trop longue. Que fais-tu ?', choix: ['Je coupe avec […]', 'Je recopie tout le paragraphe', 'Je change les mots'], explication: '[…] montre qu’on a supprimé un passage.' },
        { q: 'Après une citation, il faut…', choix: ['L’expliquer : dire ce qu’elle montre', 'Passer directement à la question suivante', 'La recopier une deuxième fois'], explication: 'Une citation sans explication ne rapporte presque rien.' },
        { q: 'Quelle réponse est la meilleure ?', choix: ['« Le narrateur a peur : “mes mains tremblaient” (l. 3), ce qui montre sa panique. »', '« Il a peur. »', '« Ligne 3. »'], explication: 'Idée + citation + ligne + explication : la réponse complète.' }
      ] },
    { id: 'lecture-analytique', type: 'ordre', titre: 'Les étapes de la lecture analytique', notion: 'Méthode',
      consigne: 'Remets dans l’ordre les étapes pour analyser un texte.',
      series: [['Je lis le texte deux fois, la deuxième fois au crayon', 'Je repère : qui parle, quel genre, quel registre', 'Je résume le texte en une phrase', 'Je surligne les procédés (une couleur par piste)', 'Pour chaque procédé, je me demande : quel effet ?', 'Je regroupe mes remarques en deux grandes idées']] },
    { id: 'commentaire', type: 'redaction', titre: 'Mon premier commentaire', notion: 'Méthode du commentaire, version 3e',
      consigne: 'On commente le texte du nouveau gardien, en deux idées. Chaque paragraphe : idée, citation, procédé, effet.',
      texteTitre: 'Le nouveau gardien', texte: 'Le nouveau gardien entra dans le vestiaire en baissant la tête pour ne pas heurter le haut de la porte. Ses gants, énormes, pendaient au bout de ses bras comme deux pelles.\n\nIl ne dit pas un mot. Il posa son sac dans un coin, s’assit sur le banc et laça ses chaussures avec une lenteur appliquée, double nœud, triple nœud. Quand le capitaine lui tendit la main, il sursauta, puis la serra en rougissant jusqu’aux oreilles.',
      etapes: [
        { titre: 'Introduction', consigne: 'Présente le texte en une phrase, puis pose la question : comment l’auteur fait-il le portrait de ce gardien ? Annonce tes deux idées.', mots: ['Ce texte présente', 'Nous verrons d’abord', 'puis'], aide: 'Exemple : Ce texte présente l’arrivée d’un nouveau gardien. Nous verrons d’abord un géant impressionnant, puis un garçon timide.', lignes: 4 },
        { titre: 'Idée 1 : un géant', consigne: 'Montre qu’il est impressionnant physiquement. Cite et explique.', mots: ['En effet', 'la comparaison', 'cela montre que'], aide: 'Pense à « comme deux pelles » et à la porte.', lignes: 5 },
        { titre: 'Idée 2 : un timide', consigne: 'Montre qu’il est timide, alors que le texte ne le dit jamais.', mots: ['silence', 'rougissant', 'l’hyperbole', 'on devine'], aide: '« jusqu’aux oreilles » est une hyperbole.', lignes: 5 },
        { titre: 'Conclusion', consigne: 'Réponds à la question : le contraste entre le corps et le caractère rend le personnage attachant.', mots: ['Ainsi', 'le contraste', 'attachant'], lignes: 3 }
      ],
      checklist: ['Deux paragraphes, une idée chacun', 'Au moins une citation entre guillemets par paragraphe', 'J’ai nommé les procédés', 'J’ai expliqué chaque effet', 'J’ai relu les accords'] }
  ],

  /* ===================== BREVET DE FRANÇAIS ===================== */
  brevet: [
    { id: 'questions-texte', type: 'qcm', titre: 'Questions sur un texte', notion: 'Brevet, 1re partie : comprendre et analyser',
      consigne: 'Comme au brevet : lis le texte, puis réponds. Le texte reste en haut.',
      paliers: [
        { texteTitre: 'Mon premier match (texte écrit pour l’appli, autobiographie)', texte: 'Je me souviens de mon premier vrai match comme si c’était hier. J’avais neuf ans, un maillot trop grand qui me tombait jusqu’aux genoux et des crampons prêtés par un voisin.\n\nQuand l’arbitre a sifflé, j’ai couru partout, sans réfléchir, comme un chiot lâché dans un jardin. Je n’ai pas touché le ballon une seule fois. Pourtant, à la fin, ma mère m’a serré dans ses bras comme si j’avais gagné la Coupe du monde.\n\nAujourd’hui encore, quand j’enfile un maillot, je repense à ce garçon perdu sur le terrain, et je lui souris.',
          questions: [
            { q: 'Qui raconte cette histoire ?', choix: ['Le narrateur, qui raconte sa propre enfance', 'Un témoin du match', 'L’arbitre'], explication: '« je », des souvenirs : c’est un récit autobiographique.' },
            { q: 'Quels sont les deux moments du récit ?', choix: ['L’enfance (9 ans) et aujourd’hui', 'Le matin et le soir', 'Le début et la fin du match'], explication: '« J’avais neuf ans » puis « Aujourd’hui encore » : le narrateur adulte se souvient.' },
            { q: '« comme un chiot lâché dans un jardin » : quelle figure, quel effet ?', choix: ['Une comparaison qui montre sa joie désordonnée', 'Une métaphore qui montre sa peur', 'Une hyperbole qui montre sa vitesse'], explication: 'Le mot « comme » ; le chiot court partout sans but, plein d’énergie.' },
            { q: 'Quelle est la nature de « Pourtant » ?', choix: ['Un adverbe (connecteur d’opposition)', 'Une conjonction de subordination', 'Une préposition'], explication: 'Il marque l’opposition entre le match raté et la fierté de sa mère.' },
            { q: 'Quel sentiment le narrateur adulte a-t-il pour l’enfant qu’il était ?', choix: ['De la tendresse', 'De la honte', 'De la colère'], explication: '« je lui souris » : il regarde son passé avec tendresse.' },
            { q: 'Temps de « J’avais » et de « a sifflé » ?', choix: ['Imparfait et passé composé', 'Passé simple et imparfait', 'Présent et futur'], explication: 'Avais : imparfait (description). A sifflé : passé composé (action).' }] },
        { texteTitre: 'Lettre du front (texte écrit pour l’appli, 1916)', texte: 'Ma chère maman,\n\nIci, la pluie ne s’arrête jamais. La boue nous avale jusqu’aux genoux, elle entre dans nos bottes, dans nos couvertures, dans notre pain. La nuit, les obus éclairent le ciel comme un orage qui ne finirait pas.\n\nNe t’inquiète pas trop pour moi. Nous sommes une bonne bande de copains, et nous partageons tout : le tabac, les lettres, la peur aussi.\n\nJe pense à la cuisine, à l’odeur du café, à ta voix. Je reviendrai, je te le promets.\n\nTon fils qui t’embrasse,\nLouis',
          questions: [
            { q: 'Quel est le genre de ce texte ?', choix: ['Une lettre', 'Un poème', 'Une pièce de théâtre'], explication: 'Formule d’appel (Ma chère maman), signature : une lettre.' },
            { q: 'Dans quelle guerre se trouve Louis ? Quel indice ?', choix: ['La Première Guerre mondiale : la date 1916 et la boue des tranchées', 'La Seconde Guerre mondiale : les avions', 'La guerre froide : le mur'], explication: '1916, la boue, les obus : les tranchées de 1914-1918.' },
            { q: '« La boue nous avale » : quelle figure ?', choix: ['Une personnification', 'Une comparaison', 'Une litote'], explication: 'La boue fait l’action d’avaler, comme un monstre.' },
            { q: '« dans nos bottes, dans nos couvertures, dans notre pain » : quel effet ?', choix: ['La boue est partout, on ne peut pas y échapper', 'Louis est bien équipé', 'Les soldats mangent bien'], explication: 'L’énumération avec « dans » répété (anaphore) montre que la boue envahit tout.' },
            { q: 'Pourquoi Louis écrit-il « Ne t’inquiète pas trop » ?', choix: ['Pour rassurer sa mère et la protéger', 'Parce que tout va bien', 'Pour se moquer d’elle'], explication: 'Il cache une partie de la vérité pour qu’elle ait moins peur.' },
            { q: '« la peur aussi » : que révèle ce petit groupe en fin de phrase ?', choix: ['Il avoue enfin sa peur, discrètement', 'Il n’a pas peur', 'Il a peur de ses copains'], explication: 'Placé à la fin, il dit la vérité qu’il essayait de cacher.' }] },
        { texteTitre: 'Le dernier arbre (texte écrit pour l’appli, anticipation)', texte: 'En 2150, le dernier arbre de la ville se dressait au milieu d’une place de béton, protégé par une cage de verre. Les écoliers venaient le voir en sortie scolaire, comme on visite un musée.\n\n« Il respire ? » demanda une petite fille en collant son nez contre la vitre.\n\nLe guide sourit tristement. Autrefois, expliqua-t-il, les arbres poussaient partout, gratuitement, et personne ne les regardait. Les gens les abattaient pour construire des parkings.\n\nLa petite fille resta longtemps silencieuse. Puis elle demanda si l’on pouvait en planter un autre.',
          questions: [
            { q: 'À quel genre appartient ce texte ?', choix: ['La science-fiction (anticipation)', 'L’autobiographie', 'La fable'], explication: 'Il imagine le futur (2150) pour faire réfléchir sur le présent.' },
            { q: '« comme on visite un musée » : que comprend-on ?', choix: ['L’arbre est devenu un objet rare, du passé', 'Les enfants s’ennuient', 'L’arbre est en plastique'], explication: 'La comparaison montre qu’un arbre est devenu une curiosité.' },
            { q: 'Quelle phrase est au discours indirect ?', choix: ['« Autrefois, expliqua-t-il, les arbres poussaient partout »', '« Il respire ? » demanda une petite fille', 'Le guide sourit tristement.'], explication: 'Les paroles du guide sont rapportées sans guillemets, intégrées au récit.' },
            { q: 'Que dénonce ce texte ?', choix: ['La destruction de la nature par les humains', 'Les sorties scolaires', 'Les musées trop chers'], explication: 'Les arbres abattus « pour construire des parkings » : une critique de notre époque.' },
            { q: 'Que montre la dernière phrase ?', choix: ['Un espoir : la nouvelle génération peut réparer', 'Que la fille veut partir', 'Que tout est perdu'], explication: 'Elle veut planter un autre arbre : la fin ouvre sur l’espoir.' },
            { q: 'Nature et fonction de « tristement » ?', choix: ['Adverbe, complément circonstanciel de manière', 'Adjectif, épithète', 'Nom, sujet'], explication: 'Il dit comment le guide sourit : adverbe, CC de manière.' }] }
      ] },
    { id: 'reecriture', type: 'trous', titre: 'La réécriture', notion: 'Brevet : transformer un passage',
      rappel: 'Méthode : 1) je repère ce qui change (personne, temps, nombre) ; 2) je souligne TOUS les mots touchés : sujets, verbes, pronoms, possessifs, accords ; 3) je réécris ; 4) je relis chaque accord.',
      paliers: [
        { consigne: 'Réécris en remplaçant « je » par « nous ».', phrases: [
          { t: 'Je prends mon sac. → Nous {prenons|prennons|prenont} {notre|nos|mon} sac.', aide: 'Le possessif change aussi : mon → notre.' },
          { t: 'Je suis arrivé en retard. → Nous {sommes arrivés|sommes arrivé|avons arrivés} en retard.', aide: 'Avec être, le participe s’accorde : arrivés.' },
          { t: 'Je me prépare. → Nous {nous préparons|se préparons|nous préparont}.' }] },
        { consigne: 'Réécris au passé (imparfait et passé simple), avec « elles » au lieu de « il ».', phrases: [
          { t: 'Il entre dans le stade. → Elles {entrèrent|entraient|entrent} dans le stade.', aide: 'Action soudaine : passé simple.' },
          { t: 'Il est fatigué mais il court. → Elles {étaient fatiguées|était fatiguée|étaient fatigués} mais elles {couraient|courraient|courrait}.', aide: 'Courir : un seul R à l’imparfait.' },
          { t: 'Il voit son coach et lui sourit. → Elles {virent|voyèrent|vîmes} {leur|leurs|son} coach et lui {sourirent|souriaient|sourièrent}.' }] },
        { consigne: 'Réécris au discours indirect, et au passé.', phrases: [
          { t: '« Je viendrai demain », dit-il. → Il dit qu’il {viendrait|viendra|venait} {le lendemain|demain|hier}.' },
          { t: '« Nous avons gagné ! » s’écrièrent-elles. → Elles s’écrièrent qu’elles {avaient gagné|ont gagné|avaient gagnées}.', aide: 'Passé composé → plus-que-parfait. COD absent : pas d’accord.' },
          { t: '« Où as-tu mis ta raquette ? » lui demanda sa mère. → Sa mère lui demanda où il {avait mis|a mis|avait mise} {sa|ta|leur} raquette.' }] }
      ] },
    { id: 'dictee', type: 'trous', titre: 'Dictée du brevet : les pièges', notion: 'Brevet : la dictée',
      rappel: 'À chaque mot, je me pose une question : verbe ? qui est le sujet ? participe passé ? avec être ou avoir ? homophone ? pluriel ?',
      paliers: [
        { phrases: [
          { t: 'Les spectateurs {attendaient|attendait|attendais} depuis longtemps, et la pluie {tombait|tombaient|tomber} sans cesse.' },
          { t: 'Les joueurs {sont|son} {rentrés|rentré|rentrer} au vestiaire {où|ou} ils {ont|on} retrouvé leur coach.' },
          { t: 'Ces {vieilles|vieils|vieille} chaussures, je les ai {gardées|gardé|garder} longtemps.' }] },
        { phrases: [
          { t: 'La foule s’est {levée|levé|levés} d’un bond : les deux équipes {s’étaient|c’étaient|s’était} enfin {qualifiées|qualifié|qualifiés}.' },
          { t: '{Quelle|Quel|Qu’elle} émotion lorsque les {cents|cent|sans} premiers supporters {entrèrent|entrerent|entraient} !', aide: 'Cent ne prend un S que s’il est multiplié et finit le nombre (deux cents). Ici, un seul cent : pas de S.' },
          { t: 'Ils {s’en|sans|c’en} souviendront {toute|tout|toutes} leur vie.' }] },
        { phrases: [
          { t: 'Les années qu’il a {passées|passé|passés} loin de chez lui l’ont {changé|changée|changés}.' },
          { t: '{Quelles|Quels|Qu’elles} que soient les difficultés, elles se sont toujours {entraidées|entraidé|entraidés}.' },
          { t: 'La lettre que je t’ai {envoyée|envoyé|envoyer} hier, l’as-tu {reçue|reçu|reçus} ?' }] }
      ] },
    { id: 'imagination', type: 'redaction', titre: 'Sujet d’imagination', notion: 'Brevet : la rédaction (imagination)',
      consigne: 'Sujet : imagine la suite du texte « Le dernier arbre ». La petite fille décide de planter un arbre. Garde le même narrateur (à la 3e personne) et le passé.',
      texteTitre: 'Le dernier arbre', texte: 'En 2150, le dernier arbre de la ville se dressait au milieu d’une place de béton, protégé par une cage de verre. Les écoliers venaient le voir en sortie scolaire, comme on visite un musée.\n\n« Il respire ? » demanda une petite fille en collant son nez contre la vitre.\n\nLe guide sourit tristement. Autrefois, expliqua-t-il, les arbres poussaient partout, gratuitement, et personne ne les regardait. Les gens les abattaient pour construire des parkings.\n\nLa petite fille resta longtemps silencieuse. Puis elle demanda si l’on pouvait en planter un autre.',
      etapes: [
        { titre: 'Je comprends le sujet', consigne: 'Qui raconte ? À quel temps ? Quel genre ?', mots: ['3e personne', 'passé simple et imparfait', 'anticipation'], aide: 'Si tu changes de narrateur ou de temps, tu perds des points.', lignes: 2 },
        { titre: 'Le brouillon', consigne: 'En liste : son idée, l’obstacle, comment elle s’y prend, la fin.', mots: ['une graine', 'interdit', 'en secret', 'des années plus tard'], lignes: 4 },
        { titre: 'Le début', consigne: 'La petite fille trouve une graine ou un moyen. Imparfait pour le décor.', debut: 'Le soir même, ', mots: ['Le soir même', 'elle pensait', 'la ville grise'], lignes: 5 },
        { titre: 'L’obstacle', consigne: 'Quelque chose l’empêche : la loi, le béton, les adultes. Ajoute un dialogue.', mots: ['Soudain', 'Mais', 'tirets', 'guillemets'], lignes: 6 },
        { titre: 'La fin', consigne: 'Que devient l’arbre ? Que change-t-il ?', mots: ['Finalement', 'des années plus tard', 'les premières feuilles'], lignes: 5 },
        { titre: 'Je relis', consigne: 'Relis les verbes (temps) et les accords. Écoute ton texte.', lignes: 1 }
      ],
      checklist: ['Même narrateur (elle) du début à la fin', 'Passé simple pour les actions, imparfait pour le décor', 'Un dialogue bien ponctué', 'Une description avec au moins deux sens', 'J’ai relu accords et homophones'] },
    { id: 'reflexion', type: 'redaction', titre: 'Sujet de réflexion', notion: 'Brevet : la rédaction (réflexion)',
      consigne: 'Sujet : « Le sport peut-il nous apprendre à vivre ensemble ? » Tu donneras ton avis avec des arguments et des exemples.',
      etapes: [
        { titre: 'Les mots clés', consigne: 'Que veut dire « vivre ensemble » ? Reformule la question.', mots: ['respecter', 'coopérer', 'les règles', 'l’autre'], lignes: 2 },
        { titre: 'Introduction', consigne: 'Présente le sujet, pose la question, annonce ton plan.', debut: 'Le sport occupe une grande place dans nos vies. ', mots: ['On peut se demander si', 'Nous verrons d’abord', 'puis'], lignes: 4 },
        { titre: 'Argument 1 + exemple', consigne: 'Le sport apprend à coopérer et à respecter des règles.', mots: ['Tout d’abord', 'en effet', 'par exemple', 'une équipe', 'l’arbitre'], aide: 'Exemple : au foot, un attaquant ne marque pas sans les passes de ses coéquipiers.', lignes: 6 },
        { titre: 'Argument 2 + exemple', consigne: 'Le sport rassemble des gens différents.', mots: ['De plus', 'les supporters', 'les Jeux olympiques', 'le handisport'], aide: 'Exemple : les Jeux olympiques et paralympiques de Paris en 2024.', lignes: 6 },
        { titre: 'Nuance (facultatif)', consigne: 'Mais le sport peut aussi diviser : violence, insultes, tricherie.', mots: ['Cependant', 'certains supporters', 'la rivalité'], lignes: 4 },
        { titre: 'Conclusion', consigne: 'Réponds clairement à la question, puis ouvre.', mots: ['Ainsi', 'pour conclure', 'à condition de'], lignes: 3 }
      ],
      checklist: ['Une introduction qui pose la question', 'Un paragraphe par argument, avec un exemple précis', 'Des connecteurs : tout d’abord, de plus, cependant, ainsi', 'Une conclusion qui répond', 'J’ai relu accords et homophones'] },
    { id: 'jour-j', type: 'cartes', titre: 'Le jour J', notion: 'Brevet : les bons réflexes',
      cartes: [
        { recto: 'Avant de répondre aux questions…', verso: 'Je lis tout le texte, puis toutes les questions. Elles m’aident à comprendre le texte.' },
        { recto: 'Comment je réponds à une question ?', verso: 'Par une phrase complète, en reprenant les mots de la question, avec une citation si on me demande de justifier.' },
        { recto: 'La réécriture : le piège n° 1 ?', verso: 'Oublier un mot à changer. Je souligne tout ce qui dépend du sujet avant de réécrire.' },
        { recto: 'La dictée : mon réflexe ?', verso: 'Je relis une fois rien que pour les verbes, une fois rien que pour les accords des noms et adjectifs.' },
        { recto: 'Rédaction : imagination ou réflexion ?', verso: 'Je choisis celle où j’ai le plus d’idées en deux minutes de brouillon.' },
        { recto: 'Combien de temps pour relire ?', verso: 'Je garde 10 minutes à la fin. C’est là qu’on récupère des points faciles.' }
      ] }
  ],

  /* ===================== LES ASTUCES DE MALIK (mémoire) ===================== */
  memo: [
    { id: 'apprendre', type: 'ordre', titre: 'Comment apprendre une leçon', notion: 'Méthode : retenir pour de bon',
      rappel: 'Relire ne suffit pas : le cerveau retient ce qu’il va CHERCHER. Comme à l’entraînement : on répète le geste, on se teste, on recommence le lendemain.',
      consigne: 'Remets dans l’ordre la méthode de Malik pour apprendre une leçon.',
      series: [
        ['Je lis la leçon une fois, en entier', 'Je fais une mini-carte : le titre au centre, 4 ou 5 mots clés autour', 'Je cache tout et je redis ce que je sais, à voix haute', 'Je vérifie ce que j’ai oublié', 'Je me reteste le lendemain, puis trois jours après'],
        ['Je dors bien : le cerveau range les souvenirs la nuit', 'Le matin, je me reteste en 5 minutes', 'Je l’explique à quelqu’un (Maman, Malik, Allumette)', 'Si je bloque, je refais une carte de l’appli']
      ] },
    { id: 'astuces-ortho', type: 'cartes', titre: 'Astuces : homophones et accords', notion: 'Les trucs pour ne plus se tromper',
      cartes: [
        { recto: 'a ou à ?', verso: 'Si je peux dire « avait », j’écris « a ». Evan a (avait) un match.' },
        { recto: 'et ou est ?', verso: 'Si je peux dire « était », j’écris « est ». Le terrain est (était) sec.' },
        { recto: 'son ou sont ?', verso: 'Si je peux dire « étaient », j’écris « sont ».' },
        { recto: 'on ou ont ?', verso: 'Si je peux dire « avaient », j’écris « ont ». Si je peux dire « il », j’écris « on ».' },
        { recto: 'ces ou ses ?', verso: '« ses » = les siens (les siennes). « ces » = ceux-là, ceux qu’on montre.' },
        { recto: 'leur ou leurs ?', verso: 'Devant un verbe, « leur » = lui : jamais de S. Devant un nom pluriel : leurs.' },
        { recto: '-er ou -é ?', verso: 'Je remplace par « vendre / vendu ». Il faut vendre → jouer. Il a vendu → joué.' },
        { recto: '-rai ou -rais (je) ?', verso: 'Je remplace par « nous ». Nous jouerons → je jouerai (futur). Nous jouerions → je jouerais (conditionnel).' },
        { recto: 'Participe passé avec AVOIR ?', verso: 'Je cherche le COD. Placé AVANT le verbe : j’accorde (les buts qu’il a marqués). Placé APRÈS ou absent : je n’accorde pas.' },
        { recto: 'Participe passé avec ÊTRE ?', verso: 'Comme un adjectif : il s’accorde avec le sujet. Elles sont arrivées.' }
      ] },
    { id: 'astuces-gram', type: 'cartes', titre: 'Astuces : grammaire', notion: 'Phrases à retenir',
      cartes: [
        { recto: 'Les conjonctions de coordination ?', verso: '« Mais où est donc Ornicar ? » : mais, ou, et, donc, or, ni, car.' },
        { recto: 'Trouver le sujet ?', verso: 'Je pose « Qui est-ce qui… ? » devant le verbe, ou j’encadre avec « C’est… qui ».' },
        { recto: 'COD ou COI ?', verso: 'Verbe + quoi / qui → COD. Verbe + à quoi / de quoi / à qui → COI.' },
        { recto: 'Un complément circonstanciel ?', verso: 'Il répond à où, quand, comment, pourquoi… et je peux le déplacer ou le supprimer.' },
        { recto: 'Relative ou complétive ?', verso: 'Relative : complète un NOM (le joueur qui court). Complétive : complète un VERBE (je pense que…).' },
        { recto: 'Voix passive ?', verso: 'Le sujet SUBIT. Je peux ajouter « par quelqu’un ». Le but est marqué (par Malik).' },
        { recto: 'Discours indirect au passé ?', verso: 'je → il ; présent → imparfait ; futur → conditionnel ; demain → le lendemain ; hier → la veille.' }
      ] },
    { id: 'astuces-figures', type: 'cartes', titre: 'Astuces : figures de style', notion: 'Les moyens mnémotechniques',
      cartes: [
        { recto: 'Comparaison ou métaphore ?', verso: 'Comparaison = « Comme » (deux C). Pas de mot outil → métaphore.' },
        { recto: 'Antithèse ou oxymore ?', verso: 'Oxymore : les deux contraires sont COLLÉS (obscure clarté). Antithèse : séparés dans la phrase.' },
        { recto: 'Litote ou euphémisme ?', verso: 'Litote : dire moins pour dire PLUS (pas mal = très bien). Euphémisme : ADOUCIR quelque chose de dur (il nous a quittés).' },
        { recto: 'Anaphore ?', verso: 'Le même mot au DÉBUT de chaque ligne, comme un refrain qui démarre toujours pareil.' },
        { recto: 'Gradation ?', verso: 'Un escalier : chaque mot monte d’une marche. Je marche, je cours, je vole.' },
        { recto: 'Allitération ou assonance ?', verso: 'ALLitération : deux L, comme deux consonnes → sons de consonnes. Assonance → sons de voyelles.' },
        { recto: 'Périphrase ?', verso: 'PÉRI = autour (le périmètre fait le tour) : on tourne autour du mot. Le roi des animaux.' },
        { recto: 'Chiasme ?', verso: 'Une croix, comme la lettre grecque χ (khi) : A B / B A. Un pour tous, tous pour un.' }
      ] },
    { id: 'astuces-brevet', type: 'cartes', titre: 'Astuces : méthodes du brevet', notion: 'Les réflexes à avoir',
      cartes: [
        { recto: 'Question d’analyse : le trio ?', verso: 'Je CITE (entre guillemets), je NOMME le procédé, j’EXPLIQUE l’effet.' },
        { recto: 'Réécriture : la règle d’or ?', verso: 'Je souligne tout ce qui dépend du mot changé : verbes, pronoms, possessifs, accords. Puis je réécris.' },
        { recto: 'Rédaction : le plan qui marche toujours ?', verso: 'Imagination : début, problème, actions, fin. Réflexion : intro, argument 1 + exemple, argument 2 + exemple, conclusion.' },
        { recto: 'Récit au passé : quels temps ?', verso: 'Imparfait = le décor (comme les gradins). Passé simple = les actions (comme les tirs).' },
        { recto: 'Description difficile à imaginer ?', verso: 'Je fais un schéma : un rectangle, des croix pour les objets, une flèche pour celui qui regarde.' }
      ] },
    { id: 'astuces-sciences', type: 'cartes', titre: 'Astuces : SVT et technologie', notion: 'Les moyens mnémotechniques',
      cartes: [
        { recto: 'ADN, chromosome, gène, allèle ?', verso: 'Une bibliothèque : les chromosomes sont les livres (faits d’ADN), les gènes sont les recettes, les allèles sont les versions d’une même recette.' },
        { recto: 'Mitose ou méiose ?', verso: 'MÉIOSE → MOItié : elle fabrique les cellules reproductrices, avec la moitié des chromosomes (23). Mitose : deux cellules identiques (46).' },
        { recto: 'Vaccin ou antibiotique ?', verso: 'Vaccin = AVANT : il entraîne le corps (mémoire immunitaire). Antibiotique = contre les BACTÉRIES seulement, jamais contre les virus.' },
        { recto: 'Phagocytose ?', verso: 'PHAGO = manger : des globules blancs avalent les microbes.' },
        { recto: 'Chaîne d’information ?', verso: 'A-T-C : Acquérir (capteur), Traiter (carte programmable), Communiquer (écran, LED, son).' },
        { recto: 'Chaîne d’énergie ?', verso: 'A-D-C-T : Alimenter (pile), Distribuer (interrupteur), Convertir (moteur), Transmettre (engrenages).' }
      ] },
    { id: 'astuces-maths', type: 'cartes', titre: 'Astuces : maths', notion: 'Les formules en un clin d’œil',
      cartes: [
        { recto: 'Trigonométrie ?', verso: 'SOH CAH TOA : Sinus = Opposé / Hypoténuse ; Cosinus = Adjacent / Hypoténuse ; Tangente = Opposé / Adjacent.' },
        { recto: 'Pythagore ?', verso: 'Seulement dans un triangle RECTANGLE : l’hypoténuse au carré = la somme des carrés des deux autres côtés.' },
        { recto: '(a + b)² ?', verso: 'a² + 2ab + b². Le « 2ab » est le double produit : c’est lui qu’on oublie !' },
        { recto: '(a − b)(a + b) ?', verso: 'a² − b². Pratique pour calculer 21 × 19 = 400 − 1 = 399.' },
        { recto: 'Volume d’un cône ou d’une pyramide ?', verso: 'Aire de la base × hauteur ÷ 3. (Un tiers du cylindre ou du prisme.)' },
        { recto: 'Augmenter de 20 % ?', verso: 'Multiplier par 1,20. Baisser de 20 % : multiplier par 0,80.' }
      ] }
  ],

  /* ===================== MATHS : RÉVISION ET DIAGNOSTIC ===================== */
  maths: [
    { id: 'diag-mode-emploi', type: 'cartes', titre: 'Le diagnostic : mode d’emploi', notion: 'Où j’en suis en maths ?',
      cartes: [
        { recto: 'Comment marche le diagnostic ?', verso: 'Chaque domaine a 3 paliers : 1 = les bases de 4e, 2 = le programme de 3e, 3 = le niveau du brevet.' },
        { recto: 'Comment je sais où j’en suis ?', verso: 'Les médailles et les paliers ouverts sur chaque domaine : c’est ta carte. Montre-la à ta professeure.' },
        { recto: 'Et si je bloque ?', verso: 'Ce n’est pas grave : c’est justement ce qu’on cherche. Note le domaine, et va voir « Les astuces de Malik ».' }
      ] },
    { id: 'diag-nombres', type: 'calcul', titre: 'Diagnostic : nombres et calculs', notion: 'Fractions, puissances, pourcentages, arithmétique',
      paliers: [
        { questions: [
          { q: 'Les trois quarts de 20 ?', reponse: 15, aide: 'Un quart de 20, c’est 5.', solution: '20 ÷ 4 = 5, puis 5 × 3 = 15.' },
          { q: 'Calcule 3 + 4 × 5.', reponse: 23, aide: 'La multiplication passe en premier.', solution: '4 × 5 = 20, puis 3 + 20 = 23.' },
          { q: '15 % de 80 ?', reponse: 12, aide: '10 % de 80 = 8, et 5 % = 4.', solution: '8 + 4 = 12.' },
          { q: '2³ = ?', reponse: 8, aide: '2 × 2 × 2.', solution: '2 × 2 × 2 = 8.' },
          { q: '2,5 × 4 = ?', reponse: 10, solution: '2,5 × 4 = 10.' }] },
        { questions: [
          { q: '84 = 2² × 3 × ? (décomposition en facteurs premiers)', reponse: 7, aide: '2² × 3 = 12. Combien de fois 12 dans 84 ?', solution: '84 ÷ 12 = 7, et 7 est premier.' },
          { q: 'Le plus grand diviseur commun de 24 et 36 ?', reponse: 12, aide: 'Liste les diviseurs de 24 : 1, 2, 3, 4, 6, 8, 12, 24.', solution: '12 divise 24 et 36, et c’est le plus grand.' },
          { q: '10³ × 10² = 10 puissance… ?', reponse: 5, aide: 'On ajoute les exposants.', solution: '3 + 2 = 5 : 10⁵.' },
          { q: '√144 = ?', reponse: 12, solution: '12 × 12 = 144.' },
          { q: '3,2 × 10⁴ = ?', reponse: 32000, aide: 'On décale la virgule de 4 rangs vers la droite.', solution: '32 000.' }] },
        { questions: [
          { q: '42/56 rendu irréductible = 3/… ?', reponse: 4, aide: 'Divise 42 et 56 par 14.', solution: '42 ÷ 14 = 3 et 56 ÷ 14 = 4.' },
          { q: '5 × 10⁻² en écriture décimale ?', reponse: 0.05, aide: '10⁻² = 0,01.', solution: '5 × 0,01 = 0,05.' },
          { q: 'Un maillot à 60 € augmente de 15 %. Nouveau prix ?', reponse: 69, unite: '€', aide: 'Multiplie par 1,15.', solution: '60 × 1,15 = 69 €.' },
          { q: '2/3 + 1/6 = … /6 ?', reponse: 5, aide: '2/3 = 4/6.', solution: '4/6 + 1/6 = 5/6.' },
          { q: '2⁵ = ?', reponse: 32, solution: '2 × 2 × 2 × 2 × 2 = 32.' }] }
      ] },
    { id: 'diag-litteral', type: 'qcm', titre: 'Diagnostic : calcul littéral et équations', notion: 'Développer, factoriser, résoudre',
      paliers: [
        { questions: [
          { q: 'Réduis 3x + 5x.', choix: ['8x', '8x²', '15x'], explication: '3 x plus 5 x = 8 x.' },
          { q: 'Développe 3(x + 2).', choix: ['3x + 6', '3x + 2', 'x + 6'], explication: 'On multiplie les deux termes par 3.' },
          { q: 'Résous 2x + 3 = 11.', choix: ['x = 4', 'x = 7', 'x = 5,5'], explication: '2x = 8, donc x = 4.' },
          { q: 'Si x = 4, combien vaut 2x + 1 ?', choix: ['9', '7', '25'], explication: '2 × 4 + 1 = 9.' }] },
        { questions: [
          { q: 'Développe (x + 3)(x + 2).', choix: ['x² + 5x + 6', 'x² + 6', 'x² + 6x + 5'], explication: 'x² + 2x + 3x + 6 = x² + 5x + 6.' },
          { q: 'Factorise 6x + 9.', choix: ['3(2x + 3)', '6(x + 9)', '3(2x + 9)'], explication: '3 est le facteur commun.' },
          { q: '(x + 5)² = ?', choix: ['x² + 10x + 25', 'x² + 25', 'x² + 5x + 25'], explication: 'a² + 2ab + b² : n’oublie pas le double produit 10x.' },
          { q: 'Résous 5x − 7 = 3x + 9.', choix: ['x = 8', 'x = 1', 'x = 2'], explication: '2x = 16, donc x = 8.' }] },
        { questions: [
          { q: 'Factorise x² − 25.', choix: ['(x − 5)(x + 5)', '(x − 5)²', '(x − 25)(x + 1)'], explication: 'a² − b² = (a − b)(a + b) avec b = 5.' },
          { q: 'Solutions de (x − 2)(x + 5) = 0 ?', choix: ['2 et −5', '−2 et 5', '2 seulement'], explication: 'Un produit est nul si un facteur est nul : x − 2 = 0 ou x + 5 = 0.' },
          { q: '(2x − 1)² = ?', choix: ['4x² − 4x + 1', '4x² + 1', '2x² − 4x + 1'], explication: '(2x)² − 2 × 2x × 1 + 1².' },
          { q: 'Programme : choisis un nombre, ajoute 3, multiplie par 2, soustrais 6. On obtient…', choix: ['Le double du nombre de départ', 'Toujours 0', 'Le nombre de départ'], explication: '2(x + 3) − 6 = 2x + 6 − 6 = 2x.' }] }
      ] },
    { id: 'diag-fonctions', type: 'qcm', titre: 'Diagnostic : fonctions et proportionnalité', notion: 'Image, antécédent, fonction affine',
      paliers: [
        { questions: [
          { q: '3 volants coûtent 6 €. Combien coûtent 9 volants ?', choix: ['18 €', '12 €', '15 €'], explication: '9, c’est 3 fois 3 : 3 × 6 = 18 €.' },
          { q: 'Un tableau est proportionnel si…', choix: ['On passe d’une ligne à l’autre en multipliant toujours par le même nombre', 'Les nombres augmentent', 'Il y a des décimaux'], explication: 'Ce nombre s’appelle le coefficient de proportionnalité.' },
          { q: 'Sur un graphique, une situation de proportionnalité donne…', choix: ['Une droite qui passe par l’origine', 'Une courbe', 'Une droite qui ne passe pas par 0'], explication: 'Droite + origine = proportionnalité.' }] },
        { questions: [
          { q: 'f(x) = 2x − 3. Combien vaut f(4) ?', choix: ['5', '8', '11'], explication: '2 × 4 − 3 = 5.' },
          { q: 'f(3) = 7. On dit que…', choix: ['7 est l’image de 3', '3 est l’image de 7', '7 est l’antécédent de 3'], explication: 'f(antécédent) = image.' },
          { q: 'Laquelle est une fonction linéaire ?', choix: ['f(x) = 3x', 'f(x) = 3x + 1', 'f(x) = x²'], explication: 'Linéaire : f(x) = ax, sans nombre ajouté.' },
          { q: 'Dans f(x) = 2x + 1, le nombre 2 s’appelle…', choix: ['Le coefficient directeur', 'L’ordonnée à l’origine', 'L’image'], explication: 'Il donne la pente de la droite. 1 est l’ordonnée à l’origine.' }] },
        { questions: [
          { q: 'f(x) = −2x + 5. Quel est l’antécédent de 1 ?', choix: ['2', '3', '−3'], explication: '−2x + 5 = 1, donc −2x = −4 et x = 2.' },
          { q: 'Fonction affine avec f(0) = 3 et f(2) = 7 ?', choix: ['f(x) = 2x + 3', 'f(x) = 3x + 2', 'f(x) = 7x'], explication: 'b = f(0) = 3 ; a = (7 − 3) ÷ 2 = 2.' },
          { q: 'Augmenter un prix de 20 %, c’est le multiplier par…', choix: ['1,2', '0,2', '20'], explication: '100 % + 20 % = 120 % = 1,2.' },
          { q: 'g(x) = x². Image de −3 ?', choix: ['9', '−9', '−6'], explication: '(−3) × (−3) = 9.' }] }
      ] },
    { id: 'diag-geometrie', type: 'calcul', titre: 'Diagnostic : géométrie', notion: 'Pythagore, Thalès, trigonométrie, volumes',
      paliers: [
        { questions: [
          { q: 'Triangle rectangle : côtés de l’angle droit 3 cm et 4 cm. Hypoténuse ?', reponse: 5, unite: 'cm', figure: { type: 'triangle-rectangle', a: '3 cm', b: '4 cm', c: '?' }, aide: '3² + 4² = 9 + 16.', solution: '√25 = 5 cm.' },
          { q: 'Aire d’un terrain rectangulaire de 40 m sur 20 m ?', reponse: 800, unite: 'm²', solution: '40 × 20 = 800 m².' },
          { q: 'Périmètre d’un cercle de rayon 5 cm (arrondi au dixième) ?', reponse: 31.4, tolerance: 0.05, unite: 'cm', aide: '2 × π × r.', solution: '2 × π × 5 ≈ 31,4 cm.' }] },
        { questions: [
          { q: 'Côtés de l’angle droit 6 cm et 8 cm. Hypoténuse ?', reponse: 10, unite: 'cm', figure: { type: 'triangle-rectangle', a: '6 cm', b: '8 cm', c: '?' }, solution: '36 + 64 = 100, √100 = 10 cm.' },
          { q: 'Thalès : (MN) // (BC), AM = 3, AB = 6, AC = 8. Calcule AN.', reponse: 4, unite: 'cm', aide: 'AM/AB = AN/AC, donc 3/6 = AN/8.', solution: 'AN = 8 × 3 ÷ 6 = 4 cm.' },
          { q: 'Angle de 60°, hypoténuse 10 cm. Côté adjacent ? (cos 60° = 0,5)', reponse: 5, unite: 'cm', aide: 'CAH : adjacent = cos × hypoténuse.', solution: '0,5 × 10 = 5 cm.' }] },
        { questions: [
          { q: 'Triangle de côtés 5, 12 et 13. Calcule 5² + 12².', reponse: 169, aide: '25 + 144.', solution: '169 = 13² : le triangle est rectangle (réciproque de Pythagore).' },
          { q: 'cos(angle) = 0,5. Mesure de l’angle ?', reponse: 60, unite: '°', solution: 'arccos(0,5) = 60°.' },
          { q: 'Volume d’une boule de rayon 3 cm, arrondi au dixième ?', reponse: 113.1, tolerance: 0.1, unite: 'cm³', aide: '4/3 × π × r³.', solution: '4/3 × π × 27 = 36π ≈ 113,1 cm³.' },
          { q: 'Un terrain de 10 m² est agrandi à l’échelle 3. Nouvelle aire ?', reponse: 90, unite: 'm²', aide: 'Les aires sont multipliées par k².', solution: '10 × 3² = 90 m².' }] }
      ] },
    { id: 'diag-stats', type: 'calcul', titre: 'Diagnostic : statistiques et probabilités', notion: 'Moyenne, médiane, probabilités',
      paliers: [
        { questions: [
          { q: 'Moyenne de 12, 15 et 9 ?', reponse: 12, solution: '(12 + 15 + 9) ÷ 3 = 36 ÷ 3 = 12.' },
          { q: 'Étendue de la série 4 ; 9 ; 15 ; 7 ?', reponse: 11, aide: 'Plus grande valeur − plus petite.', solution: '15 − 4 = 11.' },
          { q: 'On lance un dé. Probabilité d’obtenir un nombre pair (en décimal) ?', reponse: 0.5, aide: '3 nombres pairs sur 6.', solution: '3/6 = 0,5.' }] },
        { questions: [
          { q: 'Médiane de 3 ; 7 ; 8 ; 12 ; 15 ?', reponse: 8, solution: 'La valeur du milieu : 8.' },
          { q: 'Médiane de 2 ; 4 ; 6 ; 8 ; 10 ; 12 ?', reponse: 7, aide: 'Nombre pair de valeurs : moyenne des deux du milieu.', solution: '(6 + 8) ÷ 2 = 7.' },
          { q: 'Une note de 10 (coefficient 1) et une note de 16 (coefficient 2). Moyenne ?', reponse: 14, solution: '(10 + 32) ÷ 3 = 14.' },
          { q: 'Sac : 3 volants rouges, 5 blancs. Probabilité de tirer un rouge (en décimal) ?', reponse: 0.375, solution: '3/8 = 0,375.' }] },
        { questions: [
          { q: 'Deux lancers de pièce. Probabilité de deux « pile » (en décimal) ?', reponse: 0.25, aide: 'Arbre : 4 issues.', solution: '1/2 × 1/2 = 1/4 = 0,25.' },
          { q: 'Sur 200 lancers de dé, on a obtenu 30 six. Fréquence du six (en décimal) ?', reponse: 0.15, solution: '30 ÷ 200 = 0,15.' },
          { q: 'Notes : 8 (2 élèves), 12 (5 élèves), 15 (3 élèves). Moyenne de la classe ?', reponse: 12.1, tolerance: 0.01, solution: '(16 + 60 + 45) ÷ 10 = 12,1.' }] }
      ] },
    { id: 'diag-grandeurs', type: 'calcul', titre: 'Diagnostic : grandeurs et mesures', notion: 'Durées, vitesses, volumes, conversions',
      paliers: [
        { questions: [
          { q: '2,5 h = combien de minutes ?', reponse: 150, unite: 'min', aide: '0,5 h = 30 min.', solution: '120 + 30 = 150 min.' },
          { q: 'Un bus roule à 90 km/h pendant 2 h. Distance ?', reponse: 180, unite: 'km', solution: '90 × 2 = 180 km.' },
          { q: '3 m³ = combien de litres ?', reponse: 3000, unite: 'L', aide: '1 m³ = 1 000 L.', solution: '3 000 L.' }] },
        { questions: [
          { q: '72 km/h = combien de m/s ?', reponse: 20, unite: 'm/s', aide: 'Divise par 3,6.', solution: '72 ÷ 3,6 = 20 m/s.' },
          { q: 'Pyramide : base de 9 cm², hauteur 5 cm. Volume ?', reponse: 15, unite: 'cm³', solution: '9 × 5 ÷ 3 = 15 cm³.' },
          { q: 'Un coureur fait 400 m en 50 s. Vitesse en m/s ?', reponse: 8, unite: 'm/s', solution: '400 ÷ 50 = 8 m/s.' }] },
        { questions: [
          { q: 'Cône : rayon 3 cm, hauteur 4 cm. Volume arrondi au dixième ?', reponse: 37.7, tolerance: 0.1, unite: 'cm³', aide: 'π × r² × h ÷ 3.', solution: 'π × 9 × 4 ÷ 3 = 12π ≈ 37,7 cm³.' },
          { q: '1 h 45 min, en heures décimales ?', reponse: 1.75, unite: 'h', aide: '45 min = 3/4 h.', solution: '1,75 h.' },
          { q: 'Une réduction de rapport 0,5 sur un volume de 80 cm³ donne…', reponse: 10, unite: 'cm³', aide: 'Les volumes sont multipliés par k³.', solution: '0,5³ = 0,125 ; 80 × 0,125 = 10 cm³.' }] }
      ] },
    { id: 'scratch', type: 'qcm', titre: 'Diagnostic : algorithmique (Scratch)', notion: 'Lire un programme',
      questions: [
        { q: 'Répéter 4 fois : avancer de 100, tourner de 90°. Quelle figure ?', choix: ['Un carré', 'Un triangle', 'Un hexagone'], explication: '4 côtés égaux, 4 angles droits.' },
        { q: 'Répéter 3 fois : avancer de 100, tourner de 120°. Quelle figure ?', choix: ['Un triangle équilatéral', 'Un carré', 'Un cercle'], explication: '3 × 120° = 360° : le lutin fait un tour complet en 3 côtés.' },
        { q: 'Mettre x à 5, puis ajouter 3 à x. Que vaut x ?', choix: ['8', '3', '5'], explication: '5 + 3 = 8.' },
        { q: 'Si x > 10 alors dire « Grand » sinon dire « Petit ». x = 7. Le lutin dit…', choix: ['Petit', 'Grand', 'Rien'], explication: '7 n’est pas plus grand que 10.' },
        { q: 'Pour tracer un hexagone régulier, on tourne de…', choix: ['60°', '90°', '120°'], explication: '360° ÷ 6 = 60°.' }
      ] },
    { id: 'automatismes', type: 'calcul', titre: 'Automatismes (sans calculatrice)', notion: 'Brevet : la partie automatismes',
      questions: [
        { q: '25 × 4 = ?', reponse: 100 }, { q: '0,5 × 18 = ?', reponse: 9 }, { q: 'Un quart de 60 ?', reponse: 15 },
        { q: '7² = ?', reponse: 49 }, { q: '10 % de 350 ?', reponse: 35 }, { q: '3,6 ÷ 0,1 = ?', reponse: 36, aide: 'Diviser par 0,1, c’est multiplier par 10.' },
        { q: '12 × 11 = ?', reponse: 132, aide: '12 × 10 + 12.' }
      ] }
  ],

  /* ===================== HISTOIRE-GÉO-EMC (révisions du brevet) ===================== */
  histoire: [
    { id: 'frise', type: 'ordre', titre: 'La frise des repères du brevet', notion: 'Repères chronologiques',
      consigne: 'Range du plus ancien au plus récent.',
      paliers: [
        { series: [['Début de la Première Guerre mondiale (1914)', 'Révolution russe (1917)', 'Hitler au pouvoir (1933)', 'Début de la Seconde Guerre mondiale (1939)', 'Fin de la Seconde Guerre mondiale (1945)']] },
        { series: [['Front populaire (1936)', 'Appel du 18 juin (1940)', 'Droit de vote des femmes (1944)', 'Traité de Rome (1957)', 'Début de la Ve République (1958)', 'Indépendance de l’Algérie (1962)']] },
        { series: [['Début de la guerre froide (1947)', 'Construction du mur de Berlin (1961)', 'Chute du mur de Berlin (1989)', 'Fin de l’URSS (1991)', 'Traité de Maastricht (1992)']] }
      ] },
    { id: 'reperes', type: 'cartes', titre: 'Les dates du brevet', notion: 'Repères à connaître',
      cartes: [
        { recto: '1914-1918', verso: 'La Première Guerre mondiale.' }, { recto: '1917', verso: 'La révolution russe : les bolcheviks de Lénine prennent le pouvoir.' },
        { recto: '1933', verso: 'Hitler devient chancelier en Allemagne.' }, { recto: '1936', verso: 'Le Front populaire en France (congés payés).' },
        { recto: '1939-1945', verso: 'La Seconde Guerre mondiale.' }, { recto: '18 juin 1940', verso: 'L’appel du général de Gaulle, depuis Londres.' },
        { recto: '1944', verso: 'Les femmes obtiennent le droit de vote en France.' }, { recto: '1947-1991', verso: 'La guerre froide entre les États-Unis et l’URSS.' },
        { recto: '1957', verso: 'Le traité de Rome : naissance de la CEE (six pays).' }, { recto: '1958', verso: 'Début de la Ve République, avec de Gaulle.' },
        { recto: '1962', verso: 'Indépendance de l’Algérie.' }, { recto: '1989', verso: 'Chute du mur de Berlin.' },
        { recto: '1992', verso: 'Traité de Maastricht : naissance de l’Union européenne.' }
      ] },
    { id: 'guerres', type: 'qcm', titre: 'L’Europe des guerres totales (1914-1945)', notion: 'Histoire 3e',
      paliers: [
        { questions: [
          { q: 'Quelle bataille de 1916 est le symbole de l’enfer des tranchées pour la France ?', choix: ['Verdun', 'Stalingrad', 'Waterloo'], explication: 'Verdun, de février à décembre 1916.' },
          { q: 'Comment appelle-t-on les soldats français de 1914-1918 ?', choix: ['Les poilus', 'Les grognards', 'Les maquisards'] },
          { q: 'Quand est signé l’armistice de la Première Guerre mondiale ?', choix: ['Le 11 novembre 1918', 'Le 8 mai 1945', 'Le 14 juillet 1919'] },
          { q: 'En 1915, quel peuple est victime d’un génocide dans l’Empire ottoman ?', choix: ['Les Arméniens', 'Les Grecs', 'Les Polonais'] }] },
        { questions: [
          { q: 'Qui dirige l’URSS de la fin des années 1920 à 1953 ?', choix: ['Staline', 'Lénine', 'Gorbatchev'] },
          { q: 'Quel dictateur prend le pouvoir en Italie en 1922 ?', choix: ['Mussolini', 'Franco', 'Hitler'] },
          { q: 'Quel point commun ont les régimes totalitaires ?', choix: ['Parti unique, culte du chef, propagande, terreur', 'Élections libres', 'Liberté de la presse'] },
          { q: 'Que sont les camps du goulag ?', choix: ['Des camps de travail forcé en URSS', 'Des camps de vacances', 'Des camps militaires français'] }] },
        { questions: [
          { q: 'Combien de Juifs sont exterminés pendant la Shoah ?', choix: ['Environ 6 millions', 'Environ 600 000', 'Environ 60 000'] },
          { q: 'Que se passe-t-il les 16 et 17 juillet 1942 à Paris ?', choix: ['La rafle du Vél d’Hiv', 'La libération de Paris', 'Le débarquement'], explication: 'Plus de 13 000 Juifs arrêtés par la police française, sous le régime de Vichy.' },
          { q: 'Le 6 juin 1944, c’est…', choix: ['Le débarquement en Normandie', 'La capitulation allemande', 'Hiroshima'] },
          { q: 'Qui unifie la Résistance intérieure et crée le CNR en 1943 ?', choix: ['Jean Moulin', 'Philippe Pétain', 'Pierre Laval'] },
          { q: 'Quand l’Allemagne nazie capitule-t-elle en Europe ?', choix: ['Le 8 mai 1945', 'Le 6 août 1945', 'Le 11 novembre 1945'] }] }
      ] },
    { id: 'monde-1945', type: 'qcm', titre: 'Le monde depuis 1945', notion: 'Guerre froide, décolonisation, Europe',
      paliers: [
        { questions: [
          { q: 'Quelle organisation est créée en 1945 pour garder la paix ?', choix: ['L’ONU', 'L’OTAN', 'L’Union européenne'] },
          { q: 'La guerre froide oppose…', choix: ['Les États-Unis et l’URSS', 'La France et l’Allemagne', 'La Chine et le Japon'] },
          { q: 'Quel mur symbolise la guerre froide ?', choix: ['Le mur de Berlin', 'La Grande Muraille', 'Le mur d’Hadrien'] }] },
        { questions: [
          { q: 'En quelle année l’Inde devient-elle indépendante ?', choix: ['1947', '1962', '1918'] },
          { q: 'Quelle crise de 1962 fait craindre une guerre nucléaire ?', choix: ['La crise de Cuba', 'Le blocus de Berlin', 'La guerre de Corée'] },
          { q: 'La guerre d’Algérie a duré…', choix: ['De 1954 à 1962', 'De 1939 à 1945', 'De 1914 à 1918'] }] },
        { questions: [
          { q: 'Combien de pays signent le traité de Rome en 1957 ?', choix: ['Six', 'Douze', 'Vingt-sept'] },
          { q: 'Depuis quand les pièces et billets en euros circulent-ils ?', choix: ['2002', '1992', '1957'] },
          { q: 'Combien de pays compte l’Union européenne aujourd’hui ?', choix: ['27', '28', '12'], explication: 'Le Royaume-Uni est parti en 2020.' },
          { q: 'Le 11 septembre 2001, …', choix: ['Des attentats frappent les États-Unis', 'Le mur de Berlin tombe', 'L’URSS disparaît'] }] }
      ] },
    { id: 'republique', type: 'qcm', titre: 'La République de 1944 à nos jours', notion: 'Françaises et Français dans une République repensée',
      questions: [
        { q: 'Quelle grande protection est créée en 1945 ?', choix: ['La Sécurité sociale', 'Le RSA', 'Les congés payés'], explication: 'Les congés payés datent de 1936.' },
        { q: 'Depuis 1962, le président est élu…', choix: ['Au suffrage universel direct', 'Par les députés', 'Par le Sénat'] },
        { q: 'Que se passe-t-il en 1981 ?', choix: ['Première alternance : François Mitterrand, à gauche, est élu', 'Début de la Ve République', 'Vote des femmes'] },
        { q: 'Qu’est-ce qu’une cohabitation ?', choix: ['Un président et un Premier ministre de bords opposés', 'Deux présidents en même temps', 'Un gouvernement sans ministres'], explication: 'La première, en 1986.' },
        { q: 'En 1974, la majorité passe…', choix: ['De 21 à 18 ans', 'De 18 à 16 ans', 'De 25 à 21 ans'] },
        { q: 'En 1975, Simone Veil fait voter…', choix: ['La loi sur l’IVG', 'L’abolition de la peine de mort', 'Le vote des femmes'], explication: 'L’abolition de la peine de mort, c’est 1981, avec Robert Badinter.' }
      ] },
    { id: 'geo-france', type: 'qcm', titre: 'Géographie de la France', notion: 'Territoires, aménagement, Union européenne',
      questions: [
        { q: 'Quelle est la plus grande aire d’attraction des villes de France ?', choix: ['Paris', 'Lyon', 'Marseille'] },
        { q: 'Comment appelle-t-on la concentration des activités et des habitants dans les grandes villes ?', choix: ['La métropolisation', 'La désertification', 'La décentralisation'] },
        { q: 'Un espace de faible densité, c’est…', choix: ['Un espace avec peu d’habitants au km²', 'Une grande ville', 'Une zone industrielle'] },
        { q: 'Quel est le grand quartier d’affaires de l’aire parisienne ?', choix: ['La Défense', 'Montmartre', 'Le Marais'] },
        { q: 'Grâce à l’outre-mer, la France a…', choix: ['Le 2e plus grand espace maritime (ZEE) du monde', 'La plus grande forêt d’Europe', 'Le plus haut volcan du monde'] },
        { q: 'Dans quelle ville siège le Parlement européen ?', choix: ['Strasbourg', 'Paris', 'Lille'] }
      ] },
    { id: 'emc', type: 'qcm', titre: 'EMC : citoyenneté et République', notion: 'Enseignement moral et civique',
      questions: [
        { q: 'À quel âge peut-on voter en France ?', choix: ['18 ans', '16 ans', '21 ans'] },
        { q: 'La devise de la République ?', choix: ['Liberté, Égalité, Fraternité', 'Travail, Famille, Patrie', 'Paix et Justice'], explication: '« Travail, Famille, Patrie » était la devise du régime de Vichy.' },
        { q: 'Le Parlement français est formé de…', choix: ['L’Assemblée nationale et le Sénat', 'Le président et le gouvernement', 'Les maires'] },
        { q: 'La loi de séparation des Églises et de l’État date de…', choix: ['1905', '1789', '1958'] },
        { q: 'Combien de temps dure le mandat du président ?', choix: ['5 ans', '7 ans', '4 ans'], explication: 'Le quinquennat existe depuis 2002 ; avant, c’était le septennat.' },
        { q: 'Quelle journée tout jeune Français doit-il faire ?', choix: ['La JDC (Journée défense et citoyenneté)', 'Le service militaire d’un an', 'Une journée au Sénat'] }
      ] },
    { id: 'dev-construit', type: 'redaction', titre: 'Le développement construit', notion: 'Brevet : rédiger en histoire',
      consigne: 'Sujet : explique en une vingtaine de lignes comment les civils sont touchés par la Première Guerre mondiale.',
      etapes: [
        { titre: 'Introduction', consigne: 'Présente la guerre (dates, camps) et annonce tes deux parties.', mots: ['1914-1918', 'guerre totale', 'nous verrons'], aide: 'La Triple-Entente contre la Triple-Alliance.', lignes: 3 },
        { titre: 'Partie 1 : les civils mobilisés', consigne: 'Le travail des femmes, les usines d’armement, la propagande.', mots: ['Tout d’abord', 'munitionnettes', 'propagande', 'emprunts'], lignes: 5 },
        { titre: 'Partie 2 : les civils victimes', consigne: 'Les bombardements, les occupations, le génocide des Arméniens.', mots: ['Ensuite', 'occupation', 'génocide', '1915'], lignes: 5 },
        { titre: 'Conclusion', consigne: 'Une ou deux phrases de bilan.', mots: ['Ainsi', 'toute la société'], lignes: 2 }
      ],
      checklist: ['Une introduction avec les dates', 'Deux parties avec des connecteurs', 'Au moins un exemple précis par partie', 'Une conclusion', 'J’ai relu'] }
  ],

  /* ===================== LE TOUR DU MONDE : LES JEUX OÙ EVAN BRILLE ===================== */
  jeuxgeo: [
    { id: 'carte-villes', type: 'schema', titre: 'La carte de France', notion: 'Repères spatiaux du brevet',
      consigne: 'Place chaque nom sur la carte de France.',
      paliers: [
        { svg: EVAN_SVG.carte, points: [EVAN_SVG.pt(2.35, 48.86, 'Paris'), EVAN_SVG.pt(3.06, 50.63, 'Lille'), EVAN_SVG.pt(7.75, 48.58, 'Strasbourg'), EVAN_SVG.pt(4.84, 45.76, 'Lyon'),
          EVAN_SVG.pt(5.37, 43.3, 'Marseille'), EVAN_SVG.pt(1.44, 43.6, 'Toulouse'), EVAN_SVG.pt(-0.58, 44.84, 'Bordeaux'), EVAN_SVG.pt(-1.55, 47.22, 'Nantes')], intrus: ['Genève', 'Bruxelles'] },
        { svg: EVAN_SVG.carte, points: [EVAN_SVG.pt(-4.49, 48.39, 'Brest'), EVAN_SVG.pt(-1.68, 48.11, 'Rennes'), EVAN_SVG.pt(1.1, 49.44, 'Rouen'), EVAN_SVG.pt(5.04, 47.32, 'Dijon'),
          EVAN_SVG.pt(3.08, 45.78, 'Clermont'), EVAN_SVG.pt(3.88, 43.61, 'Montpellier'), EVAN_SVG.pt(7.27, 43.7, 'Nice'), EVAN_SVG.pt(8.74, 41.93, 'Ajaccio'), EVAN_SVG.pt(1.26, 45.83, 'Limoges')], intrus: ['Turin'] },
        { svg: EVAN_SVG.carte, points: [EVAN_SVG.pt(6.5, 45.0, 'Alpes'), EVAN_SVG.pt(0.5, 42.95, 'Pyrénées'), EVAN_SVG.pt(2.8, 45.3, 'Massif central'), EVAN_SVG.pt(6.9, 48.2, 'Vosges'),
          EVAN_SVG.pt(5.9, 46.7, 'Jura'), EVAN_SVG.pt(-1.5, 50.1, 'Manche'), EVAN_SVG.pt(-3.8, 46.0, 'Atlantique'), EVAN_SVG.pt(5.0, 42.4, 'Méditerranée')], intrus: ['Mer du Nord', 'Oural'] }
      ] },
    { id: 'tour-foot', type: 'schema', titre: 'Le Tour de France du foot', notion: 'Géographie et foot',
      consigne: 'Place chaque club ou chaque stade dans sa ville. Écoute l’indice si tu hésites.',
      paliers: [
        { svg: EVAN_SVG.carte, points: [EVAN_SVG.pt(2.35, 48.86, 'PSG', 'Le club de la capitale.'), EVAN_SVG.pt(5.37, 43.3, 'OM', 'Le club du stade Vélodrome, au bord de la Méditerranée.'),
          EVAN_SVG.pt(4.84, 45.76, 'OL', 'Le club de la ville du Rhône et de la Saône.'), EVAN_SVG.pt(3.06, 50.63, 'LOSC', 'Le club du Nord, tout près de la Belgique.'), EVAN_SVG.pt(-1.68, 48.11, 'Rennes', 'Le Stade rennais, capitale de la Bretagne.')] },
        { svg: EVAN_SVG.carte, points: [EVAN_SVG.pt(-1.55, 47.22, 'FC Nantes', 'Le stade de la Beaujoire, sur la Loire.'), EVAN_SVG.pt(7.75, 48.58, 'RCSA', 'Le Racing de la ville du Parlement européen.'),
          EVAN_SVG.pt(7.27, 43.7, 'OGC Nice', 'L’Allianz Riviera, sur la Côte d’Azur.'), EVAN_SVG.pt(1.44, 43.6, 'Toulouse FC', 'La ville rose.'), EVAN_SVG.pt(-0.58, 44.84, 'Girondins', 'La ville du vin, sur la Garonne.'), EVAN_SVG.pt(-4.49, 48.39, 'Brest', 'Tout au bout de la Bretagne.')] },
        { svg: EVAN_SVG.carte, points: [EVAN_SVG.pt(2.25, 48.84, 'Parc des Princes', 'Paris.'), EVAN_SVG.pt(5.37, 43.3, 'Vélodrome', 'Marseille.'), EVAN_SVG.pt(4.39, 45.43, 'Geoffroy-Guichard', 'Saint-Étienne, le « Chaudron ».'),
          EVAN_SVG.pt(2.83, 50.43, 'Bollaert', 'Lens, dans l’ancien bassin minier.'), EVAN_SVG.pt(-1.55, 47.22, 'La Beaujoire', 'Nantes.'), EVAN_SVG.pt(7.75, 48.58, 'La Meinau', 'Strasbourg.')] }
      ] },
    { id: 'drapeaux', type: 'qcm', titre: 'Le quiz des drapeaux', notion: 'Les pays du monde',
      paliers: [
        { questions: [
          { q: '🇩🇪 Quel pays ?', choix: ['L’Allemagne', 'La Belgique', 'L’Espagne'] }, { q: '🇮🇹 Quel pays ?', choix: ['L’Italie', 'L’Irlande', 'Le Mexique'] },
          { q: '🇪🇸 Quel pays ?', choix: ['L’Espagne', 'Le Portugal', 'La Colombie'] }, { q: '🇧🇷 Quel pays ?', choix: ['Le Brésil', 'L’Argentine', 'Le Portugal'] },
          { q: '🇯🇵 Quel pays ?', choix: ['Le Japon', 'La Chine', 'La Corée du Sud'] }] },
        { questions: [
          { q: '🇵🇹 Quel pays ?', choix: ['Le Portugal', 'L’Espagne', 'Le Brésil'] }, { q: '🇧🇪 Quel pays ?', choix: ['La Belgique', 'L’Allemagne', 'La Roumanie'] },
          { q: '🇳🇱 Quel pays ?', choix: ['Les Pays-Bas', 'La France', 'Le Luxembourg'] }, { q: '🇦🇷 Quel pays ?', choix: ['L’Argentine', 'L’Uruguay', 'La Grèce'] },
          { q: '🇲🇦 Quel pays ?', choix: ['Le Maroc', 'La Tunisie', 'L’Algérie'] }, { q: '🇸🇳 Quel pays ?', choix: ['Le Sénégal', 'Le Mali', 'La Guinée'] }] },
        { questions: [
          { q: '🇮🇪 Quel pays ?', choix: ['L’Irlande', 'La Côte d’Ivoire', 'L’Italie'], explication: 'Piège : la Côte d’Ivoire a les mêmes couleurs, dans l’autre sens (orange à gauche).' },
          { q: '🇨🇮 Quel pays ?', choix: ['La Côte d’Ivoire', 'L’Irlande', 'L’Inde'] }, { q: '🇩🇰 Quel pays ?', choix: ['Le Danemark', 'La Suisse', 'La Norvège'], explication: 'Le Danemark, une grande nation du badminton !' },
          { q: '🇮🇩 Quel pays ?', choix: ['L’Indonésie', 'La Pologne', 'Le Japon'], explication: 'Monaco a presque le même drapeau. L’Indonésie est aussi une grande nation du badminton.' },
          { q: '🇰🇷 Quel pays ?', choix: ['La Corée du Sud', 'Le Japon', 'Taïwan'] }, { q: '🇨🇦 Quel pays ?', choix: ['Le Canada', 'La Suisse', 'Le Pérou'] }] }
      ] },
    { id: 'capitales', type: 'paires', titre: 'Pays et capitales', notion: 'Les pays du monde',
      paliers: [
        { paires: [['Espagne', 'Madrid'], ['Allemagne', 'Berlin'], ['Italie', 'Rome'], ['Portugal', 'Lisbonne'], ['Belgique', 'Bruxelles']] },
        { paires: [['Maroc', 'Rabat'], ['Sénégal', 'Dakar'], ['Canada', 'Ottawa'], ['Brésil', 'Brasília'], ['Australie', 'Canberra']] },
        { paires: [['Turquie', 'Ankara'], ['Suisse', 'Berne'], ['Nigeria', 'Abuja'], ['Inde', 'New Delhi'], ['Égypte', 'Le Caire']] }
      ] },
    { id: 'records', type: 'qcm', titre: 'Le quiz des records', notion: 'Géographie du monde et de la France',
      questions: [
        { q: 'Le plus haut sommet de France ?', choix: ['Le mont Blanc (environ 4 800 m)', 'Le Puy de Dôme', 'Le pic du Midi'] },
        { q: 'Le plus long fleuve de France ?', choix: ['La Loire (plus de 1 000 km)', 'La Seine', 'Le Rhône'] },
        { q: 'La plus grande région de France métropolitaine ?', choix: ['La Nouvelle-Aquitaine', 'L’Occitanie', 'La Bretagne'] },
        { q: 'Le plus grand pays du monde par la superficie ?', choix: ['La Russie', 'Le Canada', 'La Chine'] },
        { q: 'Le pays le plus peuplé du monde, depuis 2023 ?', choix: ['L’Inde', 'La Chine', 'Les États-Unis'] },
        { q: 'Le plus grand océan ?', choix: ['Le Pacifique', 'L’Atlantique', 'L’océan Indien'] },
        { q: 'Le plus haut sommet du monde ?', choix: ['L’Everest (environ 8 850 m)', 'Le Kilimandjaro', 'Le mont Blanc'] },
        { q: 'Le plus petit pays du monde ?', choix: ['Le Vatican', 'Monaco', 'Le Luxembourg'] }
      ] },
    { id: 'outre-mer', type: 'qcm', titre: 'La France des outre-mer', notion: 'Les territoires ultramarins',
      questions: [
        { q: 'Combien y a-t-il de départements et régions d’outre-mer (DROM) ?', choix: ['5', '3', '12'], explication: 'Guadeloupe, Martinique, Guyane, La Réunion, Mayotte.' },
        { q: 'Sur quel continent se trouve la Guyane ?', choix: ['L’Amérique du Sud', 'L’Afrique', 'L’Océanie'], explication: 'Elle a une frontière avec le Brésil et le Suriname.' },
        { q: 'Que trouve-t-on à Kourou, en Guyane ?', choix: ['Le Centre spatial, d’où partent les fusées Ariane', 'Un grand port pétrolier', 'La plus grande ville d’outre-mer'] },
        { q: 'Dans quel océan se trouvent La Réunion et Mayotte ?', choix: ['L’océan Indien', 'L’océan Atlantique', 'L’océan Pacifique'] },
        { q: 'La Guadeloupe et la Martinique sont…', choix: ['Des îles des Antilles, dans la mer des Caraïbes', 'Des îles de Méditerranée', 'Des îles près de l’Australie'] }
      ] },
    { id: 'sport-monde', type: 'qcm', titre: 'Le monde du sport', notion: 'Histoire et géographie du sport',
      questions: [
        { q: 'Où la France a-t-elle gagné sa première Coupe du monde, en 1998 ?', choix: ['En France, au Stade de France', 'Au Brésil', 'En Allemagne'] },
        { q: 'Dans quel pays la France est-elle championne du monde en 2018 ?', choix: ['La Russie', 'Le Qatar', 'Le Japon'] },
        { q: 'Qui bat la France en finale de la Coupe du monde 2022, au Qatar ?', choix: ['L’Argentine', 'Le Brésil', 'La Croatie'] },
        { q: 'Quels pays organisent la Coupe du monde 2026 ?', choix: ['Les États-Unis, le Canada et le Mexique', 'Le Maroc et l’Espagne', 'L’Australie'] },
        { q: 'D’où vient le nom « badminton » ?', choix: ['D’un château anglais, Badminton House', 'D’un joueur indien', 'D’un mot chinois'] },
        { q: 'Depuis quels Jeux olympiques le badminton est-il une épreuve officielle ?', choix: ['Barcelone 1992', 'Paris 1924', 'Londres 2012'] },
        { q: 'Quelle ville organise les Jeux olympiques de 2028 ?', choix: ['Los Angeles', 'Brisbane', 'Paris'] }
      ] },
    { id: 'qui-suis-je', type: 'qcm', titre: 'Qui suis-je ?', notion: 'Les grands personnages du XXe siècle',
      paliers: [
        { questions: [
          { q: 'J’ai lancé un appel à la résistance depuis Londres, le 18 juin 1940.', choix: ['Charles de Gaulle', 'Jean Moulin', 'Philippe Pétain'] },
          { q: 'J’ai écrit mon journal, cachée avec ma famille à Amsterdam.', choix: ['Anne Frank', 'Simone Veil', 'Lucie Aubrac'] },
          { q: 'Premier ministre britannique, j’ai refusé de céder à Hitler.', choix: ['Winston Churchill', 'Franklin Roosevelt', 'Neville Chamberlain'] }] },
        { questions: [
          { q: 'J’ai mené l’Inde vers l’indépendance par la non-violence.', choix: ['Gandhi', 'Nehru', 'Mandela'] },
          { q: 'Maréchal, j’ai dirigé le régime de Vichy et collaboré avec l’Allemagne nazie.', choix: ['Philippe Pétain', 'Charles de Gaulle', 'Georges Clemenceau'] },
          { q: 'Rescapée d’Auschwitz, j’ai fait voter la loi sur l’IVG en 1975.', choix: ['Simone Veil', 'Marie Curie', 'Olympe de Gouges'] }] },
        { questions: [
          { q: 'Dernier dirigeant de l’URSS, j’ai lancé la perestroïka.', choix: ['Mikhaïl Gorbatchev', 'Joseph Staline', 'Vladimir Lénine'] },
          { q: 'Président de 1981 à 1995, j’incarne la première alternance de la Ve République.', choix: ['François Mitterrand', 'Jacques Chirac', 'Valéry Giscard d’Estaing'] },
          { q: 'Ministre de la Justice, j’ai fait abolir la peine de mort en 1981.', choix: ['Robert Badinter', 'Pierre Mendès France', 'Jean Jaurès'] }] }
      ] }
  ],

  /* ===================== SVT (attendus de 3e) ===================== */
  svt: [
    { id: 'genetique', type: 'qcm', titre: 'La génétique', notion: 'ADN, chromosomes, gènes, allèles',
      rappel: 'Le noyau de chaque cellule contient des chromosomes, faits d’ADN. Un gène est une portion d’ADN qui commande un caractère. Un allèle est une version d’un gène.',
      paliers: [
        { questions: [
          { q: 'Où se trouvent les chromosomes ?', choix: ['Dans le noyau des cellules', 'Dans le sang seulement', 'Dans les muscles seulement'] },
          { q: 'Combien de chromosomes dans une cellule humaine ?', choix: ['46 (23 paires)', '23', '100'] },
          { q: 'De quoi sont faits les chromosomes ?', choix: ['D’ADN', 'De graisse', 'De sucre'] }] },
        { questions: [
          { q: 'Un gène, c’est…', choix: ['Une portion d’ADN qui commande un caractère', 'Une cellule', 'Un chromosome entier'] },
          { q: 'Un allèle, c’est…', choix: ['Une version d’un gène', 'Un organe', 'Un microbe'], explication: 'Exemple : le gène du groupe sanguin a les allèles A, B et O.' },
          { q: 'Combien de chromosomes dans un spermatozoïde ou un ovule ?', choix: ['23', '46', '92'] },
          { q: 'Que se passe-t-il à la fécondation ?', choix: ['Les 23 + 23 chromosomes se réunissent : 46', 'Les chromosomes disparaissent', 'Le nombre double à 92'] }] },
        { questions: [
          { q: 'La mitose donne…', choix: ['Deux cellules identiques, avec 46 chromosomes', 'Des cellules reproductrices', 'Une seule cellule'] },
          { q: 'La méiose fabrique…', choix: ['Les cellules reproductrices, avec 23 chromosomes', 'Des cellules de peau', 'Des globules blancs'] },
          { q: 'Pourquoi deux frères ne sont-ils pas identiques (sauf les vrais jumeaux) ?', choix: ['Chacun reçoit une combinaison différente d’allèles', 'Ils n’ont pas le même nombre de chromosomes', 'Ils ont des gènes différents de ceux des humains'] },
          { q: 'Une mutation, c’est…', choix: ['Une modification de l’ADN', 'Un vaccin', 'Une maladie contagieuse'] }] }
      ] },
    { id: 'zoom-adn', type: 'schema', titre: 'De la cellule au gène', notion: 'Schéma à légender', svg: EVAN_SCENES.adn,
      consigne: 'On zoome de la cellule jusqu’au gène. Retrouve chaque partie.',
      points: [{ x: 30, y: 80, bonne: 'Cellule' }, { x: 78, y: 78, bonne: 'Noyau' }, { x: 230, y: 80, bonne: 'Chromosome' }, { x: 245, y: 165, bonne: 'ADN' }, { x: 245, y: 215, bonne: 'Gène' }],
      intrus: ['Muscle'] },
    { id: 'immunite', type: 'qcm', titre: 'L’immunité', notion: 'Microbes, défenses, vaccins',
      paliers: [
        { questions: [
          { q: 'Quels sont les deux grands types de microbes ?', choix: ['Les bactéries et les virus', 'Les globules rouges et blancs', 'Les gènes et les allèles'] },
          { q: 'Qu’est-ce qui défend le corps contre les microbes ?', choix: ['Les globules blancs', 'Les globules rouges', 'Les os'] },
          { q: 'Un antibiotique agit contre…', choix: ['Les bactéries seulement', 'Les virus', 'Tous les microbes'], explication: 'Contre un rhume ou la grippe (virus), un antibiotique ne sert à rien.' }] },
        { questions: [
          { q: 'La phagocytose, c’est…', choix: ['Des globules blancs qui avalent et digèrent les microbes', 'La fabrication d’ADN', 'Une maladie'] },
          { q: 'Les anticorps sont fabriqués par…', choix: ['Les lymphocytes B', 'Les globules rouges', 'Le cœur'] },
          { q: 'Les lymphocytes T détruisent…', choix: ['Les cellules infectées', 'Les globules rouges', 'Les anticorps'] }] },
        { questions: [
          { q: 'Comment marche un vaccin ?', choix: ['Il présente au corps un microbe inactivé (ou un morceau) : le corps garde une mémoire', 'Il tue directement les virus', 'Il remplace les globules blancs'] },
          { q: 'Pourquoi la deuxième rencontre avec un microbe est-elle moins grave ?', choix: ['Grâce à la mémoire immunitaire : réponse plus rapide', 'Le microbe est fatigué', 'Les antibiotiques restent dans le corps'] },
          { q: 'Le VIH est dangereux car il attaque…', choix: ['Les lymphocytes T4, qui organisent les défenses', 'Les os', 'Les globules rouges'] }] }
      ] },
    { id: 'evolution', type: 'qcm', titre: 'L’évolution du vivant', notion: 'Biodiversité et sélection naturelle',
      questions: [
        { q: 'Qui a expliqué l’évolution par la sélection naturelle, en 1859 ?', choix: ['Charles Darwin', 'Louis Pasteur', 'Isaac Newton'] },
        { q: 'La sélection naturelle, c’est…', choix: ['Les individus les mieux adaptés survivent et se reproduisent davantage', 'Les animaux choisissent leur forme', 'Les humains choisissent les espèces'] },
        { q: 'D’où viennent les nouveaux caractères ?', choix: ['Des mutations de l’ADN', 'De l’entraînement sportif', 'De la nourriture'] },
        { q: 'Deux espèces qui se ressemblent beaucoup ont…', choix: ['Un ancêtre commun récent', 'Toujours le même âge', 'Exactement le même ADN'] },
        { q: 'Les bactéries deviennent résistantes aux antibiotiques parce que…', choix: ['Les bactéries résistantes survivent et se multiplient', 'Elles apprennent', 'Les antibiotiques vieillissent'], explication: 'C’est la sélection naturelle, en direct !' }
      ] },
    { id: 'environnement', type: 'qcm', titre: 'L’humain et l’environnement', notion: 'Énergies et climat',
      questions: [
        { q: 'Laquelle est une énergie renouvelable ?', choix: ['Le vent (éolien)', 'Le pétrole', 'Le charbon'] },
        { q: 'Quel gaz renforce surtout l’effet de serre ?', choix: ['Le dioxyde de carbone (CO₂)', 'Le dioxygène', 'L’azote'] },
        { q: 'Brûler du pétrole ou du charbon…', choix: ['Rejette du CO₂ et réchauffe le climat', 'Refroidit la planète', 'N’a aucun effet'] },
        { q: 'Les énergies fossiles (pétrole, gaz, charbon) sont…', choix: ['Non renouvelables : elles mettent des millions d’années à se former', 'Inépuisables', 'Fabriquées en usine'] },
        { q: 'Que peut faire chacun pour le climat ?', choix: ['Prendre le vélo ou les transports en commun', 'Laisser les lumières allumées', 'Prendre l’avion plus souvent'] }
      ] },
    { id: 'effort', type: 'qcm', titre: 'Le corps du sportif', notion: 'Révision : l’effort physique',
      questions: [
        { q: 'Pendant un match, pourquoi le cœur bat-il plus vite ?', choix: ['Pour apporter plus de dioxygène et de nutriments aux muscles', 'Parce qu’on a peur', 'Pour refroidir le corps'] },
        { q: 'Quel gaz les muscles rejettent-ils ?', choix: ['Le dioxyde de carbone', 'Le dioxygène', 'L’hélium'] },
        { q: 'Pourquoi s’échauffer avant de jouer ?', choix: ['Pour préparer muscles, cœur et articulations et éviter les blessures', 'Pour se fatiguer', 'Ça ne sert à rien'] },
        { q: 'Que transporte le sang vers les muscles ?', choix: ['Dioxygène et nutriments', 'Seulement de l’eau', 'Des chromosomes'] }
      ] },
    { id: 'vocabulaire-svt', type: 'cartes', titre: 'Les mots de la SVT', notion: 'Vocabulaire à retenir',
      cartes: [
        { recto: 'Antigène', verso: 'Une molécule reconnue comme étrangère, qui déclenche la défense du corps.' },
        { recto: 'Anticorps', verso: 'Une molécule fabriquée par les lymphocytes B, qui neutralise un antigène précis.' },
        { recto: 'Séropositif', verso: 'Une personne dont le sang contient des anticorps contre un virus (par exemple le VIH).' },
        { recto: 'Caryotype', verso: 'La photo des chromosomes d’une cellule, rangés par paires.' },
        { recto: 'Biodiversité', verso: 'La diversité du vivant : des écosystèmes, des espèces, et des individus d’une même espèce.' },
        { recto: 'Asepsie', verso: 'Les gestes qui empêchent les microbes d’entrer (se laver les mains, désinfecter).' }
      ] }
  ],

  /* ===================== TECHNOLOGIE (attendus de 3e) ===================== */
  techno: [
    { id: 'chaines', type: 'paires', titre: 'Chaîne d’information, chaîne d’énergie', notion: 'Analyser un objet technique',
      rappel: 'Chaîne d’information : Acquérir → Traiter → Communiquer. Chaîne d’énergie : Alimenter → Distribuer → Convertir → Transmettre.',
      paliers: [
        { paires: [['Capteur de lumière', 'Acquérir'], ['Carte programmable', 'Traiter'], ['Écran, LED, haut-parleur', 'Communiquer'], ['Batterie', 'Alimenter']] },
        { paires: [['Interrupteur, relais', 'Distribuer'], ['Moteur électrique', 'Convertir'], ['Engrenages, courroie', 'Transmettre'], ['Panneau solaire', 'Alimenter']] },
        { paires: [['Détecteur de mouvement d’une alarme', 'Acquérir'], ['Programme qui décide de sonner', 'Traiter'], ['Sirène', 'Communiquer'], ['Moteur d’un portail', 'Convertir'], ['Bras qui ouvre le portail', 'Transmettre']] }
      ] },
    { id: 'objet', type: 'qcm', titre: 'L’objet technique', notion: 'Besoin, fonction, cahier des charges',
      questions: [
        { q: 'La fonction d’usage d’une raquette de badminton ?', choix: ['Frapper le volant', 'Être légère', 'Être en carbone'], explication: 'Fonction d’usage = à quoi sert l’objet. Léger, en carbone : ce sont des contraintes ou des solutions.' },
        { q: 'Un cahier des charges, c’est…', choix: ['La liste de ce que l’objet doit faire et des contraintes à respecter', 'Le mode d’emploi', 'La facture'] },
        { q: 'Pourquoi les objets évoluent-ils ?', choix: ['Nouveaux besoins, nouveaux matériaux, nouvelles technologies', 'Par hasard', 'Pour être plus lourds'] },
        { q: 'Un prototype, c’est…', choix: ['Un premier modèle pour tester avant de fabriquer en série', 'L’objet final vendu', 'Un dessin'] },
        { q: 'Une contrainte de sécurité pour un ballon de foot ?', choix: ['Ne pas blesser les joueurs', 'Être rouge', 'Coûter cher'] }
      ] },
    { id: 'materiaux', type: 'paires', titre: 'Les familles de matériaux', notion: 'Matériaux et propriétés',
      paires: [['Aluminium, acier', 'Métaux'], ['Bois, cuir, coton', 'Matériaux organiques'], ['Plastiques (polymères)', 'Matières plastiques'], ['Verre, céramique', 'Céramiques et minéraux'], ['Fibre de carbone (raquette)', 'Composites']] },
    { id: 'programmation', type: 'qcm', titre: 'Programmer un objet', notion: 'Algorithmes et capteurs',
      questions: [
        { q: 'Une lampe qui s’allume quand il fait nuit utilise…', choix: ['Un capteur de luminosité', 'Un capteur de température', 'Un moteur'] },
        { q: '« Si la distance < 10 cm alors arrêter le robot » est…', choix: ['Une instruction conditionnelle', 'Une boucle', 'Une variable'] },
        { q: '« Répéter indéfiniment » est…', choix: ['Une boucle', 'Une condition', 'Un capteur'] },
        { q: 'Une variable sert à…', choix: ['Mémoriser une valeur qui peut changer (un score)', 'Allumer une LED', 'Dessiner'] },
        { q: 'Dans quel ordre fonctionne un objet programmé ?', choix: ['Le capteur mesure, le programme décide, l’actionneur agit', 'L’actionneur, puis le capteur', 'Le programme seul'] }
      ] },
    { id: 'reseaux', type: 'qcm', titre: 'Les réseaux informatiques', notion: 'Internet et communication',
      questions: [
        { q: 'Une adresse IP sert à…', choix: ['Identifier un appareil sur un réseau', 'Envoyer un colis', 'Allumer l’ordinateur'] },
        { q: 'Le rôle d’un routeur (une box) ?', choix: ['Relier ton réseau à internet et diriger les données', 'Stocker les photos', 'Imprimer'] },
        { q: 'Un serveur, c’est…', choix: ['Un ordinateur qui fournit des services (sites, vidéos) à d’autres', 'Un câble', 'Un clavier'] },
        { q: 'Que veut dire le cadenas dans le navigateur (https) ?', choix: ['Les échanges sont chiffrés', 'Le site est gratuit', 'Le site est français'] }
      ] },
    { id: 'energie', type: 'calcul', titre: 'Calculer l’énergie consommée', notion: 'E = P × t',
      rappel: 'Énergie (en wattheures, Wh) = puissance (en watts, W) × durée (en heures, h). 1 kWh = 1 000 Wh.',
      questions: [
        { q: 'Une console de 100 W fonctionne 3 h. Énergie consommée ?', reponse: 300, unite: 'Wh', solution: '100 × 3 = 300 Wh.' },
        { q: 'Une lampe de 10 W reste allumée 5 h. Énergie ?', reponse: 50, unite: 'Wh', solution: '10 × 5 = 50 Wh.' },
        { q: 'Un radiateur de 2 000 W fonctionne 2 h. Énergie en kWh ?', reponse: 4, unite: 'kWh', solution: '2 000 × 2 = 4 000 Wh = 4 kWh.' },
        { q: 'Un téléphone se charge avec 15 W pendant 2 h. Énergie ?', reponse: 30, unite: 'Wh', solution: '15 × 2 = 30 Wh.' }
      ] }
  ]
};
