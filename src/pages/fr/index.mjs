import { picture, ext, igTile } from '../../layout.mjs';
import { medias, timeline, sources, igById, igProfile, roles } from '../../data.mjs';

const IMG = '/assets/img/';
const facetLines = [
  'Mobilia, One Shot, NafNaf Maroc, Mobilia Office, Mobilia Triangle d’Or.',
  'Des bureaux aux maisons, de la modélisation 3D à la livraison.',
  'La thérapie brève, au Centre Al Anouar, à Casablanca.',
  '<cite>Le Rein du cœur</cite>, une histoire vraie de don d’organes.',
  'Présidente fondatrice du Rotary Club Casablanca Les Lilas, marraine d’associations.',
];
const chip = (name, w) => `<span class="chip"><img src="${IMG}${name}-${w}.jpg" alt="" width="${w}" height="${w}" loading="lazy" decoding="async"></span>`;

export default {
  path: '/',
  nav: 'accueil',
  title: 'Hasnaa Idrissi Kabbaj — entrepreneure, décoratrice d’intérieur, psychothérapeute et auteure',
  description:
    'Le site de Hasnaa Idrissi Kabbaj, à Casablanca : fondatrice de Mobilia Office et de Mobilia Triangle d’Or, décoratrice d’intérieur, psychothérapeute holistique et énergétique, auteure du « Rein du cœur » et présidente fondatrice du Rotary Club Casablanca Les Lilas.',
  preload: '<link rel="preload" as="image" href="/assets/img/caftan-800.webp" type="image/webp" fetchpriority="high">',
  jsonld: {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Hasnaa Idrissi Kabbaj',
    url: 'https://hasnaaperso.vercel.app/',
    image: 'https://hasnaaperso.vercel.app/assets/img/og-hasnaa.jpg',
    jobTitle: ['Entrepreneure', 'Décoratrice d’intérieur', 'Psychothérapeute holistique et énergétique', 'Auteure'],
    knowsLanguage: ['ar', 'fr', 'en', 'es'],
    alumniOf: 'HEM Business School',
    homeLocation: { '@type': 'Place', name: 'Casablanca, Maroc' },
    sameAs: ['https://www.instagram.com/hasnaaidrissikabbaj/', 'https://www.threads.com/@hasnaaidrissikabbaj'],
  },

  body: () => {
    const caftan = igById['Dfxt2vvEWRk'];
    const brown = igById['Dg5cm8Oxvqv'];
    const shop = igById['DgIykO0RumB'];
    const gallery = ['Dfxt2vvEWRk', 'DgIykO0RumB', 'Dg5cm8Oxvqv', 'Df7-oQCkcdJ', 'DgqMEycORxL', 'DfaQPMGRCeq', 'DglBISuEckO', 'DfiDvWJx4j4'].map((c) => igById[c]);
    const [feature, ...others] = medias;
    return `
<section class="hero" aria-labelledby="page-title">
  <div class="wrap hero__grid">
    <div class="hero__text">
      <h1 class="display hero__name" id="page-title"><span>Hasnaa</span><span class="hero__line2">Idrissi Kabbaj</span></h1>
      <p class="lede hero__lede">Entrepreneure depuis 1998, elle aménage <a href="/decoration">bureaux et maisons</a> à Casablanca, accompagne en <a href="/therapie">psychothérapie holistique et énergétique</a> et a raconté dans <a href="/mon-livre"><cite>Le Rein du cœur</cite></a> une histoire vraie de don d’organes.</p>
      <div class="hero__actions">
        <a class="btn btn--red" href="/contact">Écrire à Hasnaa</a>
        <a class="link--arrow" href="/mon-histoire">Lire son histoire</a>
      </div>
    </div>
    <div class="hero__visual">
      <div class="arch hero__arch">
        ${picture({ name: 'caftan', widths: [480, 800, 1080], alt: caftan.alt, sizes: '(min-width: 900px) 34vw, 72vw', ratio: [1080, 1440], eager: true, fallbackWidth: 800 })}
      </div>
      <div class="hero__inset">
        ${picture({ name: 'bureau', widths: [540, 1080], alt: 'Hasnaa Idrissi Kabbaj à son bureau, un carnet et un ordinateur portable devant elle.', sizes: '(min-width: 900px) 20vw, 46vw', ratio: [1080, 854], eager: true, fallbackWidth: 540 })}
      </div>
      <p class="hero__stamp" aria-hidden="true">Always Brown, Always Me</p>
      <p class="hero__note"><q>Je me sens dans mon élément quand je porte mon caftan.</q>${ext(caftan.url, `Instagram, ${caftan.dateLabel}`, 'link')}</p>
    </div>
  </div>
</section>

<section class="weave" aria-label="En une phrase">
  <div class="wrap">
    <p class="weave__text reveal">Elle a bâti <a href="/entrepreneuriat">des marques ${chip('bureau', 540)}</a>, de Mobilia à Mobilia Triangle d’Or. Elle aménage <a href="/decoration">des espaces ${chip('boutique', 540)}</a>, accompagne <a href="/therapie">celles et ceux qui la consultent ${chip('lampe', 540)}</a>, a raconté <a href="/mon-livre">un don d’organes <span class="chip chip--book" aria-hidden="true">le livre</span></a>, et s’engage <a href="/engagements">auprès de plusieurs associations ${chip('marche-verte', 480)}</a>.</p>
    <p class="weave__foot reveal">Casablanca · HEM Business School, 1996 · Mobilia Office · Mobilia Triangle d’Or · Centre Al Anouar · Rotary Club Casablanca Les Lilas</p>
  </div>
</section>

<section class="facets" aria-labelledby="h-facets">
  <div class="wrap">
    <div class="section__head section__head--split">
      <h2 class="h2 reveal" id="h-facets">Cinq casquettes, <em>une même femme</em></h2>
      <p class="muted facets__intro">C’est ainsi qu’elle se présente. Chacune a sa rubrique.</p>
    </div>
    <ol class="facets__list">
      ${roles.map((r, i) => `<li><a class="facet" href="${r.href}">
        <span class="facet__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <span class="facet__text"><span class="facet__label">${r.label}</span><span class="facet__line">${facetLines[i]}</span></span>
        ${r.img ? `<span class="facet__img" aria-hidden="true"><img src="${IMG}${r.img}-${r.img === 'marche-verte' ? 480 : 540}.jpg" alt="" width="540" height="540" loading="lazy" decoding="async"></span>` : '<span class="facet__img facet__img--book" aria-hidden="true"><span>Le Rein</span><em>du cœur</em></span>'}
      </a></li>`).join('')}
    </ol>
  </div>
</section>

<section class="brown" aria-labelledby="h-brown">
  <div class="wrap brown__grid">
    <figure class="brown__photo reveal">
      ${picture({ name: 'lampe', widths: [540, 1080], alt: 'Hasnaa Idrissi Kabbaj en pull marron, souriante, la main posée sur une lampe rouge.', sizes: '(min-width: 900px) 46vw, 92vw', ratio: [1080, 883] })}
    </figure>
    <div>
      <h2 class="brown__word" id="h-brown">Always Brown.</h2>
      <blockquote class="says reveal">
        <p>${brown.quote}</p>
        <footer>Hasnaa Idrissi Kabbaj, ${ext(brown.url, `sur Instagram, ${brown.dateLabel}`, 'link')}</footer>
      </blockquote>
      <p class="mt-2 prose">Ce site s’habille de sa couleur, et de celles qui reviennent dans ses images&nbsp;: le rouge, le vert du zellige, le velours prune de son caftan.</p>
      <ul class="swatches" aria-label="Les couleurs du site">
        <li><span style="--c:#6B3E26"></span>Marron</li>
        <li><span style="--c:#B97A45"></span>Caramel</li>
        <li><span style="--c:#B0301C"></span>Rouge</li>
        <li><span style="--c:#1D5546"></span>Zellige</li>
        <li><span style="--c:#3B1F36"></span>Prune</li>
      </ul>
    </div>
  </div>
</section>

<section class="thread" aria-labelledby="h-thread">
  <div class="wrap">
    <div class="section__head section__head--split">
      <h2 class="h2 reveal" id="h-thread">Une vie qui n’a jamais suivi <em>un seul chemin</em></h2>
      <a class="link--arrow" href="/mon-histoire">Toute son histoire</a>
    </div>
    <ol class="thread__list" tabindex="0" aria-label="Repères datés">
      ${timeline.filter((e) => e.home).map((e) => `<li><p class="thread__year">${e.year}</p><h3 class="thread__title">${e.title}</h3><p class="thread__text">${e.text}</p></li>`).join('')}
    </ol>
    <p class="thread__hint" aria-hidden="true">Faites défiler les repères →</p>
  </div>
</section>

<section class="world" aria-labelledby="h-world">
  <div class="wrap world__grid">
    <figure class="world__photo">
      ${picture({ name: 'boutique', widths: [540, 1080], alt: shop.alt, sizes: '(min-width: 900px) 38vw, 92vw', ratio: [1080, 1344] })}
    </figure>
    <div class="on-dark">
      <p class="eyebrow">Entrepreneuriat &amp; leadership</p>
      <h2 class="h2 mt-1 reveal" id="h-world">Du premier dessin à la <em>réalisation finale</em></h2>
      <blockquote class="says mt-2 reveal">
        <p>${shop.quote}</p>
        <footer>${ext(shop.url, `Instagram, ${shop.dateLabel}`, 'link')}</footer>
      </blockquote>
      <p class="mt-3">Ses marques, dans l’ordre&nbsp;:</p>
      <ol class="path" aria-label="Ses entreprises successives">
        <li><span>Mobilia, 1998</span></li>
        <li><span>One Shot et NafNaf Maroc, 2004</span></li>
        <li><span>Mobilia Office, 2012</span></li>
        <li><span>Mobilia Triangle d’Or, 2018</span></li>
      </ol>
      <ul class="world__houses">
        <li><strong>Mobilia Office</strong>${ext(sources.mobiliaOffice, 'Site officiel', 'link')}</li>
        <li><strong>Mobilia Triangle d’Or</strong>${ext(sources.igTriangle, 'Instagram', 'link')}</li>
      </ul>
      <p class="world__actions"><a class="btn btn--paper" href="/entrepreneuriat">Son parcours d’entrepreneure</a></p>
    </div>
  </div>
</section>

<section class="book" aria-labelledby="h-book">
  <div class="wrap">
    <p class="eyebrow on-dark">Son livre</p>
    <h2 class="book__title mt-1" id="h-book"><span>Le Rein</span><em>du cœur</em></h2>
    <div class="book__grid on-dark">
      <div class="prose">
        <p class="lede">L’histoire d’un don d’organe au sein d’une famille, publiée à compte d’auteur en 2020.</p>
        <p class="mt-1">Au Maroc, le don d’organes est autorisé par la loi depuis 1999. Il reste pourtant peu présent dans les conversations. Le livre est devenu le point de départ de rencontres publiques sur le sujet.</p>
      </div>
      <div>
        <dl class="facts">
          <div><dt>Genre</dt><dd>Histoire vraie</dd></div>
          <div><dt>Publication</dt><dd>2020</dd></div>
          <div><dt>Édition</dt><dd>À compte d’auteur</dd></div>
          <div><dt>Sujet</dt><dd>Le don d’organes</dd></div>
        </dl>
        <div class="book__actions">
          <a class="btn btn--paper" href="/mon-livre">Découvrir le livre</a>
          <a class="link--arrow" href="/contact">Demander un exemplaire</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="cause" aria-labelledby="h-cause">
  <div class="wrap cause__grid">
    <div>
      <p class="eyebrow">Engagements</p>
      <h2 class="sr-only" id="h-cause">Le don d’organes</h2>
      <p class="cause__statement mt-1 reveal">Le don d’organes est légal au Maroc depuis 1999. Pourtant, il <mark>«&nbsp;ne fait pas partie de notre culture&nbsp;»</mark>. C’est cette conversation que son livre aide à ouvrir.</p>
      <p class="source">Citation&nbsp;: annonce de la rencontre autour du livre, ${ext(sources.lodj, 'L’ODJ Média, octobre 2024', 'link')}</p>
      <p class="mt-2"><a class="link--arrow" href="/engagements">Comprendre le don d’organes au Maroc</a></p>
    </div>
    <aside class="cause__aside" aria-label="Reconnaissance">
      <p class="serif">2022</p>
      <p class="mt-1">Nominée au Trophée Khmissa &amp; Khmiss, catégorie «&nbsp;Action humanitaire et sociale&nbsp;».</p>
      <p class="source">${ext(sources.khmissa, 'Le Matin, 23 mars 2022', 'link')}</p>
    </aside>
  </div>
</section>

<section class="section bg-cream" aria-labelledby="h-press">
  <div class="wrap">
    <div class="section__head section__head--split">
      <h2 class="h2 reveal" id="h-press">Dans les médias</h2>
      <a class="link--arrow" href="/medias">Toutes les prises de parole</a>
    </div>
    <article class="press-feature">
      <a class="press-feature__media" href="${feature.url}" target="_blank" rel="noopener">
        ${picture({ name: 'lavieeco-cv-ep93', widths: [800, 1600], alt: 'Vignette de l’épisode 93 de « CV, c’est vous ! » : Hasnaa Idrissi Kabbaj en tailleur noir.', sizes: '(min-width: 900px) 56vw, 92vw', ratio: [1600, 900], fallbackWidth: 800 })}
        <span class="press-feature__play">Regarder l’épisode<span class="sr-only"> (nouvel onglet)</span></span>
      </a>
      <div>
        <p class="eyebrow">${feature.outlet} · <time datetime="${feature.date}">${feature.dateLabel}</time></p>
        <h3 class="h3 mt-1">${feature.title}</h3>
        <p class="mt-1">${feature.summary}</p>
      </div>
    </article>
    <ul class="press-list mt-3">
      ${others
        .map(
          (m) => `<li class="press-item">
        <p class="press-item__outlet">${m.outlet}</p>
        <div><p class="press-item__title">${m.title}</p><p class="press-item__meta">${m.format} · <time datetime="${m.date}">${m.dateLabel}</time></p></div>
        ${ext(m.url, `${m.action}<span class="sr-only"> : ${m.title}</span>`, 'link--arrow press-item__cta')}
      </li>`
        )
        .join('')}
    </ul>
  </div>
</section>

<section class="gallery" aria-labelledby="h-gallery">
  <div class="wrap">
    <div class="section__head section__head--split">
      <div>
        <p class="eyebrow">Sur Instagram</p>
        <h2 class="mt-1" id="h-gallery">${ext(igProfile, '@hasnaaidrissikabbaj', 'gallery__handle')}</h2>
      </div>
      ${ext(igProfile, 'Suivre Hasnaa', 'btn btn--line')}
    </div>
    <div class="gallery__grid">
      ${gallery.map((p) => igTile(p, { className: 'ig-tile--text', showText: true })).join('')}
    </div>
    <p class="gallery__note">Une sélection de publications choisies à la main parmi ses publications de novembre et décembre 2026. Chaque image ouvre la publication d’origine.</p>
  </div>
</section>

<section class="invite" aria-labelledby="h-invite">
  <div class="wrap invite__grid">
    <h2 class="display" id="h-invite">Une interview, une rencontre, <em>une dédicace&nbsp;?</em></h2>
    <div>
      <p>Médias, associations, entreprises, lecteurs, personnes qui souhaitent être accompagnées&nbsp;: dites-lui ce que vous préparez, et quand.</p>
      <div class="invite__actions">
        <a class="btn btn--paper" href="/contact">Écrire à Hasnaa</a>
        ${ext(igProfile, 'Message sur Instagram', 'btn btn--line')}
      </div>
    </div>
  </div>
</section>
`;
  },
};
