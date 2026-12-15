import { ext, continueTo } from '../../layout.mjs';
import { sources } from '../../data.mjs';

export default {
  path: '/engagements',
  nav: 'engagements',
  title: 'Engagements — Hasnaa Idrissi Kabbaj et le don d’organes au Maroc',
  description:
    'Par son livre et des rencontres publiques, Hasnaa Idrissi Kabbaj contribue à faire connaître le don d’organes au Maroc. Repères, questions fréquentes et sources officielles.',

  body: (t) => `
<section class="opening opening--quiet" aria-labelledby="page-title">
  <div class="wrap">
    <p class="eyebrow">Engagements</p>
    <h1 class="display" id="page-title">Parler du don d’organes, <em>simplement</em></h1>
    <p class="lede">Depuis la publication du <cite>Rein du cœur</cite>, le don d’organes tient une place centrale dans ses prises de parole publiques.</p>
  </div>
</section>

<section class="section bg-cream" aria-labelledby="h-story">
  <div class="wrap cause__grid">
    <div class="prose">
      <h2 class="h2 reveal" id="h-story">Une histoire personnelle, <em>une question collective</em></h2>
      <p class="mt-2">Avec <cite>Le Rein du cœur</cite>, Hasnaa Idrissi Kabbaj a raconté une histoire vraie de don de rein. Le livre est devenu une porte d’entrée vers un sujet plus large&nbsp;: la place du don d’organes dans la société marocaine.</p>
      <p>Le 31 octobre 2024, la rencontre organisée autour du livre par Le Féminin Pluriel devait réunir trois regards&nbsp;: médical, avec une néphrologue&nbsp;; religieux, avec une docteure en études islamiques&nbsp;; humain, avec le témoignage d’un greffé.</p>
      <p class="mt-2"><a class="link--arrow" href="/mon-livre">Le livre et ses rencontres</a></p>
    </div>
    <aside class="cause__aside" aria-label="Reconnaissance">
      <p class="recognition__year">2022</p>
      <p class="mt-1">Nominée au Trophée Khmissa &amp; Khmiss, dans la catégorie «&nbsp;Action humanitaire et sociale&nbsp;».</p>
      <p class="source">${ext(sources.khmissa, 'Le Matin, 23 mars 2022', 'link')}</p>
    </aside>
  </div>
</section>

<section class="section" aria-labelledby="h-qa">
  <div class="wrap">
    <p class="eyebrow">Repères</p>
    <h2 class="h2 mt-1 reveal" id="h-qa">Le don d’organes au Maroc, <em>en quatre questions</em></h2>
    <p class="prose mt-1 muted">Des informations publiques et leurs sources. Elles ne remplacent ni l’avis d’un médecin, ni les renseignements donnés par les juridictions compétentes.</p>
    <div class="qa mt-3">
      <details open>
        <summary>Le don d’organes est-il autorisé au Maroc&nbsp;?</summary>
        <div><p>Oui. La loi n°&nbsp;16-98 encadre le don, le prélèvement et la transplantation d’organes et de tissus humains. Elle a été promulguée en 1999.</p><p class="source">${ext(sources.loi1698, 'Texte officiel de la loi 16-98 (portail Adala, ministère de la Justice, en arabe)', 'link')}</p></div>
      </details>
      <details>
        <summary>Comment exprimer sa volonté de donner&nbsp;?</summary>
        <div><p>Il faut se présenter au tribunal de première instance de sa ville de résidence, avec sa carte d’identité, remplir le formulaire auprès du responsable du registre du don, puis le signer.</p><p class="source">${ext(sources.lematinGreffe, 'Le Matin, 16 octobre 2023', 'link')}</p></div>
      </details>
      <details>
        <summary>Pourquoi en parler davantage&nbsp;?</summary>
        <div><p>Parce que les besoins d’information restent importants. En 2023, Le Matin titrait&nbsp;: «&nbsp;Transplantation d’organes&nbsp;: il y a un besoin accru d’information&nbsp;». L’annonce de la rencontre de 2024 rappelait que le don «&nbsp;ne fait pas partie de notre culture&nbsp;».</p><p class="source">${ext(sources.lematinGreffe, 'Le Matin', 'link')} · ${ext(sources.lodj, 'L’ODJ Média', 'link')}</p></div>
      </details>
      <details>
        <summary>Existe-t-il une journée dédiée&nbsp;?</summary>
        <div><p>La Journée mondiale du don d’organes et de la greffe est célébrée chaque année le 17&nbsp;octobre.</p></div>
      </details>
    </div>
  </div>
</section>

<section class="section bg-blush section--tight" aria-labelledby="h-act">
  <div class="wrap cause__grid">
    <div>
      <h2 class="h3" id="h-act">Organiser une rencontre sur le sujet</h2>
      <p class="mt-1 prose">Écoles, associations, entreprises, médias&nbsp;: pour inviter Hasnaa à parler du livre et du don d’organes, écrivez-lui en précisant le public, le lieu et la date envisagés.</p>
    </div>
    <div style="align-self:end"><a class="btn btn--red" href="/contact">Proposer une rencontre</a></div>
  </div>
</section>

${continueTo(t, { href: '/medias', label: 'Médias', text: 'Interviews, podcast, portraits et vidéos.' })}
`,
};
