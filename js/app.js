(() => {
'use strict';

/* =========================================================
   Données et stockage
   ========================================================= */
const KEY = 'toeic-tracker-v1';
const KEY_API = 'toeic-tracker-apikey';
const PLAN_START = '2026-12-02';
const DEFAULTS = {
  examDate: '2027-03-01',
  target: 800,
  defaultMinutes: 120,
  rate: 0.9,
  minutes: {},     // minutes choisies par jour
  done: {},        // blocs terminés par jour : { date: [index] }
  answers: {},     // réponses aux exercices : { date: { blockId: { qi: choix } } }
  checked: {},     // exercices corrigés : { date: { blockId: true } }
  scores: [{ date: '2026-12-01', total: 360, listening: null, reading: null, note: 'Score de départ' }]
};
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (raw && typeof raw === 'object') {
      const s = Object.assign(structuredClone(DEFAULTS), raw);
      // migration : l'ancienne version avait le 20 mars par défaut
      if (!raw.v2) { s.examDate = DEFAULTS.examDate; s.done = {}; s.v2 = true; }
      return s;
    }
  } catch (e) {}
  return Object.assign(structuredClone(DEFAULTS), { v2: true });
}
let S = load();
const save = () => { localStorage.setItem(KEY, JSON.stringify(S)); };

/* =========================================================
   Outils dates et aléatoire déterministe
   ========================================================= */
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
const todayISO = () => iso(new Date());
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MSHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const DOWS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const fmtLong = s => { const d = parse(s); return `${DOWS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
const fmtShort = s => { const d = parse(s); return `${d.getDate()} ${MSHORT[d.getMonth()]}`; };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const fmtMin = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + pad(m % 60) : ''}` : `${m} min`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffled(arr, seed) { const r = rng(seed); const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/* Mélange les options d'une question (les réponses du fichier ne sont pas toujours en A). */
function mixQ(q, o, a, extra = {}) {
  const order = shuffled(o.map((_, i) => i), hash(q + o.join('|')));
  return Object.assign({ q, o: order.map(i => o[i]), a: order.indexOf(a) }, extra);
}

/* =========================================================
   Plan : phases et contenus du jour
   ========================================================= */
const PHASES = [
  { key: 'p1', name: 'Les bases', desc: 'Vocabulaire TOEIC et grammaire essentielle (Part 5).', color: 'var(--phase-dec)' },
  { key: 'p2', name: 'Listening', desc: 'Parts 1 à 4 : photos, questions-réponses, conversations, monologues.', color: 'var(--phase-jan)' },
  { key: 'p3', name: 'Reading', desc: 'Parts 5 et 6, puis Part 7 : lire vite et bien.', color: 'var(--phase-feb)' },
  { key: 'p4', name: 'Tests blancs', desc: 'Tests complets chronométrés et entraînement ciblé.', color: 'var(--phase-mar)' }
];
const LIGHT_DAYS = ['12-24', '12-25', '12-31', '01-01'];
const ALL_VOCAB = window.VOCAB.flatMap(t => t.words.map(w => { const [en, fr] = w.split('|'); return { en, fr, theme: t.theme }; }));
const ALL_GRAMMAR_Q = window.GRAMMAR.flatMap(g => g.qs.map(q => Object.assign({ unit: g.title }, q)));

function phaseBounds() {
  const N = Math.max(8, diffDays(PLAN_START, S.examDate)); // jours d'étude avant l'examen
  const b1 = Math.round(N * 0.30), b2 = Math.round(N * 0.60), b3 = Math.round(N * 0.85);
  return { N, ranges: [[0, b1], [b1, b2], [b2, b3], [b3, N]] }; // [début, fin) en index de jour
}
function phaseIndexOf(date) {
  const i = diffDays(PLAN_START, date);
  const { ranges } = phaseBounds();
  for (let p = 0; p < 4; p++) if (i < ranges[p][1]) return p;
  return 3;
}
const phaseOf = date => PHASES[phaseIndexOf(date)];

/* Type de journée : 'exam', 'eve', 'mock', 'analysis', 'light', 'review', 'study' */
function dayType(date) {
  const i = diffDays(PLAN_START, date);
  const { ranges } = phaseBounds();
  if (date === S.examDate) return 'exam';
  if (date === addDays(S.examDate, -1)) return 'eve';
  const md = date.slice(5);
  if (i === 4) return 'mock'; // test diagnostic du premier dimanche
  if (i === ranges[0][1] - 1 || i === ranges[1][1] - 1 || i === ranges[2][1] - 1) return 'mock';
  const p = phaseIndexOf(date);
  if (p === 3) {
    const k = i - ranges[3][0];
    if (k % 3 === 0) return 'mock';
    if (k % 3 === 1) return 'analysis';
  }
  if (LIGHT_DAYS.includes(md)) return 'light';
  if (parse(date).getDay() === 0) return 'review';
  return 'study';
}
const minutesFor = date => S.minutes[date] || S.defaultMinutes;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* Construit tout le plan en un passage, pour garder des pointeurs de progression
   (mots déjà vus, items d'écoute déjà faits…). Recalculé quand les réglages changent. */
let PLAN = null;
function buildPlan() {
  const { N, ranges } = phaseBounds();
  const ptr = { vocab: 0, p1: 0, p2: 0, p3: 0, p4: 0, p6: 0, p7: 0, p5v: 0 };
  const plan = {};
  // jours "leçon" de chaque phase, pour répartir les leçons de grammaire et les parties
  const lessonDays = [[], [], [], []];
  for (let i = 0; i <= N; i++) {
    const d = addDays(PLAN_START, i);
    if (dayType(d) === 'study') lessonDays[phaseIndexOf(d)].push(d);
  }
  const seenGrammar = new Set();
  let weekWords = [];
  for (let i = 0; i <= N; i++) {
    const date = addDays(PLAN_START, i);
    const p = phaseIndexOf(date);
    const type = dayType(date);
    const M = minutesFor(date);
    const blocks = [];
    const add = b => blocks.push(Object.assign({ id: 'b' + blocks.length }, b));
    const seed = hash(date);
    let focus = '';

    const vocabBlock = (n, label) => {
      if (M <= 45) n = Math.min(n, 6);
      if (n <= 0) return;
      const words = [];
      for (let k = 0; k < n; k++) words.push(ALL_VOCAB[(ptr.vocab + k) % ALL_VOCAB.length]);
      const pass = Math.floor(ptr.vocab / ALL_VOCAB.length);
      ptr.vocab += n;
      weekWords = weekWords.concat(words);
      const themes = [...new Set(words.map(w => w.theme))];
      add({ kind: 'Vocabulaire', type: 'vocab', min: Math.round(n * 1.2) + 4,
        title: `${label || (pass ? 'Révision' : 'Nouveaux mots')} : ${n} mots (${themes.join(', ')})`,
        words, quiz: vocabQuiz(words, seed + 7) });
    };
    const grammarQuizBlock = (title, pool, n, s2) => {
      if (n <= 0 || !pool.length) return;
      const qs = shuffled(pool, seed + s2).slice(0, n).map(q => mixQ(q.q, q.o, q.a, { e: q.e }));
      add({ kind: 'Part 5', type: 'quiz', min: Math.round(n * 1.2) + 2, title, qs });
    };
    const listenBlock = (part, n) => {
      if (n <= 0) return;
      const src = { p1: window.PART1, p2: window.PART2, p3: window.PART3, p4: window.PART4 }[part];
      const items = [];
      for (let k = 0; k < Math.min(n, src.length); k++) items.push(src[(ptr[part] + k) % src.length]);
      ptr[part] += items.length;
      const label = { p1: 'Part 1 : photos', p2: 'Part 2 : questions-réponses', p3: 'Part 3 : conversations', p4: 'Part 4 : monologues' }[part];
      const per = { p1: 1, p2: 0.8, p3: 4, p4: 4 }[part];
      add({ kind: 'Listening', type: 'listen', part, min: Math.round(items.length * per) + 3, title: `${label} (${items.length} ${part === 'p3' || part === 'p4' ? 'audios' : 'questions'})`, items });
    };
    const readBlock = (part, n) => {
      if (n <= 0) return;
      const src = part === 'p6' ? window.PART6 : window.PART7;
      const items = [];
      for (let k = 0; k < Math.min(n, src.length); k++) items.push(src[(ptr[part] + k) % src.length]);
      ptr[part] += items.length;
      add({ kind: 'Reading', type: 'read', part, min: items.length * (part === 'p6' ? 4 : 6) + 2, title: `${part === 'p6' ? 'Part 6 : textes à trous' : 'Part 7 : compréhension'} (${items.length} texte${items.length > 1 ? 's' : ''})`, items });
    };
    const lessonBlock = (kind, title, html, min) => add({ kind, type: 'lesson', min, title, html });
    const extBlock = (kind, title, min, list) => add({ kind, type: 'ext', min, title, list });

    if (type === 'exam') {
      focus = 'Jour J. Tu es prêt.';
      extBlock('Jour J', 'Le matin de l\'examen', 15, ['Pas de nouvelle leçon aujourd\'hui.', 'Échauffe ton oreille : 10 minutes de podcast en anglais pendant le trajet.', 'Pièce d\'identité et convocation dans le sac.']);
      extBlock('Jour J', 'Pendant l\'examen', 120, ['Listening : lis les questions des Parts 3 et 4 pendant les consignes.', 'Reading : 10 min pour la Part 5, 8 min pour la Part 6, le reste pour la Part 7.', 'Ne laisse aucune case vide : il n\'y a pas de points négatifs.']);
      extBlock('Jour J', 'Noter ton score officiel', 2, ['Ajoute-le dans le journal des scores dès que tu le reçois.']);
    } else if (type === 'eve') {
      focus = 'Veille de l\'examen : on relâche la pression.';
      grammarQuizBlock('Échauffement léger : 10 questions', ALL_GRAMMAR_Q, 10, 3);
      extBlock('Révision', 'Relire tes erreurs', 20, ['Ouvre le panneau Claude et demande-lui un résumé de tes erreurs fréquentes.', 'Relis les encadrés « astuce » des leçons.']);
      extBlock('Préparation', 'Préparer le jour J', 5, ['Vérifie l\'heure et l\'adresse du centre.', 'Prépare ta pièce d\'identité.', 'Couche-toi tôt.']);
    } else if (type === 'mock') {
      const first = i === 4;
      focus = (first ? 'Test diagnostic : savoir d\'où tu pars.' : 'Test blanc complet en conditions réelles.') + (M < 120 ? ' Ce jour-là, essaie de te libérer 2 heures d\'affilée.' : '');
      extBlock('Test blanc', first ? '📝 Test diagnostic complet (2 h)' : '📝 Test blanc complet (2 h)', 120, [
        'Utilise un test ETS officiel (livre <i>ETS TOEIC Tests</i> ou <i>Official TOEIC Prep</i>).',
        '45 min de Listening puis 75 min de Reading, sans pause, téléphone éteint.',
        'Convertis tes bonnes réponses avec le tableau du livre, puis saisis ton score dans le journal.']);
      if (M > 120) extBlock('Analyse', 'Analyse des erreurs', clamp(M - 120, 20, 60), [
        'Classe chaque erreur : vocabulaire, grammaire, compréhension ou manque de temps.',
        'Ajoute chaque mot inconnu à ta liste de vocabulaire.',
        'Envoie tes erreurs à Claude avec le bouton en bas : il t\'explique chaque piège.']);
    } else if (type === 'analysis') {
      focus = 'Analyse du test d\'hier : c\'est là que tu progresses.';
      extBlock('Analyse', 'Analyse complète du test d\'hier', clamp(Math.round(M * 0.35), 20, 60), [
        'Pour chaque erreur, retrouve la règle ou le mot en cause.',
        'Quelle Part te coûte le plus de points ? C\'est celle que tu travailles aujourd\'hui.']);
      const rest = M - clamp(Math.round(M * 0.35), 20, 60);
      grammarQuizBlock('Part 5 ciblée', ALL_GRAMMAR_Q.concat(window.PART5_VOCAB), clamp(Math.round(rest * 0.4 / 1.2), 5, 30), 11);
      listenBlock(seed % 2 ? 'p3' : 'p4', clamp(Math.round(rest * 0.3 / 4), 1, 4));
      readBlock('p7', clamp(Math.round(rest * 0.3 / 6), 1, 4));
    } else if (type === 'light') {
      focus = 'Jour de fête : version allégée, mais on garde la série.';
      vocabBlock(8, 'Petite révision');
      listenBlock('p2', 5);
    } else if (type === 'review') {
      focus = 'Révision de la semaine.';
      const pool = ALL_GRAMMAR_Q.filter(q => seenGrammar.has(q.unit));
      const nQ = clamp(Math.round(M * 0.45 / 1.2), 8, 40);
      grammarQuizBlock('Quiz de révision de la semaine', pool.length >= 8 ? pool : ALL_GRAMMAR_Q, nQ, 5);
      if (weekWords.length) {
        const ww = shuffled(weekWords, seed).slice(0, clamp(Math.round(M * 0.25), 10, 40));
        add({ kind: 'Vocabulaire', type: 'vocab', min: Math.round(ww.length * 0.8) + 3, title: `Révision des mots de la semaine (${ww.length})`, words: ww, quiz: vocabQuiz(ww, seed + 9) });
      }
      weekWords = [];
      if (p >= 1) listenBlock(p === 2 ? 'p4' : 'p3', clamp(Math.round(M * 0.2 / 4), 1, 4));
      extBlock('Bilan', 'Bilan avec Claude', 10, ['Clique sur « Demander à Claude » en bas de la page : il voit tes erreurs de la semaine et te dit quoi retravailler.']);
    } else {
      // Journée d'étude normale
      const list = lessonDays[p];
      const k = list.indexOf(date);
      const frac = list.length ? k / list.length : 0;
      if (p === 0) {
        const g = window.GRAMMAR[Math.min(window.GRAMMAR.length - 1, Math.floor(frac * window.GRAMMAR.length))];
        seenGrammar.add(g.title);
        focus = `Leçon du jour : ${g.title}.`;
        lessonBlock('Grammaire', `Leçon : ${g.title}`, `<p><i>${g.summary}</i></p>${g.html}`, M <= 45 ? 10 : 15);
        const rest = M - (M <= 45 ? 10 : 15);
        vocabBlock(clamp(Math.round(rest * 0.25 / 1.2), 8, 30));
        const nQ = clamp(Math.round(rest * 0.45 / 1.2), 5, 30);
        const own = g.qs.map(q => Object.assign({ unit: g.title }, q));
        const others = ALL_GRAMMAR_Q.filter(q => seenGrammar.has(q.unit) && q.unit !== g.title).concat(window.PART5_VOCAB);
        const qs = own.concat(shuffled(others, seed)).slice(0, Math.max(nQ, Math.min(own.length, nQ)));
        add({ kind: 'Part 5', type: 'quiz', min: Math.round(qs.length * 1.2) + 2, title: `Exercices : ${qs.length} questions type TOEIC`, qs: qs.map(q => mixQ(q.q, q.o, q.a, { e: q.e })) });
        if (M >= 60) listenBlock('p2', clamp(Math.round(rest * 0.15 / 0.8), 4, 12));
        if (M >= 120) extBlock('Immersion', 'Immersion : 20 minutes d\'anglais', 20, ['Un épisode de <i>6 Minute English</i> (BBC Learning English), écouté une fois sans puis une fois avec la transcription.']);
      } else if (p === 1) {
        const part = frac < 0.15 ? 'p1' : frac < 0.5 ? 'p2' : frac < 0.75 ? 'p3' : 'p4';
        const L = window.LISTENING_LESSONS[part];
        const firstOfPart = k === 0 || (list[k - 1] && ((f => f < 0.15 ? 'p1' : f < 0.5 ? 'p2' : f < 0.75 ? 'p3' : 'p4')((k - 1) / list.length) !== part));
        focus = `Focus Listening : ${L.title}.`;
        lessonBlock('Méthode', firstOfPart ? `Méthode : ${L.title}` : `Rappel de méthode : ${L.title}`, L.html, firstOfPart ? 10 : 4);
        const rest = M - (firstOfPart ? 10 : 4);
        const per = { p1: 1, p2: 0.8, p3: 4, p4: 4 }[part];
        listenBlock(part, clamp(Math.round(rest * 0.45 / per), 2, 40));
        if (part !== 'p2' && M >= 60) listenBlock('p2', clamp(Math.round(rest * 0.1 / 0.8), 3, 10));
        vocabBlock(clamp(Math.round(rest * 0.18 / 1.2), 8, 25));
        if (M >= 60) grammarQuizBlock('Entretien grammaire', ALL_GRAMMAR_Q, clamp(Math.round(rest * 0.12 / 1.2), 4, 15), 13);
        if (M >= 90) extBlock('Dictée', 'Dictée : 10 minutes', 10, ['Rejoue un audio Part 3 ou 4 de la séance, écris tout ce que tu entends, puis compare avec la transcription.']);
        if (M >= 150) extBlock('Immersion', 'Immersion : série en VO', 25, ['Un épisode avec <b>sous-titres anglais</b> (pas français). Note 3 expressions et demande-les à Claude.']);
      } else if (p === 2) {
        const part = frac < 0.3 ? 'p5' : frac < 0.55 ? 'p6' : 'p7';
        const L = window.READING_LESSONS[part];
        focus = `Focus Reading : ${L.title}.`;
        lessonBlock('Méthode', `Méthode : ${L.title}`, L.html, 6);
        const rest = M - 6;
        if (part === 'p5') grammarQuizBlock('Part 5 chronométrée (20 s par question)', ALL_GRAMMAR_Q.concat(window.PART5_VOCAB), clamp(Math.round(rest * 0.5 / 1), 10, 60), 17);
        if (part === 'p6') { readBlock('p6', clamp(Math.round(rest * 0.4 / 4), 1, 6)); grammarQuizBlock('Part 5 express', ALL_GRAMMAR_Q.concat(window.PART5_VOCAB), clamp(Math.round(rest * 0.15 / 1), 5, 20), 19); }
        if (part === 'p7') readBlock('p7', clamp(Math.round(rest * 0.5 / 6), 1, 10));
        vocabBlock(clamp(Math.round(rest * 0.15 / 1.2), 8, 25));
        listenBlock(k % 2 ? 'p3' : 'p4', clamp(Math.round(rest * 0.25 / 4), 1, 5));
        if (M >= 150) extBlock('Lecture libre', 'Lecture : un article en anglais', 15, ['BBC News ou The Guardian, rubrique Business. Résume-le en 2 phrases en anglais et envoie ton résumé à Claude pour correction.']);
      } else {
        focus = 'Entraînement mixte, comme le jour J.';
        grammarQuizBlock('Part 5 chronométrée', ALL_GRAMMAR_Q.concat(window.PART5_VOCAB), clamp(Math.round(M * 0.2), 10, 30), 23);
        readBlock(k % 2 ? 'p6' : 'p7', clamp(Math.round(M * 0.25 / 5), 1, 6));
        listenBlock(k % 2 ? 'p3' : 'p4', clamp(Math.round(M * 0.25 / 4), 1, 6));
        listenBlock('p2', clamp(Math.round(M * 0.1 / 0.8), 5, 20));
        vocabBlock(clamp(Math.round(M * 0.1 / 1.2), 8, 20), 'Révision');
      }
    }
    // Complète si le programme est plus court que le temps disponible
    if (['study', 'review', 'analysis'].includes(type)) {
      const used = () => blocks.reduce((a, b) => a + b.min, 0);
      let guard = 0;
      while (M - used() >= 12 && guard++ < 4) {
        const left = M - used();
        if (p === 0) grammarQuizBlock('Exercices bonus', ALL_GRAMMAR_Q.filter(q => seenGrammar.has(q.unit)).concat(window.PART5_VOCAB), clamp(Math.round(left / 1.2), 5, 30), 29 + guard);
        else if (p === 1) listenBlock(guard % 2 ? 'p3' : 'p4', clamp(Math.round(left / 4), 1, 5));
        else readBlock('p7', clamp(Math.round(left / 6), 1, 6));
      }
    }
    plan[date] = { date, type, phase: p, focus, blocks, minutes: M };
  }
  PLAN = plan;
}
function vocabQuiz(words, seed) {
  const r = rng(seed);
  return shuffled(words, seed).slice(0, Math.min(10, words.length)).map(w => {
    const others = shuffled(ALL_VOCAB.filter(x => x.en !== w.en), Math.floor(r() * 1e9)).slice(0, 3).map(x => x.en);
    return mixQ(`Comment dit-on « ${w.fr} » en anglais ?`, [w.en, ...others], 0, { e: `${w.en} = ${w.fr}` });
  });
}
const dayPlan = date => { if (!PLAN) buildPlan(); return PLAN[date] || null; };

/* =========================================================
   Progression
   ========================================================= */
const planDays = () => { const out = []; for (let d = PLAN_START; d <= S.examDate; d = addDays(d, 1)) out.push(d); return out; };
const doneOf = date => S.done[date] || [];
function isFull(date) {
  const p = dayPlan(date); if (!p) return false;
  const ds = doneOf(date);
  return p.blocks.length > 0 && p.blocks.every((_, i) => ds.includes(i));
}
function streaks() {
  const today = todayISO();
  let cur = 0, d = isFull(today) ? today : addDays(today, -1);
  while (d >= PLAN_START && isFull(d)) { cur++; d = addDays(d, -1); }
  let best = 0, run = 0;
  for (const day of planDays()) { if (day > today) break; if (isFull(day)) { run++; best = Math.max(best, run); } else run = 0; }
  return { cur, best: Math.max(best, cur) };
}
const sortedScores = () => [...S.scores].sort((a, b) => a.date.localeCompare(b.date));

/* Résultat d'un bloc d'exercices : bonnes réponses / total, et liste des erreurs. */
function questionsOf(b) {
  if (b.type === 'quiz') return b.qs.map(q => ({ q: q.q, o: q.o, a: q.a, e: q.e }));
  if (b.type === 'vocab') return b.quiz.map(q => ({ q: q.q, o: q.o, a: q.a, e: q.e }));
  if (b.type === 'listen') {
    const out = [];
    b.items.forEach((it, ii) => {
      if (b.part === 'p1') { const m = mixQ('p1' + it.scene, it.s, it.a); out.push({ q: `Photo : ${it.scene}`, o: m.o, a: m.a, e: 'Bonne phrase : ' + it.s[it.a], key: ii + '' }); }
      else if (b.part === 'p2') { const m = mixQ('p2' + it.q, it.r, it.a); out.push({ q: it.q, o: m.o, a: m.a, e: 'Bonne réponse : ' + it.r[it.a], key: ii + '' }); }
      else it.qs.forEach((q, qi) => { const m = mixQ(q.q + ii, q.o, q.a); out.push({ q: q.q, o: m.o, a: m.a, e: q.e || '', key: ii + '.' + qi }); });
    });
    return out;
  }
  if (b.type === 'read') {
    const out = [];
    b.items.forEach((it, ii) => {
      if (b.part === 'p6') it.blanks.forEach((bl, bi) => { const m = mixQ(it.title + bi, bl.o, bl.a); out.push({ q: `${it.title}, trou [${bi + 1}]`, o: m.o, a: m.a, e: bl.e, key: ii + '.' + bi }); });
      else it.qs.forEach((q, qi) => { const m = mixQ(it.title + q.q, q.o, q.a); out.push({ q: q.q, o: m.o, a: m.a, e: q.e || '', key: ii + '.' + qi }); });
    });
    return out;
  }
  return [];
}
function blockResult(date, b) {
  const qs = questionsOf(b);
  if (!qs.length) return null;
  const ans = ((S.answers[date] || {})[b.id]) || {};
  let good = 0; const wrong = [];
  qs.forEach((q, i) => { const c = ans[i]; if (c === q.a) good++; else if (c != null) wrong.push({ q: q.q, chosen: q.o[c], correct: q.o[q.a], e: q.e }); });
  return { good, total: qs.length, wrong, checked: !!((S.checked[date] || {})[b.id]) };
}
function globalAccuracy() {
  let good = 0, total = 0;
  for (const date of Object.keys(S.checked)) {
    const p = dayPlan(date); if (!p) continue;
    p.blocks.forEach(b => { if (S.checked[date][b.id]) { const r = blockResult(date, b); if (r) { good += r.good; total += r.total; } } });
  }
  return { good, total };
}

/* =========================================================
   Synthèse vocale (anglais)
   ========================================================= */
const synth = window.speechSynthesis;
let voices = [];
function loadVoices() { voices = synth ? synth.getVoices().filter(v => /^en(-|_)/i.test(v.lang)) : []; }
if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
function pickVoice(gender) {
  if (!voices.length) return null;
  const us = voices.filter(v => /en.US/i.test(v.lang));
  const pool = us.length ? us : voices;
  const female = /(female|samantha|zira|aria|jenny|susan|karen|victoria|allison|ava|serena|libby|sonia|emma|michelle)/i;
  const male = /(male|david|mark|alex|daniel|guy|fred|tom|ryan|eric|christopher|george)/i;
  const re = gender === 'W' ? female : male;
  return pool.find(v => re.test(v.name) && !(gender === 'M' && female.test(v.name))) || pool[gender === 'W' ? 0 : Math.min(1, pool.length - 1)];
}
function speak(parts) {
  if (!synth) { alertBox('La synthèse vocale n\'est pas disponible dans ce navigateur. Essaie Chrome, Edge ou Safari.'); return; }
  synth.cancel();
  parts.forEach(([text, gender]) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = S.rate || 0.9;
    const v = pickVoice(gender || 'W'); if (v) u.voice = v;
    synth.speak(u);
  });
}
function alertBox(msg) { const m = document.createElement('div'); m.className = 'done-banner show'; m.textContent = msg; document.getElementById('blocks').prepend(m); setTimeout(() => m.remove(), 5000); }

/* =========================================================
   Rendu
   ========================================================= */
const $ = id => document.getElementById(id);
const clampDate = t => t < PLAN_START ? PLAN_START : (t > S.examDate ? S.examDate : t);
let selected = clampDate(todayISO());
let viewMonth = selected.slice(0, 7);
let openBlocks = new Set();

function renderHeader() {
  const left = diffDays(todayISO(), S.examDate);
  $('cdDays').textContent = left > 0 ? `J-${left}` : left === 0 ? 'Jour J' : 'Terminé';
  $('cdDate').textContent = `Examen le ${fmtLong(S.examDate)}`;
  $('hTarget').textContent = S.target;
  const sc = sortedScores();
  $('hStart').textContent = sc.length ? sc[0].total : 360;
}

function renderStats() {
  const sc = sortedScores(), last = sc[sc.length - 1];
  $('sLast').textContent = last ? last.total : '–';
  $('sLastHint').textContent = last ? `${last.note || 'Score'} · ${fmtShort(last.date)}` : 'Aucun score';
  const gap = last ? S.target - last.total : S.target;
  $('sGap').textContent = gap > 0 ? `+${gap}` : 'Atteint';
  $('sGapHint').textContent = gap > 0 ? `pour atteindre ${S.target}` : `objectif ${S.target} dépassé`;
  const { cur, best } = streaks();
  $('sStreak').textContent = `${cur} j`;
  $('sStreakHint').textContent = `Record : ${best} j`;
  let total = 0, done = 0, words = 0;
  for (const day of planDays()) {
    const p = dayPlan(day); if (!p) continue;
    const ds = doneOf(day);
    total += p.blocks.length;
    p.blocks.forEach((b, i) => { if (ds.includes(i)) { done++; if (b.type === 'vocab' && !/Révision|révision/.test(b.title)) words += b.words.length; } });
  }
  const pct = total ? Math.round(done / total * 100) : 0;
  $('sPlan').textContent = `${pct} %`;
  $('sPlanBar').style.width = pct + '%';
  $('sPlanHint').textContent = `${done} activités sur ${total}`;
  const acc = globalAccuracy();
  $('sWords').textContent = acc.total ? `${Math.round(acc.good / acc.total * 100)} %` : '–';
  $('sWordsHint').textContent = acc.total ? `${acc.good} bonnes réponses sur ${acc.total} · ${words} mots appris` : `${words} mots appris`;
}

function renderPhases() {
  const days = planDays();
  $('phases').innerHTML = PHASES.map((p, pi) => {
    const ds = days.filter(d => d !== S.examDate && phaseIndexOf(d) === pi);
    let tot = 0, dn = 0;
    ds.forEach(d => { const pl = dayPlan(d); if (pl) { tot += pl.blocks.length; dn += Math.min(doneOf(d).length, pl.blocks.length); } });
    const pct = tot ? Math.round(dn / tot * 100) : 0;
    const active = phaseIndexOf(selected) === pi;
    const range = ds.length ? `du ${fmtShort(ds[0])} au ${fmtShort(ds[ds.length - 1])}` : '';
    return `<div class="phase" style="border-left-color:${p.color}${active ? ';box-shadow:0 0 0 1px ' + p.color : ''}">
      <div class="ph-title">Phase ${pi + 1} : ${p.name}</div>
      <div class="ph-desc">${p.desc} <b>${range}</b></div>
      <div class="bar"><span style="width:${pct}%;background:${p.color}"></span></div>
      <div class="ph-desc">${pct} % accompli · ${ds.length} jours</div>
    </div>`;
  }).join('');
}

function renderDay() {
  const p = dayPlan(selected);
  const ph = phaseOf(selected);
  const isToday = selected === todayISO();
  $('dayTitle').innerHTML = `${isToday ? 'Cours d\'aujourd\'hui' : 'Cours du ' + fmtLong(selected)} <span class="phase-tag" style="background:${ph.color}">${ph.name}</span>`;
  const total = p.blocks.reduce((a, b) => a + b.min, 0);
  $('dayFocus').textContent = `${isToday ? cap(fmtLong(selected)) + ' · ' : ''}${p.focus} Programme prévu : environ ${fmtMin(total)}.`;
  const M = minutesFor(selected);
  $('timePick').querySelectorAll('button').forEach(b => b.classList.toggle('active', Number(b.dataset.min) === M));
  $('customMin').value = [30, 60, 90, 120, 180, 240].includes(M) ? '' : M;
  const ds = doneOf(selected);
  $('blocks').innerHTML = p.blocks.map((b, i) => renderBlock(b, i, ds.includes(i))).join('');
  $('doneBanner').classList.toggle('show', isFull(selected));
  $('prevDay').disabled = selected <= PLAN_START;
  $('nextDay').disabled = selected >= S.examDate;
}

function renderBlock(b, i, done) {
  const open = openBlocks.has(selected + i);
  const res = blockResult(selected, b);
  const score = res && res.checked ? ` · ${res.good}/${res.total}` : '';
  return `<details class="block${done ? ' done' : ''}" data-i="${i}" ${open ? 'open' : ''}>
    <summary><input type="checkbox" class="bdone" data-i="${i}" ${done ? 'checked' : ''} aria-label="Marquer comme terminé">
      <span class="kind">${b.kind}</span><span class="bt">${b.title}</span><span class="bm">${b.min} min${score}</span><span class="chev">›</span></summary>
    <div class="body">${open ? blockBody(b, i) : ''}</div>
  </details>`;
}

function blockBody(b, bi) {
  const ans = ((S.answers[selected] || {})[b.id]) || {};
  const checked = !!((S.checked[selected] || {})[b.id]);
  const qhtml = (q, qi, extraTop = '') => {
    const c = ans[qi];
    return `<div class="q${checked ? ' checked' : ''}" data-qi="${qi}">${extraTop}<div class="qt">${q.q}</div><div class="opts">${q.o.map((o, oi) => {
      let cls = 'opt';
      if (checked) { if (oi === q.a) cls += ' ok'; else if (oi === c) cls += ' ko'; }
      else if (oi === c) cls += ' sel';
      return `<button class="${cls}" data-b="${bi}" data-q="${qi}" data-o="${oi}" ${checked ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}. ${o}</button>`;
    }).join('')}</div>${q.e ? `<div class="expl">${q.e}</div>` : ''}</div>`;
  };
  const actions = (n) => {
    const res = blockResult(selected, b);
    return `<div class="qactions">${checked
      ? `<span class="score-pill${res.good / res.total >= 0.7 ? ' good' : ''}">${res.good} / ${res.total}</span><button data-act="retry" data-b="${bi}">Recommencer</button>${res.wrong.length ? `<button data-act="ask" data-b="${bi}">💬 Demander à Claude d'expliquer mes erreurs</button>` : ''}`
      : `<button class="primary" data-act="check" data-b="${bi}">Corriger</button><span class="muted">${Object.keys(ans).length} / ${n} répondues</span>`}</div>`;
  };
  if (b.type === 'lesson') return `${b.html}<div class="ask-row"><button data-act="ask" data-b="${bi}">💬 Poser une question à Claude sur cette leçon</button></div>`;
  if (b.type === 'ext') return `<ul class="ext-list">${b.list.map(x => `<li>${x}</li>`).join('')}</ul>`;
  if (b.type === 'vocab') {
    const grid = `<p class="muted">Clique sur 🔊 pour entendre la prononciation. Lis la liste deux fois, puis fais le quiz sans regarder.</p>
      <div class="audio-row"><button data-act="sayall" data-b="${bi}">🔊 Écouter toute la liste</button></div>
      <div class="vocab-grid">${b.words.map((w, wi) => `<div class="vw"><button class="say" data-say="${esc(w.en)}" aria-label="Écouter">🔊</button><span class="en">${w.en}</span><span class="fr">${w.fr}</span></div>`).join('')}</div>
      <h3 style="font-size:15px;margin:16px 0 4px">Quiz</h3>`;
    return grid + b.quiz.map((q, qi) => qhtml(q, qi)).join('') + actions(b.quiz.length);
  }
  if (b.type === 'quiz') return `<p class="muted">Méthode : regarde d'abord les options, puis les mots autour du trou. Vise 20 à 30 secondes par question.</p>` + b.qs.map((q, qi) => qhtml(q, qi)).join('') + actions(b.qs.length);
  const qs = questionsOf(b);
  if (b.type === 'listen') {
    let html = '<p class="muted">Écoute sans lire le texte. Tu peux réécouter, puis afficher la transcription après avoir corrigé.</p>';
    let qi = 0;
    b.items.forEach((it, ii) => {
      if (b.part === 'p1') {
        const q = qs[qi];
        html += `<div class="q${checked ? ' checked' : ''}"><div class="passage">📷 <b>Imagine la photo :</b> ${it.scene}</div>
          <div class="audio-row"><button data-act="play" data-b="${bi}" data-it="${ii}">▶ Écouter les 4 phrases</button></div>
          <div class="qt">Quelle phrase décrit la photo ?</div>
          <div class="opts">${q.o.map((o, oi) => { let cls = 'opt'; const c = ans[qi]; if (checked) { if (oi === q.a) cls += ' ok'; else if (oi === c) cls += ' ko'; } else if (oi === c) cls += ' sel'; return `<button class="${cls}" data-b="${bi}" data-q="${qi}" data-o="${oi}" ${checked ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}${checked ? '. ' + o : ''}</button>`; }).join('')}</div>
          <div class="expl">${q.e}</div></div>`;
        qi++;
      } else if (b.part === 'p2') {
        const q = qs[qi];
        html += `<div class="q${checked ? ' checked' : ''}"><div class="audio-row"><b>${ii + 1}.</b> <button data-act="play" data-b="${bi}" data-it="${ii}">▶ Écouter la question et les 3 réponses</button></div>
          <div class="opts">${q.o.map((o, oi) => { let cls = 'opt'; const c = ans[qi]; if (checked) { if (oi === q.a) cls += ' ok'; else if (oi === c) cls += ' ko'; } else if (oi === c) cls += ' sel'; return `<button class="${cls}" data-b="${bi}" data-q="${qi}" data-o="${oi}" ${checked ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}${checked ? '. ' + o : ''}</button>`; }).join('')}</div>
          <div class="expl">Question : <i>${it.q}</i> · ${q.e}</div></div>`;
        qi++;
      } else {
        const transcript = b.part === 'p3' ? it.lines.map(l => `<b>${l[0] === 'M' ? 'Man' : 'Woman'} :</b> ${l[1]}`).join('<br>') : it.text;
        html += `<div class="passage"><b>Audio ${ii + 1}</b> · lis les questions d'abord, puis écoute.
          <div class="audio-row"><button data-act="play" data-b="${bi}" data-it="${ii}">▶ Écouter</button><button data-act="stop">■ Stop</button>
          <button data-act="transcript" data-t="${bi}-${ii}">Afficher le texte</button></div>
          <div class="transcript${checked ? ' show' : ''}" id="tr-${bi}-${ii}">${transcript}</div></div>`;
        it.qs.forEach(() => { html += qhtml(qs[qi], qi); qi++; });
      }
    });
    return html + actions(qs.length);
  }
  if (b.type === 'read') {
    let html = '', qi = 0;
    b.items.forEach(it => {
      if (b.part === 'p6') {
        html += `<div class="passage"><b>${it.title}</b><br>${it.text.replace(/\[(\d)\]/g, '<b>[$1] ______</b>')}</div>`;
        it.blanks.forEach(() => { html += qhtml(qs[qi], qi); qi++; });
      } else {
        html += `<div class="passage"><b>${it.title}</b><br>${it.text}</div>`;
        it.qs.forEach(() => { html += qhtml(qs[qi], qi); qi++; });
      }
    });
    return '<p class="muted">Lis d\'abord les questions, puis cherche les réponses dans le texte.</p>' + html + actions(qs.length);
  }
  return '';
}

function renderMonths() {
  const months = [...new Set(planDays().map(d => d.slice(0, 7)))];
  if (!months.includes(viewMonth) && months.length) viewMonth = months[0];
  $('months').innerHTML = months.map(mo => { const [y, m] = mo.split('-').map(Number); return `<button data-m="${mo}" class="${mo === viewMonth ? 'active' : ''}">${cap(MONTHS[m - 1])} ${y}</button>`; }).join('');
}
function renderCal() {
  const [y, m] = viewMonth.split('-').map(Number);
  const offset = (new Date(y, m - 1, 1).getDay() + 6) % 7;
  const nDays = new Date(y, m, 0).getDate();
  const today = todayISO();
  let html = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'].map(d => `<div class="dow">${d}</div>`).join('');
  for (let i = 0; i < offset; i++) html += '<div class="day off"></div>';
  for (let dd = 1; dd <= nDays; dd++) {
    const date = `${viewMonth}-${pad(dd)}`;
    const inPlan = date >= PLAN_START && date <= S.examDate;
    const cls = ['day'];
    if (!inPlan) cls.push('out');
    if (date === today) cls.push('today');
    if (date === selected) cls.push('selected');
    let mini = '', ico = '';
    if (inPlan) {
      const p = dayPlan(date);
      const n = Math.min(doneOf(date).length, p.blocks.length);
      if (date === S.examDate) { cls.push('exam'); ico = '🎯'; }
      else if (isFull(date)) cls.push('full');
      if (p.type === 'mock') ico = '📝';
      mini = `<div class="mini"><span style="width:${p.blocks.length ? n / p.blocks.length * 100 : 0}%"></span></div>`;
    }
    html += `<button class="${cls.join(' ')}" data-d="${date}" ${inPlan ? '' : 'disabled'} aria-label="${fmtLong(date)}"><span class="num">${dd}</span>${ico ? `<span class="ico">${ico}</span>` : ''}${mini}</button>`;
  }
  $('cal').innerHTML = html;
}

function renderScores() {
  const sc = sortedScores();
  $('scoreTable').querySelector('tbody').innerHTML = sc.slice().reverse().map(s => {
    const idx = S.scores.indexOf(s);
    return `<tr><td>${fmtShort(s.date)}</td><td>${s.note ? esc(s.note) : ''}</td><td class="num">${s.listening ?? '–'}</td><td class="num">${s.reading ?? '–'}</td><td class="num"><b>${s.total}</b></td><td class="num"><button class="del" data-del="${idx}" aria-label="Supprimer ce score">✕</button></td></tr>`;
  }).join('');
  renderChart(sc);
}

let chartPts = [];
function renderChart(sc) {
  const W = 520, H = 300, L = 44, R = 16, Tp = 16, B = 30;
  const x0 = parse(sc.length && sc[0].date < PLAN_START ? sc[0].date : addDays(PLAN_START, -1));
  const lastD = sc.length ? sc[sc.length - 1].date : S.examDate;
  const x1 = parse(lastD > S.examDate ? lastD : S.examDate);
  const span = Math.max(1, x1 - x0);
  const minScore = Math.min(...sc.map(s => s.total), 360);
  const yMin = Math.max(0, Math.floor((minScore - 60) / 100) * 100), yMax = 990;
  const X = d => L + (parse(d) - x0) / span * (W - L - R);
  const Y = v => Tp + (1 - (v - yMin) / (yMax - yMin)) * (H - Tp - B);
  let g = `<rect x="${L}" y="${Y(850)}" width="${W - L - R}" height="${Y(750) - Y(850)}" fill="var(--band)"/>`;
  g += `<text x="${W - R - 4}" y="${Y(850) + 13}" text-anchor="end">zone réaliste 750–850</text>`;
  for (let v = yMin; v <= yMax; v += 100) { g += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--grid)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`; }
  g += `<text x="${L - 6}" y="${Y(990) + 4}" text-anchor="end">990</text>`;
  const md = parse(iso(x0)); md.setDate(1); md.setMonth(md.getMonth() + 1);
  while (md <= x1) { const xs = X(iso(md)); g += `<line x1="${xs}" x2="${xs}" y1="${Tp}" y2="${H - B}" stroke="var(--grid)"/><text x="${xs + 4}" y="${H - B + 16}">${MSHORT[md.getMonth()]}</text>`; md.setMonth(md.getMonth() + 1); }
  g += `<line x1="${L}" x2="${W - R}" y1="${Y(S.target)}" y2="${Y(S.target)}" stroke="var(--good)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${L + 4}" y="${Y(S.target) - 5}" style="fill:var(--text)">objectif ${S.target}</text>`;
  const xe = X(S.examDate);
  g += `<line x1="${xe}" x2="${xe}" y1="${Tp}" y2="${H - B}" stroke="var(--text-2)" stroke-dasharray="2 3"/><text x="${xe - 4}" y="${Tp + 10}" text-anchor="end">examen</text>`;
  if (sc.length) {
    const last = sc[sc.length - 1];
    if (last.date < S.examDate && last.total < S.target) g += `<line x1="${X(last.date)}" y1="${Y(last.total)}" x2="${xe}" y2="${Y(S.target)}" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="3 4" opacity=".6"/>`;
    if (sc.length > 1) g += `<polyline fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${sc.map(s => `${X(s.date)},${Y(s.total)}`).join(' ')}"/>`;
    sc.forEach(s => { g += `<circle cx="${X(s.date)}" cy="${Y(s.total)}" r="4.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="2"/>`; });
    g += `<text x="${X(last.date) + 8}" y="${Y(last.total) + 4}" style="fill:var(--text);font-weight:600">${last.total}</text>`;
  }
  g += `<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="var(--border)"/><line id="cross" x1="0" x2="0" y1="${Tp}" y2="${H - B}" stroke="var(--text-2)" visibility="hidden"/><rect x="${L}" y="${Tp}" width="${W - L - R}" height="${H - Tp - B}" fill="transparent"/>`;
  $('chart').innerHTML = g;
  chartPts = sc.map(s => ({ s, x: X(s.date), y: Y(s.total) }));
}
function chartHover(ev) {
  const svg = $('chart'), tip = $('tip'), cross = $('cross');
  if (!chartPts.length) return;
  const r = svg.getBoundingClientRect();
  const sx = (ev.clientX - r.left) * 520 / r.width;
  let best = chartPts[0];
  chartPts.forEach(p => { if (Math.abs(p.x - sx) < Math.abs(best.x - sx)) best = p; });
  if (Math.abs(best.x - sx) > 40) { tip.style.display = 'none'; cross.setAttribute('visibility', 'hidden'); return; }
  cross.setAttribute('x1', best.x); cross.setAttribute('x2', best.x); cross.setAttribute('visibility', 'visible');
  const s = best.s;
  tip.innerHTML = `<div class="muted">${fmtLong(s.date)}</div><b>${s.total}</b> / 990${s.listening != null ? ` · L ${s.listening} · R ${s.reading}` : ''}${s.note ? `<div class="muted">${esc(s.note)}</div>` : ''}`;
  tip.style.display = 'block';
  const px = best.x * r.width / 520, py = best.y * r.height / 300, tw = tip.offsetWidth;
  tip.style.left = Math.min(Math.max(0, px - tw / 2), r.width - tw) + 'px';
  tip.style.top = Math.max(0, py - tip.offsetHeight - 12) + 'px';
}

function renderAll() {
  renderHeader(); renderStats(); renderPhases(); renderDay(); renderMonths(); renderCal(); renderScores();
  $('examDate').value = S.examDate; $('target').value = S.target; $('defMin').value = S.defaultMinutes; $('rate').value = S.rate;
  $('apiKey').value = localStorage.getItem(KEY_API) || '';
}
const refreshProgress = () => { renderStats(); renderPhases(); renderCal(); $('doneBanner').classList.toggle('show', isFull(selected)); };

/* =========================================================
   Contexte envoyé à Claude
   ========================================================= */
function stripHtml(h) { const d = document.createElement('div'); d.innerHTML = h.replace(/<br\s*\/?>/g, '\n').replace(/<\/(p|li|tr|h3)>/g, '\n'); return d.textContent.replace(/\n{3,}/g, '\n\n').trim(); }
function blockText(b) {
  if (b.type === 'lesson') return `${b.title}\n${stripHtml(b.html)}`;
  if (b.type === 'ext') return `${b.title}\n- ${b.list.map(stripHtml).join('\n- ')}`;
  if (b.type === 'vocab') return `${b.title}\n${b.words.map(w => `${w.en} = ${w.fr}`).join(' ; ')}`;
  return b.title;
}
function errorsText(date, onlyBlock) {
  const p = dayPlan(date); const out = [];
  p.blocks.forEach((b, i) => {
    if (onlyBlock != null && i !== onlyBlock) return;
    const r = blockResult(date, b);
    if (r && r.checked) {
      out.push(`${b.title} : ${r.good}/${r.total}`);
      r.wrong.forEach(w => out.push(`  ✗ ${stripHtml(w.q)}\n    Ma réponse : ${stripHtml(w.chosen)} | Bonne réponse : ${stripHtml(w.correct)}`));
    }
  });
  return out.join('\n');
}
window.TOEIC = {
  context(onlyBlock) {
    const p = dayPlan(selected);
    const sc = sortedScores(); const last = sc[sc.length - 1];
    const lines = [
      `Je prépare le TOEIC. Score de départ 360/990, dernier score ${last ? last.total : 360}, objectif ${S.target}. Examen le ${fmtLong(S.examDate)}.`,
      `Cours du ${fmtLong(selected)} (phase « ${PHASES[p.phase].name} », ${fmtMin(p.minutes)}) : ${p.focus}`
    ];
    if (onlyBlock != null) lines.push('\nLeçon concernée :\n' + blockText(p.blocks[onlyBlock]));
    else lines.push('\nProgramme du jour :\n' + p.blocks.map(b => '- ' + b.title).join('\n'));
    const err = errorsText(selected, onlyBlock);
    if (err) lines.push('\nMes résultats et mes erreurs :\n' + err);
    return lines.join('\n');
  },
  apiKey: () => localStorage.getItem(KEY_API) || ''
};

/* =========================================================
   Événements
   ========================================================= */
$('blocks').addEventListener('toggle', e => {
  const d = e.target.closest('details.block'); if (!d) return;
  const i = Number(d.dataset.i), k = selected + i;
  if (d.open) { openBlocks.add(k); const body = d.querySelector('.body'); if (!body.innerHTML.trim()) body.innerHTML = blockBody(dayPlan(selected).blocks[i], i); }
  else openBlocks.delete(k);
}, true);

function setDone(i, on) {
  const ds = new Set(doneOf(selected));
  on ? ds.add(i) : ds.delete(i);
  S.done[selected] = [...ds].sort((a, b) => a - b);
  if (!S.done[selected].length) delete S.done[selected];
  save();
  const el = $('blocks').querySelector(`details.block[data-i="${i}"]`);
  if (el) { el.classList.toggle('done', on); el.querySelector('.bdone').checked = on; }
  refreshProgress();
}
function rerenderBlock(bi) {
  const el = $('blocks').querySelector(`details.block[data-i="${bi}"]`);
  const b = dayPlan(selected).blocks[bi];
  const tmp = document.createElement('div');
  tmp.innerHTML = renderBlock(b, bi, doneOf(selected).includes(bi));
  el.replaceWith(tmp.firstElementChild);
}

$('blocks').addEventListener('click', e => {
  const t = e.target;
  if (t.classList.contains('bdone')) { e.stopPropagation(); setTimeout(() => setDone(Number(t.dataset.i), t.checked)); return; }
  const say = t.closest('[data-say]'); if (say) { speak([[say.dataset.say, 'W']]); return; }
  const opt = t.closest('.opt');
  if (opt && !opt.disabled) {
    const bi = Number(opt.dataset.b), qi = Number(opt.dataset.q), oi = Number(opt.dataset.o);
    const b = dayPlan(selected).blocks[bi];
    S.answers[selected] = S.answers[selected] || {};
    S.answers[selected][b.id] = S.answers[selected][b.id] || {};
    S.answers[selected][b.id][qi] = oi;
    save();
    opt.parentElement.querySelectorAll('.opt').forEach(o => o.classList.toggle('sel', o === opt));
    const cnt = opt.closest('.body').querySelector('.qactions .muted');
    if (cnt) cnt.textContent = `${Object.keys(S.answers[selected][b.id]).length} / ${questionsOf(b).length} répondues`;
    return;
  }
  const btn = t.closest('button[data-act]'); if (!btn) return;
  const act = btn.dataset.act, bi = Number(btn.dataset.b);
  const b = bi >= 0 ? dayPlan(selected).blocks[bi] : null;
  if (act === 'check') {
    S.checked[selected] = S.checked[selected] || {};
    S.checked[selected][b.id] = true;
    const ds = new Set(doneOf(selected)); ds.add(bi); S.done[selected] = [...ds].sort((x, y) => x - y);
    save(); rerenderBlock(bi); refreshProgress(); renderStats();
  } else if (act === 'retry') {
    if (S.answers[selected]) delete S.answers[selected][b.id];
    if (S.checked[selected]) delete S.checked[selected][b.id];
    save(); rerenderBlock(bi); renderStats();
  } else if (act === 'ask') {
    window.dispatchEvent(new CustomEvent('toeic-ask', { detail: { block: bi, prompt: b.type === 'lesson' ? 'J\'ai une question sur cette leçon : ' : 'Explique-moi mes erreurs une par une, simplement, avec la règle à retenir et un nouvel exemple pour chacune.' } }));
  } else if (act === 'sayall') {
    speak(b.words.map(w => [w.en, 'W']));
  } else if (act === 'stop') {
    synth && synth.cancel();
  } else if (act === 'transcript') {
    $('tr-' + btn.dataset.t).classList.toggle('show');
  } else if (act === 'play') {
    const it = b.items[Number(btn.dataset.it)];
    if (b.part === 'p1') { const m = mixQ('p1' + it.scene, it.s, it.a); speak(m.o.map((s, i) => [`${String.fromCharCode(65 + i)}. ${s}`, 'M'])); }
    else if (b.part === 'p2') { const m = mixQ('p2' + it.q, it.r, it.a); speak([[it.q, 'W'], ...m.o.map((r, i) => [`${String.fromCharCode(65 + i)}. ${r}`, 'M'])]); }
    else if (b.part === 'p3') speak(it.lines.map(l => [l[1], l[0]]));
    else speak([[it.text, hash(it.text) % 2 ? 'W' : 'M']]);
  }
});

function select(date) { selected = date; viewMonth = date.slice(0, 7); renderPhases(); renderDay(); renderMonths(); renderCal(); }
$('prevDay').onclick = () => select(addDays(selected, -1));
$('nextDay').onclick = () => select(addDays(selected, 1));
$('todayBtn').onclick = () => select(clampDate(todayISO()));
$('months').addEventListener('click', e => { const m = e.target.dataset.m; if (m) { viewMonth = m; renderMonths(); renderCal(); } });
$('cal').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b && !b.disabled) { select(b.dataset.d); $('lessonCard').scrollIntoView({ behavior: 'smooth' }); } });

function setMinutes(m) {
  if (!m || m < 15) return;
  S.minutes[selected] = Math.min(480, m);
  // le contenu change : on garde les blocs déjà cochés seulement s'ils existent encore
  delete S.done[selected]; if (S.answers[selected]) delete S.answers[selected]; if (S.checked[selected]) delete S.checked[selected];
  save(); buildPlan(); openBlocks.clear(); renderDay(); refreshProgress();
}
$('timePick').addEventListener('click', e => { const m = Number(e.target.dataset.min); if (m) { const had = doneOf(selected).length; if (had && !confirmChange()) return; setMinutes(m); } });
$('customMin').addEventListener('change', e => { const m = Number(e.target.value); if (m) setMinutes(m); });
let changeArmed = 0;
function confirmChange() { // évite d'effacer une journée commencée par erreur
  if (Date.now() - changeArmed < 4000) return true;
  changeArmed = Date.now(); alertBox('Tu as déjà commencé ce cours : changer la durée le remplace. Clique encore une fois pour confirmer.'); return false;
}

const fL = $('fL'), fR = $('fR'), fT = $('fT');
const syncTotal = () => { if (fL.value && fR.value) fT.value = Number(fL.value) + Number(fR.value); };
fL.oninput = syncTotal; fR.oninput = syncTotal;
$('fDate').value = todayISO();
$('scoreForm').addEventListener('submit', e => {
  e.preventDefault();
  const l = fL.value ? Number(fL.value) : null, r = fR.value ? Number(fR.value) : null;
  const total = fT.value ? Number(fT.value) : (l != null && r != null ? l + r : null);
  if (total == null || total < 10 || total > 990) { fT.focus(); return; }
  S.scores.push({ date: $('fDate').value, total, listening: l, reading: r, note: $('fNote').value.trim() });
  save(); fL.value = fR.value = fT.value = $('fNote').value = '';
  renderHeader(); renderStats(); renderScores();
});
$('scoreTable').addEventListener('click', e => { const i = e.target.dataset.del; if (i === undefined) return; S.scores.splice(Number(i), 1); save(); renderHeader(); renderStats(); renderScores(); });
$('chartWrap').addEventListener('mousemove', chartHover);
$('chartWrap').addEventListener('mouseleave', () => { $('tip').style.display = 'none'; const c = $('cross'); if (c) c.setAttribute('visibility', 'hidden'); });

$('examDate').onchange = e => { const v = e.target.value; if (!v || v <= addDays(PLAN_START, 14)) { e.target.value = S.examDate; return; } S.examDate = v; save(); buildPlan(); selected = clampDate(selected); renderAll(); };
$('target').onchange = e => { const v = Number(e.target.value); if (!v || v < 10 || v > 990) { e.target.value = S.target; return; } S.target = v; save(); renderAll(); };
$('defMin').onchange = e => { const v = Number(e.target.value); if (!v || v < 15 || v > 480) { e.target.value = S.defaultMinutes; return; } S.defaultMinutes = v; save(); buildPlan(); renderAll(); };
$('rate').oninput = e => { S.rate = Number(e.target.value); save(); };
$('apiKey').onchange = e => { const v = e.target.value.trim(); v ? localStorage.setItem(KEY_API, v) : localStorage.removeItem(KEY_API); window.dispatchEvent(new Event('toeic-key')); };
$('exportBtn').onclick = () => {
  const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `toeic-suivi-${todayISO()}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('importBtn').onclick = () => $('importFile').click();
$('importFile').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (!data || !Array.isArray(data.scores) || typeof data.done !== 'object') throw new Error('format');
    S = Object.assign(structuredClone(DEFAULTS), data, { v2: true }); save(); buildPlan(); renderAll();
  } catch (err) { $('importBtn').textContent = 'Fichier invalide'; setTimeout(() => $('importBtn').textContent = 'Importer', 2000); }
  e.target.value = '';
};
let resetArmed = false;
$('resetBtn').onclick = e => {
  if (!resetArmed) { resetArmed = true; e.target.textContent = 'Confirmer la réinitialisation'; setTimeout(() => { resetArmed = false; e.target.textContent = 'Tout réinitialiser'; }, 4000); return; }
  localStorage.removeItem(KEY); S = load(); resetArmed = false; e.target.textContent = 'Tout réinitialiser'; buildPlan(); renderAll();
};

buildPlan();
renderAll();
})();
