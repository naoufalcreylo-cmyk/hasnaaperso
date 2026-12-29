import { picture, ext, continueTo } from '../../layout.mjs';
import { medias, igPosts, igProfile } from '../../data.mjs';

const IMG = '/assets/img/';
const thumbs = {
  'cv-ep93': { name: 'lavieeco-cv-ep93', widths: [800], ratio: [1600, 900], alt: '' },
  'challenge-2021': { name: 'hasnaa-portrait', widths: [400], ratio: [400, 551], alt: '' },
};
const typeThumb = { 'lodj-2024': 'Le Rein du cœur', 'medi1-2022': 'Femmes d’aujourd’hui', 'khmissa-2022': 'Khmissa &amp; Khmiss' };
const filterOf = (m) => (m.type === 'Vidéo' ? 'video' : m.type === 'Podcast' ? 'podcast' : 'presse');

// Titres des publications : repris du texte visible sur l'image ou de la légende publiée.
const titles = {
  Dg5cm8Oxvqv: '« Miss Brown »',
  Dgx3fodRsFN: 'Aqua Splash, couleur de l’année 2027',
  DgqMEycORxL: 'BINATNA Talk&nbsp;: occupé ou productif&nbsp;?',
  DglBISuEckO: 'Que signifie réussir sa vie&nbsp;?',
  DgaxmfAOsV_: 'Une seconde chance',
  DgS3GWwx5Dc: 'BINATNA Talk&nbsp;: la façon de commencer sa journée',
  DgIykO0RumB: 'Une promenade dans sa boutique',
  'Df7-oQCkcdJ': 'Un moment à Paris',
  Df5SNQVRm1n: 'Une chose que la vie lui a apprise',
  Dfxt2vvEWRk: 'En caftan',
  DfiDvWJx4j4: 'Tendances 2006 · 2016 · 2026',
  DfaQPMGRCeq: 'Marche verte&nbsp;: «&nbsp;Fière d’être Marocaine&nbsp;»',
};
const months = { '12': 'Décembre', '11': 'Novembre', '10': 'Octobre', '06': 'Juin', '03': 'Mars' };

const postEntry = (p) => `<article class="entry">
  <p class="entry__date"><time datetime="${p.date}">${p.dateLabel}</time><span class="entry__kind">Instagram · ${p.kind === 'reel' ? 'Vidéo' : 'Photo'}</span></p>
  <div class="entry__body">
    <h3 class="h3">${titles[p.code]}</h3>
    ${p.quote ? `<blockquote class="says"><p>${p.quote}</p></blockquote>` : `<p>${p.summary}</p>`}
    <p class="mt-1">${ext(p.url, `Voir la publication<span class="sr-only"> : ${titles[p.code].replace(/&nbsp;/g, ' ')}</span>`, 'link--arrow')}</p>
  </div>
  <a class="entry__media" href="${p.url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
    <picture><source type="image/webp" srcset="${IMG}ig/${p.code}-480.webp"><img src="${IMG}ig/${p.code}-480.jpg" alt="" width="480" height="600" loading="lazy" decoding="async"></picture>
  </a>
</article>`;

const eventEntry = `<article class="entry">
  <p class="entry__date"><time datetime="2024-10-31">31 octobre 2024</time><span class="entry__kind">Rencontre · Le Féminin Pluriel</span></p>
  <div class="entry__body"><h3 class="h3">Rencontre autour du <cite>Rein du cœur</cite> et du don d’organes</h3><p>Dans le cadre des Jeudis de la culture, avec une néphrologue, une docteure en études islamiques et le témoignage d’un greffé.</p><p class="mt-1"><a class="link--arrow" href="/mon-livre">En savoir plus</a></p></div><span></span>
</article>`;

export default {
  path: '/medias',
  nav: 'medias',
  title: 'Médias & actualités — Hasnaa Idrissi Kabbaj',
  description:
    'Télévision, radio, presse et médias digitaux : les interviews et portraits de Hasnaa Idrissi Kabbaj (2M, La Vie éco, Medi1, Challenge, Le Matin, L’ODJ), et ses dernières publications, datées.',

  body: (t) => {
    const items = [...igPosts.map((p) => ({ date: p.date, html: postEntry(p) })), { date: '2024-10-31', html: eventEntry }]
      .filter((i) => i.date >= '2024-10-01')
      .sort((a, b) => b.date.localeCompare(a.date));
    const groups = [];
    for (const it of items) {
      const key = it.date.slice(0, 7);
      const label = `${months[key.slice(5)] || ''} ${key.slice(0, 4)}`;
      const g = groups.at(-1);
      if (g && g.key === key) g.items.push(it);
      else groups.push({ key, label, items: [it] });
    }
    return `
<section class="opening" aria-labelledby="page-title">
  <div class="wrap opening__grid opening__grid--split">
    <div>
      <p class="eyebrow">Médias &amp; actualités</p>
      <h1 class="display" id="page-title">Ce qu’ils ont raconté, <em>ce qu’elle a dit</em></h1>
    </div>
    <p class="lede">Télévision, radio, presse nationale et internationale, médias digitaux. Puis ses dernières publications, de la plus récente à la plus ancienne.</p>
  </div>
</section>

<section class="section section--tight bg-cream" aria-labelledby="h-formats">
  <div class="wrap">
    <h2 class="sr-only" id="h-formats">Ses passages dans les médias</h2>
    <ul class="formats">
      <li><p class="formats__k">Télévision</p><p class="formats__v">2M, <cite>Sabahiyat</cite>, rubrique «&nbsp;déco maison&nbsp;»</p></li>
      <li><p class="formats__k">Radio</p><p class="formats__v">Medi1, «&nbsp;Femmes d’aujourd’hui&nbsp;»</p></li>
      <li><p class="formats__k">Presse</p><p class="formats__v">Challenge, Le Matin, L’ODJ Média</p></li>
      <li><p class="formats__k">Vidéo et digital</p><p class="formats__v">La Vie éco, «&nbsp;CV, c’est vous&nbsp;!&nbsp;»</p></li>
    </ul>
  </div>
</section>

<section class="section section--tight" aria-labelledby="h-list">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-list">Interviews <em>et portraits</em></h2>
    <p class="prose mt-1 muted">Chaque entrée renvoie à sa source d’origine.</p>
    <div class="filters mt-2" role="group" aria-label="Filtrer par format" hidden>
      <button type="button" data-filter="all" aria-pressed="true">Tout</button>
      <button type="button" data-filter="video" aria-pressed="false">Vidéo</button>
      <button type="button" data-filter="podcast" aria-pressed="false">Radio</button>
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

<section class="section section--tight" id="actualites" aria-labelledby="h-news" style="padding-top:0">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-news">Actualités</h2>
    <p class="prose mt-1 muted">Ses publications récentes et ses rencontres.</p>
    <div class="mt-2">
      ${groups.map((g) => `<h3 class="journal__month">${g.label}</h3>${g.items.map((i) => i.html.replace(/<h3 class="h3">/g, '<h4 class="h3">').replace(/<\/h3>/g, '</h4>')).join('')}`).join('')}
    </div>
    <p class="gallery__note">Les publications Instagram de cette page sont une sélection relevée le 15 décembre 2026&nbsp;; elle est mise à jour à la main. Pour tout suivre au jour le jour&nbsp;: ${ext(igProfile, 'Instagram', 'link')} et ${ext('https://www.threads.com/@hasnaaidrissikabbaj', 'Threads', 'link')}.</p>
  </div>
</section>

<section class="section section--tight bg-blush" aria-labelledby="h-press-kit">
  <div class="wrap cause__grid">
    <div>
      <h2 class="h3" id="h-press-kit">Journalistes et organisateurs</h2>
      <p class="mt-1 prose">Pour une interview, un portrait, une émission ou une participation à un événement, écrivez à Hasnaa en précisant votre média, le format et vos dates.</p>
    </div>
    <div style="align-self:end"><a class="btn btn--red" href="/contact">Faire une demande</a></div>
  </div>
</section>

${continueTo(t, { href: '/contact', label: 'Contact', text: 'Une interview, une conférence, un accompagnement, un projet commun.' })}
`;
  },
};
