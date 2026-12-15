import { picture, ext } from '../../layout.mjs';
import { medias, sources } from '../../data.mjs';

export default {
  path: '/',
  nav: 'accueil',
  header: 'dark',
  title: 'Hasnaa Idrissi Kabbaj — Entrepreneure marocaine et auteure du « Rein du cœur »',
  description:
    'Entrepreneure à Casablanca dans l’ameublement et l’aménagement, auteure du « Rein du cœur », une histoire vraie autour du don d’organes. Parcours, livre, engagements et médias.',
  preload:
    '<link rel="preload" as="image" type="image/webp" imagesrcset="/assets/img/hasnaa-portrait-400.webp 400w, /assets/img/hasnaa-portrait-744.webp 744w" imagesizes="(min-width: 900px) 46vw, 100vw">',
  jsonld: {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Hasnaa Idrissi Kabbaj',
    jobTitle: 'Entrepreneure et auteure',
    birthPlace: { '@type': 'Place', name: 'Casablanca, Maroc' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'HEM Business School' },
    worksFor: { '@type': 'Organization', name: 'Mobilia Office', url: 'https://mobiliaoffice.ma/' },
    sameAs: ['https://www.instagram.com/hasnaaidrissikabbaj/', 'https://www.threads.com/@hasnaaidrissikabbaj'],
  },

  body: () => {
    const [une, ...autres] = medias;
    return `
<!-- OUVERTURE — couverture éditoriale -->
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__grid wrap">
    <div class="hero__text">
      <p class="hero__place"><span class="sign" aria-hidden="true"></span>Casablanca</p>
      <h1 class="hero__name" id="hero-title">
        <span class="hero__line">Hasnaa</span>
        <span class="hero__line hero__line--2">Idrissi Kabbaj</span>
      </h1>
      <p class="hero__role">Entrepreneure marocaine et auteure</p>
      <p class="hero__lede">Cheffe d’entreprise dans l’ameublement et l’aménagement, elle a publié en 2020 <cite>Le Rein du cœur</cite>, une histoire vraie autour du don d’organes.</p>
      <div class="hero__actions">
        <a class="btn btn--light" href="/mon-histoire">Découvrir mon histoire</a>
        <a class="link link--light" href="/mon-livre">Explorer <cite>Le Rein du cœur</cite></a>
      </div>
    </div>
    <figure class="hero__portrait">
      ${picture({
        name: 'hasnaa-portrait',
        widths: [400, 744],
        alt: 'Portrait de Hasnaa Idrissi Kabbaj, souriante, en chemisier blanc, sur fond sombre.',
        sizes: '(min-width: 900px) 46vw, 100vw',
        ratio: [744, 1024],
        eager: true,
      })}
      <figcaption class="credit">Photo publiée par Challenge, mars 2021</figcaption>
    </figure>
  </div>

  <nav class="paths wrap" aria-label="Ouvrir un chapitre">
    <p class="paths__label">Ouvrir un chapitre</p>
    <ul class="paths__list">
      <li><a href="/mon-livre"><span class="paths__k">Le livre</span><span class="paths__d">Une histoire vraie, 2020</span></a></li>
      <li><a href="/entreprendre"><span class="paths__k">L’entrepreneure</span><span class="paths__d">De HEM à Mobilia Office</span></a></li>
      <li><a href="/contact"><span class="paths__k">Une interview</span><span class="paths__d">Médias, rencontres, invitations</span></a></li>
    </ul>
  </nav>
</section>

<!-- 01 — MON HISTOIRE -->
<section class="home-story section" aria-labelledby="s1-title">
  <div class="wrap grid12">
    <header class="chapter-head home-story__head">
      <p class="chapter-num"><span class="sign" aria-hidden="true"></span>01</p>
      <h2 class="h2 reveal" id="s1-title">Mon histoire</h2>
    </header>
    <div class="home-story__year" aria-hidden="true">1996</div>
    <div class="home-story__text">
      <p class="statement reveal">Une scolarité à Abdelmoumen, un diplôme de HEM en&nbsp;1996, puis l’envie de créer plutôt que d’attendre.</p>
      <p>Née à Casablanca, Hasnaa Idrissi Kabbaj y fait toute sa scolarité avant d’intégrer HEM Business School, où elle étudie le management et la gestion des entreprises. Quelques stages, de premiers pas professionnels, puis le goût d’entreprendre l’emporte.</p>
      <p>En chemin, elle consacre cinq années à des études de psychothérapie. Cette attention portée aux personnes traverse tout le reste du parcours, jusqu’à l’écriture.</p>
      <a class="link" href="/mon-histoire">Lire le parcours</a>
    </div>
  </div>
</section>

<!-- 02 — ENTREPRENDRE -->
<section class="home-business section section--ink" aria-labelledby="s2-title">
  <div class="wrap grid12">
    <header class="chapter-head home-business__head">
      <p class="chapter-num"><span class="sign" aria-hidden="true"></span>02</p>
      <h2 class="h2 reveal" id="s2-title">Entreprendre</h2>
      <p class="home-business__intro">Des ordinateurs portables aux showrooms d’ameublement, une suite d’entreprises créées et développées depuis Casablanca.</p>
    </header>
    <ol class="ventures">
      <li class="venture">
        <span class="venture__n">i</span>
        <div><h3 class="venture__name">Mobilia Office</h3><p class="venture__role">Fondatrice et directrice générale</p></div>
        <p class="venture__ctx">Mobilier de bureau et aménagement des espaces de travail, avec un showroom dans le quartier Gauthier.</p>
      </li>
      <li class="venture">
        <span class="venture__n">ii</span>
        <div><h3 class="venture__name">Mobilia Home · Mobilia Triangle d’Or</h3><p class="venture__role">Fondatrice</p></div>
        <p class="venture__ctx">Le même métier tourné vers la maison&nbsp;: ameublement et aménagement d’intérieurs résidentiels.</p>
      </li>
      <li class="venture">
        <span class="venture__n">iii</span>
        <div><h3 class="venture__name">Les premières entreprises</h3><p class="venture__role">Cofondatrice, puis master franchisée</p></div>
        <p class="venture__ctx">Une société de vente d’ordinateurs portables créée avec son époux, deux agences de communication et d’événementiel, puis une master franchise de prêt-à-porter.</p>
      </li>
    </ol>
    <div class="home-business__more"><a class="link link--light" href="/entreprendre">Le parcours d’entrepreneure</a></div>
  </div>
</section>

<!-- 03 — LE REIN DU CŒUR -->
<section class="home-book section section--wine" aria-labelledby="s3-title">
  <div class="wrap grid12">
    <p class="chapter-num home-book__num"><span class="sign" aria-hidden="true"></span>03 · Le livre</p>
    <h2 class="book-title reveal-mask" id="s3-title"><span>Le Rein</span><span>du cœur</span></h2>
    <div class="home-book__text">
      <p class="home-book__meta">Histoire vraie · Autoédition · 2020</p>
      <p>Un récit né d’une histoire vraie de don de rein, que Hasnaa Idrissi Kabbaj a choisi d’écrire puis de publier elle-même. À travers lui, c’est toute la question du don d’organes qu’elle met en mots.</p>
      <p>Il a depuis ouvert des rencontres publiques autour d’un sujet dont on parle encore peu au Maroc.</p>
      <a class="btn btn--light" href="/mon-livre">Découvrir le livre</a>
    </div>
  </div>
</section>

<!-- 04 — ENGAGEMENTS -->
<section class="home-cause section" aria-labelledby="s4-title">
  <div class="wrap grid12">
    <header class="chapter-head home-cause__head">
      <p class="chapter-num"><span class="sign" aria-hidden="true"></span>04</p>
      <h2 class="h2 reveal" id="s4-title">Engagements</h2>
    </header>
    <div class="home-cause__body">
      <h3 class="h3">Parler du don d’organes</h3>
      <p>Avec son livre puis lors de rencontres publiques, Hasnaa Idrissi Kabbaj contribue à faire connaître le don d’organes. En 2024, la rencontre organisée autour du <cite>Rein du cœur</cite> prévoyait l’intervention d’une néphrologue, d’une docteure en études islamiques et le témoignage d’un greffé.</p>
      <p class="muted">En 2022, elle figure parmi les nominées du Trophée Khmissa & Khmiss, catégorie «&nbsp;Action humanitaire et sociale&nbsp;».</p>
      <a class="link" href="/engagements">Ses engagements</a>
    </div>
    <aside class="info-note home-cause__note" aria-label="Information pratique">
      <p class="info-note__label">Repère</p>
      <p>Au Maroc, le don d’organes est encadré par la loi n°&nbsp;16-98. La volonté de donner s’enregistre auprès du tribunal de première instance de sa ville de résidence.</p>
      <p class="info-note__src">${ext(sources.loi1698, 'Texte de la loi (portail Adala, en arabe)', 'link link--small')}</p>
    </aside>
  </div>
</section>

<!-- 05 — MÉDIAS -->
<section class="home-media section section--sand" aria-labelledby="s5-title">
  <div class="wrap">
    <header class="chapter-head chapter-head--row">
      <p class="chapter-num"><span class="sign" aria-hidden="true"></span>05</p>
      <h2 class="h2 reveal" id="s5-title">Médias et prises de parole</h2>
      <a class="link chapter-head__more" href="/medias">Toutes les apparitions</a>
    </header>
    <div class="feature">
      <a class="feature__media" href="${une.url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
        ${picture({
          name: 'lavieeco-cv-ep93',
          widths: [800, 1600],
          alt: '',
          sizes: '(min-width: 900px) 58vw, 100vw',
          ratio: [1600, 900],
          className: 'reveal-img',
        })}
      </a>
      <div class="feature__text">
        <p class="kicker">${une.type} · ${une.outlet} · <time datetime="${une.date}">${une.dateLabel}</time></p>
        <h3 class="h3">${une.title}</h3>
        <p>${une.summary}</p>
        ${ext(une.url, `${une.action} sur ${une.outlet}`, 'btn btn--ink')}
        <p class="credit credit--dark">Visuel : La Vie éco</p>
      </div>
    </div>
    <ul class="media-list">
      ${autres
        .map(
          (m) => `<li class="media-row">
        <p class="media-row__meta"><span>${m.type}</span><time datetime="${m.date}">${m.dateLabel}</time></p>
        <h3 class="media-row__title">${m.title}</h3>
        <p class="media-row__outlet">${m.outlet}</p>
        ${ext(m.url, `${m.action}<span class="sr-only"> : ${m.title}</span>`, 'link media-row__cta')}
      </li>`
        )
        .join('')}
    </ul>
  </div>
</section>

<!-- 06 — ACTUALITÉS & INSTAGRAM -->
<section class="home-news section" aria-labelledby="s6-title">
  <div class="wrap grid12">
    <header class="chapter-head home-news__head">
      <p class="chapter-num"><span class="sign" aria-hidden="true"></span>06</p>
      <h2 class="h2 reveal" id="s6-title">Actualités</h2>
    </header>
    <div class="home-news__latest">
      <p class="kicker">Dernière parution · <time datetime="${une.date}">${une.dateLabel}</time></p>
      <p class="statement statement--sm">La Vie éco consacre l’épisode 93 de «&nbsp;CV, c’est vous&nbsp;!&nbsp;» à son parcours de cheffe d’entreprise.</p>
      <a class="link" href="/actualites">Toutes les actualités</a>
    </div>
    <div class="ig-card">
      <p class="ig-card__label">Au quotidien</p>
      <p class="ig-card__handle">@hasnaaidrissikabbaj</p>
      <p class="ig-card__text">Ses entreprises, les dédicaces du livre et ses prises de parole se suivent sur son compte Instagram officiel.</p>
      ${ext('https://www.instagram.com/hasnaaidrissikabbaj/', 'Suivre sur Instagram', 'btn btn--ink')}
    </div>
  </div>
</section>

<!-- 07 — CONTACT ET SIGNATURE -->
<section class="home-contact section section--ink" aria-labelledby="s7-title">
  <div class="wrap home-contact__inner">
    <p class="chapter-num"><span class="sign" aria-hidden="true"></span>07</p>
    <h2 class="home-contact__q reveal" id="s7-title">Une interview, une rencontre autour du livre ou un projet commun&nbsp;?</h2>
    <a class="btn btn--light" href="/contact">Contacter Hasnaa</a>
  </div>
  <p class="signature" aria-hidden="true"><span>Hasnaa</span> <span>Idrissi Kabbaj</span></p>
</section>
`;
  },
};
