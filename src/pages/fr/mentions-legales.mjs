import { ext } from '../../layout.mjs';
import { sources } from '../../data.mjs';

export default {
  path: '/mentions-legales',
  nav: 'legal',
  header: 'light',
  title: 'Mentions légales et données personnelles — Hasnaa Idrissi Kabbaj',
  description: 'Éditrice, hébergement, crédits photographiques et traitement des données personnelles du site de Hasnaa Idrissi Kabbaj.',

  body: (t, { config }) => `
<section class="page-open page-open--plain page-open--short" aria-labelledby="page-title">
  <div class="wrap">
    <h1 class="page-title page-title--sm" id="page-title">Mentions légales</h1>
  </div>
</section>

<section class="section section--tight legal">
  <div class="wrap prose">
    <h2 class="h3">Éditrice du site</h2>
    <p>Ce site est le site personnel de Hasnaa Idrissi Kabbaj, Casablanca, Maroc. Pour toute question relative au site&nbsp;: <a class="link" href="/contact">page Contact</a>.</p>

    <h2 class="h3">Hébergement</h2>
    <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com.</p>

    <h2 class="h3">Propriété intellectuelle</h2>
    <p>Les textes de ce site sont protégés par le droit d’auteur. Toute reproduction nécessite une autorisation préalable. Les citations de presse sont reproduites avec mention de leur source.</p>

    <h2 class="h3">Crédits photographiques</h2>
    <ul class="plain-list">
      <li>Portrait de Hasnaa Idrissi Kabbaj&nbsp;: photographie publiée par ${ext(sources.challenge, 'le magazine Challenge', 'link')} (mars 2021).</li>
      <li>Vignette «&nbsp;CV, c’est vous&nbsp;!&nbsp;», épisode 93&nbsp;: ${ext(sources.lavieeco, 'La Vie éco', 'link')} (juin 2026).</li>
    </ul>

    <h2 class="h3" id="donnees">Données personnelles</h2>
    <p>Ce site ne dépose aucun cookie de mesure d’audience ni de publicité et n’utilise aucun service de suivi. Les polices de caractères sont hébergées sur le site lui-même.</p>
    ${config.formEndpoint
      ? '<p>Les informations envoyées par le formulaire de contact servent uniquement à répondre à la demande et ne sont ni cédées ni utilisées à d’autres fins. Conformément à la loi n° 09-08, vous pouvez demander leur accès, leur rectification ou leur suppression depuis la page Contact.</p>'
      : '<p>Le site ne collecte aucune donnée personnelle. Les messages envoyés via Instagram sont soumis aux conditions de cette plateforme.</p>'}
    <p>Les liens vers des sites extérieurs (presse, réseaux sociaux) s’ouvrent dans un nouvel onglet. Ces sites appliquent leur propre politique de confidentialité.</p>
  </div>
</section>
`,
};
