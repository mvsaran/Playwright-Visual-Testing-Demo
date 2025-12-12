# 🎭 Playwright Visual Testing Demo

A comprehensive demonstration of visual regression testing using Playwright's screenshot comparison and video recording capabilities to detect UI changes and regressions.

## 📋 Overview

This project showcases how Playwright Test can be leveraged for visual testing through pixel-perfect screenshot comparisons. Visual testing helps catch subtle UI changes that traditional functional tests might miss, such as CSS regressions, layout shifts, color changes, and cross-browser rendering differences.

## 🚀 Getting Started

### 📦 Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### ⚙️ Installation

1. **Clone the repository and install dependencies:**

```bash
npm install
```

2. **Install Playwright browsers:**

```bash
npx playwright install
```

### 🧪 Running Tests

1. **Create baseline screenshots (first-time setup):**

```bash
npx playwright test --update-snapshots
```

This command captures the initial "golden" screenshots that future test runs will compare against.

2. **Execute visual tests:**

```bash
npx playwright test
```

The tests will compare current screenshots against the baseline and report any visual differences.

3. **Generate demo video:**

```bash
npx playwright test tests/demo-video.spec.js --headed
```

This runs a demo test flow in headed mode and records the interaction as a video.

## 🎬 Demo Video

The repository includes a recorded demonstration of the UI flow in multiple formats:

<video controls width="700">
	<source src="demo/demo.mp4" type="video/mp4">
	Your browser does not support the video tag. Download: [demo/demo.mp4](demo/demo.mp4)
</video>

![Demo preview GIF](demo/demo.gif)

## ✨ Why Visual Testing Matters

- **🎯 Pixel-Perfect Validation:** Detects subtle visual changes that functional assertions cannot catch, including CSS regressions, color shifts, spacing modifications, and font rendering issues.

- **⚡ Faster Debugging:** When visual tests fail, diff images clearly highlight what changed, enabling rapid root-cause identification and reducing triage time.

- **🛡️ Comprehensive Coverage:** Catches multiple regression types early in the development cycle:
  - 📐 Layout breaks from CSS modifications
  - 🖼️ Missing or broken assets (images, fonts, icons)
  - 🌐 Cross-browser rendering inconsistencies
  - 📱 Responsive design breakpoints
  - 🎨 Theme and styling regressions

- **📚 Living Documentation:** Screenshots serve as visual documentation of expected UI states.

## 📁 Project Structure

```
.
├── web/                      # Static UI assets for demo
├── server.js                 # Express server to serve the demo UI
├── tests/
│   ├── visual.spec.js        # Visual regression test suite
│   └── demo-video.spec.js    # Demo flow with video recording
├── playwright.config.js      # Playwright configuration
├── demo/
│   ├── demo.mp4             # Recorded demo (MP4 format)
│   ├── demo.webm            # Recorded demo (WebM format)
│   └── demo.gif             # Demo preview (GIF format)
└── scripts/
    └── convert.js           # Video format conversion utility
```

## 🔑 Key Files

- **`web/`** — Minimal static UI used for demonstration purposes
- **`server.js`** — Simple Express server to serve the test application
- **`tests/visual.spec.js`** — Core visual testing suite with baseline and failure scenarios
- **`tests/demo-video.spec.js`** — Interactive demo flow for video recording
- **`playwright.config.js`** — Playwright Test configuration with video recording enabled
- **`demo/`** — Contains recorded demo artifacts in multiple formats

## ⚡ Quick Reference

```bash
# Install all dependencies
npm install

# Install Playwright browsers
npx playwright install

# Create baseline screenshots
npx playwright test --update-snapshots

# Run visual tests
npx playwright test

# Record demo video
npx playwright test tests/demo-video.spec.js --headed

# Convert video formats (optional)
node scripts/convert.js

# View test report
npx playwright show-report
```

## 📊 Understanding Test Results

When visual tests detect differences:
- **🔍 Diff images** are generated showing pixel-by-pixel changes
- **📸 Actual vs Expected** screenshots are saved for comparison
- **🎥 Video recordings** (if enabled) capture the test execution for review
- **📄 HTML reports** provide detailed failure analysis with visual diffs

## 💡 Best Practices

- **✅ Update snapshots intentionally:** Only use `--update-snapshots` when UI changes are deliberate
- **👀 Review diffs carefully:** Always inspect diff images before accepting changes
- **🔒 Use consistent environments:** Run tests in stable environments to avoid flaky failures
- **📝 Version control snapshots:** Commit baseline screenshots to track UI evolution

## 🛠️ Technology Stack

- **🎭 Playwright Test** — Modern end-to-end testing framework
- **🟢 Node.js & Express** — Backend server for serving test application
- **📸 Screenshot Comparison** — Pixel-perfect visual regression detection
- **🎥 Video Recording** — Automated capture of test execution

## 👨‍💻 Author

**Saran Kumar**

## 📄 License

This project is available for demonstration and educational purposes.
