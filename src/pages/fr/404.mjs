export default {
  path: '/404',
  output: '404.html',
  nav: 'none',
  noSitemap: true,
  title: 'Page introuvable — Hasnaa Idrissi Kabbaj',
  description: 'Cette page n’existe pas ou a été déplacée.',
  body: (t) => `
<section class="opening" aria-labelledby="page-title">
  <div class="wrap">
    <p class="eyebrow">Erreur 404</p>
    <h1 class="display" id="page-title">Cette page <em>n’existe pas</em></h1>
    <p class="lede">Elle a peut-être été déplacée. Voici où reprendre la lecture&nbsp;:</p>
    <ul class="lost-list">${t.nav.map((n) => `<li><a class="link--arrow" href="${n.href}">${n.label}</a></li>`).join('')}</ul>
  </div>
</section>`,
};
