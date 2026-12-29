// Gabarit commun : <head>, en-tête, menu mobile, pied de page, composants partagés.

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const IMG = '/assets/img/';

// <picture> responsive. `name` = racine du fichier, `widths` = largeurs disponibles,
// `ratio` = dimensions intrinsèques (évite les décalages de mise en page).
export function picture({ name, widths, alt, sizes, ratio, eager = false, className = '', fallbackWidth, pos }) {
  const [w, h] = ratio;
  const srcset = (ext) => widths.map((x) => `${IMG}${name}-${x}.${ext} ${x}w`).join(', ');
  const fw = fallbackWidth || widths[widths.length - 1];
  return `<picture class="${className}">
    <source type="image/webp" srcset="${srcset('webp')}" sizes="${sizes}">
    <img src="${IMG}${name}-${fw}.jpg" alt="${esc(alt)}" width="${w}" height="${h}" sizes="${sizes}"${pos ? ` style="object-position:${pos}"` : ''}
      ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
  </picture>`;
}

export const ext = (href, label, cls = '') =>
  `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${label}<span class="sr-only"> (nouvel onglet)</span></a>`;

// Vignette d'une publication Instagram, liée à la publication d'origine.
export function igTile(p, { className = '', sizes = '(min-width: 900px) 22vw, 45vw', showText = false } = {}) {
  const label = p.kind === 'reel' ? 'Vidéo' : 'Photo';
  return `<a class="ig-tile ${className}" href="${p.url}" target="_blank" rel="noopener">
    <picture>
      <source type="image/webp" srcset="${IMG}ig/${p.code}-480.webp" sizes="${sizes}">
      <img src="${IMG}ig/${p.code}-480.jpg" alt="${esc(p.alt)}" width="480" height="600" loading="lazy" decoding="async">
    </picture>
    <span class="ig-tile__meta"><span class="ig-tile__kind">${label}</span><time datetime="${p.date}">${p.dateLabel}</time></span>
    ${showText ? `<span class="ig-tile__text">${esc(p.quote ? '« ' + p.quote + ' »' : p.summary)}</span>` : ''}
    <span class="sr-only"> — voir la publication sur Instagram (nouvel onglet)</span>
  </a>`;
}

// Monogramme provisoire tant que le fichier du logo HIK n'est pas fourni.
function brand(config, t) {
  const { logo } = config;
  const inner = logo.dark
    ? `<img class="brand__img" src="/assets/logo/${logo.dark}" alt="" width="${logo.width}" height="${logo.height}">`
    : `<span class="brand__mono" aria-hidden="true">HIK</span>`;
  return `<a class="brand" href="/" aria-label="Hasnaa Idrissi Kabbaj — ${t.home}">
    ${inner}<span class="brand__name" aria-hidden="true">Hasnaa <em>Idrissi Kabbaj</em></span>
  </a>`;
}

export function layout({ page, body, config, t, year, preview }) {
  const url = config.siteUrl + (page.path === '/' ? '/' : page.path);
  const ogImage = config.siteUrl + '/assets/img/og-hasnaa.jpg';
  const cur = (n) => (n.key === page.nav ? ' aria-current="page"' : '');
  const navItems = t.nav
    .filter((n) => n.key !== 'accueil' && n.key !== 'contact')
    .map((n) => `<li><a href="${n.href}"${cur(n)}>${n.label}</a></li>`)
    .join('');
  const panelItems = t.nav.map((n, i) => `<li><a href="${n.href}"${cur(n)}><span class="menu-panel__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${n.full}</a></li>`).join('');
  const contactCurrent = page.nav === 'contact' ? ' aria-current="page"' : '';
  const socials = config.socials.map((s) => `<li>${ext(s.url, `${s.label} <span class="site-footer__handle">${s.handle}</span>`, 'site-footer__link')}</li>`).join('');

  return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
${preview ? '<meta name="robots" content="noindex, nofollow">' : ''}
<meta name="theme-color" content="#FBF7F2">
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
<link rel="preload" href="/assets/fonts/fraunces-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/hanken-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${page.preload || ''}
<link rel="stylesheet" href="/assets/css/style.css">
${page.jsonld ? `<script type="application/ld+json">${JSON.stringify(page.jsonld)}</script>` : ''}
</head>
<body class="page-${page.nav}">
<a class="skip-link" href="#contenu">${t.skip}</a>

<header class="site-header">
  <div class="site-header__inner">
    ${brand(config, t)}
    <nav class="site-nav" aria-label="${t.navLabel}">
      <ul>${navItems}</ul>
    </nav>
    <a class="site-header__cta" href="/contact"${contactCurrent}>${t.cta}</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-panel">
      <span class="menu-toggle__label">${t.menu}</span><span class="menu-toggle__bars" aria-hidden="true"><span></span></span>
    </button>
  </div>
</header>

<div class="menu-panel" id="menu-panel" hidden>
  <nav aria-label="${t.navLabel} (mobile)">
    <ul class="menu-panel__list">${panelItems}</ul>
  </nav>
  <div class="menu-panel__foot">
    <p>${t.menuNote}</p>
    <ul class="menu-panel__social">${config.socials.map((s) => `<li>${ext(s.url, s.label)}</li>`).join('')}</ul>
  </div>
</div>

<main id="contenu" tabindex="-1">
${body}
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="site-footer__top">
      <p class="site-footer__sign"><span class="brand__mono brand__mono--light" aria-hidden="true">HIK</span><span>Hasnaa Idrissi Kabbaj</span></p>
      <p class="site-footer__intro">${t.footer.intro}</p>
    </div>
    <div class="site-footer__grid">
      <nav class="site-footer__col" aria-label="${t.footer.pages}">
        <h2 class="site-footer__title">${t.footer.pages}</h2>
        <ul>${t.nav.map((n) => `<li><a class="site-footer__link" href="${n.href}">${n.full}</a></li>`).join('')}</ul>
      </nav>
      <div class="site-footer__col">
        <h2 class="site-footer__title">${t.footer.follow}</h2>
        <ul>${socials}</ul>
      </div>
      <div class="site-footer__col">
        <h2 class="site-footer__title">${t.footer.contact}</h2>
        <p>${t.footer.contactLine}</p>
        <p><a class="site-footer__link site-footer__link--strong" href="/contact">${t.footer.contactLink}</a></p>
        ${config.contactEmail ? `<p><a class="site-footer__link" href="mailto:${config.contactEmail}">${config.contactEmail}</a></p>` : ''}
      </div>
    </div>
    <div class="site-footer__base">
      <p>© ${year} Hasnaa Idrissi Kabbaj. ${t.footer.rights}</p>
      <p><a class="site-footer__link" href="/mentions-legales">${t.footer.legal}</a> · <a class="site-footer__link" href="/mentions-legales#donnees">${t.footer.privacy}</a> · <a class="site-footer__link" href="/mentions-legales#credits">${t.footer.credits}</a></p>
    </div>
  </div>
</footer>
<script src="/assets/js/main.js" defer></script>
</body>
</html>
`;
}

// Bandeau de fin de page vers une page connexe.
export function continueTo(t, { href, label, text, tone = 'paper' }) {
  return `<nav class="continue continue--${tone}" aria-label="${t.continue}">
  <a class="continue__link wrap" href="${href}">
    <span class="continue__kicker">${t.continue}</span>
    <span class="continue__title">${label}</span>
    <span class="continue__text">${text}</span>
    <span class="continue__arrow" aria-hidden="true">→</span>
  </a>
</nav>`;
}
