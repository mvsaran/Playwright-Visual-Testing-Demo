# Playwright Visual Testing Demo

This small demo shows how to use Playwright Test for visual testing with screenshots to catch UI regressions.

Getting started
# Playwright Visual Testing Demo

This repository demonstrates Playwright visual testing using screenshot comparisons and recorded video to catch UI regressions.

Getting started

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers:

```bash
npx playwright install
```

3. Create baseline screenshots (first run):

```bash
npx playwright test --update-snapshots
```

4. Run tests:

```bash
npx playwright test
```

Generate a demo video (recorded by Playwright)

There is a demo test that records a short UI flow. Run it in headed mode to produce the recording:

```bash
npx playwright test tests/demo-video.spec.js --headed
```

Embedded demo

The recorded demo is included in the repository in multiple formats. The MP4 (preferred) is embedded below, with a WebM source fallback and a GIF preview.

<video controls width="700">
	<source src="demo/demo.mp4" type="video/mp4">
	Your browser does not support the video tag. Download: [demo/demo.mp4](demo/demo.mp4)
</video>

![Demo preview GIF](demo/demo.gif)

Why visual testing helps

- **Pixel-level checks:** Screenshot comparisons detect visual changes that functional assertions may miss (CSS regressions, color changes, spacing shifts).
- **Faster triage:** When a visual test fails, the diff image and recorded video show exactly what changed, which speeds up root-cause analysis.
- **Catch regression types early:** Layout breaks from CSS changes, missing assets, or cross-browser differences are easier to spot.

Files of interest

- `web/` — a minimal static UI used for the demo
- `server.js` — simple Express server to serve `web/`
- `tests/visual.spec.js` — baseline + failing visual test
- `tests/demo-video.spec.js` — demo flow used to record a short video
- `playwright.config.js` — Playwright Test configuration (recording enabled)
- `demo/demo.mp4`, `demo/demo.webm`, `demo/demo.gif` — recorded demo artifacts

Repro steps (summary)

```bash
npm install
npx playwright install
npx playwright test --update-snapshots   # create baseline screenshots
npx playwright test                       # run checks (will show diffs)
npx playwright test tests/demo-video.spec.js --headed  # record demo video
node scripts/convert.js                   # convert webm to MP4/GIF (if needed)
```

If you'd like, I can optimize the GIF, remove the raw `webm`, or add a CI job that publishes the HTML report and artifacts.
