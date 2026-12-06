# Soap

**Live site:** [https://dancq.github.io/Soap-Calculator/](https://dancq.github.io/Soap-Calculator/)

A soap calculator for solid bars and liquid soap. Weigh lye from real oil SAP values, read what each oil does in the finished soap, and save recipes on the device.

Solid bars use sodium hydroxide. Liquid soap uses potassium hydroxide, with a purity adjustment for commercial KOH. Recipes stay in the browser on the phone that saved them.

## Run

```bash
npm install
npm run dev
```

Open the app, then on Android Chrome use the menu and choose **Install app** or **Add to Home screen**.

Always weigh the lye. The SAP numbers are typical averages for each oil. If a specific lot prints a different saponification value, use that instead of the library number.

## Deploy

Pushes to `main` build a static client (`npm run build:pages`) and publish it with `.github/workflows/pages.yml`. The site is served from `/Soap-Calculator/`. The calculator runs in the browser and recipes stay in localStorage. `npm run dev` and the Vercel server build are unchanged. Pages has to be set once, in the repository settings, to deploy from GitHub Actions.
