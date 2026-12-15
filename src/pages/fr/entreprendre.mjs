import { picture, ext, nextChapter } from '../../layout.mjs';
import { sources } from '../../data.mjs';

export default {
  path: '/entreprendre',
  nav: 'entreprendre',
  header: 'dark',
  title: 'Entreprendre — Hasnaa Idrissi Kabbaj, fondatrice de Mobilia Office',
  description:
    'Le parcours entrepreneurial de Hasnaa Idrissi Kabbaj : une première société avec son époux, deux agences, une master franchise, puis Mobilia Office et l’ameublement à Casablanca.',

  body: (t) => `
<section class="page-open page-open--ink" aria-labelledby="page-title">
  <div class="wrap grid12">
    <div class="page-open__text">
      <p class="chapter-num"><span class="sign" aria-hidden="true"></span>Chapitre 02</p>
      <h1 class="page-title" id="page-title">Entreprendre</h1>
      <p class="page-lede">«&nbsp;L’entrepreneuriat dans l’âme&nbsp;»&nbsp;: c’est ainsi que La Vie éco a titré son portrait. Une formule juste pour une femme qui a créé, l’une après l’autre, des entreprises dans des métiers que rien ne reliait.</p>
    </div>
    <figure class="page-open__figure page-open__figure--wide">
      ${picture({
        name: 'lavieeco-cv-ep93',
        widths: [800, 1600],
        alt: 'Vignette de l’épisode 93 de « CV, c’est vous ! » : Hasnaa Idrissi Kabbaj en tailleur noir, avec la mention « Cheffe d’entreprise ».',
        sizes: '(min-width: 900px) 50vw, 100vw',
        ratio: [1600, 900],
        eager: true,
      })}
      <figcaption class="credit">Visuel : La Vie éco, « CV, c’est vous ! », juin 2026</figcaption>
    </figure>
  </div>
</section>

<section class="section" aria-labelledby="h-temps">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-temps">Quatre temps, une même énergie</h2>
    <ol class="steps">
      <li class="step">
        <p class="step__n">01</p>
        <h3 class="step__title">Une première société, à deux</h3>
        <p>Avec son époux, elle fonde une entreprise de commercialisation d’ordinateurs portables. C’est sa première expérience de cheffe d’entreprise.</p>
      </li>
      <li class="step">
        <p class="step__n">02</p>
        <h3 class="step__title">Communication et événementiel</h3>
        <p>Elle crée ensuite deux agences de communication et d’événementiel.</p>
      </li>
      <li class="step">
        <p class="step__n">03</p>
        <h3 class="step__title">La franchise</h3>
        <p>Elle devient master franchisée d’une enseigne de prêt-à-porter.</p>
      </li>
      <li class="step step--accent">
        <p class="step__n">04</p>
        <h3 class="step__title">L’ameublement et l’aménagement</h3>
        <p>Elle crée Mobilia Office et développe aujourd’hui la vente, la distribution et l’aménagement d’espaces résidentiels et professionnels, ainsi que de cafés, d’hôtels et de restaurants.</p>
      </li>
    </ol>
    <p class="source-line">Sources&nbsp;: ${ext(sources.lavieeco, 'La Vie éco, juin 2026', 'link link--small')} · ${ext(sources.challenge, 'Challenge, mars 2021', 'link link--small')}</p>
  </div>
</section>

<section class="section section--ink" aria-labelledby="h-ent">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-ent">Les entreprises</h2>
    <ul class="companies">
      <li class="company">
        <div class="company__head">
          <h3 class="company__name">Mobilia Office</h3>
          <p class="company__role">Fondatrice et directrice générale</p>
        </div>
        <p class="company__text">Mobilier de bureau et aménagement des espaces de travail&nbsp;: bureaux de direction, accueil, rangement, sièges, et conception des espaces. Showroom dans le quartier Gauthier, à Casablanca.</p>
        <p class="company__links">${ext(sources.mobiliaOffice, 'Site officiel', 'link link--light')} ${ext(sources.igMobiliaOffice, 'Instagram', 'link link--light')}</p>
      </li>
      <li class="company">
        <div class="company__head">
          <h3 class="company__name">Mobilia Home</h3>
          <p class="company__role">Fondatrice</p>
        </div>
        <p class="company__text">L’univers de la maison&nbsp;: ameublement et aménagement d’intérieurs résidentiels.</p>
        <p class="company__links">${ext(sources.igMobiliaHome, 'Instagram', 'link link--light')}</p>
      </li>
      <li class="company">
        <div class="company__head">
          <h3 class="company__name">Mobilia Triangle d’Or</h3>
          <p class="company__role">Fondatrice et directrice générale</p>
        </div>
        <p class="company__text">L’enseigne sous laquelle le magazine Challenge la présentait en 2021, aux côtés de Mobilia Office.</p>
        <p class="company__links">${ext(sources.igTriangle, 'Instagram', 'link link--light')}</p>
      </li>
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="h-vision">
  <div class="wrap grid12">
    <h2 class="h2 vision__title reveal" id="h-vision">Le regard d’une cheffe d’entreprise</h2>
    <div class="vision__body">
      <blockquote class="quote quote--large">
        <p>La femme constitue un maillon très important de la société. Elle est multitâche, dans la mesure où elle parvient à gérer plusieurs responsabilités en même temps.</p>
        <footer>Hasnaa Idrissi Kabbaj, dans Challenge, ${ext(sources.challenge, '21 mars 2021', 'link link--small')}</footer>
      </blockquote>
      <p>Dans le dossier «&nbsp;50 femmes qui comptent&nbsp;», elle évoque ce qui fait le quotidien de nombreuses Marocaines&nbsp;: tenir ensemble des responsabilités professionnelles et une vie de famille.</p>
      <p>Prochaine étape annoncée&nbsp;: le journalisme, pour partager son expérience d’entrepreneure avec un public plus large.</p>
    </div>
  </div>
</section>

<section class="section section--sand" aria-labelledby="h-lire">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-lire">À lire et à voir</h2>
    <ul class="media-list">
      <li class="media-row">
        <p class="media-row__meta"><span>Vidéo</span><time datetime="2026-06-02">2 juin 2026</time></p>
        <h3 class="media-row__title">« CV, c’est vous ! » — épisode 93 : l’entrepreneuriat dans l’âme</h3>
        <p class="media-row__outlet">La Vie éco</p>
        ${ext(sources.lavieeco, 'Regarder', 'link media-row__cta')}
      </li>
      <li class="media-row">
        <p class="media-row__meta"><span>Presse</span><time datetime="2021-03-21">21 mars 2021</time></p>
        <h3 class="media-row__title">« 50 femmes qui comptent » : Hasnaa Idrissi Kabbaj</h3>
        <p class="media-row__outlet">Challenge</p>
        ${ext(sources.challenge, 'Lire', 'link media-row__cta')}
      </li>
    </ul>
  </div>
</section>

${nextChapter(t, { href: '/mon-livre', num: '03', label: 'Le Rein du cœur', text: 'Une histoire vraie, écrite et publiée en 2020.' })}
`,
};
