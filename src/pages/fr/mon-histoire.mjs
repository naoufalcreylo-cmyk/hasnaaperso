import { picture, ext, continueTo } from '../../layout.mjs';
import { timeline, igById, formations, langues, CV, parcours, parcoursIntro, RECIT } from '../../data.mjs';

const circle = (name, w, alt) => picture({ name, widths: [w], alt, sizes: '88px', ratio: [1, 1] });

export default {
  path: '/mon-histoire',
  nav: 'histoire',
  title: 'Mon histoire & mon parcours — Hasnaa Idrissi Kabbaj',
  description:
    'Le parcours de Hasnaa Idrissi Kabbaj : Casablanca, HEM Business School, Mobilia dès 1998, One Shot et NafNaf Maroc, Mobilia Office, Mobilia Triangle d’Or, la psychothérapie, « Le Rein du cœur » et ses engagements. Formations et langues.',
  ogType: 'profile',

  body: (t) => {
    const caftan = igById['Dfxt2vvEWRk'];
    const maroc = igById['DfaQPMGRCeq'];
    return `
<section class="opening opening--story" aria-labelledby="page-title">
  <div class="wrap opening__grid">
    <div>
      <p class="eyebrow">Mon histoire &amp; mon parcours</p>
      <h1 class="display" id="page-title">Mon <em>histoire</em></h1>
      <p class="lede">Casablanca, une école de commerce, vingt ans d’aventure Mobilia, des marques à elle, la thérapie, un livre, des associations. Le fil d’une vie qui avance par chapitres.</p>
    </div>
    <figure>
      <div class="arch">
        ${picture({ name: 'dentelle', widths: [450, 900], alt: 'Hasnaa Idrissi Kabbaj en robe de dentelle blanche, souriante, l’index levé.', sizes: '(min-width: 900px) 34vw, 88vw', ratio: [900, 832], eager: true })}
      </div>
      <figcaption class="credit">Photo publiée sur son compte Instagram, novembre 2026 (recadrage).</figcaption>
    </figure>
  </div>
</section>

<nav class="contents" aria-label="Sommaire de la page">
  <ol class="wrap">
    <li><a href="#casablanca">Casablanca</a></li>
    <li><a href="#former">Se former</a></li>
    <li><a href="#oser">Oser</a></li>
    <li><a href="#amenager">Aménager</a></li>
    <li><a href="#humain">Comprendre</a></li>
    <li><a href="#ecrire">Écrire</a></li>
    <li><a href="#racines">Racines</a></li>
    <li><a href="#engager">S’engager</a></li>
    <li><a href="#transmettre">Transmettre</a></li>
    <li><a href="#formation">Formation</a></li>
    <li><a href="#reperes">Dates clés</a></li>
  </ol>
</nav>

<article>
  <section class="chapter" id="casablanca" aria-labelledby="h-casa">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">Casablanca</p>
      <div class="chapter__body prose">
        <h2 class="h3" id="h-casa">Une enfance dans le quartier Abdelmoumen</h2>
        <p>Hasnaa Idrissi Kabbaj naît à Casablanca. Elle y fait sa scolarité primaire puis collégiale, dans le quartier Abdelmoumen, et obtient en 1992 un baccalauréat série sciences expérimentales, avec mention. C’est encore à Casablanca qu’elle étudiera, puis qu’elle créera ses entreprises.</p>
      </div>
    </div>
  </section>

  <section class="chapter" id="former" aria-labelledby="h-form">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">1996</p>
      <div class="chapter__body prose">
        <h2 class="h3" id="h-form">Se former au commerce</h2>
        <p class="pull">Un bachelor de HEM Business School, en management et gestion des entreprises (1992-1996).</p>
        <p>À la sortie de l’école, elle enchaîne plusieurs stages et fait ses premiers pas dans la vie professionnelle. Le magazine Challenge parlera plus tard d’une «&nbsp;succession de challenges professionnels&nbsp;».</p>
      </div>
    </div>
  </section>

  <section class="chapter" id="oser" aria-labelledby="h-oser">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">1998</p>
      <div class="chapter__body prose">
        <h2 class="h3" id="h-oser">Construire une marque, puis les siennes</h2>
        <p>En 1998, elle participe à la création de Mobilia, dont elle sera cofondatrice. Jusqu’en 2004, elle en dirige le marketing et la communication&nbsp;: l’enseigne se développe dans tout le Maroc, jusqu’à 32 showrooms.</p>
        <p>En 2004, elle fonde l’agence de communication One Shot, où elle imagine le concept «&nbsp;Publiroul&nbsp;» d’affichage mobile, et devient propriétaire de la master franchise NafNaf au Maroc&nbsp;: un réseau de points de vente, des collections à acheter chaque saison, des défilés à l’international.</p>
      </div>
    </div>
  </section>

  <section class="chapter chapter--green" id="amenager" aria-labelledby="h-amen">
    <div class="wrap chapter__grid chapter__grid--figure-left">
      <figure class="chapter__figure">
        ${picture({ name: 'bureau', widths: [540, 1080], alt: 'Hasnaa Idrissi Kabbaj à son bureau, un carnet et un ordinateur portable devant elle.', sizes: '(min-width: 900px) 30vw, 92vw', ratio: [1080, 854] })}
      </figure>
      <p class="chapter__mark" aria-hidden="true">Aménager</p>
      <div class="chapter__body prose on-dark">
        <h2 class="h3" id="h-amen">Les lieux de vie et de travail</h2>
        <p>En 2012, elle fonde Mobilia Office, consacrée au mobilier de bureau et à l’aménagement des espaces de travail. En 2018 suit Mobilia Triangle d’Or, pour le mobilier d’intérieur et d’extérieur et les projets clés en main. Depuis 2001, elle n’a jamais cessé de se former à la décoration d’intérieur.</p>
        <p class="mt-2 links-row"><a class="link--arrow" href="/entrepreneuriat">Son parcours d’entrepreneure</a> <a class="link--arrow" href="/decoration">Décoration &amp; aménagement</a></p>
      </div>
    </div>
  </section>

  <section class="chapter" id="humain" aria-labelledby="h-hum">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">Comprendre</p>
      <div class="chapter__body prose">
        <h2 class="h3" id="h-hum">Étudier l’humain</h2>
        <p class="pull">Psychothérapeute holistique et énergétique depuis 2016.</p>
        <p>Elle se forme de 2016 à 2020 et obtient un diplôme certifié de psychothérapie holistique et énergétique. Elle crée à Casablanca son cabinet de thérapie brève, le Centre Al Anouar. En 2022, la radio Medi1 la décrit comme une femme «&nbsp;riche d’empathie et de conscience pour les autres&nbsp;».</p>
        <p class="mt-2"><a class="link--arrow" href="/therapie">Thérapie &amp; bien-être</a></p>
      </div>
      <figure class="chapter__figure">
        ${picture({ name: 'hasnaa-regard', widths: [360, 600], alt: 'Hasnaa Idrissi Kabbaj, portrait rapproché en chemisier blanc, souriante.', sizes: '(min-width: 900px) 22vw, 70vw', ratio: [600, 600], fallbackWidth: 600 })}
        <figcaption class="credit">Photo publiée par Challenge, mars 2021.</figcaption>
      </figure>
    </div>
  </section>

  <section class="chapter chapter--plum" id="ecrire" aria-labelledby="h-ecr">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">Écrire</p>
      <div class="chapter__body prose on-dark">
        <h2 class="h3" id="h-ecr">Une histoire vraie de don de rein</h2>
        <p>En 2020, elle publie à compte d’auteur <cite>Le Rein du cœur</cite>, l’histoire vraie d’un don d’organe au sein d’une famille. Challenge y voit «&nbsp;un moment fort et émouvant&nbsp;» de son parcours.</p>
        <p class="mt-2"><a class="link--arrow" href="/mon-livre">Découvrir le livre</a></p>
      </div>
    </div>
  </section>

  <section class="chapter chapter--blush" id="racines" aria-labelledby="h-rac">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">Racines</p>
      <div class="chapter__body">
        <h2 class="h3" id="h-rac">Ce qu’elle dit d’elle-même</h2>
        <p class="prose">Sur son compte Instagram, Hasnaa Idrissi Kabbaj parle souvent de ce qui la relie au Maroc.</p>
        <div class="roots">
          <figure>
            ${circle('caftan', 480, 'Hasnaa Idrissi Kabbaj en caftan de velours brodé.')}
            <figcaption><blockquote class="says"><p>${caftan.quote}</p><footer>${ext(caftan.url, caftan.dateLabel, 'link')}</footer></blockquote></figcaption>
          </figure>
          <figure>
            ${circle('marche-verte', 480, 'Hasnaa Idrissi Kabbaj, drapeau marocain à la main, sur une 2CV verte.')}
            <figcaption><blockquote class="says"><p>${maroc.quote}</p><footer>${ext(maroc.url, `${maroc.dateLabel}, jour anniversaire de la Marche verte`, 'link')}</footer></blockquote></figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>

  <section class="chapter" id="engager" aria-labelledby="h-eng">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">S’engager</p>
      <div class="chapter__body prose">
        <h2 class="h3" id="h-eng">Agir pour les autres</h2>
        <p>Présidente fondatrice du Rotary Club Casablanca Les Lilas, elle organise des caravanes médicales, des dons alimentaires, des conférences culturelles et des soirées caritatives. Elle est marraine de plusieurs associations et a fondé une chorale de musique andalouse et tarab à vocation caritative.</p>
        <p class="mt-2"><a class="link--arrow" href="/engagements">Engagements &amp; solidarité</a></p>
      </div>
    </div>
  </section>

  <section class="chapter" id="transmettre" aria-labelledby="h-tra">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">Transmettre</p>
      <div class="chapter__body prose">
        <h2 class="h3" id="h-tra">Prendre la parole</h2>
        <p>Télévision, radio, presse nationale et internationale, podcast, rencontres autour du livre, et aujourd’hui ses vidéos BINATNA Talk en darija&nbsp;: sa parole circule. En 2026, La Vie éco rapporte qu’elle envisage de se lancer dans le journalisme pour partager son expérience d’entrepreneure avec un public plus large.</p>
        <p class="mt-2"><a class="link--arrow" href="/medias">Ses interviews et ses vidéos</a></p>
      </div>
    </div>
  </section>
</article>

<section class="section" id="formation" aria-labelledby="h-formation">
  <div class="wrap cv">
    <div>
      <h2 class="h2 reveal" id="h-formation">Formation</h2>
      <ol class="cv__list mt-2">
        ${formations.map((f) => `<li><span class="cv__when">${f.when}</span><span>${f.what}</span></li>`).join('')}
      </ol>
    </div>
    <div>
      <h2 class="h2 reveal" id="h-langues">Langues</h2>
      <ul class="langs mt-2" aria-labelledby="h-langues">
        ${langues.map((l) => `<li><span>${l.name}</span><span class="langs__dots" role="img" aria-label="Niveau ${l.level} sur 5">${'<i class="on"></i>'.repeat(l.level)}${'<i></i>'.repeat(5 - l.level)}</span></li>`).join('')}
      </ul>
    </div>
  </div>
  <p class="wrap source">Source&nbsp;: ${CV}.</p>
</section>

<section class="section bg-cream" id="reperes" aria-labelledby="h-rep">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-rep">Les dates clés de mon parcours</h2>
    <p class="lead-in mt-2">${parcoursIntro}</p>
    <ol class="frise frise--recit mt-3">
      ${parcours
        .map(
          (e) => `<li>
        <p class="frise__year${e.year.length > 4 ? ' frise__year--range' : ''}">${e.year}</p>
        <div class="frise__body">
          <p class="frise__kind">${e.kind}</p>
          <h3 class="frise__title">${e.title}</h3>
          ${e.paras.map((x) => `<p>${x}</p>`).join('')}
        </div>
      </li>`
        )
        .join('')}
    </ol>
    <p class="frise__note">${RECIT}.</p>

    <h3 class="h3 mt-3" id="depuis">Depuis 2020</h3>
    <ol class="frise mt-2">
      ${timeline
        .filter((e) => Number(e.year) > 2020)
        .map(
          (e) => `<li>
        <p class="frise__year">${e.year}</p>
        <h4 class="frise__title">${e.title}</h4>
        <p>${e.text}</p>
        <p class="frise__src">${e.src ? ext(e.src, e.srcLabel, 'link') : CV}</p>
      </li>`
        )
        .join('')}
    </ol>
  </div>
</section>

${continueTo(t, { href: '/entrepreneuriat', label: 'Entrepreneuriat & leadership', text: 'Mobilia, One Shot, NafNaf Maroc, Mobilia Office, Mobilia Triangle d’Or.' })}
`;
  },
};
