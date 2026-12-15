import { ext, nextChapter } from '../../layout.mjs';
import { sources } from '../../data.mjs';

export default {
  path: '/mon-livre',
  nav: 'livre',
  header: 'wine',
  title: 'Le Rein du cœur — le livre de Hasnaa Idrissi Kabbaj',
  description:
    '« Le Rein du cœur », histoire vraie autour du don de rein, autoéditée en 2020 par Hasnaa Idrissi Kabbaj. Présentation, démarche et rencontres autour du livre.',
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
<section class="book-open" aria-labelledby="page-title">
  <div class="wrap grid12">
    <p class="chapter-num book-open__num"><span class="sign" aria-hidden="true"></span>Chapitre 03 · Mon livre</p>
    <h1 class="book-title book-title--page" id="page-title"><span>Le Rein</span><span>du cœur</span></h1>
    <dl class="book-facts">
      <div><dt>Genre</dt><dd>Histoire vraie</dd></div>
      <div><dt>Édition</dt><dd>Autoédition</dd></div>
      <div><dt>Année</dt><dd>2020</dd></div>
      <div><dt>Thème</dt><dd>Le don d’organes</dd></div>
    </dl>
  </div>
</section>

<section class="section book-intro" aria-labelledby="h-pres">
  <div class="wrap grid12">
    <h2 class="h2 book-intro__title reveal" id="h-pres">Une histoire vraie</h2>
    <div class="book-intro__body prose">
      <p class="lead-in">Il y a des histoires qu’on garde pour soi, et d’autres qu’on décide de raconter. Avec <cite>Le Rein du cœur</cite>, Hasnaa Idrissi Kabbaj fait le second choix&nbsp;: mettre en mots une histoire vraie de don de rein, et la publier elle-même, à compte d’auteur, en 2020.</p>
      <p>Le livre aborde la question du don d’organes à partir d’une expérience vécue, et non d’un discours. C’est ce qui en fait aujourd’hui le point de départ de rencontres et d’échanges publics.</p>
    </div>
  </div>
</section>

<section class="section section--sand" aria-labelledby="h-dem">
  <div class="wrap grid12">
    <h2 class="h2 book-why__title reveal" id="h-dem">Un sujet à faire connaître</h2>
    <div class="book-why__body">
      <p class="statement statement--sm">Le don d’organes est légal au Maroc depuis 1999 et encouragé par les autorités religieuses. Pourtant, il «&nbsp;ne fait pas partie de notre culture&nbsp;».</p>
      <p>C’est le constat posé par l’annonce de la rencontre de 2024 autour du livre. Une histoire réelle, racontée simplement, peut aider à ouvrir cette conversation.</p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="h-renc">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-renc">Rencontres autour du livre</h2>
    <article class="event">
      <p class="event__date"><time datetime="2024-10-31"><span class="event__day">31</span><span class="event__month">octobre 2024</span></time></p>
      <div class="event__body">
        <h3 class="h3">Rencontre avec Le Féminin Pluriel</h3>
        <p>Dans le cadre des Jeudis de la culture, Le Féminin Pluriel organisait une rencontre autour du <cite>Rein du cœur</cite> et du don d’organes. L’annonce prévoyait les interventions&nbsp;:</p>
        <ul class="plain-list">
          <li>du Dr Malika Alaoui, pharmacienne, docteure en études islamiques et prédicatrice au Conseil local des Oulémas&nbsp;;</li>
          <li>de la Pr Hakima Rhou, néphrologue et cheffe du service de néphrologie de l’hôpital Cheikh Zaid, à Rabat&nbsp;;</li>
          <li>et le témoignage de M. Ayoub Bousslam, après le don de rein qu’il a reçu.</li>
        </ul>
        <p class="source-line">Source&nbsp;: ${ext(sources.lodj, 'L’ODJ Média, 21 octobre 2024', 'link link--small')}</p>
      </div>
    </article>
  </div>
</section>

<section class="section section--ink book-get" aria-labelledby="h-get">
  <div class="wrap grid12">
    <h2 class="h2 book-get__title reveal" id="h-get">Se procurer le livre</h2>
    <div class="book-get__body">
      <p>Pour obtenir un exemplaire, organiser une dédicace ou proposer une rencontre autour du livre, le plus simple est d’écrire directement à Hasnaa.</p>
      <a class="btn btn--light" href="/contact">Se renseigner sur le livre</a>
    </div>
  </div>
</section>

<section class="section section--sand" aria-labelledby="h-press">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-press">Le livre dans la presse</h2>
    <ul class="media-list">
      <li class="media-row">
        <p class="media-row__meta"><span>Presse</span><time datetime="2024-10-21">21 octobre 2024</time></p>
        <h3 class="media-row__title">Rencontre autour du livre « Le Rein du cœur »</h3>
        <p class="media-row__outlet">L’ODJ Média</p>
        ${ext(sources.lodj, 'Lire', 'link media-row__cta')}
      </li>
      <li class="media-row">
        <p class="media-row__meta"><span>Presse</span><time datetime="2021-03-21">21 mars 2021</time></p>
        <h3 class="media-row__title">« 50 femmes qui comptent » : un portrait qui évoque le livre</h3>
        <p class="media-row__outlet">Challenge</p>
        ${ext(sources.challenge, 'Lire', 'link media-row__cta')}
      </li>
    </ul>
  </div>
</section>

${nextChapter(t, { href: '/engagements', num: '04', label: 'Engagements', text: 'Faire connaître le don d’organes.' })}
`,
};
