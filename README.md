# Lianghan Jiang — Portfolio

React + Vite personal portfolio site. Built for COMP229 Assignment 4 (Testing & Deployment).

## Pages
Home, About, Projects, Education, Services, Contact — routed with React Router.

## 1. Local setup

```bash
npm install
npm run dev        # http://localhost:5173
```

## 2. Unit tests (Vitest + React Testing Library)

```bash
npm test
```
Covers `Navbar`, `Home`, and `Contact` (form fill-in + submit + alert + navigation).
Take a screenshot of the passing output for the assignment submission.

## 3. E2E tests (Cypress)

```bash
npm run dev &                # terminal 1 — keep the dev server running
npx cypress open              # terminal 2
```
Select **E2E Testing → Chrome → Start E2E Testing**, then run `portfolio-flow.cy.js`.
It covers navigation across every page, the Home → About "Learn More" link, the
Projects cards, and a full Contact form submission. Record the run (`Cmd+Shift+5`
on macOS) for the assignment submission.

## 4. Performance optimizations already applied

- All screenshot/photo assets in `src/assets/` were resized and re-compressed
  (2940×1912 screenshots down to 900px wide, photo down to 440px) — total image
  weight dropped from ~2.0 MB to ~490 KB.
- Routes are code-split with `React.lazy` + `Suspense` in `src/App.jsx`, so each
  page's JS only downloads when the user navigates to it (verify with `npm run
  build` — you'll see separate small chunks per page instead of one big bundle).
- `loading="lazy"` added to all `<img>` tags below the fold.

You can additionally run a Lighthouse audit (Chrome DevTools → Lighthouse tab) on
the deployed site and screenshot the performance score for the assignment.

## 5. Deployment (Netlify)

1. Push this repo to GitHub.
2. https://app.netlify.com → **Add new site → Import an existing project** → pick
   this repo.
3. Build settings: **Build command** `npm run build`, **Publish directory** `dist`.
4. Deploy. Netlify auto-detects Vite and redeploys on every push to `main`.
5. Add a `public/_redirects` file with `/*    /index.html   200` so client-side
   routes (e.g. `/about`) don't 404 on refresh — see `public/_redirects`.

## 6. CI/CD demo

1. `git checkout -b feature/update-content`
2. Edit any page (e.g. add a sentence to `Home.jsx`), commit, push.
3. Open a PR on GitHub and merge into `main`.
4. Netlify auto-redeploys — refresh the live URL.
5. Screenshot the site before and after the change.
