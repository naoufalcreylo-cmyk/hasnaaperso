// Données vérifiées, réutilisées par plusieurs pages.
// Chaque entrée renvoie à sa source publique. Ne rien ajouter sans source.

export const sources = {
  challenge: 'https://archive.challenge.ma/50-femmes-qui-comptent-hasnaa-idrissi-kabbaj-directrice-generale-de-mobilia-triangle-dor-178091/',
  lavieeco: 'https://www.lavieeco.com/videos/cv-cest-vous-ep-93-hasnaa-idrissi-kabbaj-lentrepreneuriat-dans-lame',
  lodj: 'https://www.lodj.ma/Rencontre-autour-du-livre-de-Mme-Hasnaa-Idrissi-Kabbaj-LE-REIN-DU-COEUR_a112337.html',
  medi1: 'https://medi1.com/fr/episode/198823/Hasnaa-Idrissi-Kabbaj-ma-bulle-contre',
  khmissa: 'https://lematin.ma/express/2022/voici-liste-25-candidats-trophee-khmissa-khmiss/373679.html',
  loi1698: 'https://adala.justice.gov.ma/api/uploads/2024/02/12/%D8%A7%D9%84%D8%AA%D8%A8%D8%B1%D8%B9%20%D8%A8%D8%A7%D9%84%D8%A3%D8%B9%D8%B6%D8%A7%D8%A1%20%D9%88%D8%A7%D9%84%D8%A3%D9%86%D8%B3%D8%AC%D8%A9%20%D8%A7%D9%84%D8%A8%D8%B4%D8%B1%D9%8A%D8%A9%20%D9%88%D8%A3%D8%AE%D8%B0%D9%87%D8%A7%20%D9%88%D8%B2%D8%B1%D8%B9%D9%87%D8%A7-1707737116095.pdf',
  lematinGreffe: 'https://lematin.ma/societe/transplantation-dorganes-il-y-a-un-besoin-accru-dinformation/196311/amp',
  mobiliaOffice: 'https://mobiliaoffice.ma/',
  igMobiliaOffice: 'https://www.instagram.com/mobiliaofficemaroc/',
  igMobiliaHome: 'https://www.instagram.com/mobiliahome1/',
  igTriangle: 'https://www.instagram.com/mobiliatriangle_dor/',
};

// Médias et prises de parole — du plus récent au plus ancien.
// action : Regarder | Écouter | Lire ; duree : uniquement si connue.
export const medias = [
  {
    id: 'cv-ep93',
    type: 'Vidéo',
    format: 'Portrait vidéo',
    title: '« CV, c’est vous ! » — épisode 93 : l’entrepreneuriat dans l’âme',
    outlet: 'La Vie éco',
    date: '2026-06-02',
    dateLabel: '2 juin 2026',
    action: 'Regarder',
    url: sources.lavieeco,
    summary: 'La série vidéo de La Vie éco consacrée aux métiers marocains retrace son parcours, de Casablanca à HEM puis à ses entreprises successives.',
    tags: ['entreprendre'],
  },
  {
    id: 'lodj-2024',
    type: 'Presse',
    format: 'Annonce de rencontre',
    title: 'Rencontre autour du livre « Le Rein du cœur »',
    outlet: 'L’ODJ Média',
    date: '2024-10-21',
    dateLabel: '21 octobre 2024',
    action: 'Lire',
    url: sources.lodj,
    summary: 'Le Féminin Pluriel annonce, dans le cadre des Jeudis de la culture, une rencontre autour du livre et du don d’organes le 31 octobre 2024.',
    tags: ['livre', 'engagements'],
  },
  {
    id: 'medi1-2022',
    type: 'Podcast',
    format: 'Podcast audio',
    title: '« Hasnaa Idrissi Kabbaj, ma bulle contre les coups de la vie »',
    outlet: 'Medi1 — Femmes d’aujourd’hui',
    date: '2022-06-23',
    dateLabel: '23 juin 2022',
    action: 'Écouter',
    url: sources.medi1,
    summary: 'Dans la série « Femmes d’aujourd’hui », une conversation sur le mieux-être et la manière de traverser les épreuves.',
    tags: ['histoire'],
  },
  {
    id: 'khmissa-2022',
    type: 'Presse',
    format: 'Distinction — nomination',
    title: 'Trophée Khmissa & Khmiss 2022 : nominée, catégorie « Action humanitaire et sociale »',
    outlet: 'Le Matin',
    date: '2022-03-23',
    dateLabel: '23 mars 2022',
    action: 'Lire',
    url: sources.khmissa,
    summary: 'Le Matin publie la liste des nominées de l’édition 2022 ; son nom figure dans la catégorie « Action humanitaire et sociale ».',
    tags: ['engagements'],
  },
  {
    id: 'challenge-2021',
    type: 'Presse',
    format: 'Portrait',
    title: '« 50 femmes qui comptent » : Hasnaa Idrissi Kabbaj',
    outlet: 'Challenge',
    date: '2021-03-21',
    dateLabel: '21 mars 2021',
    action: 'Lire',
    url: sources.challenge,
    summary: 'Dans son dossier du 8 mars, le magazine revient sur sa formation à HEM, la création de Mobilia Office et ses études de psychothérapie.',
    tags: ['entreprendre', 'histoire'],
  },
];

// Le CV transmis par Hasnaa Idrissi Kabbaj (décembre 2026) est la source des
// faits marqués `src: null` ; ils sont crédités « Parcours communiqué par Hasnaa ».
export const CV = 'Parcours communiqué par Hasnaa Idrissi Kabbaj';

// Repères datés. `home` : repris dans la frise de l'accueil.
export const timeline = [
  { year: '1992', title: 'Baccalauréat', text: 'Série sciences expérimentales, avec mention, à Casablanca.', src: null },
  { year: '1996', title: 'Diplômée de HEM Business School', text: 'Un bachelor d’école de commerce, après quatre années d’études (1992-1996).', src: sources.challenge, srcLabel: 'Challenge', home: true },
  { year: '1998', title: 'L’aventure Mobilia', text: 'Cofondatrice de Mobilia, dont elle dirige le marketing et la communication jusqu’en 2004&nbsp;: la marque se développe dans tout le Maroc, jusqu’à 32 showrooms.', src: null, home: true },
  { year: '2004', title: 'One Shot et NafNaf Maroc', text: 'Elle fonde l’agence de communication One Shot et devient propriétaire de la master franchise NafNaf au Maroc.', src: null, home: true },
  { year: '2012', title: 'Fondatrice de Mobilia Office', text: 'Le mobilier de bureau et l’aménagement des espaces de travail.', src: null, home: true },
  { year: '2016', title: 'La thérapie', text: 'Elle devient psychothérapeute holistique et énergétique et commence une formation diplômante, achevée en 2020.', src: null, home: true },
  { year: '2018', title: 'Mobilia Triangle d’Or', text: 'Elle fonde la marque, spécialisée dans le mobilier d’intérieur et d’extérieur et les projets clés en main.', src: null, home: true },
  { year: '2020', title: 'Publication du <cite>Rein du cœur</cite>', text: 'Une histoire vraie de don d’organes, publiée à compte d’auteur. La même année, elle obtient son diplôme certifié de psychothérapie.', src: sources.lodj, srcLabel: 'L’ODJ', home: true },
  { year: '2021', title: '« 50 femmes qui comptent »', text: 'Portrait dans le dossier du 8 mars du magazine Challenge.', src: sources.challenge, srcLabel: 'Challenge' },
  { year: '2022', title: 'Nominée au Trophée Khmissa & Khmiss', text: 'Catégorie « Action humanitaire et sociale ». La même année, Medi1 l’invite dans « Femmes d’aujourd’hui ».', src: sources.khmissa, srcLabel: 'Le Matin' },
  { year: '2024', title: 'Rencontre autour du livre', text: 'Le 31 octobre, avec Le Féminin Pluriel, dans le cadre des Jeudis de la culture.', src: sources.lodj, srcLabel: 'L’ODJ' },
  { year: '2026', title: '« CV, c’est vous ! », épisode 93', text: 'La Vie éco consacre un épisode à son parcours de cheffe d’entreprise.', src: sources.lavieeco, srcLabel: 'La Vie éco', home: true },
];

// « Les dates clés de mon parcours » : récit à la première personne, rédigé et transmis par Hasnaa
// (décembre 2026). Dates personnelles confirmées par elle : mariage 1994, naissances 1996, 2002-2003 et 2018.
// Restent sans date, donc absents : don de rein, création du Rotary Club Les Lilas, premiers engagements
// associatifs, épreuves, naissance de la passion pour la décoration.
export const RECIT = 'Récit de Hasnaa Idrissi Kabbaj';
export const parcoursIntro = 'Une femme, plusieurs passions, plusieurs vies, mais une même volonté&nbsp;: entreprendre, créer, transmettre et donner du sens à chaque chapitre de son histoire.';
export const parcours = [
  { year: '1994', kind: 'Vie de famille', title: 'Le début d’une aventure à deux', paras: [
    'Je me marie alors que je poursuis encore mes études supérieures. C’est le début d’un nouveau chapitre de ma vie, celui de la construction d’un foyer, des projets à deux et des responsabilités partagées.',
    'Cette aventure familiale devient l’un des piliers de mon équilibre. Au fil des années, je construis mon parcours de femme, d’épouse, de maman et d’entrepreneure, avec la conviction que l’épanouissement personnel et professionnel peuvent se conjuguer.' ] },
  { year: '1996', kind: 'Vie de famille · Parcours', title: 'Deux bonheurs, un nouveau départ', paras: [
    'Une année doublement symbolique&nbsp;: l’obtention de mon diplôme de HEM Business School et la naissance de ma première fille. Je découvre la maternité au moment même où s’ouvrent les portes de ma vie professionnelle. Deux nouveaux rôles, deux belles responsabilités et tant de rêves à réaliser.' ] },
  { year: '1998', kind: 'Parcours', title: 'Mes premiers pas dans l’entrepreneuriat', paras: [
    'Je cofonde Mobilia, une aventure entrepreneuriale qui marque un tournant dans ma vie. À travers le marketing, la communication et le développement de l’enseigne jusqu’à 32 showrooms, je découvre les exigences du monde de l’entreprise et le plaisir de construire une marque.' ] },
  { year: '2002 – 2003', kind: 'Vie de famille', title: 'Une famille qui s’agrandit', paras: [
    'Deux nouvelles naissances viennent enrichir ma vie. Entre maternité et entrepreneuriat, j’apprends à jongler avec les responsabilités, à gérer mes priorités et à trouver mon équilibre. Des années intenses, faites d’apprentissages, de défis et de bonheurs.' ] },
  { year: '2004', kind: 'Parcours', title: 'Oser de nouveaux horizons', paras: [
    'Je me lance dans deux nouvelles aventures&nbsp;: One Shot, une agence de communication, et NafNaf Maroc, dans l’univers de la mode. Deux expériences différentes qui enrichissent ma vision de l’entrepreneuriat, de la créativité et du management.' ] },
  { year: '2012', kind: 'Parcours', title: 'Donner une nouvelle dimension à mon métier', paras: [
    'Je fonde Mobilia Office avec la volonté de repenser les espaces professionnels. Au-delà du mobilier, je souhaite créer des environnements de travail qui reflètent l’identité des entreprises et contribuent au bien-être de leurs collaborateurs.' ] },
  { year: '2016', kind: 'Parcours', title: 'Se tourner vers l’humain', paras: [
    'Mon parcours prend une nouvelle dimension avec la psychothérapie holistique et énergétique. J’entreprends un chemin de formation et de connaissance de soi, qui me permet d’explorer une autre forme d’accompagnement, centrée sur l’humain.' ] },
  { year: '2018', kind: 'Vie de famille · Parcours', title: 'Un nouveau chapitre, personnel et professionnel', paras: [
    'Vingt-deux ans après la naissance de ma première fille, je deviens maman pour la quatrième fois. Une nouvelle maternité, vécue avec davantage de maturité et d’expérience.',
    'Cette même année, avec la création de Mobilia Triangle d’Or, je donne une nouvelle dimension à ma passion pour la décoration et l’aménagement intérieur.',
    'Une année qui illustre parfaitement la richesse de mes différentes casquettes de femme, de maman et d’entrepreneure.' ] },
  { year: '2020', kind: 'Parcours', title: 'Transmettre, partager et donner du sens', paras: [
    'Une année symbolique, marquée par l’obtention de mon diplôme de psychothérapie et la publication de mon livre <cite>Le Rein du cœur</cite>. À travers mon histoire personnelle, je souhaite sensibiliser au don d’organes et transmettre un message d’amour, de solidarité et d’espoir.' ] },
];

// Ses cinq casquettes, telles qu'elle les présente, reliées aux rubriques du site.
export const roles = [
  { label: 'Femme entrepreneure', href: '/entrepreneuriat', img: 'bureau' },
  { label: 'Décoratrice d’intérieur et spécialiste de l’aménagement des espaces', href: '/decoration', img: 'boutique' },
  { label: 'Psychothérapeute holistique et énergétique', href: '/therapie', img: 'lampe' },
  { label: 'Auteure', href: '/mon-livre', img: null },
  { label: 'Femme engagée dans des actions humanitaires et sociales', href: '/engagements', img: 'marche-verte' },
];

// Formations (CV).
export const formations = [
  { when: '2001 – 2025', what: 'Formations en décoration d’intérieur et aménagement d’espace' },
  { when: '2016 – 2020', what: 'Diplôme certifié de psychothérapie holistique et énergétique' },
  { when: '1992 – 1996', what: 'Bachelor, école de commerce — HEM Business School' },
  { when: '1991 – 1992', what: 'Baccalauréat série sciences expérimentales, avec mention' },
];

// Langues (CV) : niveau sur 5.
export const langues = [
  { name: 'Arabe', level: 5 },
  { name: 'Français', level: 5 },
  { name: 'Anglais', level: 5 },
  { name: 'Espagnol', level: 2 },
];

// Domaines de compétences et qualités (CV, formulations de Hasnaa).
export const competences = [
  'Entrepreneuriat et leadership',
  'Stratégie et développement des entreprises',
  'Management et formation des équipes',
  'Marketing et communication',
  'Décoration d’intérieur et aménagement des espaces',
  'Achat et approvisionnement à l’international',
  'Coaching et accompagnement thérapeutique',
  'Psychothérapie holistique et énergétique',
];
export const qualites = [
  'Résilience, leadership, persévérance',
  'Esprit de challenge, honnêteté et intégrité',
  'Accompagnement et sens de la communication',
  'Équilibre intérieur, intuition',
  'Pleine conscience et ancrage spirituel',
  'Transmission de valeurs et inspiration positive',
];

// Sa présentation, telle qu'elle l'a rédigée (CV, rubrique « About me »).
export const presentation = {
  passion: 'Passionnée par la décoration intérieure, l’aménagement de l’espace et le capital humain, j’ai développé une expertise en stratégie d’organisation et gestion d’équipes.',
  challenges: 'Ma vie a été une succession de challenges professionnels dans différents domaines faisant de moi une manager qui cherchait toujours à me dépasser.',
  sens: 'Aujourd’hui, c’est avec une vision différente sur le monde que je m’engage à redonner le sourire aux personnes qui croisent mon chemin. En tant que psychothérapeute holistique et bioénergétique, j’exerce actuellement de manière à donner plus de sens à ma vie en accompagnant les autres.',
};

// Sélection de publications Instagram (@hasnaaidrissikabbaj), relevée le 15 décembre 2026.
// Sélection maintenue à la main : elle ne se met PAS à jour automatiquement.
// `quote` : texte exact de la légende publiée ; `summary` : résumé fidèle (légende en arabe/darija ou absente).
const IG = 'https://www.instagram.com/';
export const igPosts = [
  { code: 'Dg5cm8Oxvqv', kind: 'reel', date: '2026-12-13', dateLabel: '13 décembre 2026', topic: 'Couleurs',
    alt: 'Hasnaa Idrissi Kabbaj en tenue marron, assise dans un salon, sous le titre « Le marron et moi ».',
    quote: 'Le marron m’accompagne depuis mon adolescence. Une couleur intemporelle qui évoque mes racines, l’authenticité, la force tranquille et l’élégance naturelle.' },
  { code: 'Dgx3fodRsFN', kind: 'reel', date: '2026-12-10', dateLabel: '10 décembre 2026', topic: 'Décoration',
    alt: 'Hasnaa Idrissi Kabbaj présente un nuancier « Aqua Splash, couleur de l’année 2027 ».',
    summary: 'Une vidéo sur « Aqua Splash », présentée comme la couleur de l’année 2027.' },
  { code: 'DgqMEycORxL', kind: 'reel', date: '2026-12-07', dateLabel: '7 décembre 2026', topic: 'BINATNA Talk',
    alt: 'Hasnaa Idrissi Kabbaj, foulard coloré, dans un épisode de BINATNA Talk.',
    summary: 'BINATNA Talk, en darija : la différence entre être occupé toute la journée et être réellement productif.' },
  { code: 'DglBISuEckO', kind: 'p', date: '2026-12-05', dateLabel: '5 décembre 2026', topic: 'Réflexion',
    alt: 'Hasnaa Idrissi Kabbaj à son bureau, sous la phrase « Réussir dans la vie, c’est atteindre ses objectifs, construire une carrière et obtenir la reconnaissance. »',
    quote: 'Et pour vous que signifie réussir sa vie ?' },
  { code: 'DgaxmfAOsV_', kind: 'reel', date: '2026-12-01', dateLabel: '1er décembre 2026', topic: 'Réflexion',
    alt: 'Hasnaa Idrissi Kabbaj en chemisier marron, en extérieur, sous un titre en arabe : « Une seconde chance ».',
    summary: 'Une vidéo en arabe titrée « فرصة ثانية » (« Une seconde chance »).' },
  { code: 'DgS3GWwx5Dc', kind: 'reel', date: '2026-11-28', dateLabel: '28 novembre 2026', topic: 'BINATNA Talk',
    alt: 'Hasnaa Idrissi Kabbaj en gilet blanc et foulard doré, dans un épisode de BINATNA Talk.',
    summary: 'En darija : comment la manière de commencer sa matinée peut changer toute la journée.' },
  { code: 'DgIykO0RumB', kind: 'reel', date: '2026-11-24', dateLabel: '24 novembre 2026', topic: 'Sa boutique',
    alt: 'Hasnaa Idrissi Kabbaj se reflète dans un grand miroir aux contours ondulés, dans sa boutique.',
    quote: 'J’aime me promener dans ma boutique, contempler mes créations et savourer le fruit de mon travail.' },
  { code: 'Df7-oQCkcdJ', kind: 'p', date: '2026-11-19', dateLabel: '19 novembre 2026', topic: 'Voyage',
    alt: 'Hasnaa Idrissi Kabbaj à Paris, chapeau et col duveteux beige, lunettes rondes.',
    quote: 'Just a pure Paris moment…' },
  { code: 'Df5SNQVRm1n', kind: 'p', date: '2026-11-18', dateLabel: '18 novembre 2026', topic: 'Réflexion',
    alt: 'Hasnaa Idrissi Kabbaj en pull marron, près d’une lampe rouge, avec un texte en arabe.',
    summary: 'Une leçon de vie, écrite en arabe, suivie d’une question : « Ça vous parle mes ami(es) ? »' },
  { code: 'Dfxt2vvEWRk', kind: 'p', date: '2026-11-15', dateLabel: '15 novembre 2026', topic: 'Racines',
    alt: 'Hasnaa Idrissi Kabbaj en caftan de velours brodé, assise devant un mur de zellige.',
    quote: 'Je me sens dans mon élément quand je porte mon caftan. Il me rappelle mes racines et ces traditions marocaines que j’aime depuis toujours.' },
  { code: 'DfiDvWJx4j4', kind: 'reel', date: '2026-11-09', dateLabel: '9 novembre 2026', topic: 'Décoration',
    alt: 'Hasnaa Idrissi Kabbaj en robe de dentelle blanche, sous le titre « Tendances 2006 · 2016 · 2026 ».',
    summary: 'Une vidéo « Tendances 2006 · 2016 · 2026 ».' },
  { code: 'DfaQPMGRCeq', kind: 'reel', date: '2026-11-06', dateLabel: '6 novembre 2026', topic: 'Racines',
    alt: 'Hasnaa Idrissi Kabbaj, drapeau marocain à la main, sur une 2CV verte dans le désert.',
    quote: 'Le Maroc, je le porte dans mon cœur, dans mes racines et dans tout ce que je transmets.' },
].map((p) => ({ ...p, url: `${IG}${p.kind}/${p.code}/` }));
export const igById = Object.fromEntries(igPosts.map((p) => [p.code, p]));
export const igProfile = 'https://www.instagram.com/hasnaaidrissikabbaj/';
