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

// Repères datés et sourcés uniquement.
export const timeline = [
  { year: '1996', title: 'Diplômée de HEM Business School', text: 'À Casablanca, après un baccalauréat et une scolarité dans le quartier Abdelmoumen.', src: sources.challenge, srcLabel: 'Challenge' },
  { year: '2020', title: 'Publication du <cite>Rein du cœur</cite>', text: 'Une histoire vraie autour du don d’organes, autoéditée.', src: sources.lodj, srcLabel: 'L’ODJ' },
  { year: '2021', title: '« 50 femmes qui comptent »', text: 'Portrait dans le dossier du 8 mars du magazine Challenge.', src: sources.challenge, srcLabel: 'Challenge' },
  { year: '2022', title: 'Nominée au Trophée Khmissa & Khmiss', text: 'Catégorie « Action humanitaire et sociale ». La même année, Medi1 l’invite dans « Femmes d’aujourd’hui ».', src: sources.khmissa, srcLabel: 'Le Matin' },
  { year: '2024', title: 'Rencontre autour du livre', text: 'Le 31 octobre, avec Le Féminin Pluriel, dans le cadre des Jeudis de la culture.', src: sources.lodj, srcLabel: 'L’ODJ' },
  { year: '2026', title: '« CV, c’est vous ! », épisode 93', text: 'La Vie éco consacre un épisode à son parcours de cheffe d’entreprise.', src: sources.lavieeco, srcLabel: 'La Vie éco' },
];
