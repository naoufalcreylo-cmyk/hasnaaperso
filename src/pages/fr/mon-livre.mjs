import { ext, continueTo } from '../../layout.mjs';
import { sources } from '../../data.mjs';

export default {
  path: '/mon-livre',
  nav: 'livre',
  title: 'Le Rein du cœur — le livre de Hasnaa Idrissi Kabbaj',
  description:
    '« Le Rein du cœur », l’histoire vraie d’un don d’organe au sein d’une famille, publiée à compte d’auteur en 2020 par Hasnaa Idrissi Kabbaj. Le livre, sa démarche et les rencontres qu’il a suscitées.',
  ogType: 'book',
  jsonld: {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: 'Le Rein du cœur',
    author: { '@type': 'Person', name: 'Hasnaa Idrissi Kabbaj' },
    datePublished: '2020',
    inLanguage: 'fr',
    about: 'Don d’organes',
  },

  body: (t) => `
<section class="opening opening--plum" aria-labelledby="page-title">
  <div class="wrap on-dark">
    <p class="eyebrow">Mon livre</p>
    <h1 class="book__title mt-1" id="page-title"><span>Le Rein</span><em>du cœur</em></h1>
    <div class="book__grid">
      <p class="lede">L’histoire vraie d’un don d’organe au sein d’une famille, que Hasnaa Idrissi Kabbaj a choisi de mettre en mots et de publier elle-même.</p>
      <dl class="facts">
        <div><dt>Genre</dt><dd>Histoire vraie</dd></div>
        <div><dt>Publication</dt><dd>2020</dd></div>
        <div><dt>Édition</dt><dd>À compte d’auteur</dd></div>
        <div><dt>Sujet</dt><dd>Le don d’organes</dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="h-pres">
  <div class="wrap chapter__grid chapter__grid--wide">
    <p class="chapter__mark" aria-hidden="true">Raconter</p>
    <div>
      <h2 class="h2 reveal" id="h-pres">Une course contre la mort, <em>vécue de l’intérieur</em></h2>
      <div class="synopsis mt-2">
        <p>C’est l’histoire d’un don d’organe qui se déroule au sein d’une famille, une épreuve inattendue que l’auteure nous invite à vivre de l’intérieur. Toute une famille s’est mobilisée dans une course contre la mort. La solution était là, comme une évidence. Il y a eu des instants de réflexion et de doutes pour prendre une décision qui n’était facile pour personne.</p>
        <p>L’auteure nous propose ce parcours initiatique pour nous apprendre à vivre l’épreuve du don de soi. Rien n’est plus beau que d’être témoin, à travers cette expérience, de la réalité d’un don d’organe réalisé par une vivante.</p>
        <p class="synopsis__src">Présentation du livre par son auteure</p>
      </div>
      <p class="mt-2 prose">Le magazine Challenge y voit «&nbsp;un moment fort et émouvant&nbsp;» de son parcours. C’est aussi ce qui en fait, aujourd’hui encore, le point de départ de rencontres et d’échanges publics.</p>
    </div>
  </div>
</section>

<section class="section bg-blush" aria-labelledby="h-why">
  <div class="wrap cause__grid">
    <div>
      <p class="eyebrow">Pourquoi en parler</p>
      <h2 class="cause__statement mt-1 reveal" id="h-why">Le don d’organes est légal au Maroc depuis 1999 et encouragé par les autorités religieuses. Pourtant, il <mark>«&nbsp;ne fait pas partie de notre culture&nbsp;»</mark>.</h2>
      <p class="source">Citation&nbsp;: annonce de la rencontre de 2024, ${ext(sources.lodj, 'L’ODJ Média', 'link')}</p>
    </div>
    <div class="cause__aside">
      <p>Une histoire réelle, racontée simplement, aide à ouvrir cette conversation, en famille comme en public.</p>
      <p class="mt-1"><a class="link--arrow" href="/engagements">Les repères sur le don au Maroc</a></p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="h-renc">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-renc">Le livre, <em>en rencontre</em></h2>
    <article class="invitation mt-3" aria-labelledby="h-event">
      <div>
        <p class="eyebrow">Jeudis de la culture</p>
        <p class="invitation__date mt-1"><time datetime="2024-10-31"><span class="invitation__day">31</span> <span class="invitation__month">octobre 2024</span></time></p>
      </div>
      <div>
        <h3 class="h3" id="h-event">Rencontre avec Le Féminin Pluriel</h3>
        <p class="mt-1">Le Féminin Pluriel organisait une rencontre autour du <cite>Rein du cœur</cite> et du don d’organes. L’annonce prévoyait trois regards complémentaires&nbsp;:</p>
        <ul>
          <li>le Dr Malika Alaoui, pharmacienne, docteure en études islamiques et prédicatrice au Conseil local des Oulémas&nbsp;;</li>
          <li>la Pr Hakima Rhou, néphrologue et cheffe du service de néphrologie de l’hôpital Cheikh Zaid, à Rabat&nbsp;;</li>
          <li>le témoignage de M. Ayoub Bousslam, après le don de rein qu’il a reçu.</li>
        </ul>
        <p class="source">Source&nbsp;: ${ext(sources.lodj, 'L’ODJ Média, 21 octobre 2024', 'link')}</p>
      </div>
    </article>
  </div>
</section>

<section class="section bg-plum" aria-labelledby="h-get">
  <div class="wrap cause__grid on-dark">
    <div>
      <h2 class="h2 reveal" id="h-get">Se procurer le livre, <em>l’inviter chez vous</em></h2>
      <p class="mt-2 prose">Pour obtenir un exemplaire, organiser une dédicace ou proposer une rencontre autour du livre dans une école, une association ou une entreprise, le plus simple est d’écrire directement à Hasnaa.</p>
    </div>
    <div style="align-self:end">
      <a class="btn btn--paper" href="/contact">Écrire à propos du livre</a>
    </div>
  </div>
</section>

<section class="section section--tight" aria-labelledby="h-press">
  <div class="wrap">
    <h2 class="h3" id="h-press">Le livre dans la presse</h2>
    <ul class="press-list mt-2">
      <li class="press-item">
        <p class="press-item__outlet">L’ODJ Média</p>
        <div><p class="press-item__title">Rencontre autour du livre «&nbsp;Le Rein du cœur&nbsp;»</p><p class="press-item__meta">Annonce · <time datetime="2024-10-21">21 octobre 2024</time></p></div>
        ${ext(sources.lodj, 'Lire<span class="sr-only"> : Rencontre autour du livre</span>', 'link--arrow press-item__cta')}
      </li>
      <li class="press-item">
        <p class="press-item__outlet">Challenge</p>
        <div><p class="press-item__title">«&nbsp;50 femmes qui comptent&nbsp;»&nbsp;: un portrait qui évoque le livre</p><p class="press-item__meta">Portrait · <time datetime="2021-03-21">21 mars 2021</time></p></div>
        ${ext(sources.challenge, 'Lire<span class="sr-only"> : 50 femmes qui comptent</span>', 'link--arrow press-item__cta')}
      </li>
    </ul>
  </div>
</section>

${continueTo(t, { href: '/engagements', label: 'Engagements', text: 'Le don d’organes au Maroc, en questions simples.', tone: 'cream' })}
`,
};
