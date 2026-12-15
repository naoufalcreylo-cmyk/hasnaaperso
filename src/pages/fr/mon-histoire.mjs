import { picture, ext, continueTo } from '../../layout.mjs';
import { timeline, igById } from '../../data.mjs';

const circle = (name, w, alt) => picture({ name, widths: [w], alt, sizes: '88px', ratio: [1, 1] });

export default {
  path: '/mon-histoire',
  nav: 'histoire',
  title: 'Mon histoire — Hasnaa Idrissi Kabbaj, de Casablanca à l’écriture',
  description:
    'Le parcours de Hasnaa Idrissi Kabbaj : Casablanca, HEM Business School en 1996, des entreprises dans des métiers très différents, cinq années d’études de psychothérapie, puis « Le Rein du cœur ».',
  ogType: 'profile',

  body: (t) => {
    const caftan = igById['Dfxt2vvEWRk'];
    const maroc = igById['DfaQPMGRCeq'];
    return `
<section class="opening opening--story" aria-labelledby="page-title">
  <div class="wrap opening__grid">
    <div>
      <p class="eyebrow">Portrait</p>
      <h1 class="display" id="page-title">Mon <em>histoire</em></h1>
      <p class="lede">Casablanca, une école de commerce, des entreprises dans des métiers que rien ne reliait, cinq années à étudier l’humain, puis un livre. Le fil d’une vie qui avance par chapitres.</p>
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
    <li><a href="#transmettre">Transmettre</a></li>
    <li><a href="#reperes">Repères</a></li>
  </ol>
</nav>

<article>
  <section class="chapter" id="casablanca" aria-labelledby="h-casa">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">Casablanca</p>
      <div class="chapter__body prose">
        <h2 class="h3" id="h-casa">Une enfance dans le quartier Abdelmoumen</h2>
        <p>Hasnaa Idrissi Kabbaj naît à Casablanca. Elle y fait sa scolarité primaire puis collégiale, dans le quartier Abdelmoumen, avant d’obtenir son baccalauréat. C’est encore à Casablanca qu’elle étudiera, puis qu’elle créera ses entreprises.</p>
      </div>
    </div>
  </section>

  <section class="chapter" id="former" aria-labelledby="h-form">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">1996</p>
      <div class="chapter__body prose">
        <h2 class="h3" id="h-form">Se former au commerce</h2>
        <p class="pull">Diplômée de HEM Business School, en management et gestion des entreprises.</p>
        <p>À la sortie de l’école, elle enchaîne plusieurs stages et fait ses premiers pas dans la vie professionnelle. Le magazine Challenge parlera plus tard d’une «&nbsp;succession de challenges professionnels&nbsp;».</p>
      </div>
    </div>
  </section>

  <section class="chapter" id="oser" aria-labelledby="h-oser">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">Oser</p>
      <div class="chapter__body prose">
        <h2 class="h3" id="h-oser">Créer, puis recommencer</h2>
        <p>Sa première entreprise, elle la crée avec son époux&nbsp;: une société de commercialisation d’ordinateurs portables. Suivent deux agences de communication et d’événementiel, puis une master franchise d’une enseigne de prêt-à-porter.</p>
        <p>Trois métiers très différents, et chaque fois le même mouvement&nbsp;: lancer une activité.</p>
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
        <p>Elle crée ensuite Mobilia Office, spécialisée dans l’ameublement et l’aménagement du mobilier de maison et de bureau, dont elle prend la direction générale. Ses activités s’étendent aujourd’hui à la vente, à la distribution et à l’aménagement d’espaces résidentiels et professionnels, mais aussi de cafés, d’hôtels et de restaurants.</p>
        <p class="mt-2"><a class="link--arrow" href="/entreprendre">Son parcours d’entrepreneure</a></p>
      </div>
    </div>
  </section>

  <section class="chapter" id="humain" aria-labelledby="h-hum">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">Comprendre</p>
      <div class="chapter__body prose">
        <h2 class="h3" id="h-hum">Étudier l’humain</h2>
        <p class="pull">Cinq années d’études de psychothérapie.</p>
        <p>Elle s’intéresse aussi aux approches holistiques et à la bioénergétique. Sur son compte Instagram, elle se présente aujourd’hui comme «&nbsp;psychothérapeute passionnée&nbsp;». En 2022, la radio Medi1 la décrit comme une femme «&nbsp;riche d’empathie et de conscience pour les autres&nbsp;».</p>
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
        <p>En 2020, elle publie à compte d’auteur <cite>Le Rein du cœur</cite>, le récit d’une histoire vraie de don de rein. Challenge y voit «&nbsp;un moment fort et émouvant&nbsp;» de son parcours.</p>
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

  <section class="chapter" id="transmettre" aria-labelledby="h-tra">
    <div class="wrap chapter__grid">
      <p class="chapter__mark" aria-hidden="true">Transmettre</p>
      <div class="chapter__body prose">
        <h2 class="h3" id="h-tra">Prendre la parole</h2>
        <p>Portraits dans la presse, podcast, rencontres autour du livre, série vidéo, et aujourd’hui ses vidéos BINATNA Talk en darija&nbsp;: sa parole circule. En 2026, La Vie éco rapporte qu’elle envisage de se lancer dans le journalisme pour partager son expérience d’entrepreneure avec un public plus large.</p>
        <p class="mt-2"><a class="link--arrow" href="/medias">Ses interviews et ses vidéos</a></p>
      </div>
    </div>
  </section>
</article>

<section class="section bg-cream" id="reperes" aria-labelledby="h-rep">
  <div class="wrap">
    <h2 class="h2 reveal" id="h-rep">Repères</h2>
    <ol class="frise mt-3">
      ${timeline
        .map(
          (e) => `<li>
        <p class="frise__year">${e.year}</p>
        <h3 class="frise__title">${e.title}</h3>
        <p>${e.text}</p>
        <p class="frise__src">${ext(e.src, e.srcLabel, 'link')}</p>
      </li>`
        )
        .join('')}
    </ol>
  </div>
</section>

${continueTo(t, { href: '/entreprendre', label: 'Entreprendre', text: 'Des ordinateurs portables aux showrooms d’ameublement.' })}
`;
  },
};
