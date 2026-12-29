// Configuration centrale du site. Tout ce qui doit être validé ou complété
// par Hasnaa se règle ici, sans toucher aux pages.

export default {
  // Adresse publique. À remplacer par le domaine définitif lorsqu'il sera actif.
  siteUrl: 'https://hasnaaperso.vercel.app',

  // Langues. Le français est publié ; ajouter 'ar' (dir rtl) puis 'en' en créant
  // src/i18n/<langue>.mjs et src/pages/<langue>/. Les URL deviendront /ar/…, /en/….
  defaultLocale: 'fr',
  locales: ['fr'],

  // Formulaire de contact. Laisser null tant qu'aucun service de réception
  // n'est configuré : le site public propose alors le canal officiel vérifié
  // (Instagram). Exemple une fois le service choisi : 'https://formspree.io/f/xxxxxxx'
  formEndpoint: null,

  // Adresse e-mail publique, uniquement si elle est fournie par Hasnaa.
  contactEmail: 'hasnaaidrissikabbaj@gmail.com',

  // Téléphone : non publié tant que Hasnaa n'a pas confirmé vouloir l'afficher.
  contactPhone: null,

  // Logo. Déposer le fichier fourni dans src/assets/logo/ puis indiquer son nom.
  // Tant que ces valeurs sont nulles, le site affiche un monogramme typographique.
  logo: {
    dark: null,   // ex. 'hik-logo-noir-bronze.svg' (fonds clairs)
    light: null,  // ex. 'hik-logo-ivoire-bronze.svg' (fonds foncés)
    width: 120,
    height: 48,
  },

  // Réseaux sociaux officiels vérifiés uniquement.
  socials: [
    { id: 'instagram', label: 'Instagram', handle: '@hasnaaidrissikabbaj', url: 'https://www.instagram.com/hasnaaidrissikabbaj/' },
    { id: 'threads', label: 'Threads', handle: '@hasnaaidrissikabbaj', url: 'https://www.threads.com/@hasnaaidrissikabbaj' },
  ],
};
