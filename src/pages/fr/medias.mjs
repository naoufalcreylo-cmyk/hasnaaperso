import { picture, ext, nextChapter } from '../../layout.mjs';
import { medias } from '../../data.mjs';

const tile = (m) => `<div class="media-tile media-tile--${m.type === 'Podcast' ? 'wine' : m.type === 'Vidéo' ? 'ink' : 'bronze'}" aria-hidden="true">
  <span class="media-tile__type">${m.type}</span>
  <span class="media-tile__outlet">${m.outlet.split(' — ')[0]}</span>
</div>`;

export default {
  path: '/medias',
  nav: 'medias',
  header: 'light',
  title: 'Médias et prises de parole — Hasnaa Idrissi Kabbaj',
  description:
    'Interviews, podcast, portraits et articles consacrés à Hasnaa Idrissi Kabbaj : La Vie éco, Medi1, Challenge, L’ODJ, Le Matin.',

  body: (t) => {
    const [une, ...autres] = medias;
    return `
<section class="page-open page-open--plain" aria-labelledby="page-title">
  <div class="wrap grid12">
    <div class="page-open__text page-open__text--wide">
      <p class="chapter-num"><span class="sign" aria-hidden="true"></span>Chapitre 05</p>
      <h1 class="page-title" id="page-title">Médias et prises de parole</h1>
      <p class="page-lede">Une série vidéo, un podcast, des portraits et des articles&nbsp;: ce que les médias marocains ont retenu de son parcours, de 2021 à aujourd’hui.</p>
    </div>
  </div>
</section>

<section class="section section--tight" aria-labelledby="h-une">
  <div class="wrap">
    <h2 class="sr-only" id="h-une">À la une</h2>
    <article class="feature feature--page">
      <a class="feature__media" href="${une.url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
        ${picture({ name: 'lavieeco-cv-ep93', widths: [800, 1600], alt: '', sizes: '(min-width: 900px) 62vw, 100vw', ratio: [1600, 900], className: 'reveal-img' })}
      </a>
      <div class="feature__text">
        <p class="kicker">À la une · ${une.type} · <time datetime="${une.date}">${une.dateLabel}</time></p>
        <h3 class="h2">${une.title}</h3>
        <p class="feature__outlet">${une.outlet}</p>
        <p>${une.summary}</p>
        ${ext(une.url, `${une.action} sur ${une.outlet}`, 'btn btn--ink')}
        <p class="credit credit--dark">Visuel : La Vie éco</p>
      </div>
    </article>
  </div>
</section>

<section class="section" aria-labelledby="h-all">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-all">Toutes les apparitions</h2>
    <ul class="media-cards">
      ${autres
        .map(
          (m) => `<li class="media-card">
        ${tile(m)}
        <div class="media-card__body">
          <p class="kicker">${m.format} · <time datetime="${m.date}">${m.dateLabel}</time></p>
          <h3 class="media-card__title">${m.title}</h3>
          <p class="media-card__outlet">${m.outlet}</p>
          <p>${m.summary}</p>
          ${ext(m.url, `${m.action}<span class="sr-only"> : ${m.title}</span>`, 'link')}
        </div>
      </li>`
        )
        .join('')}
    </ul>
  </div>
</section>

<section class="section section--ink" aria-labelledby="h-inv">
  <div class="wrap grid12">
    <h2 class="h2 invite__title reveal" id="h-inv">Inviter Hasnaa</h2>
    <div class="invite__body">
      <p>Pour une interview, un podcast, une table ronde ou une conférence sur l’entrepreneuriat, le parcours des femmes cheffes d’entreprise ou le don d’organes.</p>
      <a class="btn btn--light" href="/contact">Faire une demande</a>
    </div>
  </div>
</section>

${nextChapter(t, { href: '/actualites', num: '06', label: 'Actualités', text: 'Les dernières parutions et rencontres.' })}
`;
  },
};
