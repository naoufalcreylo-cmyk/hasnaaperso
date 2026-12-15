// Gabarit commun : <head>, en-tête, menu mobile, pied de page.

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const IMG = '/assets/img/';

// <picture> responsive. `name` = racine du fichier, `widths` = tailles disponibles.
export function picture({ name, widths, alt, sizes, ratio, eager = false, className = '', fmtFallback = 'jpg', fallbackWidth }) {
  const [w, h] = ratio;
  const srcset = (ext) => widths.map((x) => `${IMG}${name}-${x}.${ext} ${x}w`).join(', ');
  const fw = fallbackWidth || widths[widths.length - 1];
  return `<picture class="${className}">
    <source type="image/webp" srcset="${srcset('webp')}" sizes="${sizes}">
    <img src="${IMG}${name}-${fw}.${fmtFallback}" alt="${esc(alt)}" width="${w}" height="${h}" sizes="${sizes}"
      ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
  </picture>`;
}

export const ext = (href, label, cls = '') =>
  `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${label}<span class="sr-only"> (nouvel onglet)</span></a>`;

// Monogramme provisoire tant que le fichier du logo n'est pas fourni.
function brand(config, t) {
  const { logo } = config;
  if (logo.dark) {
    return `<a class="brand" href="/" aria-label="Hasnaa Idrissi Kabbaj — ${t.home}">
      <img class="brand__img brand__img--dark" src="/assets/logo/${logo.dark}" alt="" width="${logo.width}" height="${logo.height}">
      ${logo.light ? `<img class="brand__img brand__img--light" src="/assets/logo/${logo.light}" alt="" width="${logo.width}" height="${logo.height}">` : ''}
    </a>`;
  }
  return `<a class="brand" href="/" aria-label="Hasnaa Idrissi Kabbaj — ${t.home}">
    <span class="brand__mono" aria-hidden="true">HIK</span>
    <span class="brand__name" aria-hidden="true">Hasnaa Idrissi Kabbaj</span>
  </a>`;
}

export function layout({ page, body, config, t, year, preview }) {
  const url = config.siteUrl + (page.path === '/' ? '/' : page.path);
  const ogImage = config.siteUrl + '/assets/img/og-hasnaa.jpg';
  const navItems = t.nav
    .map((n) => {
      const current = n.key === page.nav;
      return `<li><a href="${n.href}"${current ? ' aria-current="page"' : ''}>${n.label}</a></li>`;
    })
    .join('');
  const panelItems = t.nav
    .map((n, i) => {
      const current = n.key === page.nav;
      return `<li><a href="${n.href}"${current ? ' aria-current="page"' : ''}><span class="menu-panel__num">${String(i).padStart(2, '0')}</span>${n.label}</a></li>`;
    })
    .join('');
  const socials = config.socials.map((s) => `<li>${ext(s.url, `${s.label}<span class="footer__handle">${s.handle}</span>`)}</li>`).join('');

  return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
${preview ? '<meta name="robots" content="noindex, nofollow">' : ''}
<meta name="theme-color" content="#191715">
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:site_name" content="Hasnaa Idrissi Kabbaj">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<!-- hreflang : ajouter <link rel="alternate" hreflang="ar|en" …> à la publication des autres langues -->
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/cormorant-garamond-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/manrope-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
${page.preload || ''}
<link rel="stylesheet" href="/assets/css/style.css">
${page.jsonld ? `<script type="application/ld+json">${JSON.stringify(page.jsonld)}</script>` : ''}
</head>
<body class="page-${page.nav}" data-header="${page.header || 'light'}">
<a class="skip-link" href="#contenu">${t.skip}</a>

<header class="site-header">
  <div class="site-header__inner">
    ${brand(config, t)}
    <nav class="site-nav" aria-label="${t.navLabel}">
      <ul>${navItems}</ul>
    </nav>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-panel">
      <span class="menu-toggle__label">${t.menu}</span><span class="menu-toggle__bars" aria-hidden="true"></span>
    </button>
  </div>
</header>

<div class="menu-panel" id="menu-panel" hidden>
  <nav aria-label="${t.navLabel} (mobile)">
    <ol class="menu-panel__list">${panelItems}</ol>
  </nav>
  <ul class="menu-panel__social">${config.socials.map((s) => `<li>${ext(s.url, s.label)}</li>`).join('')}</ul>
</div>

<main id="contenu" tabindex="-1">
${body}
</main>

<footer class="site-footer">
  <div class="wrap site-footer__grid">
    <div class="site-footer__id">
      <p class="site-footer__mono" aria-hidden="true">HIK</p>
      <p class="site-footer__name">Hasnaa Idrissi Kabbaj</p>
      <p class="site-footer__intro">${t.footer.intro}</p>
    </div>
    <nav class="site-footer__col" aria-label="${t.footer.pages}">
      <h2 class="site-footer__title">${t.footer.pages}</h2>
      <ul class="site-footer__pages">${t.nav.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul>
    </nav>
    <div class="site-footer__col">
      <h2 class="site-footer__title">${t.footer.follow}</h2>
      <ul class="site-footer__social">${socials}</ul>
    </div>
    <div class="site-footer__col">
      <h2 class="site-footer__title">${t.footer.contact}</h2>
      <p>${t.footer.contactLine}</p>
      <p><a class="link" href="/contact">${t.footer.contactLink}</a></p>
      ${config.contactEmail ? `<p><a class="link" href="mailto:${config.contactEmail}">${config.contactEmail}</a></p>` : ''}
    </div>
  </div>
  <div class="wrap site-footer__base">
    <p>© ${year} Hasnaa Idrissi Kabbaj. ${t.footer.rights}</p>
    <p><a href="/mentions-legales">${t.footer.legal}</a> · <a href="/mentions-legales#donnees">${t.footer.privacy}</a> · ${t.footer.credits}</p>
  </div>
</footer>
<script src="/assets/js/main.js" defer></script>
</body>
</html>
`;
}

// Lien de fin de page vers un chapitre connexe.
export function nextChapter(t, { href, num, label, text }) {
  return `<section class="next-chapter" aria-label="${t.nextChapter}">
  <a class="next-chapter__link wrap" href="${href}">
    <span class="next-chapter__kicker"><span class="sign" aria-hidden="true"></span>${t.nextChapter} · ${num}</span>
    <span class="next-chapter__title">${label}</span>
    <span class="next-chapter__text">${text}</span>
    <span class="next-chapter__arrow" aria-hidden="true">→</span>
  </a>
</section>`;
}
