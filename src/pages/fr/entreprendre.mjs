import { picture, ext, continueTo, igTile } from '../../layout.mjs';
import { sources, igById } from '../../data.mjs';

export default {
  path: '/entreprendre',
  nav: 'entreprendre',
  title: 'Entreprendre — Hasnaa Idrissi Kabbaj, Mobilia Office et Mobilia Home',
  description:
    'Le parcours entrepreneurial de Hasnaa Idrissi Kabbaj : une première société avec son époux, deux agences, une master franchise, puis Mobilia Office, Mobilia Home et l’ameublement à Casablanca.',

  body: (t) => {
    const shop = igById['DgIykO0RumB'];
    const success = igById['DglBISuEckO'];
    return `
<section class="opening opening--green" aria-labelledby="page-title">
  <div class="wrap opening__grid on-dark">
    <div>
      <p class="eyebrow">Cheffe d’entreprise</p>
      <h1 class="display" id="page-title">L’entrepreneuriat <em>dans l’âme</em></h1>
      <p class="lede">C’est ainsi que La Vie éco a titré son portrait. Une formule juste pour une femme qui a créé, l’une après l’autre, des entreprises dans des métiers que rien ne reliait.</p>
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

<section class="section" aria-labelledby="h-route">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-route">Quatre métiers, <em>un même élan</em></h2>
    <p class="prose mt-1 muted">Dans l’ordre où la presse les a racontés.</p>
    <ol class="route mt-3">
      <li><span class="route__when">D’abord</span><p class="route__what">Les ordinateurs portables</p><p>Avec son époux, elle fonde une société de commercialisation d’ordinateurs portables. Sa première expérience de cheffe d’entreprise.</p></li>
      <li><span class="route__when">Ensuite</span><p class="route__what">Communication et événementiel</p><p>Elle crée deux agences de communication et d’événementiel.</p></li>
      <li><span class="route__when">Puis</span><p class="route__what">Le prêt-à-porter</p><p>Elle devient master franchisée d’une enseigne de prêt-à-porter.</p></li>
      <li><span class="route__when">Aujourd’hui</span><p class="route__what">L’ameublement et l’aménagement</p><p>Vente, distribution et aménagement d’espaces résidentiels et professionnels, de cafés, d’hôtels et de restaurants.</p></li>
    </ol>
    <p class="source">Sources&nbsp;: ${ext(sources.lavieeco, 'La Vie éco, juin 2026', 'link')} · ${ext(sources.challenge, 'Challenge, mars 2021', 'link')}</p>
  </div>
</section>

<section class="section bg-cream" aria-labelledby="h-shop">
  <div class="wrap shop">
    <div class="shop__photos">
      ${picture({ name: 'boutique', widths: [540, 1080], alt: shop.alt, sizes: '(min-width: 900px) 30vw, 55vw', ratio: [1080, 1344], className: 'tall' })}
      ${igTile(igById['Dgx3fodRsFN'], { className: 'low', sizes: '(min-width: 900px) 18vw, 36vw' })}
    </div>
    <div>
      <p class="eyebrow">Dans sa boutique</p>
      <h2 class="h2 mt-1 reveal" id="h-shop">Ses créations, <em>de la matière au détail</em></h2>
      <blockquote class="says mt-2">
        <p>Du premier dessin au choix des matières et des accessoires déco, jusqu’à la réalisation finale, chaque détail représente des heures de réflexion et d’efforts.</p>
        <footer>Hasnaa Idrissi Kabbaj, ${ext(shop.url, `sur Instagram, ${shop.dateLabel}`, 'link')}</footer>
      </blockquote>
      <p class="mt-2 prose">Sur son compte, elle partage aussi les tendances de la décoration&nbsp;: une couleur de l’année, l’évolution des intérieurs de 2006 à 2026.</p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="h-houses">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-houses">Les maisons qu’elle a fondées</h2>
    <ul class="houses mt-3">
      <li class="house">
        <div>
          <h3 class="house__name">Mobilia Office</h3>
          <p class="house__role">Fondatrice et directrice générale</p>
        </div>
        <div>
          <p>Mobilier de bureau et aménagement des espaces de travail&nbsp;: bureaux de direction, accueil, rangement, sièges, et conception des espaces. Showroom dans le quartier Gauthier, à Casablanca.</p>
          <p class="house__links">${ext(sources.mobiliaOffice, 'Site officiel', 'link--arrow')} ${ext(sources.igMobiliaOffice, 'Instagram', 'link--arrow')}</p>
        </div>
      </li>
      <li class="house">
        <div>
          <h3 class="house__name">Mobilia Home</h3>
          <p class="house__role">Fondatrice</p>
        </div>
        <div>
          <p>L’univers de la maison&nbsp;: ameublement et aménagement d’intérieurs résidentiels.</p>
          <p class="house__links">${ext(sources.igMobiliaHome, 'Instagram', 'link--arrow')}</p>
        </div>
      </li>
    </ul>
    <p class="source">Pour un projet d’ameublement ou d’aménagement, les équipes de Mobilia répondent directement via les liens ci-dessus.</p>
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

${continueTo(t, { href: '/mon-livre', label: 'Le Rein du cœur', text: 'Une histoire vraie, écrite et publiée en 2020.' })}
`;
  },
};
