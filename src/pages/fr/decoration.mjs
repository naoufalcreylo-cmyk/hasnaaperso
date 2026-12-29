import { picture, ext, continueTo, igTile } from '../../layout.mjs';
import { sources, igById, presentation, CV } from '../../data.mjs';

export default {
  path: '/decoration',
  nav: 'decoration',
  title: 'Décoration & aménagement — Hasnaa Idrissi Kabbaj',
  description:
    'Décoratrice d’intérieur et spécialiste de l’aménagement des espaces : bureaux, maisons, extérieurs, projets clés en main avec modélisation 3D. Les tendances qu’elle partage et ses passages télévisés « déco maison ».',

  body: (t) => {
    const shop = igById['DgIykO0RumB'];
    const trends = ['Dgx3fodRsFN', 'DfiDvWJx4j4', 'Dg5cm8Oxvqv'].map((c) => igById[c]);
    return `
<section class="opening opening--story" aria-labelledby="page-title">
  <div class="wrap opening__grid">
    <div>
      <p class="eyebrow">Décoration &amp; aménagement</p>
      <h1 class="display" id="page-title">Habiter <em>un espace</em></h1>
      <p class="lede">Décoratrice d’intérieur, spécialiste de l’aménagement des espaces, elle se forme à ce métier depuis 2001. Elle conçoit aujourd’hui bureaux, maisons et extérieurs, de l’idée jusqu’à la livraison.</p>
    </div>
    <figure>
      <div class="arch">
        ${picture({ name: 'boutique', widths: [540, 1080], alt: shop.alt, sizes: '(min-width: 900px) 34vw, 88vw', ratio: [1080, 1344], eager: true, pos: '50% 35%' })}
      </div>
      <figcaption class="credit">Dans sa boutique. Photo publiée sur son compte Instagram, ${shop.dateLabel} (recadrage).</figcaption>
    </figure>
  </div>
</section>

<section class="section section--tight bg-cream" aria-labelledby="h-passion">
  <div class="wrap cause__grid">
    <div>
      <h2 class="sr-only" id="h-passion">Une passion</h2>
      <blockquote class="says says--lg">
        <p>${presentation.passion}</p>
        <footer>Hasnaa Idrissi Kabbaj, dans sa présentation</footer>
      </blockquote>
    </div>
    <aside class="cause__aside" aria-label="Formation">
      <p class="serif">2001 – 2025</p>
      <p class="mt-1">Formations en décoration d’intérieur et en aménagement d’espace.</p>
    </aside>
  </div>
</section>

<section class="section" aria-labelledby="h-steps">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-steps">Un projet, <em>de bout en bout</em></h2>
    <p class="prose mt-1 muted">La méthode de ses projets clés en main chez Mobilia Office et Mobilia Triangle d’Or.</p>
    <ol class="steps mt-3">
      <li><span class="steps__n" aria-hidden="true">1</span><h3 class="steps__t">Concevoir</h3><p>La conception de l’aménagement, pensée pour les usages du lieu.</p></li>
      <li><span class="steps__n" aria-hidden="true">2</span><h3 class="steps__t">Voir avant d’aménager</h3><p>La modélisation 3D, pour visualiser l’espace avant les travaux.</p></li>
      <li><span class="steps__n" aria-hidden="true">3</span><h3 class="steps__t">Choisir</h3><p>La sélection des collections, des matières et des accessoires déco.</p></li>
      <li><span class="steps__n" aria-hidden="true">4</span><h3 class="steps__t">Livrer</h3><p>Le chantier clé en main, jusqu’à la livraison du mobilier.</p></li>
    </ol>
    <p class="source">Source&nbsp;: ${CV}.</p>
  </div>
</section>

<section class="section bg-green" aria-labelledby="h-spaces">
  <div class="wrap on-dark">
    <h2 class="h2 reveal" id="h-spaces">Les espaces <em>qu’elle aménage</em></h2>
    <ul class="spaces mt-3">
      <li><h3 class="spaces__t">Bureaux</h3><p>Des espaces de travail fonctionnels, ergonomiques et esthétiques&nbsp;: postes de travail, direction, accueil, rangement.</p><p class="house__links">${ext(sources.mobiliaOffice, 'Mobilia Office', 'link--arrow')}</p></li>
      <li><h3 class="spaces__t">Maisons</h3><p>Le mobilier d’intérieur et la décoration des espaces résidentiels.</p><p class="house__links">${ext(sources.igTriangle, 'Mobilia Triangle d’Or', 'link--arrow')}</p></li>
      <li><h3 class="spaces__t">Extérieurs</h3><p>Le mobilier d’extérieur, pour prolonger la maison.</p></li>
      <li><h3 class="spaces__t">Cafés, hôtels, restaurants</h3><p>L’aménagement de lieux d’accueil, cité par ${ext(sources.lavieeco, 'La Vie éco', 'link')}.</p></li>
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="h-trends">
  <div class="wrap talk">
    <div>
      <p class="eyebrow">Tendances</p>
      <h2 class="h2 mt-1 reveal" id="h-trends">La déco, <em>elle la partage</em></h2>
      <p class="lede mt-2">À la télévision, elle est passée dans la rubrique «&nbsp;déco maison&nbsp;» de l’émission <cite>Sabahiyat</cite>, sur 2M. Sur son compte Instagram, elle partage les couleurs et les tendances qui changent les intérieurs.</p>
      <ul class="press-list mt-3">
        ${trends
          .map(
            (p) => `<li class="press-item" style="grid-template-columns:1fr">
          <p class="press-item__meta"><time datetime="${p.date}">${p.dateLabel}</time></p>
          <p class="press-item__title">${p.quote ? '«&nbsp;' + p.quote + '&nbsp;»' : p.summary}</p>
          ${ext(p.url, p.kind === 'reel' ? 'Voir la vidéo' : 'Voir la publication', 'link--arrow press-item__cta')}
        </li>`
          )
          .join('')}
      </ul>
    </div>
    <div class="talk__tiles">
      ${trends.slice(0, 2).map((p) => igTile(p, { sizes: '(min-width: 900px) 20vw, 45vw' })).join('')}
    </div>
  </div>
</section>

<section class="section bg-blush section--tight" aria-labelledby="h-proj">
  <div class="wrap cause__grid">
    <div>
      <h2 class="h3" id="h-proj">Un projet d’aménagement&nbsp;?</h2>
      <p class="mt-1 prose">Pour un bureau, une maison ou un lieu d’accueil, écrivez-lui en décrivant l’espace, sa surface et vos délais.</p>
    </div>
    <div style="align-self:end"><a class="btn btn--red" href="/contact">Parler de votre projet</a></div>
  </div>
</section>

${continueTo(t, { href: '/therapie', label: 'Thérapie & bien-être', text: 'La psychothérapie holistique et énergétique, au Centre Al Anouar.', tone: 'cream' })}
`;
  },
};
