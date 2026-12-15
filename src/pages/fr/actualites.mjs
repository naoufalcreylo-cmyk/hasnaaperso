import { ext, continueTo } from '../../layout.mjs';
import { medias, sources, igPosts, igProfile } from '../../data.mjs';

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

const IMG = '/assets/img/';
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

const mediaEntry = (m) => `<article class="entry">
  <p class="entry__date"><time datetime="${m.date}">${m.dateLabel}</time><span class="entry__kind">${m.type} · ${m.outlet}</span></p>
  <div class="entry__body">
    <h3 class="h3">${m.title}</h3>
    <p>${m.summary}</p>
    <p class="mt-1">${ext(m.url, `${m.action}<span class="sr-only"> : ${m.title}</span>`, 'link--arrow')}</p>
  </div>
  ${m.id === 'cv-ep93'
    ? `<a class="entry__media entry__media--wide" href="${m.url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><picture><source type="image/webp" srcset="${IMG}lavieeco-cv-ep93-800.webp"><img src="${IMG}lavieeco-cv-ep93-800.jpg" alt="" width="800" height="450" loading="lazy" decoding="async"></picture></a>`
    : '<span></span>'}
</article>`;

export default {
  path: '/actualites',
  nav: 'actualites',
  title: 'Actualités — le carnet de Hasnaa Idrissi Kabbaj',
  description:
    'Les dernières publications, vidéos BINATNA Talk, parutions et rencontres de Hasnaa Idrissi Kabbaj, datées et reliées à leur source.',

  body: (t) => {
    const items = [
      ...igPosts.map((p) => ({ date: p.date, html: postEntry(p) })),
      ...medias.map((m) => ({ date: m.date, html: mediaEntry(m) })),
      {
        date: '2024-10-31',
        html: `<article class="entry">
  <p class="entry__date"><time datetime="2024-10-31">31 octobre 2024</time><span class="entry__kind">Rencontre · Le Féminin Pluriel</span></p>
  <div class="entry__body"><h3 class="h3">Rencontre autour du <cite>Rein du cœur</cite> et du don d’organes</h3><p>Dans le cadre des Jeudis de la culture, avec une néphrologue, une docteure en études islamiques et le témoignage d’un greffé.</p><p class="mt-1"><a class="link--arrow" href="/mon-livre">En savoir plus</a></p></div><span></span>
</article>`,
      },
    ].sort((a, b) => b.date.localeCompare(a.date));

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
      <p class="eyebrow">Actualités</p>
      <h1 class="display" id="page-title">Le <em>carnet</em></h1>
    </div>
    <p class="lede">Ses dernières publications, ses vidéos BINATNA Talk, les parutions et les rencontres, de la plus récente à la plus ancienne.</p>
  </div>
</section>

<section class="section section--tight" aria-label="Fil d’actualité" style="padding-top:0">
  <div class="wrap">
    ${groups.map((g) => `<h2 class="journal__month">${g.label}</h2>${g.items.map((i) => i.html).join('')}`).join('')}
    <p class="gallery__note">Les publications Instagram de ce carnet sont une sélection relevée le 15 décembre 2026&nbsp;; elle est mise à jour à la main. Pour tout suivre au jour le jour&nbsp;: ${ext(igProfile, 'Instagram', 'link')} et ${ext('https://www.threads.com/@hasnaaidrissikabbaj', 'Threads', 'link')}.</p>
  </div>
</section>

${continueTo(t, { href: '/contact', label: 'Contact', text: 'Une interview, une rencontre, un projet commun.' })}
`;
  },
};
