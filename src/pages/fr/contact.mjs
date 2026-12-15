import { ext, nextChapter } from '../../layout.mjs';
import { sources } from '../../data.mjs';

// Le formulaire n'est publié que si un service de réception est configuré
// (site.config.mjs > formEndpoint). Dans l'aperçu de travail, une maquette
// non fonctionnelle est affichée et signalée comme telle.
function form(endpoint, mock) {
  return `<form class="contact-form${mock ? ' contact-form--mock' : ''}" ${mock ? 'aria-describedby="mock-note"' : `action="${endpoint}" method="POST" data-form`} novalidate>
  ${mock ? '<p class="mock-note" id="mock-note"><strong>Maquette de travail.</strong> Ce formulaire n’est relié à aucun service d’envoi et n’apparaît pas sur le site public tant qu’un service n’est pas configuré.</p>' : ''}
  <div class="field">
    <label for="f-nom">Nom et prénom</label>
    <input id="f-nom" name="nom" type="text" autocomplete="name" required ${mock ? 'disabled' : ''}>
  </div>
  <div class="field">
    <label for="f-mail">Adresse e-mail</label>
    <input id="f-mail" name="email" type="email" autocomplete="email" required ${mock ? 'disabled' : ''}>
  </div>
  <div class="field">
    <label for="f-org">Média, structure ou entreprise <span class="field__opt">(facultatif)</span></label>
    <input id="f-org" name="organisation" type="text" autocomplete="organization" ${mock ? 'disabled' : ''}>
  </div>
  <fieldset class="field field--choices">
    <legend>Objet de la demande</legend>
    ${['Interview ou média', 'Rencontre autour du livre', 'Invitation ou conférence', 'Collaboration', 'Autre demande']
      .map((o, i) => `<label class="choice"><input type="radio" name="objet" value="${o}" ${i === 0 ? 'checked' : ''} ${mock ? 'disabled' : ''}><span>${o}</span></label>`)
      .join('')}
  </fieldset>
  <div class="field">
    <label for="f-msg">Votre message</label>
    <textarea id="f-msg" name="message" rows="6" required ${mock ? 'disabled' : ''}></textarea>
  </div>
  <p class="field__help">Les informations transmises servent uniquement à répondre à votre demande.</p>
  <button class="btn btn--ink" type="submit" ${mock ? 'disabled aria-disabled="true"' : ''}>Envoyer la demande</button>
  <p class="form-status" role="status" aria-live="polite"></p>
</form>`;
}

export default {
  path: '/contact',
  nav: 'contact',
  header: 'light',
  title: 'Contact — Hasnaa Idrissi Kabbaj : interviews, rencontres, collaborations',
  description:
    'Contacter Hasnaa Idrissi Kabbaj pour une interview, une rencontre autour du livre « Le Rein du cœur », une invitation ou une collaboration.',

  body: (t, { config, preview }) => {
    const live = Boolean(config.formEndpoint);
    const ig = config.socials.find((s) => s.id === 'instagram');
    return `
<section class="page-open page-open--plain" aria-labelledby="page-title">
  <div class="wrap grid12">
    <div class="page-open__text page-open__text--wide">
      <p class="chapter-num"><span class="sign" aria-hidden="true"></span>Chapitre 07</p>
      <h1 class="page-title" id="page-title">Écrivons la suite</h1>
      <p class="page-lede">Une interview, une rencontre autour du livre, une invitation ou un projet commun&nbsp;? Voici comment joindre Hasnaa.</p>
    </div>
  </div>
</section>

<section class="section section--tight" aria-labelledby="h-why">
  <div class="wrap grid12 contact-grid">
    <div class="contact-reasons">
      <h2 class="h3" id="h-why">Les demandes bienvenues</h2>
      <ul class="reasons">
        <li><span class="reasons__k">Médias</span>Interviews, podcasts, reportages, portraits.</li>
        <li><span class="reasons__k">Le livre</span>Exemplaires, dédicaces, rencontres-lectures.</li>
        <li><span class="reasons__k">Prises de parole</span>Conférences, tables rondes, événements.</li>
        <li><span class="reasons__k">Collaborations</span>Projets communs, partenariats, initiatives solidaires.</li>
      </ul>
    </div>

    <div class="contact-channel">
      ${live
        ? form(config.formEndpoint, false)
        : `<div class="channel-card">
        <p class="kicker">Canal officiel</p>
        <h2 class="h2">Message direct sur Instagram</h2>
        <p>Le moyen le plus sûr de joindre Hasnaa est de lui écrire sur son compte Instagram officiel, ${ig.handle}. Précisez l’objet de votre demande, votre média ou votre structure, et les dates envisagées.</p>
        ${ext(ig.url, `Écrire sur Instagram`, 'btn btn--ink')}
        ${config.contactEmail ? `<p>Ou par e-mail&nbsp;: <a class="link" href="mailto:${config.contactEmail}">${config.contactEmail}</a></p>` : ''}
      </div>
      ${preview ? form(null, true) : ''}`}
    </div>
  </div>
</section>

<section class="section section--sand section--tight" aria-labelledby="h-pro">
  <div class="wrap grid12">
    <div class="contact-pro">
      <h2 class="h3" id="h-pro">Mobilier et aménagement</h2>
      <p>Pour un projet d’ameublement ou d’aménagement de bureaux, les équipes de Mobilia Office répondent directement.</p>
      ${ext(sources.mobiliaOffice, 'Mobilia Office', 'link')}
    </div>
  </div>
</section>

${nextChapter(t, { href: '/mon-histoire', num: '01', label: 'Mon histoire', text: 'Revenir au début du parcours.' })}
`;
  },
};
