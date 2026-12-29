import { picture, ext, continueTo, igTile } from '../../layout.mjs';
import { sources, igById, presentation, qualites, CV } from '../../data.mjs';

export default {
  path: '/therapie',
  nav: 'therapie',
  title: 'Thérapie & bien-être — Hasnaa Idrissi Kabbaj, psychothérapeute holistique et énergétique',
  description:
    'Psychothérapeute holistique et énergétique depuis 2016, Hasnaa Idrissi Kabbaj a créé le Centre Al Anouar, cabinet de thérapie brève à Casablanca : bilan bioénergétique, réconciliation avec l’enfant intérieur, méthodes pratiques, soins énergétiques.',

  body: (t) => {
    const talks = [igById['DgS3GWwx5Dc'], igById['DgqMEycORxL']];
    const lesson = igById['Df5SNQVRm1n'];
    return `
<section class="opening opening--plum" aria-labelledby="page-title">
  <div class="wrap opening__grid on-dark therapy-open">
    <div>
      <p class="eyebrow">Thérapie &amp; bien-être</p>
      <h1 class="display" id="page-title">Redonner <em>le sourire</em></h1>
      <p class="lede">Psychothérapeute holistique et énergétique depuis 2016, diplômée en 2020, elle reçoit au Centre Al Anouar, le cabinet de thérapie brève qu’elle a créé à Casablanca.</p>
    </div>
    <figure class="therapy-open__portrait">
      ${picture({ name: 'portrait-cv', widths: [240, 320], alt: 'Portrait de Hasnaa Idrissi Kabbaj, souriante, lunettes jaunes et veste noire.', sizes: '(min-width: 900px) 300px, 220px', ratio: [320, 320], eager: true })}
    </figure>
  </div>
</section>

<section class="section section--tight" aria-labelledby="h-sens">
  <div class="wrap">
    <h2 class="sr-only" id="h-sens">Dans ses mots</h2>
    <blockquote class="says says--lg">
      <p>${presentation.sens}</p>
      <footer>Hasnaa Idrissi Kabbaj, dans sa présentation</footer>
    </blockquote>
  </div>
</section>

<section class="section bg-cream" aria-labelledby="h-practice">
  <div class="wrap">
    <p class="eyebrow">Centre Al Anouar · Casablanca</p>
    <h2 class="h2 mt-1 reveal" id="h-practice">Ce qu’elle <em>propose</em></h2>
    <ul class="spaces spaces--light mt-3">
      <li><h3 class="spaces__t">Scanner et test bioénergétique</h3><p>Le bilan bioénergétique de la personne accompagnée.</p></li>
      <li><h3 class="spaces__t">L’enfant intérieur</h3><p>Le travail sur les troubles de la personnalité et la réconciliation avec l’enfant intérieur.</p></li>
      <li><h3 class="spaces__t">Des méthodes pratiques</h3><p>L’enseignement d’outils concrets pour favoriser une dynamique positive au quotidien.</p></li>
      <li><h3 class="spaces__t">Coaching et soins énergétiques</h3><p>Le coaching, le suivi thérapeutique et les soins énergétiques.</p></li>
    </ul>
    <p class="source">Source&nbsp;: ${CV}. Ces accompagnements ne remplacent pas un suivi médical.</p>
  </div>
</section>

<section class="section" aria-labelledby="h-path">
  <div class="wrap cause__grid">
    <div class="prose">
      <h2 class="h2 reveal" id="h-path">Du management <em>à l’accompagnement</em></h2>
      <p class="mt-2">Avant d’accompagner des personnes, elle a dirigé des équipes. En 2016, elle commence une formation en psychothérapie holistique et énergétique&nbsp;; elle obtient son diplôme certifié en 2020. Elle s’intéresse aussi à la bioénergétique et aux approches holistiques, et pratique la pleine conscience.</p>
      <p>En 2022, la radio Medi1 l’invite dans «&nbsp;Femmes d’aujourd’hui&nbsp;» et la décrit comme une femme «&nbsp;riche d’empathie et de conscience pour les autres&nbsp;».</p>
      <p class="mt-1">${ext(sources.medi1, 'Écouter «&nbsp;Ma bulle contre les coups de la vie&nbsp;» (Medi1)', 'link--arrow')}</p>
    </div>
    <aside class="cause__aside" aria-label="Ses qualités">
      <ul class="ticks">${qualites.slice(3).map((q) => `<li>${q}</li>`).join('')}</ul>
    </aside>
  </div>
</section>

<section class="section bg-blush" aria-labelledby="h-talk">
  <div class="wrap talk">
    <div>
      <p class="eyebrow">Sur Instagram, en darija</p>
      <h2 class="h2 mt-1 reveal" id="h-talk">BINATNA <em>Talk</em></h2>
      <p class="lede mt-2">«&nbsp;Binatna&nbsp;», c’est «&nbsp;entre nous&nbsp;». Dans ces courtes vidéos, elle parle d’organisation, de priorités et de soin de soi.</p>
      <ul class="press-list mt-3">
        ${[...talks, lesson]
          .map(
            (p) => `<li class="press-item" style="grid-template-columns:1fr">
          <p class="press-item__meta"><time datetime="${p.date}">${p.dateLabel}</time></p>
          <p class="press-item__title">${p.summary}</p>
          ${ext(p.url, p.kind === 'reel' ? 'Voir la vidéo' : 'Voir la publication', 'link--arrow press-item__cta')}
        </li>`
          )
          .join('')}
      </ul>
    </div>
    <div class="talk__tiles">
      ${talks.map((p) => igTile(p, { sizes: '(min-width: 900px) 20vw, 45vw' })).join('')}
    </div>
  </div>
</section>

<section class="section section--tight" aria-labelledby="h-rdv">
  <div class="wrap cause__grid">
    <div>
      <h2 class="h3" id="h-rdv">Être accompagné</h2>
      <p class="mt-1 prose">Pour une première séance au Centre Al Anouar, écrivez-lui en quelques mots ce qui vous amène.</p>
    </div>
    <div style="align-self:end"><a class="btn btn--red" href="/contact">Prendre contact</a></div>
  </div>
</section>

${continueTo(t, { href: '/mon-livre', label: 'Mon livre', text: '« Le Rein du cœur », l’histoire vraie d’un don d’organe.' })}
`;
  },
};
