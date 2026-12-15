import { ext, nextChapter } from '../../layout.mjs';
import { sources } from '../../data.mjs';

export default {
  path: '/engagements',
  nav: 'engagements',
  header: 'light',
  title: 'Engagements — Hasnaa Idrissi Kabbaj et le don d’organes',
  description:
    'Hasnaa Idrissi Kabbaj contribue à faire connaître le don d’organes au Maroc, par son livre et des rencontres publiques. Repères et ressources fiables.',

  body: (t) => `
<section class="page-open page-open--plain" aria-labelledby="page-title">
  <div class="wrap grid12">
    <div class="page-open__text page-open__text--wide">
      <p class="chapter-num"><span class="sign" aria-hidden="true"></span>Chapitre 04</p>
      <h1 class="page-title" id="page-title">Engagements</h1>
      <p class="page-lede">Depuis la publication du <cite>Rein du cœur</cite>, le don d’organes tient une place centrale dans ses prises de parole.</p>
    </div>
  </div>
</section>

<section class="section cause" aria-labelledby="h-cause">
  <div class="wrap grid12">
    <div class="cause__story">
      <p class="kicker">Le récit</p>
      <h2 class="h2 reveal" id="h-cause">Une histoire personnelle, une question collective</h2>
      <p>Avec <cite>Le Rein du cœur</cite>, Hasnaa Idrissi Kabbaj a raconté une histoire vraie de don de rein. Le livre est devenu une porte d’entrée vers un sujet plus large&nbsp;: la place du don d’organes dans la société marocaine.</p>
      <p>Le 31 octobre 2024, la rencontre organisée autour du livre par Le Féminin Pluriel devait réunir des regards complémentaires&nbsp;: médical, avec une néphrologue&nbsp;; religieux, avec une docteure en études islamiques&nbsp;; humain, avec le témoignage d’un greffé.</p>
      <a class="link" href="/mon-livre">Le livre et ses rencontres</a>
    </div>
    <aside class="cause__recog">
      <p class="kicker">Reconnaissance</p>
      <p class="cause__big">2022</p>
      <p>Nominée au Trophée Khmissa & Khmiss, dans la catégorie «&nbsp;Action humanitaire et sociale&nbsp;».</p>
      <p class="source-line">Source&nbsp;: ${ext(sources.khmissa, 'Le Matin, 23 mars 2022', 'link link--small')}</p>
    </aside>
  </div>
</section>

<section class="section section--sand" aria-labelledby="h-info">
  <div class="wrap grid12">
    <div class="info-block">
      <p class="info-block__label">Information</p>
      <h2 class="h2 reveal" id="h-info">Le don d’organes au Maroc&nbsp;: les repères</h2>
      <p class="info-block__intro">Cette partie rassemble des informations publiques et leurs sources. Elle ne remplace ni l’avis d’un médecin, ni les renseignements donnés par les juridictions compétentes.</p>
      <dl class="facts">
        <div><dt>Le cadre légal</dt><dd>La loi n°&nbsp;16-98 encadre le don, le prélèvement et la transplantation d’organes et de tissus humains. Elle a été promulguée en 1999.</dd></div>
        <div><dt>Exprimer sa volonté</dt><dd>Pour s’inscrire au registre du don, il faut se présenter au tribunal de première instance de sa ville de résidence, avec sa carte d’identité, remplir le formulaire auprès du responsable du registre et le signer.</dd></div>
        <div><dt>Une date</dt><dd>La Journée mondiale du don d’organes et de la greffe est célébrée chaque année le 17&nbsp;octobre.</dd></div>
      </dl>
      <h3 class="h3 info-block__res">Ressources</h3>
      <ul class="resources">
        <li>${ext(sources.loi1698, 'Loi n° 16-98 relative au don, au prélèvement et à la transplantation d’organes — texte officiel (portail Adala, ministère de la Justice, en arabe)', 'link')}</li>
        <li>${ext(sources.lematinGreffe, '« Transplantation d’organes : il y a un besoin accru d’information » — Le Matin, 16 octobre 2023', 'link')}</li>
      </ul>
    </div>
  </div>
</section>

${nextChapter(t, { href: '/medias', num: '05', label: 'Médias et prises de parole', text: 'Interviews, podcast, portraits dans la presse.' })}
`,
};
