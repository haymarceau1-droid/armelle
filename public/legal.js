// Legal pages and FAQ, localised. Edit the contact address before launch.
import { lang, apply, switcher } from './i18n.js';
const CONTACT = 'hello@aurelle.co';
const L = {
  en: {
    privacy: ['Privacy', `<p>Aurelle does not ask for an account or an email. Your quiz answers stay in your browser (local storage) and are never sent to our servers.</p>
      <h2>Payments</h2><p>Payments are handled by Stripe. We never see or store your card details. We keep only the confirmation that a payment was made, so that your result stays unlocked.</p>
      <h2>Advertising cookies</h2><p>If you accept, we load the Meta and TikTok pixels to measure our ad campaigns (for example, that a visit led to a completed quiz or a purchase). If you decline, nothing is loaded. You can change your choice by clearing this site's data in your browser.</p>
      <h2>Your rights</h2><p>We do not sell personal data. US residents can opt out of any sharing for advertising by declining cookies. EU and UK residents can ask for access or deletion at <a class="ul" href="mailto:${CONTACT}">${CONTACT}</a>.</p>`],
    terms: ['Terms', `<p>Aurelle quizzes are for entertainment and self-reflection. They are not a psychological, medical or professional assessment.</p>
      <h2>Price</h2><p>Taking a quiz is free. Unlocking the full result and the shareable card is a one-time payment of $3.99 per quiz, with no subscription. Digital content is delivered immediately after payment.</p>
      <h2>Refunds</h2><p>If something went wrong with your purchase, write to <a class="ul" href="mailto:${CONTACT}">${CONTACT}</a> within 14 days and we will make it right. A refunded purchase locks the result again.</p>
      <h2>Content</h2><p>All texts, images and cards are the property of Aurelle. You are welcome to share your own result card.</p>`],
    faq: ['FAQ', null],
  },
  fr: {
    privacy: ['Confidentialité', `<p>Aurelle ne demande ni compte ni e-mail. Tes réponses restent dans ton navigateur (stockage local) et ne sont jamais envoyées à nos serveurs.</p>
      <h2>Paiements</h2><p>Les paiements sont gérés par Stripe. Nous ne voyons ni ne conservons jamais tes données de carte. Nous gardons seulement la confirmation du paiement, pour que ton résultat reste débloqué.</p>
      <h2>Cookies publicitaires</h2><p>Si tu acceptes, nous chargeons les pixels Meta et TikTok pour mesurer nos campagnes (par exemple, qu'une visite a mené à un quiz terminé ou à un achat). Si tu refuses, rien n'est chargé. Tu peux changer d'avis en effaçant les données de ce site dans ton navigateur.</p>
      <h2>Tes droits</h2><p>Nous ne vendons aucune donnée personnelle. Tu peux demander l'accès à tes données ou leur suppression à <a class="ul" href="mailto:${CONTACT}">${CONTACT}</a>.</p>`],
    terms: ['Conditions', `<p>Les quiz Aurelle sont faits pour le divertissement et l'introspection. Ce ne sont pas des évaluations psychologiques, médicales ou professionnelles.</p>
      <h2>Prix</h2><p>Faire un quiz est gratuit. Débloquer le résultat complet et la carte à partager coûte 3,99 $ par quiz, en paiement unique, sans abonnement. Le contenu numérique est fourni immédiatement après le paiement.</p>
      <h2>Remboursements</h2><p>Si quelque chose s'est mal passé avec ton achat, écris à <a class="ul" href="mailto:${CONTACT}">${CONTACT}</a> sous 14 jours et nous arrangerons ça. Un achat remboursé verrouille de nouveau le résultat.</p>
      <h2>Contenus</h2><p>Les textes, images et cartes appartiennent à Aurelle. Tu peux bien sûr partager ta propre carte de résultat.</p>`],
    faq: ['FAQ', null],
  },
  es: {
    privacy: ['Privacidad', `<p>Aurelle no pide cuenta ni correo. Tus respuestas se quedan en tu navegador (almacenamiento local) y nunca se envían a nuestros servidores.</p>
      <h2>Pagos</h2><p>Los pagos los gestiona Stripe. Nunca vemos ni guardamos los datos de tu tarjeta. Solo conservamos la confirmación del pago, para que tu resultado siga desbloqueado.</p>
      <h2>Cookies publicitarias</h2><p>Si aceptas, cargamos los píxeles de Meta y TikTok para medir nuestras campañas (por ejemplo, que una visita terminó en un test completado o en una compra). Si rechazas, no se carga nada. Puedes cambiar de opinión borrando los datos de este sitio en tu navegador.</p>
      <h2>Tus derechos</h2><p>No vendemos datos personales. Los residentes en EE. UU. pueden excluirse de cualquier uso publicitario rechazando las cookies. Puedes pedir acceso o eliminación en <a class="ul" href="mailto:${CONTACT}">${CONTACT}</a>.</p>`],
    terms: ['Términos', `<p>Los tests de Aurelle son para entretenimiento y autorreflexión. No son evaluaciones psicológicas, médicas ni profesionales.</p>
      <h2>Precio</h2><p>Hacer un test es gratis. Desbloquear el resultado completo y la carta para compartir cuesta 3,99 $ por test, en un pago único, sin suscripción. El contenido digital se entrega inmediatamente después del pago.</p>
      <h2>Reembolsos</h2><p>Si algo salió mal con tu compra, escribe a <a class="ul" href="mailto:${CONTACT}">${CONTACT}</a> en un plazo de 14 días y lo arreglaremos. Una compra reembolsada vuelve a bloquear el resultado.</p>
      <h2>Contenido</h2><p>Todos los textos, imágenes y cartas son propiedad de Aurelle. Puedes compartir tu propia carta de resultado.</p>`],
    faq: ['FAQ', null],
  },
};
const page = document.body.dataset.page, [title, html] = (L[lang] || L.en)[page];
document.title = `${title} — Aurelle`;
document.getElementById('lt').textContent = title;
document.getElementById('le').textContent = `(${page})`;
if (html) document.getElementById('lb').innerHTML = html;
else { const { t } = await import('./i18n.js'); document.getElementById('lb').innerHTML = t('faq.items').map(([q, a]) => `<h2>${q}</h2><p>${a}</p>`).join(''); }
apply(); switcher(document.getElementById('langs'));
