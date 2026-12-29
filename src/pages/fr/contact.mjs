import { picture, ext } from '../../layout.mjs';
import { sources } from '../../data.mjs';

// Le formulaire n'est publié que si un service de réception est configuré
// (site.config.mjs > formEndpoint). Dans l'aperçu de travail, une maquette
// non fonctionnelle est affichée et signalée comme telle.
function form(endpoint, mock) {
  const d = mock ? 'disabled' : '';
  return `<form class="contact-form" ${mock ? 'aria-describedby="mock-note"' : `action="${endpoint}" method="POST" data-form`} novalidate>
  ${mock ? '<p class="mock-note" id="mock-note"><strong>Maquette de travail.</strong> Ce formulaire n’est relié à aucun service d’envoi et n’apparaît pas sur le site public tant qu’un service n’est pas configuré.</p>' : '<h2 class="h3">Écrire un message</h2>'}
  <div class="field"><label for="f-nom">Nom et prénom</label><input id="f-nom" name="nom" type="text" autocomplete="name" required ${d}></div>
  <div class="field"><label for="f-mail">Adresse e-mail</label><input id="f-mail" name="email" type="email" autocomplete="email" required ${d}></div>
  <div class="field"><label for="f-org">Média, structure ou entreprise <span class="field__opt">(facultatif)</span></label><input id="f-org" name="organisation" type="text" autocomplete="organization" ${d}></div>
  <fieldset class="field field--choices">
    <legend>Objet de la demande</legend>
    ${['Interview ou média', 'Le livre', 'Conférence ou rencontre', 'Collaboration', 'Autre']
      .map((o, i) => `<label class="choice"><input type="radio" name="objet" value="${o}" ${i === 0 ? 'checked' : ''} ${d}><span>${o}</span></label>`)
      .join('')}
  </fieldset>
  <div class="field"><label for="f-msg">Votre message</label><textarea id="f-msg" name="message" rows="6" required ${d}></textarea></div>
  <p class="small muted">Les informations transmises servent uniquement à répondre à votre demande.</p>
  <button class="btn btn--red" type="submit" ${mock ? 'disabled aria-disabled="true"' : ''}>Envoyer la demande</button>
  <p class="form-status" role="status" aria-live="polite"></p>
</form>`;
}

export default {
  path: '/contact',
  nav: 'contact',
  title: 'Contact — écrire à Hasnaa Idrissi Kabbaj',
  description:
    'Contacter Hasnaa Idrissi Kabbaj pour une interview, une conférence, une rencontre autour du livre « Le Rein du cœur », un accompagnement thérapeutique, un projet d’aménagement ou une action solidaire.',

  body: (t, { config, preview }) => {
    const live = Boolean(config.formEndpoint);
    const ig = config.socials.find((s) => s.id === 'instagram');
    return `
<section class="opening" aria-labelledby="page-title">
  <div class="wrap">
    <p class="eyebrow">Contact</p>
    <h1 class="display" id="page-title">Écrivons <em>la suite</em></h1>
  </div>
</section>

<section class="section section--tight" style="padding-top:0" aria-label="Comment joindre Hasnaa">
  <div class="wrap contact">
    <figure class="contact__photo">
      <div class="arch">
        ${picture({ name: 'seconde-chance', widths: [360, 720], alt: 'Hasnaa Idrissi Kabbaj, lunettes teintées, souriante, en extérieur.', sizes: '(min-width: 900px) 30vw, 80vw', ratio: [720, 589], eager: true })}
      </div>
    </figure>
    <div>
      <h2 class="h3">Les demandes bienvenues</h2>
      <ul class="reasons mt-2">
        <li><strong>Médias</strong><span>Interviews, podcasts, reportages, portraits.</span></li>
        <li><strong>Le livre</strong><span>Exemplaires, dédicaces, rencontres-lectures autour du <cite>Rein du cœur</cite>.</span></li>
        <li><strong>Prises de parole</strong><span>Conférences, tables rondes, rencontres sur l’entrepreneuriat, le leadership ou le don d’organes.</span></li>
        <li><strong>Accompagnement</strong><span>Une séance de thérapie au Centre Al Anouar, à Casablanca.</span></li>
        <li><strong>Aménagement</strong><span>Un projet de décoration ou d’aménagement, pour une maison ou un bureau.</span></li>
        <li><strong>Solidarité</strong><span>Actions humanitaires, soirées caritatives, partenariats associatifs.</span></li>
      </ul>

      <div class="mt-3">
      ${live
        ? form(config.formEndpoint, false)
        : `<div class="channel">
        <p class="eyebrow">Écrire à Hasnaa</p>
        ${config.contactEmail ? `<h2 class="h2">Par e-mail</h2>
        <p><a class="channel__mail" href="mailto:${config.contactEmail}">${config.contactEmail}</a></p>` : ''}
        <ol>
          <li>Présentez-vous, ainsi que votre média ou votre structure.</li>
          <li>Précisez l’objet de votre demande et le format envisagé.</li>
          <li>Indiquez les dates et le lieu, s’il y en a.</li>
        </ol>
        <p class="channel__actions">${config.contactEmail ? `<a class="btn btn--red" href="mailto:${config.contactEmail}">Envoyer un e-mail</a>` : ''} ${ext(ig.url, `Message sur Instagram, ${ig.handle}`, 'btn btn--line')}</p>
      </div>
      ${preview ? form(null, true) : ''}`}
      </div>

      <div class="mt-3">
        <h2 class="h3">Un projet de mobilier ou d’aménagement&nbsp;?</h2>
        <p class="mt-1">Les équipes de Mobilia Office répondent directement.</p>
        <p class="mt-1">${ext(sources.mobiliaOffice, 'Mobilia Office', 'link--arrow')}</p>
      </div>
    </div>
  </div>
</section>
`;
  },
};
