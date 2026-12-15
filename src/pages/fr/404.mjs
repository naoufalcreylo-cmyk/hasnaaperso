export default {
  path: '/404',
  output: '404.html',
  nav: 'none',
  header: 'light',
  noSitemap: true,
  title: 'Page introuvable — Hasnaa Idrissi Kabbaj',
  description: 'Cette page n’existe pas ou a été déplacée.',
  body: (t) => `
<section class="page-open page-open--plain" aria-labelledby="page-title">
  <div class="wrap grid12">
    <div class="page-open__text page-open__text--wide">
      <p class="chapter-num"><span class="sign" aria-hidden="true"></span>Page introuvable</p>
      <h1 class="page-title" id="page-title">Ce chapitre n’existe pas</h1>
      <p class="page-lede">La page demandée a peut-être été déplacée. Choisissez un chapitre&nbsp;:</p>
      <ul class="lost-list">${t.nav.map((n) => `<li><a class="link" href="${n.href}">${n.label}</a></li>`).join('')}</ul>
    </div>
  </div>
</section>`,
};
