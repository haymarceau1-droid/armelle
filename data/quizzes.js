export const categories = [
  { n: '01', name: 'Identity & Archetypes', quizzes: [
    'What is your feminine archetype?', 'What is your inner goddess archetype?', 'What kind of woman are you?',
    'What is your secret personality?', 'What is your main character energy?', 'Which female movie character energy do you have?',
    'What makes you magnetic?', 'What is your hidden superpower?' ] },
  { n: '02', name: 'Love & Relationships', quizzes: [
    'What is your love personality?', 'What is your romantic energy?', 'What does your attachment style say about you?',
    'What role do you play in your friend group?', 'How emotionally mature are you?' ] },
  { n: '03', name: 'Mind & Personality', quizzes: [
    'What is your true psychological profile?', 'What is your biggest contradiction?', 'What is your emotional profile?',
    'What is your emotional strength?', 'How emotionally intelligent are you?', 'Which type of intelligence leads in you?',
    'How strong is your logical reasoning?', 'How good is your general knowledge?', 'Would you make a good detective?' ] },
  { n: '04', name: 'Lifestyle & Future', quizzes: [
    'What is your dream life aesthetic?', 'What is your personal style archetype?', 'Which city matches your personality?',
    'Who is your future self?', 'What will your life look like in 10 years?', 'What kind of entrepreneur would you be?' ] },
  { n: '05', name: 'Just for fun', quizzes: [
    'What role would you play in a zombie apocalypse?', 'Who would you be in a medieval kingdom?' ] },
];
let i = 0;
export const quizzes = categories.flatMap(c => c.quizzes.map(title => {
  i++; const id = String(i).padStart(2, '0');
  return { id, title, category: c.name, ready: id === '01' };
}));
export const archetypes = [
  { key: 'muse', name: 'The Muse', line: 'You notice what others walk past: the light on a wall, a pause in a sentence. People leave a conversation with you a little more inspired than they arrived.' },
  { key: 'queen', name: 'The Queen', line: 'You hold a room without raising your voice. Standards are not a burden for you, they are a form of care.' },
  { key: 'dreamer', name: 'The Dreamer', line: 'You live one step ahead of the present, building whole worlds from a song or a street at dusk.' },
  { key: 'enchantress', name: 'The Enchantress', line: 'You are magnetic without trying. People remember how you made them feel long after the details fade.' },
  { key: 'sage', name: 'The Sage', line: 'You listen first and speak last. Your calm is earned, and the people around you borrow it.' },
  { key: 'wild', name: 'The Wild One', line: 'Rules are suggestions. You choose the open road, the late night, the unplanned yes.' },
  { key: 'lover', name: 'The Lover', line: 'You feel everything fully. Your warmth is not a weakness, it is how you change the people near you.' },
  { key: 'mystic', name: 'The Mystic', line: 'You sense what is under the surface. Silence does not scare you, it speaks to you.' },
];
// Quiz 01 — questions. TODO: extend to 40 (each option maps to an archetype key).
export const questions01 = [
  ['Your ideal Saturday morning?', [['Wandering a museum alone','muse'],['Brunch you planned to the minute','queen'],['Still in bed, daydreaming','dreamer'],['A spontaneous road trip','wild']]],
  ['You walk into a party. You…', [['Find the one fascinating person','enchantress'],['Scan the room, then settle in the corner','sage'],['Hug everyone you know','lover'],['Watch quietly, then leave unnoticed','mystic']]],
  ['Pick a material.', [['Silk','enchantress'],['Linen','sage'],['Velvet','queen'],['Raw stone','mystic']]],
  ['A friend is upset. You…', [['Hold her and say nothing','lover'],['Make a plan to fix it','queen'],['Tell her a story that reframes it','muse'],['Take her out, right now','wild']]],
  ['Which sky do you prefer?', [['Golden hour','muse'],['Storm clouds','wild'],['Night full of stars','mystic'],['Pastel sunrise','dreamer']]],
  ['Your superpower at work?', [['Seeing patterns','sage'],['Setting the bar','queen'],['Making people feel seen','lover'],['Ideas out of nowhere','dreamer']]],
  ['A perfect evening?', [['Candles and a long conversation','enchantress'],['Live music, loud and sweaty','wild'],['A book and the rain','mystic'],['Dinner with the people I love','lover']]],
  ['What do you collect?', [['Quotes and images','muse'],['Experiences','wild'],['Rituals','mystic'],['Beautiful objects','queen']]],
];
