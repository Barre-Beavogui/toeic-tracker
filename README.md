# Objectif TOEIC : cours quotidiens et suivi

Site statique (GitHub Pages) pour préparer le TOEIC Listening and Reading, de 360 vers 750-850, examen le 1er mars 2027.

## Ce que fait le site

- **Un cours complet chaque jour**, du 2 décembre à l'examen, en 4 phases : les bases (grammaire et vocabulaire), Listening, Reading, tests blancs.
- **Adapté au temps disponible** : choisis 30 min, 1 h, 2 h, 3 h ou 4 h (ou un nombre de minutes), le cours du jour est recalculé.
- **Contenu intégré** : 18 leçons de grammaire Part 5 avec plus de 170 questions corrigées, 400 mots de vocabulaire TOEIC avec prononciation et quiz, exercices d'écoute Parts 1 à 4 lus par la voix anglaise du navigateur, textes Part 6 et Part 7.
- **Correction immédiate** avec explications, taux de réussite, série de jours validés, calendrier, journal des scores et graphique de progression.
- **Ton prof Claude** : bouton « 💬 Claude » pour poser une question ou faire expliquer ses erreurs. Sans clé API, le site ouvre Claude.ai avec la question, le cours du jour et les erreurs déjà remplis. Avec une clé API Anthropic (Réglages), la discussion se fait dans la page ; la clé reste dans le navigateur et n'est envoyée qu'à `api.anthropic.com`.

Les données restent dans le navigateur (localStorage). Export et import en JSON dans les Réglages.

## Structure

- `index.html`, `css/style.css`
- `js/app.js` : planning, génération du cours du jour, exercices, suivi
- `js/content-*.js` : contenu pédagogique (grammaire, vocabulaire, écoute, lecture)
- `js/claude.js` : panneau de discussion avec Claude ; `js/vendor/anthropic-sdk.js` : SDK officiel `@anthropic-ai/sdk` 1.16.0 empaqueté pour le navigateur
- `cours/` : fiches de cours

Pour tester en local : `python3 -m http.server` puis ouvrir http://localhost:8000.
