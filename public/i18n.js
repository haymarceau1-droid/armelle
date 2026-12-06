// Languages: en (default), fr, es. Picked from ?lang=, then saved choice, then the browser language.
export const LANGS = ['en', 'fr', 'es'];
const pick = () => {
  const q = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(q)) { try { localStorage.setItem('aurelle:lang', q); } catch {} return q; }
  try { const s = localStorage.getItem('aurelle:lang'); if (LANGS.includes(s)) return s; } catch {}
  const n = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return LANGS.includes(n) ? n : 'en';
};
export const lang = pick();
document.documentElement.lang = lang;

const S = {
  en: {
    'nav.quizzes': '(quizzes)', 'nav.archetypes': '(archetypes)', 'nav.faq': '(faq)', 'nav.privacy': '(privacy)', 'nav.terms': '(terms)',
    'hero.eyebrow': '(the feminine archetype test)', 'hero.t1': 'Which archetype', 'hero.t2': 'lives in you?',
    'hero.m1': '(40 questions)<br>about ten minutes,<br>one at a time', 'hero.m2': '(your archetype card)<br>made to be kept,<br>made to be shared',
    'cta.start': 'Start the quiz', 'hero.noads': 'no ads, no account',
    'marquee': ['Forty questions', '<i>one at a time</i>', 'No ads', '<i>no account</i>', 'Thirty quizzes', '<i>one portrait</i>', 'Made to be shared'],
    'about.eyebrow': '(about aurelle)', 'about.1': 'Most personality quizzes are noise: pop-ups, ads, forty open tabs.', 'about.2': 'Aurelle is the opposite. Forty questions, one at a time.',
    'about.3': 'At the end, an archetype that finally puts words on who you are.', 'about.4': 'And a card so beautiful you will want to keep it, and share it.', 'about.hand': 'know thyself',
    'first.eyebrow': '(where to begin)', 'first.t1': 'Three good', 'first.t2': 'first quizzes', 'first.all': '(see all thirty) →', 'first.start': '(start here)', 'first.love': '(love)', 'first.life': '(lifestyle)',
    'first.m1': '(identity · 40 questions)', 'first.m2': '(love · 40 questions)', 'first.m3': '(lifestyle · 40 questions)',
    'arch.eyebrow': '(the eight archetypes)', 'arch.t1': 'Eight ways of being', 'arch.t2': 'a woman',
    'arch.names': ['The Muse', 'The Queen', 'The Dreamer', 'The Enchantress', 'The Sage', 'The Wild One', 'The Lover', 'The Mystic'],
    'arch.lines': ['She notices what others walk past.', 'She holds a room without raising her voice.', 'She lives one step ahead of the present.', 'Magnetic, without ever trying.', 'She listens first and speaks last.', 'The open road, the unplanned yes.', 'She feels everything, fully.', 'Silence does not scare her. It speaks to her.'],
    'col.eyebrow': '(the collection)', 'col.t1': 'Thirty quizzes', 'col.t2': 'pick yours', 'col.meta': '(40 questions each · about ten minutes · no ads, no account)',
    'col.all': '(all thirty)', 'col.count': n => `(${n} quizzes)`, 'col.done': 'done',
    'rit.eyebrow': '(how it works)', 'rit.title': 'The ritual', 'rit.1t': 'Answer', 'rit.1': 'Forty questions, one at a time. No right answers, only yours.',
    'rit.2t': 'Discover', 'rit.2': 'A first glimpse of your archetype, with no email asked.', 'rit.3t': 'Share', 'rit.3': 'Your archetype card, made to keep and to share with the women who will understand.',
    'rit.close': 'No ads. No sign-up. No subscription.<br>Just you, and about ten minutes.',
    'foot.love': 'with love,', 'foot.legal': 'For entertainment and self-reflection. Not a psychological assessment. © 2026',
    // quiz
    'q.back': '← (back)', 'q.notfound': '(not found)', 'q.soon': 'This quiz is coming soon.', 'q.backcol': 'Back to the collection',
    'q.f1': 'questions, one at a time', 'q.f2': 'minutes, roughly', 'q.f3': 'emails, sign-ups or ads', 'q.ready': 'I’m ready', 'q.continue': 'Continue',
    'q.stopped': n => `(you stopped at ${n}/40)`, 'q.over': 'start over', 'q.tip': '(tip: answer with the number keys)',
    'q.label': n => `(question ${n})`, 'q.notme': '(not me)', 'q.some': '(so me)',
    'q.scale': ['Not me at all', 'Not really me', 'Somewhere in between', 'Quite me', 'So me'],
    'q.left': n => n === 0 ? '(last question)' : n === 1 ? '(one more question)' : n === 2 ? '(two more questions)' : `(${n} questions left)`,
    'q.ms': { 10: '(a quarter of the way)', 20: '(halfway there)', 30: '(ten more, the best part)', 39: '(last one)' },
    'q.read': ['Reading your answers…', 'Weighing every choice…', 'Finding your pattern…', 'Writing your portrait…'], 'q.readsub': '(forty answers, one portrait)',
    'r.label': '(your result)', 'r.secret': 'Secret', 'r.blurfull': 'Your full portrait is written and waiting: strengths, shadow side, how you love, how you work, and the card made for you to keep and share.',
    'r.unlock': '(unlock your full result)', 'r.once': '(one-time · no subscription)', 'r.pay': 'Unlock with Apple Pay', 'r.opening': 'Opening…', 'r.na': '(payment is not available yet)',
    'r.retake': '(retake the quiz)', 'r.score': n => `(score ${n}%)`, 'r.card': '(your card)', 'r.save': 'Save', 'r.share': 'Share', 'r.copy': 'Copy link',
    'r.note': '(for entertainment and self-reflection, not a psychological assessment)', 'r.another': '(take another quiz)',
    't.saved': '(card saved)', 't.copied': '(link copied)', 't.fail': '(copy failed)',
    'card.im': "I'M", 'card.find': 'find yours · aurelle.co', 'share.text': 'find yours · aurelle.co',
    'scale.aria': 'From not me to so me',
  },
  fr: {
    'nav.quizzes': '(quiz)', 'nav.archetypes': '(archétypes)', 'nav.faq': '(faq)', 'nav.privacy': '(confidentialité)', 'nav.terms': '(conditions)',
    'hero.eyebrow': '(le test de l’archétype féminin)', 'hero.t1': 'Quel archétype', 'hero.t2': 'vit en toi ?',
    'hero.m1': '(40 questions)<br>environ dix minutes,<br>une à la fois', 'hero.m2': '(ta carte d’archétype)<br>faite pour être gardée,<br>faite pour être partagée',
    'cta.start': 'Commencer le quiz', 'hero.noads': 'sans pub, sans compte',
    'marquee': ['Quarante questions', '<i>une à la fois</i>', 'Sans pub', '<i>sans compte</i>', 'Trente quiz', '<i>un portrait</i>', 'Fait pour être partagé'],
    'about.eyebrow': '(à propos d’aurelle)', 'about.1': 'La plupart des quiz de personnalité sont du bruit : pop-ups, pubs, quarante onglets ouverts.', 'about.2': 'Aurelle, c’est l’inverse. Quarante questions, une à la fois.',
    'about.3': 'À la fin, un archétype qui met enfin des mots sur qui tu es.', 'about.4': 'Et une carte si belle que tu voudras la garder, et la partager.', 'about.hand': 'connais-toi',
    'first.eyebrow': '(par où commencer)', 'first.t1': 'Trois bons', 'first.t2': 'premiers quiz', 'first.all': '(voir les trente) →', 'first.start': '(commence ici)', 'first.love': '(amour)', 'first.life': '(art de vivre)',
    'first.m1': '(identité · 40 questions)', 'first.m2': '(amour · 40 questions)', 'first.m3': '(art de vivre · 40 questions)',
    'arch.eyebrow': '(les huit archétypes)', 'arch.t1': 'Huit façons d’être', 'arch.t2': 'une femme',
    'arch.names': ['La Muse', 'La Reine', 'La Rêveuse', 'L’Enchanteresse', 'La Sage', 'La Sauvage', 'L’Amoureuse', 'La Mystique'],
    'arch.lines': ['Elle remarque ce que les autres ne voient pas.', 'Elle tient une pièce sans jamais hausser la voix.', 'Elle vit un pas en avance sur le présent.', 'Magnétique, sans jamais forcer.', 'Elle écoute d’abord, parle en dernier.', 'La route ouverte, le oui imprévu.', 'Elle ressent tout, pleinement.', 'Le silence ne lui fait pas peur. Il lui parle.'],
    'col.eyebrow': '(la collection)', 'col.t1': 'Trente quiz', 'col.t2': 'choisis le tien', 'col.meta': '(40 questions chacun · environ dix minutes · sans pub, sans compte)',
    'col.all': '(les trente)', 'col.count': n => `(${n} quiz)`, 'col.done': 'fait',
    'rit.eyebrow': '(comment ça marche)', 'rit.title': 'Le rituel', 'rit.1t': 'Répondre', 'rit.1': 'Quarante questions, une à la fois. Pas de bonne réponse, seulement la tienne.',
    'rit.2t': 'Découvrir', 'rit.2': 'Un premier aperçu de ton archétype, sans qu’on te demande d’e-mail.', 'rit.3t': 'Partager', 'rit.3': 'Ta carte d’archétype, faite pour être gardée et partagée avec celles qui comprendront.',
    'rit.close': 'Sans pub. Sans inscription. Sans abonnement.<br>Juste toi, et une dizaine de minutes.',
    'foot.love': 'avec amour,', 'foot.legal': 'Pour le divertissement et l’introspection. Ce n’est pas une évaluation psychologique. © 2026',
    'q.back': '← (retour)', 'q.notfound': '(introuvable)', 'q.soon': 'Ce quiz arrive bientôt.', 'q.backcol': 'Retour à la collection',
    'q.f1': 'questions, une à la fois', 'q.f2': 'minutes, environ', 'q.f3': 'e-mail, inscription ou pub', 'q.ready': 'Je suis prête', 'q.continue': 'Reprendre',
    'q.stopped': n => `(tu t’es arrêtée à ${n}/40)`, 'q.over': 'recommencer', 'q.tip': '(astuce : réponds avec les touches chiffrées)',
    'q.label': n => `(question ${n})`, 'q.notme': '(pas moi)', 'q.some': '(tellement moi)',
    'q.scale': ['Pas du tout moi', 'Pas vraiment moi', 'Entre les deux', 'Assez moi', 'Tellement moi'],
    'q.left': n => n === 0 ? '(dernière question)' : n === 1 ? '(encore une question)' : n === 2 ? '(encore deux questions)' : `(${n} questions restantes)`,
    'q.ms': { 10: '(un quart du chemin)', 20: '(à mi-chemin)', 30: '(plus que dix, les meilleures)', 39: '(la dernière)' },
    'q.read': ['Lecture de tes réponses…', 'On pèse chaque choix…', 'On trouve ton motif…', 'On écrit ton portrait…'], 'q.readsub': '(quarante réponses, un portrait)',
    'r.label': '(ton résultat)', 'r.secret': 'Secrète', 'r.blurfull': 'Ton portrait complet est écrit et t’attend : tes forces, ta part d’ombre, ta façon d’aimer, de travailler, et la carte faite pour toi, à garder et à partager.',
    'r.unlock': '(débloque ton résultat complet)', 'r.once': '(paiement unique · sans abonnement)', 'r.pay': 'Débloquer avec Apple Pay', 'r.opening': 'Ouverture…', 'r.na': '(le paiement n’est pas encore disponible)',
    'r.retake': '(refaire le quiz)', 'r.score': n => `(score ${n} %)`, 'r.card': '(ta carte)', 'r.save': 'Enregistrer', 'r.share': 'Partager', 'r.copy': 'Copier le lien',
    'r.note': '(pour le divertissement et l’introspection, pas une évaluation psychologique)', 'r.another': '(faire un autre quiz)',
    't.saved': '(carte enregistrée)', 't.copied': '(lien copié)', 't.fail': '(échec de la copie)',
    'card.im': 'JE SUIS', 'card.find': 'trouve le tien · aurelle.co', 'share.text': 'trouve le tien · aurelle.co',
    'scale.aria': 'De pas moi à tellement moi',
  },
  es: {
    'nav.quizzes': '(tests)', 'nav.archetypes': '(arquetipos)', 'nav.faq': '(faq)', 'nav.privacy': '(privacidad)', 'nav.terms': '(términos)',
    'hero.eyebrow': '(el test del arquetipo femenino)', 'hero.t1': '¿Qué arquetipo', 'hero.t2': 'vive en ti?',
    'hero.m1': '(40 preguntas)<br>unos diez minutos,<br>una a la vez', 'hero.m2': '(tu carta de arquetipo)<br>hecha para guardarla,<br>hecha para compartirla',
    'cta.start': 'Empezar el test', 'hero.noads': 'sin anuncios, sin cuenta',
    'marquee': ['Cuarenta preguntas', '<i>una a la vez</i>', 'Sin anuncios', '<i>sin cuenta</i>', 'Treinta tests', '<i>un retrato</i>', 'Hecho para compartir'],
    'about.eyebrow': '(sobre aurelle)', 'about.1': 'La mayoría de los tests de personalidad son ruido: pop-ups, anuncios, cuarenta pestañas abiertas.', 'about.2': 'Aurelle es lo contrario. Cuarenta preguntas, una a la vez.',
    'about.3': 'Al final, un arquetipo que por fin pone palabras a quien eres.', 'about.4': 'Y una carta tan bonita que querrás guardarla, y compartirla.', 'about.hand': 'conócete',
    'first.eyebrow': '(por dónde empezar)', 'first.t1': 'Tres buenos', 'first.t2': 'primeros tests', 'first.all': '(ver los treinta) →', 'first.start': '(empieza aquí)', 'first.love': '(amor)', 'first.life': '(estilo de vida)',
    'first.m1': '(identidad · 40 preguntas)', 'first.m2': '(amor · 40 preguntas)', 'first.m3': '(estilo de vida · 40 preguntas)',
    'arch.eyebrow': '(los ocho arquetipos)', 'arch.t1': 'Ocho maneras de ser', 'arch.t2': 'mujer',
    'arch.names': ['La Musa', 'La Reina', 'La Soñadora', 'La Hechicera', 'La Sabia', 'La Salvaje', 'La Amante', 'La Mística'],
    'arch.lines': ['Ella nota lo que los demás pasan por alto.', 'Llena una sala sin alzar la voz.', 'Vive un paso por delante del presente.', 'Magnética, sin intentarlo.', 'Escucha primero y habla al final.', 'La carretera abierta, el sí imprevisto.', 'Lo siente todo, plenamente.', 'El silencio no la asusta. Le habla.'],
    'col.eyebrow': '(la colección)', 'col.t1': 'Treinta tests', 'col.t2': 'elige el tuyo', 'col.meta': '(40 preguntas cada uno · unos diez minutos · sin anuncios, sin cuenta)',
    'col.all': '(los treinta)', 'col.count': n => `(${n} tests)`, 'col.done': 'hecho',
    'rit.eyebrow': '(cómo funciona)', 'rit.title': 'El ritual', 'rit.1t': 'Responder', 'rit.1': 'Cuarenta preguntas, una a la vez. No hay respuestas correctas, solo las tuyas.',
    'rit.2t': 'Descubrir', 'rit.2': 'Un primer vistazo a tu arquetipo, sin pedirte un correo.', 'rit.3t': 'Compartir', 'rit.3': 'Tu carta de arquetipo, hecha para guardarla y compartirla con las mujeres que la entenderán.',
    'rit.close': 'Sin anuncios. Sin registro. Sin suscripción.<br>Solo tú, y unos diez minutos.',
    'foot.love': 'con amor,', 'foot.legal': 'Para entretenimiento y autorreflexión. No es una evaluación psicológica. © 2026',
    'q.back': '← (atrás)', 'q.notfound': '(no encontrado)', 'q.soon': 'Este test llegará pronto.', 'q.backcol': 'Volver a la colección',
    'q.f1': 'preguntas, una a la vez', 'q.f2': 'minutos, más o menos', 'q.f3': 'correos, registros o anuncios', 'q.ready': 'Estoy lista', 'q.continue': 'Continuar',
    'q.stopped': n => `(te quedaste en ${n}/40)`, 'q.over': 'empezar de nuevo', 'q.tip': '(consejo: responde con las teclas numéricas)',
    'q.label': n => `(pregunta ${n})`, 'q.notme': '(nada yo)', 'q.some': '(muy yo)',
    'q.scale': ['Nada yo', 'Poco yo', 'Ni sí ni no', 'Bastante yo', 'Muy yo'],
    'q.left': n => n === 0 ? '(última pregunta)' : n === 1 ? '(una pregunta más)' : n === 2 ? '(dos preguntas más)' : `(quedan ${n} preguntas)`,
    'q.ms': { 10: '(un cuarto del camino)', 20: '(a mitad de camino)', 30: '(diez más, las mejores)', 39: '(la última)' },
    'q.read': ['Leyendo tus respuestas…', 'Pesando cada elección…', 'Encontrando tu patrón…', 'Escribiendo tu retrato…'], 'q.readsub': '(cuarenta respuestas, un retrato)',
    'r.label': '(tu resultado)', 'r.secret': 'Secreta', 'r.blurfull': 'Tu retrato completo está escrito y te espera: tus fortalezas, tu lado oscuro, cómo amas, cómo trabajas, y la carta hecha para que la guardes y la compartas.',
    'r.unlock': '(desbloquea tu resultado completo)', 'r.once': '(pago único · sin suscripción)', 'r.pay': 'Desbloquear con Apple Pay', 'r.opening': 'Abriendo…', 'r.na': '(el pago aún no está disponible)',
    'r.retake': '(repetir el test)', 'r.score': n => `(puntuación ${n} %)`, 'r.card': '(tu carta)', 'r.save': 'Guardar', 'r.share': 'Compartir', 'r.copy': 'Copiar enlace',
    'r.note': '(para entretenimiento y autorreflexión, no es una evaluación psicológica)', 'r.another': '(hacer otro test)',
    't.saved': '(carta guardada)', 't.copied': '(enlace copiado)', 't.fail': '(no se pudo copiar)',
    'card.im': 'SOY', 'card.find': 'encuentra el tuyo · aurelle.co', 'share.text': 'encuentra el tuyo · aurelle.co',
    'scale.aria': 'De nada yo a muy yo',
  },
};
export const t = (k, ...a) => { const v = S[lang][k] ?? S.en[k]; return typeof v === 'function' ? v(...a) : v; };

// number words for "(question twenty-seven)"
const NW = {
  en: n => { const a = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'], b = ['','','twenty','thirty','forty']; return n < 20 ? a[n] : b[n / 10 | 0] + (n % 10 ? '-' + a[n % 10] : ''); },
  fr: n => { const a = ['zéro','une','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'], b = ['','','vingt','trente','quarante']; if (n < 20) return a[n]; const u = n % 10; return b[n / 10 | 0] + (u === 0 ? '' : u === 1 ? ' et une' : '-' + a[u]); },
  es: n => { const a = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve'], tw = ['veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'], b = ['','','','treinta','cuarenta']; if (n < 20) return a[n]; if (n < 30) return tw[n - 20]; const u = n % 10; return b[n / 10 | 0] + (u ? ' y ' + a[u] : ''); },
};
export const words = n => NW[lang](n);

// apply [data-i18n] (text) and [data-i18n-html] (markup) on the page
export function apply(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
}

// header switcher: (en) fr es
export function switcher(el) {
  if (!el) return;
  el.innerHTML = LANGS.map(l => `<button type="button" data-l="${l}" aria-pressed="${l === lang}" aria-label="${{ en: 'English', fr: 'Français', es: 'Español' }[l]}">${l === lang ? `(${l})` : l}</button>`).join('');
  el.addEventListener('click', e => {
    const b = e.target.closest('button[data-l]'); if (!b || b.dataset.l === lang) return;
    try { localStorage.setItem('aurelle:lang', b.dataset.l); } catch {}
    const u = new URL(location.href); u.searchParams.delete('lang'); location.href = u.href;
  });
}
// localised "data" folder for quizzes
export const dataPath = lang === 'en' ? 'data' : `data/${lang}`;
