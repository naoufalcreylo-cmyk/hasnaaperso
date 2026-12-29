import { picture, ext, continueTo } from '../../layout.mjs';
import { sources, igById, competences, qualites, presentation, CV } from '../../data.mjs';

// Parcours professionnel : CV transmis par Hasnaa Idrissi Kabbaj (décembre 2026).
const ventures = [
  {
    when: '1998 – 2018',
    name: 'Mobilia',
    role: 'Cofondatrice · directrice marketing et communication de 1998 à 2004',
    points: [
      'Participation à la création et au développement de la marque dans tout le Maroc, jusqu’à 32 showrooms.',
      'Stratégie de positionnement et d’expansion de l’enseigne.',
      'Structuration du réseau de distribution et de vente.',
    ],
  },
  {
    when: '2004 – 2012',
    name: 'One Shot',
    role: 'Fondatrice de l’agence de communication',
    points: [
      'Communication de plusieurs entreprises, avec des plans d’action stratégiques adaptés à chaque marque.',
      'Création du concept «&nbsp;Publiroul&nbsp;», pour l’affichage mobile.',
    ],
  },
  {
    when: '2004 – 2012',
    name: 'NafNaf Maroc',
    role: 'Propriétaire de la master franchise au Maroc',
    points: [
      'La marque française de prêt-à-porter (femme et enfant) et de linge de maison.',
      'Pilotage et développement d’un réseau de points de vente, achat des collections chaque saison.',
      'Participation et organisation de plusieurs défilés à l’international.',
    ],
  },
  {
    when: 'Depuis 2012',
    name: 'Mobilia Office',
    role: 'Fondatrice',
    points: [
      'Mobilier de bureau professionnel et aménagement d’espaces de travail.',
      'Projets clés en main, de la sélection des collections à la livraison du mobilier, avec modélisation 3D des espaces.',
      'Portefeuille de clients professionnels et projets sur mesure.',
    ],
    links: [
      ['Site officiel', sources.mobiliaOffice],
      ['Instagram', sources.igMobiliaOffice],
    ],
  },
  {
    when: 'Depuis 2018',
    name: 'Mobilia Triangle d’Or',
    role: 'Fondatrice',
    points: [
      'Mobilier d’intérieur et d’extérieur, et projets clés en main.',
      'Pilotage et développement d’un réseau de showrooms&nbsp;: stock, équipes, achats, vente, marketing, digital.',
    ],
    links: [['Instagram', sources.igTriangle]],
  },
];

export default {
  path: '/entrepreneuriat',
  nav: 'entrepreneuriat',
  title: 'Entrepreneuriat & leadership — Hasnaa Idrissi Kabbaj',
  description:
    'Le parcours entrepreneurial de Hasnaa Idrissi Kabbaj depuis 1998 : Mobilia, l’agence One Shot, la master franchise NafNaf Maroc, Mobilia Office et Mobilia Triangle d’Or. Stratégie, management, marketing et achats à l’international.',

  body: (t) => {
    const success = igById['DglBISuEckO'];
    return `
<section class="opening opening--green" aria-labelledby="page-title">
  <div class="wrap opening__grid on-dark">
    <div>
      <p class="eyebrow">Entrepreneuriat &amp; leadership</p>
      <h1 class="display" id="page-title">L’entrepreneuriat <em>dans l’âme</em></h1>
      <p class="lede">C’est le titre que La Vie éco a donné à son portrait. Depuis 1998, elle a créé ou développé cinq entreprises, dans la distribution, la communication, la mode et l’ameublement.</p>
    </div>
    <figure>
      <a href="${sources.lavieeco}" target="_blank" rel="noopener" class="press-feature__media">
        ${picture({ name: 'lavieeco-cv-ep93', widths: [800, 1600], alt: 'Vignette de l’épisode 93 de « CV, c’est vous ! » : Hasnaa Idrissi Kabbaj en tailleur noir, avec la mention « Cheffe d’entreprise ».', sizes: '(min-width: 900px) 50vw, 92vw', ratio: [1600, 900], eager: true, fallbackWidth: 800 })}
        <span class="press-feature__play">Regarder l’épisode 93<span class="sr-only"> (nouvel onglet)</span></span>
      </a>
      <figcaption class="credit">Visuel&nbsp;: La Vie éco, «&nbsp;CV, c’est vous&nbsp;!&nbsp;», juin 2026.</figcaption>
    </figure>
  </div>
</section>

<section class="section section--tight" aria-labelledby="h-self">
  <div class="wrap desk desk--text">
    <div>
      <p class="eyebrow">Dans ses mots</p>
      <h2 class="sr-only" id="h-self">Dans ses mots</h2>
      <blockquote class="says says--lg mt-1">
        <p>${presentation.challenges}</p>
        <footer>Hasnaa Idrissi Kabbaj, dans sa présentation</footer>
      </blockquote>
    </div>
  </div>
</section>

<section class="section bg-cream" aria-labelledby="h-route">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-route">Cinq entreprises, <em>vingt-huit ans de route</em></h2>
    <p class="prose mt-1 muted">De la plus ancienne à la plus récente.</p>
    <ol class="ventures mt-3">
      ${ventures
        .map(
          (v) => `<li class="venture">
        <div>
          <p class="venture__when">${v.when}</p>
          <h3 class="venture__name">${v.name}</h3>
          <p class="venture__role">${v.role}</p>
        </div>
        <div>
          <ul class="ticks">${v.points.map((p) => `<li>${p}</li>`).join('')}</ul>
          ${v.links ? `<p class="house__links">${v.links.map(([l, u]) => ext(u, l, 'link--arrow')).join(' ')}</p>` : ''}
        </div>
      </li>`
        )
        .join('')}
    </ol>
    <p class="source">Source&nbsp;: ${CV}. Pour un projet d’ameublement ou d’aménagement, les équipes de Mobilia répondent directement via les liens ci-dessus.</p>
  </div>
</section>

<section class="section" aria-labelledby="h-lead">
  <div class="wrap lead">
    <div>
      <p class="eyebrow">Leadership</p>
      <h2 class="h2 mt-1 reveal" id="h-lead">Ce qu’elle sait <em>faire</em></h2>
      <ul class="skills mt-2">${competences.slice(0, 6).map((c) => `<li>${c}</li>`).join('')}</ul>
      <p class="mt-2 prose">Elle a participé à plusieurs salons internationaux du mobilier, pour les achats et l’approvisionnement de ses enseignes.</p>
    </div>
    <div class="lead__aside">
      <h3 class="h3">Ses qualités, selon elle</h3>
      <ul class="ticks mt-1">${qualites.slice(0, 3).map((q) => `<li>${q}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section bg-blush" aria-labelledby="h-voice">
  <div class="wrap desk">
    ${picture({ name: 'bureau', widths: [540, 1080], alt: 'Hasnaa Idrissi Kabbaj à son bureau, un carnet et un ordinateur portable devant elle.', sizes: '(min-width: 900px) 50vw, 92vw', ratio: [1080, 854] })}
    <div>
      <p class="eyebrow">Le regard d’une cheffe d’entreprise</p>
      <h2 class="sr-only" id="h-voice">Le regard d’une cheffe d’entreprise</h2>
      <blockquote class="says says--lg mt-1">
        <p>La femme constitue un maillon très important de la société. Elle est multitâche, dans la mesure où elle parvient à gérer plusieurs responsabilités en même temps.</p>
        <footer>Dans Challenge, ${ext(sources.challenge, '21 mars 2021', 'link')}</footer>
      </blockquote>
      <p class="mt-2 prose">Cinq ans plus tard, la question revient sur son compte, adressée à celles et ceux qui la suivent&nbsp;: ${ext(success.url, '«&nbsp;Et pour vous que signifie réussir sa vie&nbsp;?&nbsp;»', 'link')}</p>
    </div>
  </div>
</section>

${continueTo(t, { href: '/decoration', label: 'Décoration & aménagement', text: 'Des bureaux aux maisons, de la modélisation 3D à la livraison.' })}
`;
  },
};
