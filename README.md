# Playwright checks for AI-built apps

Drop-in Playwright tests that catch the bugs AI coding agents introduce most often: broken layouts on phones, text overflow, console errors, missing page titles, images without alt text, and buttons without a pointer cursor.

They are generic: point them at any web app with `BASE_URL` and a list of routes.

## Quick start

```bash
npm i -D @playwright/test
npx playwright install chromium
BASE_URL=http://localhost:3000 ROUTES="/,/pricing,/dashboard" npx playwright test
```

## Checks

| File | Catches |
|------|---------|
| [checks/no-console-errors.spec.ts](checks/no-console-errors.spec.ts) | JavaScript errors and 5xx responses on load |
| [checks/no-horizontal-overflow.spec.ts](checks/no-horizontal-overflow.spec.ts) | Elements wider than a 375 px phone screen |
| [checks/pointer-cursor.spec.ts](checks/pointer-cursor.spec.ts) | Enabled buttons and links without `cursor: pointer` |
| [checks/page-meta.spec.ts](checks/page-meta.spec.ts) | Missing or duplicate `<title>`, missing meta description |
| [checks/images-have-alt.spec.ts](checks/images-have-alt.spec.ts) | Images without `alt` text |

## Use them with an agent

Add to your `AGENTS.md`:

```
Before saying a UI task is done, run: npx playwright test and show the output.
```

Agents are good at fixing a concrete failing check, and bad at noticing these problems by themselves.

## Why

Written while building [Ninja Builder](https://ninjabuilder.app), a desktop app that drives Claude, ChatGPT/Codex, Gemini, Copilot or local models with agents that build and then check their work in a live preview. These are the checks that caught the most regressions.

## License

MIT
