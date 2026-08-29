# TOEFL Mock Practice

A React + Vite web app for practicing TOEFL-style mock tests. Covers all four sections —
Reading, Listening, Speaking, and Writing — with timed mock tests, automatic scoring and
answer review, self-evaluation for the subjective sections, and browser-based progress tracking.

> Practice/study tool only. Not affiliated with or endorsed by ETS. Scores are approximate
> estimates for practice purposes.

## Features

- **Reading** — 3 academic passages with 12 auto-scored multiple-choice questions and explanations.
- **Listening** — 3 simulated lectures/conversations with transcript-based questions (12 total), auto-scored.
- **Speaking** — 4 independent/integrated prompts with preparation + speaking timers, optional
  in-browser recording, and self-evaluation (delivery, language use, topic development).
- **Writing** — Integrated and independent essays with timers, live word counts, and self-review guidance.
- **Full Timed Mock Test** — all four sections in sequence, with section timers and an optional
  untimed mode.
- **Progress tracking** — attempt history and per-section accuracy saved to your browser via
  localStorage.

## Getting Started

Requires [Node.js](https://nodejs.org) 18+.

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
```

Production build:

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Deploying to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo.
3. Vercel auto-detects Vite. Keep the defaults:
   - Framework Preset: **Vite** (or "Other")
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**. Done — your site is live on a `*.vercel.app` URL.

The included `vercel.json` configures a SPA rewrite so client-side routing works on the
deployed site.

## Project Structure

```
src/
  main.jsx            # entry point (router + progress provider)
  App.jsx             # layout, navigation, routes
  components/
    Home.jsx          # landing page + section selection
    ChoiceQuiz.jsx    # reusable timed multiple-choice engine (reading/listening)
    SpeakingPractice.jsx
    WritingPractice.jsx
    ListeningBody.jsx
    MockTest.jsx      # full test flow
    Progress.jsx      # progress dashboard
  data/               # question banks (reading, listening, speaking, writing)
  context/            # ProgressContext (localStorage persistence)
  hooks/              # useCountdown timer
  utils/scoring.js    # scoring + scaled-score estimation
  styles/index.css    # global dark theme
```

## Running the Tests / Lint

This project has no unit tests or lint configuration yet. `npm run build` acts as the check.

## Notes on Authenticity

Reading and Listening are auto-scored. Speaking and Writing responses depend on human judgment;
use the built-in self-evaluation criteria to estimate your performance. To make the Listening
section more realistic, you can later replace the simulated transcripts with actual audio files
(e.g., host MP3s in `public/` and reference them in `src/data/listeningData.js`).
