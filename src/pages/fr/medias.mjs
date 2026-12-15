import { picture, ext, continueTo, igTile } from '../../layout.mjs';
import { medias, igById, igProfile } from '../../data.mjs';

const thumbs = {
  'cv-ep93': { name: 'lavieeco-cv-ep93', widths: [800], ratio: [1600, 900], alt: '' },
  'challenge-2021': { name: 'hasnaa-portrait', widths: [400], ratio: [400, 551], alt: '' },
};
const typeThumb = { 'lodj-2024': 'Le Rein du cœur', 'medi1-2022': 'Femmes d’aujourd’hui', 'khmissa-2022': 'Khmissa &amp; Khmiss' };
const filterOf = (m) => (m.type === 'Vidéo' ? 'video' : m.type === 'Podcast' ? 'podcast' : 'presse');

export default {
  path: '/medias',
  nav: 'medias',
  title: 'Médias — interviews, podcast et portraits de Hasnaa Idrissi Kabbaj',
  description:
    'Interviews, podcast, portraits et vidéos consacrés à Hasnaa Idrissi Kabbaj : La Vie éco, Medi1, Challenge, Le Matin, L’ODJ, et ses vidéos BINATNA Talk.',

  body: (t) => {
    const talks = [igById['DgqMEycORxL'], igById['DgS3GWwx5Dc']];
    return `
<section class="opening" aria-labelledby="page-title">
  <div class="wrap opening__grid opening__grid--split">
    <div>
      <p class="eyebrow">Médias et prises de parole</p>
      <h1 class="display" id="page-title">Ce qu’ils ont raconté, <em>ce qu’elle a dit</em></h1>
    </div>
    <p class="lede">Portraits dans la presse, podcast, série vidéo et rencontres. Chaque entrée renvoie à sa source d’origine.</p>
  </div>
</section>

<section class="section section--tight" aria-labelledby="h-list" style="padding-top:0">
  <div class="wrap">
    <h2 class="sr-only" id="h-list">Toutes les parutions</h2>
    <div class="filters" role="group" aria-label="Filtrer par format" hidden>
      <button type="button" data-filter="all" aria-pressed="true">Tout</button>
      <button type="button" data-filter="video" aria-pressed="false">Vidéo</button>
      <button type="button" data-filter="podcast" aria-pressed="false">Podcast</button>
      <button type="button" data-filter="presse" aria-pressed="false">Presse</button>
    </div>
    <ul class="press-list press-list--thumbs" id="press-list">
      ${medias
        .map((m) => {
          const th = thumbs[m.id];
          const thumb = th
            ? `<span class="press-item__thumb" aria-hidden="true">${picture({ ...th, sizes: '128px', alt: '' })}</span>`
            : `<span class="press-item__thumb press-item__thumb--type" aria-hidden="true">${typeThumb[m.id] || m.outlet}</span>`;
          return `<li class="press-item" data-type="${filterOf(m)}">
        ${thumb}
        <div><p class="press-item__outlet">${m.outlet}</p><p class="press-item__meta">${m.format} · <time datetime="${m.date}">${m.dateLabel}</time></p></div>
        <div><p class="press-item__title">${m.title}</p><p class="press-item__meta">${m.summary}</p></div>
        ${ext(m.url, `${m.action}<span class="sr-only"> : ${m.title}</span>`, 'link--arrow press-item__cta')}
      </li>`;
        })
        .join('')}
    </ul>
    <p class="filters-status sr-only" role="status" aria-live="polite"></p>
  </div>
</section>

<section class="section bg-cream" id="binatna" aria-labelledby="h-talk">
  <div class="wrap talk">
    <div>
      <p class="eyebrow">Sa propre voix</p>
      <h2 class="h2 mt-1 reveal" id="h-talk">BINATNA <em>Talk</em></h2>
      <p class="lede mt-2">«&nbsp;Binatna&nbsp;», c’est «&nbsp;entre nous&nbsp;» en darija. Sur son compte Instagram, Hasnaa Idrissi Kabbaj publie de courtes vidéos sous ce titre&nbsp;: des réflexions sur l’organisation, les priorités et le soin de soi.</p>
      <ul class="press-list mt-3">
        ${talks
          .map(
            (p) => `<li class="press-item" style="grid-template-columns:1fr">
          <p class="press-item__meta"><time datetime="${p.date}">${p.dateLabel}</time></p>
          <p class="press-item__title">${p.summary}</p>
          ${ext(p.url, 'Voir la vidéo', 'link--arrow press-item__cta')}
        </li>`
          )
          .join('')}
      </ul>
    </div>
    <div class="talk__tiles">
      ${talks.map((p) => igTile(p, { sizes: '(min-width: 900px) 20vw, 45vw' })).join('')}
    </div>
  </div>
</section>

<section class="section section--tight" aria-labelledby="h-press-kit">
  <div class="wrap cause__grid">
    <div>
      <h2 class="h3" id="h-press-kit">Journalistes et organisateurs</h2>
      <p class="mt-1 prose">Pour une interview, un portrait ou une participation à un événement, écrivez à Hasnaa en précisant votre média, le format et vos dates. Ses publications récentes sont visibles sur ${ext(igProfile, 'Instagram', 'link')}.</p>
    </div>
    <div style="align-self:end"><a class="btn btn--red" href="/contact">Faire une demande</a></div>
  </div>
</section>

${continueTo(t, { href: '/actualites', label: 'Actualités', text: 'Le carnet des dernières semaines, publication par publication.', tone: 'cream' })}
`;
  },
};
