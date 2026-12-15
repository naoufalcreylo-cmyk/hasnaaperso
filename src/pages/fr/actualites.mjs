import { ext, nextChapter } from '../../layout.mjs';
import { medias, sources } from '../../data.mjs';

// Fil d'actualité : uniquement des éléments réels et datés.
const news = [
  ...medias.filter((m) => m.id !== 'lodj-2024').map((m) => ({ date: m.date, dateLabel: m.dateLabel, kind: m.type, title: m.title, outlet: m.outlet, url: m.url, action: m.action })),
  { date: '2024-10-31', dateLabel: '31 octobre 2024', kind: 'Rencontre', title: 'Rencontre autour du « Rein du cœur » avec Le Féminin Pluriel', outlet: 'Jeudis de la culture', url: sources.lodj, action: 'Lire l’annonce' },
].sort((a, b) => b.date.localeCompare(a.date));

export default {
  path: '/actualites',
  nav: 'actualites',
  header: 'light',
  title: 'Actualités — Hasnaa Idrissi Kabbaj',
  description:
    'Les dernières parutions, rencontres et prises de parole de Hasnaa Idrissi Kabbaj, avec leurs dates et leurs sources.',

  body: (t) => {
    const years = [...new Set(news.map((n) => n.date.slice(0, 4)))];
    return `
<section class="page-open page-open--plain" aria-labelledby="page-title">
  <div class="wrap grid12">
    <div class="page-open__text page-open__text--wide">
      <p class="chapter-num"><span class="sign" aria-hidden="true"></span>Chapitre 06</p>
      <h1 class="page-title" id="page-title">Actualités</h1>
      <p class="page-lede">Parutions, rencontres et prises de parole, de la plus récente à la plus ancienne. Chaque entrée renvoie à sa source.</p>
    </div>
  </div>
</section>

<section class="section section--tight" aria-label="Fil d’actualité">
  <div class="wrap">
    ${years
      .map(
        (y) => `<div class="news-year">
      <h2 class="news-year__label">${y}</h2>
      <ol class="news-list">
        ${news
          .filter((n) => n.date.startsWith(y))
          .map(
            (n) => `<li class="news-item">
          <p class="news-item__date"><time datetime="${n.date}">${n.dateLabel}</time></p>
          <div class="news-item__body">
            <p class="kicker">${n.kind} · ${n.outlet}</p>
            <h3 class="news-item__title">${n.title}</h3>
          </div>
          ${ext(n.url, `${n.action}<span class="sr-only"> : ${n.title}</span>`, 'link news-item__cta')}
        </li>`
          )
          .join('')}
      </ol>
    </div>`
      )
      .join('')}
  </div>
</section>

<section class="section section--sand" aria-labelledby="h-ig">
  <div class="wrap grid12">
    <div class="ig-wide">
      <p class="kicker">Au jour le jour</p>
      <h2 class="h2 reveal" id="h-ig">Sur Instagram et Threads</h2>
      <p>Les nouvelles des entreprises, les dédicaces du livre, les interviews et les moments de vie sont publiés sur ses comptes officiels.</p>
      <p class="ig-wide__actions">
        ${ext('https://www.instagram.com/hasnaaidrissikabbaj/', 'Instagram · @hasnaaidrissikabbaj', 'btn btn--ink')}
        ${ext('https://www.threads.com/@hasnaaidrissikabbaj', 'Threads', 'link')}
      </p>
    </div>
  </div>
</section>

${nextChapter(t, { href: '/contact', num: '07', label: 'Contact', text: 'Une interview, une rencontre, un projet commun.' })}
`;
  },
};
