# Math Map

A question-led course that connects basic arithmetic to university mathematics. This is the 33-lesson release: six foundations lessons, 21 university starter lessons, and six follow-ups. Each lesson has a short silent video with a text transcript and an interactive exercise. The branch map explains how questions connect; the course plan gives direct access to each lesson.

**Live demo:** [Math Map: 33 Lessons](https://files.instinct.com/bn0hmf6umb6y-math-map-33-lessons)

## Run it locally

Use Node.js 22.12 or newer. From the repository root:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. No account or API key is needed.

## Deploy

Run `npm ci` and `npm run build`, then publish the `dist/` folder to any static host. Use `npm run preview` to check the production build first. Lesson URLs use hash routing so they work after reload without server redirects.

## Where to edit

| File | What it does |
| --- | --- |
| `App.tsx` | Foundations lessons, question links, the branch map, lesson views, and exercises |
| `university.ts` | University lesson content, exercises, and further reading |
| `media.ts` | Original lesson clips, posters, and transcripts |
| `style.css` | Course design and responsive layout |
| `main.tsx`, `ui.tsx` | App startup, navigation setup, and small interface controls |

The site uses React, TypeScript, CSS, and Vite. This standalone copy keeps the published course content and media, with standard React navigation in place of the demo host's navigation wrapper. It does not change the live demo.
