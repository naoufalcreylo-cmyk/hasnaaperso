# Site de Hasnaa Idrissi Kabbaj — v2

Site statique multipage, généré par un petit script Node (aucun framework).

## Lancer en local

```bash
npm install          # polices Cormorant Garamond + Manrope (auto-hébergées)
npm start            # construit l'aperçu de travail puis sert http://localhost:4321
```

- `npm run build` : aperçu de travail (pages en `noindex`, maquette du formulaire visible sur /contact).
- `npm run build:prod` : version publique.
- Sur Vercel, `vercel.json` lance la construction. Les déploiements de prévisualisation donnent l'aperçu de travail ; le déploiement de production donne la version publique.

## Routes

`/` · `/mon-histoire` · `/entrepreneuriat` · `/decoration` · `/therapie` · `/mon-livre` · `/engagements` · `/medias` (avec les actualités, ancre `#actualites`) · `/contact` · `/mentions-legales` (+ `404.html`). Les anciennes adresses `/entreprendre` et `/actualites` redirigent (vercel.json).

Les faits issus du CV transmis par Hasnaa (décembre 2026) sont regroupés dans `src/data.mjs` (`timeline`, `formations`, `langues`, `competences`, `qualites`, `presentation`) et crédités « Parcours communiqué par Hasnaa Idrissi Kabbaj ».
Les anciennes adresses en `.html` sont redirigées (301) vers les nouvelles.

## Mettre à jour

| Quoi | Où |
|---|---|
| Logo, e-mail, formulaire, réseaux sociaux | `site.config.mjs` |
| Médias, repères datés, liens sources | `src/data.mjs` (alimente Accueil, Médias, Actualités, Mon histoire) |
| Textes d'une page | `src/pages/fr/<page>.mjs` |
| Menu, pied de page | `src/i18n/fr.mjs` |
| Couleurs, typographie, mise en page | `src/assets/css/style.css` |
| Photos | `src/assets/img/` (plusieurs largeurs, .webp + .jpg) |
| Sélection Instagram (galerie, Actualités) | `igPosts` dans `src/data.mjs` + vignettes 480 px dans `src/assets/img/ig/`. Sélection manuelle : elle ne se met pas à jour seule. |

**Formulaire** : créer un formulaire chez un service d'envoi (Formspree, Basin, Getform…), puis indiquer son URL dans `formEndpoint`. Le formulaire apparaît alors sur le site public, envoie réellement les messages et n'affiche la confirmation qu'en cas de réponse positive du service.

**Autres langues** : ajouter `'ar'` ou `'en'` à `locales`, créer `src/i18n/ar.mjs` (`dir: 'rtl'`) et `src/pages/ar/`. Les pages seront publiées sous `/ar/…`. Il faudra aussi ajouter une police arabe et les balises `hreflang`.
