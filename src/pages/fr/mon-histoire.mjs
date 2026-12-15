import { picture, ext, nextChapter } from '../../layout.mjs';
import { timeline, sources } from '../../data.mjs';

export default {
  path: '/mon-histoire',
  nav: 'histoire',
  header: 'light',
  title: 'Mon histoire — Hasnaa Idrissi Kabbaj, de Casablanca à l’écriture',
  description:
    'Le parcours de Hasnaa Idrissi Kabbaj : une scolarité à Casablanca, HEM Business School en 1996, l’entrepreneuriat, cinq années d’études de psychothérapie et un livre, « Le Rein du cœur ».',
  ogType: 'profile',

  body: (t) => `
<section class="page-open page-open--story" aria-labelledby="page-title">
  <div class="wrap grid12">
    <div class="page-open__text">
      <p class="chapter-num"><span class="sign" aria-hidden="true"></span>Chapitre 01</p>
      <h1 class="page-title" id="page-title">Mon histoire</h1>
      <p class="page-lede">Casablanca, une école de commerce, des entreprises créées les unes après les autres, cinq années à étudier l’humain, puis un livre. Le fil d’une vie qui ne s’est jamais contentée d’un seul chemin.</p>
    </div>
    <figure class="page-open__figure">
      ${picture({
        name: 'hasnaa-regard',
        widths: [360, 600],
        alt: 'Hasnaa Idrissi Kabbaj, portrait rapproché, souriante.',
        sizes: '(min-width: 900px) 34vw, 80vw',
        ratio: [600, 600],
        eager: true,
        className: 'reveal-img',
        fallbackWidth: 600,
      })}
      <figcaption class="credit credit--dark">Photo publiée par Challenge, mars 2021 (recadrage)</figcaption>
    </figure>
  </div>
</section>

<nav class="toc wrap" aria-label="Sommaire du chapitre">
  <ol>
    <li><a href="#casablanca">Casablanca</a></li>
    <li><a href="#hem">Se former</a></li>
    <li><a href="#oser">Oser</a></li>
    <li><a href="#ameublement">Aménager</a></li>
    <li><a href="#humain">Comprendre</a></li>
    <li><a href="#ecrire">Écrire</a></li>
    <li><a href="#parole">Transmettre</a></li>
    <li><a href="#reperes">Repères</a></li>
  </ol>
</nav>

<article class="story">
  <section class="story-part wrap" id="casablanca" aria-labelledby="h-casa">
    <p class="story-part__n" aria-hidden="true">I</p>
    <div class="story-part__body">
      <h2 class="h2 reveal" id="h-casa">Casablanca, Abdelmoumen</h2>
      <p>Hasnaa Idrissi Kabbaj naît à Casablanca. Elle y fait sa scolarité primaire puis collégiale, dans le quartier Abdelmoumen, avant d’obtenir son baccalauréat. C’est encore à Casablanca qu’elle étudiera, puis qu’elle créera ses entreprises.</p>
    </div>
  </section>

  <section class="story-part story-part--wide wrap" id="hem" aria-labelledby="h-hem">
    <p class="story-part__n" aria-hidden="true">II</p>
    <div class="story-part__body">
      <h2 class="h2 reveal" id="h-hem">Se former au commerce</h2>
      <p class="statement">1996&nbsp;: diplômée de HEM Business School, en management et gestion des entreprises.</p>
      <p>À la sortie de l’école, elle enchaîne plusieurs stages et fait ses premiers pas dans la vie professionnelle. Le commerce devient son terrain&nbsp;: le magazine Challenge parlera plus tard d’une «&nbsp;succession de challenges professionnels&nbsp;».</p>
    </div>
  </section>

  <section class="story-part wrap" id="oser" aria-labelledby="h-oser">
    <p class="story-part__n" aria-hidden="true">III</p>
    <div class="story-part__body">
      <h2 class="h2 reveal" id="h-oser">Oser entreprendre</h2>
      <p>Sa première entreprise, elle la crée avec son époux&nbsp;: une société de commercialisation d’ordinateurs portables. Suivent deux agences de communication et d’événementiel, puis une master franchise d’une enseigne de prêt-à-porter.</p>
      <p>Trois métiers très différents, et chaque fois le même mouvement&nbsp;: lancer une activité.</p>
    </div>
  </section>

  <section class="story-part story-part--ink" id="ameublement" aria-labelledby="h-amen">
    <div class="wrap story-part__inner">
      <p class="story-part__n" aria-hidden="true">IV</p>
      <div class="story-part__body">
        <h2 class="h2 reveal" id="h-amen">Aménager les lieux de vie et de travail</h2>
        <p>Elle crée ensuite Mobilia Office, spécialisée dans l’ameublement et l’aménagement du mobilier de maison et de bureau, dont elle prend la direction générale. Ses activités s’étendent aujourd’hui à la vente, à la distribution et à l’aménagement d’espaces résidentiels et professionnels, mais aussi de cafés, d’hôtels et de restaurants.</p>
        <a class="link link--light" href="/entreprendre">Le parcours d’entrepreneure</a>
      </div>
    </div>
  </section>

  <section class="story-part story-part--wide wrap" id="humain" aria-labelledby="h-hum">
    <p class="story-part__n" aria-hidden="true">V</p>
    <div class="story-part__body">
      <h2 class="h2 reveal" id="h-hum">Comprendre l’humain</h2>
      <p class="statement">Cinq années d’études de psychothérapie.</p>
      <p>Elle s’intéresse aussi aux approches holistiques et à la bioénergétique. Sur son compte Instagram, elle se présente aujourd’hui comme «&nbsp;psychothérapeute passionnée&nbsp;». En 2022, la radio Medi1 la décrit comme une femme «&nbsp;riche d’empathie et de conscience pour les autres&nbsp;».</p>
    </div>
  </section>

  <section class="story-part story-part--wine" id="ecrire" aria-labelledby="h-ecr">
    <div class="wrap story-part__inner">
      <p class="story-part__n" aria-hidden="true">VI</p>
      <div class="story-part__body">
        <h2 class="h2 reveal" id="h-ecr">Écrire une histoire vraie</h2>
        <p>En 2020, elle publie à compte d’auteur <cite>Le Rein du cœur</cite>, le récit d’une histoire vraie de don de rein. Challenge y voit «&nbsp;un moment fort et émouvant&nbsp;» de son parcours.</p>
        <a class="link link--light" href="/mon-livre">Découvrir le livre</a>
      </div>
    </div>
  </section>

  <section class="story-part wrap" id="parole" aria-labelledby="h-par">
    <p class="story-part__n" aria-hidden="true">VII</p>
    <div class="story-part__body">
      <h2 class="h2 reveal" id="h-par">Transmettre</h2>
      <p>Portraits dans la presse, podcast, rencontres autour du livre, série vidéo&nbsp;: sa parole circule. En 2026, La Vie éco rapporte qu’elle envisage de se lancer dans le journalisme pour partager son expérience d’entrepreneure avec un public plus large.</p>
      <blockquote class="quote">
        <p>Voyez-vous, la femme constitue un maillon très important de la société. Elle est multitâche, dans la mesure où elle parvient à gérer plusieurs responsabilités en même temps.</p>
        <footer>Propos recueillis par Challenge, ${ext(sources.challenge, '21 mars 2021', 'link link--small')}</footer>
      </blockquote>
    </div>
  </section>
</article>

<section class="values section section--sand" aria-labelledby="h-val">
  <div class="wrap grid12">
    <h2 class="h2 values__title reveal" id="h-val">Ce qui la guide</h2>
    <dl class="values__list">
      <div><dt>Créer</dt><dd>Des ordinateurs portables à l’ameublement, en passant par la communication, l’événementiel et le prêt-à-porter.</dd></div>
      <div><dt>Écouter</dt><dd>Cinq années d’études de psychothérapie et un intérêt constant pour le mieux-être des autres.</dd></div>
      <div><dt>Témoigner</dt><dd>Un livre et des rencontres publiques pour faire connaître le don d’organes.</dd></div>
    </dl>
  </div>
</section>

<section class="reperes section" id="reperes" aria-labelledby="h-rep">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-rep">Repères</h2>
    <ol class="timeline">
      ${timeline
        .map(
          (e) => `<li class="timeline__item">
        <p class="timeline__year">${e.year}</p>
        <div><h3 class="timeline__title">${e.title}</h3><p>${e.text}</p><p class="timeline__src">Source&nbsp;: ${ext(e.src, e.srcLabel, 'link link--small')}</p></div>
      </li>`
        )
        .join('')}
    </ol>
  </div>
</section>

${nextChapter(t, { href: '/entreprendre', num: '02', label: 'Entreprendre', text: 'Des ordinateurs portables aux showrooms d’ameublement.' })}
`,
};
