/* Panneau « Ton prof Claude ».
   Deux modes :
   1. Sans clé API : le site prépare un message (cours du jour + erreurs) et ouvre Claude.ai
      avec ce message, en le copiant aussi dans le presse-papiers.
   2. Avec une clé API Anthropic (saisie dans Réglages, gardée uniquement dans ce navigateur) :
      la discussion se fait directement dans la page, via le SDK officiel. */

const MODEL = 'claude-opus-5-5';
const SYSTEM = `Tu es un professeur d'anglais spécialisé dans la préparation au TOEIC Listening and Reading.
Ton élève est francophone, il part de 360/990 et vise 750 à 850. Il travaille dur et passe l'examen bientôt.
Réponds en français, simplement, avec des phrases courtes. Donne les exemples en anglais avec leur traduction.
Quand tu corriges une erreur : donne la bonne réponse, la règle en une phrase, l'astuce pour la repérer au TOEIC, puis un nouvel exemple.
Quand l'élève écrit en anglais, corrige ses fautes avant de répondre.
Si l'élève demande un exercice, donne des questions type TOEIC (4 options A à D) et attends ses réponses avant de corriger.
Reste concis : pas plus de 250 mots sauf si l'élève demande plus.`;

const $ = id => document.getElementById(id);
const chat = $('chat'), msgs = $('msgs'), input = $('chatIn');
let history = [];
let ctxBlock = null;
let busy = false;

const hasKey = () => !!window.TOEIC.apiKey();

function bubble(role, text) {
  const d = document.createElement('div');
  d.className = 'm ' + role;
  d.textContent = text;
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
  return d;
}
function intro() {
  msgs.innerHTML = '';
  if (hasKey()) {
    bubble('sys', 'Connecté à Claude avec ta clé API. Pose ta question : le cours du jour et tes erreurs sont joints si la case est cochée.');
  } else {
    bubble('sys', 'Écris ta question puis clique sur Envoyer : Claude.ai s\'ouvre avec ta question, le cours du jour et tes erreurs déjà remplis (le texte est aussi copié, colle-le si besoin). Pour discuter directement ici, ajoute une clé API dans les Réglages.');
  }
}

function buildPrompt(question) {
  const ctx = $('chatCtx').checked ? window.TOEIC.context(ctxBlock) : '';
  return ctx ? `${ctx}\n\n---\nMa question : ${question}` : question;
}

async function openInClaudeAi(question) {
  const prompt = `${SYSTEM}\n\n---\n${buildPrompt(question)}`;
  try { await navigator.clipboard.writeText(prompt); } catch (e) {}
  const url = 'https://claude.ai/new?q=' + encodeURIComponent(prompt.length > 7000 ? prompt.slice(0, 7000) + '…' : prompt);
  window.open(url, '_blank', 'noopener');
  bubble('u', question);
  bubble('sys', 'Claude.ai est ouvert dans un nouvel onglet avec ton message. Il est aussi dans ton presse-papiers.');
}

let clientPromise = null;
async function getClient() {
  if (!clientPromise) {
    clientPromise = import('./vendor/anthropic-sdk.js').then(mod => {
      const Anthropic = mod.default;
      return key => new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
    });
  }
  const make = await clientPromise;
  return make(window.TOEIC.apiKey());
}

async function askApi(question) {
  const content = buildPrompt(question);
  bubble('u', question);
  history.push({ role: 'user', content });
  const out = bubble('a', '…');
  busy = true; $('chatSend').disabled = true;
  try {
    const client = await getClient();
    const stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: 16000,
      system: SYSTEM,
      thinking: { type: 'adaptive' },
      output_config: { effort: 'medium' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      messages: history
    });
    let text = '';
    stream.on('text', t => { text += t; out.textContent = text; msgs.scrollTop = msgs.scrollHeight; });
    const final = await stream.finalMessage();
    if (final.stop_reason === 'refusal') {
      out.textContent = 'Claude n\'a pas pu répondre à cette demande. Reformule ta question.';
      history.pop();
    } else {
      history.push({ role: 'assistant', content: final.content });
      if (!text) out.textContent = final.content.filter(b => b.type === 'text').map(b => b.text).join('\n');
    }
  } catch (err) {
    history.pop();
    const status = err && err.status;
    out.className = 'm sys';
    out.textContent = status === 401 ? 'Clé API refusée. Vérifie-la dans les Réglages.'
      : status === 429 ? 'Trop de demandes pour le moment. Réessaie dans une minute.'
      : status === 529 || status >= 500 ? 'Le service est surchargé. Réessaie dans un instant.'
      : 'Impossible de joindre Claude (' + (err && err.message ? err.message : 'erreur réseau') + ').';
  } finally {
    busy = false; $('chatSend').disabled = false;
  }
}

async function send() {
  const q = input.value.trim();
  if (!q || busy) return;
  input.value = '';
  if (hasKey()) await askApi(q); else await openInClaudeAi(q);
  ctxBlock = null;
}

$('fab').onclick = () => { chat.classList.toggle('open'); if (chat.classList.contains('open')) input.focus(); };
$('chatClose').onclick = () => chat.classList.remove('open');
$('chatSend').onclick = send;
input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
window.addEventListener('toeic-key', () => { history = []; clientPromise = null; intro(); });
window.addEventListener('toeic-ask', e => {
  ctxBlock = e.detail.block;
  $('chatCtx').checked = true;
  chat.classList.add('open');
  input.value = e.detail.prompt;
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
});
intro();
