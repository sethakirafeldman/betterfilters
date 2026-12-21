# BetterFilters

A Chrome Manifest V3 extension that adds an independent, automatically generated filter panel to supported e-commerce collection pages.

## Status

Initial project foundation. The first milestone is the injected panel, conservative storefront detection, and platform-independent filtering primitives. Product extraction and safe grid filtering will be implemented incrementally.

## Requirements

- Node.js 20+
- npm
- Chrome or Chromium-based browser for current development
- Firefox installation instructions are included below; Firefox compatibility is not yet implemented or verified.

## Build

Install dependencies and create a production build:

```bash
npm install
npm run build
```

The extension files are generated in the `dist/` directory.

## Install in Chrome

1. Build the project using the commands above.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** using the toggle in the top-right corner.
4. Select **Load unpacked**.
5. Choose the project's generated `dist/` directory.
6. The BetterFilters extension should appear in your extensions list. Pin it from the puzzle-piece menu if you want quick access.

After making code changes, run `npm run build` again. On the extensions page, click the reload icon on the BetterFilters card, then refresh the storefront tab.

## Install in Firefox

**Firefox installation is not currently supported by this build.** The current extension manifest declares a Chrome-style background service worker. Firefox uses background scripts/event pages for Manifest V3 and does not support `background.service_worker` in the same way. A Firefox-compatible manifest/build is required before the extension can be loaded and tested there.

Once Firefox support is added, the intended developer-install workflow will be:

1. Build the Firefox-compatible extension package.
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Select **Load Temporary Add-on…**.
4. Select the generated Firefox package's `manifest.json` (or its packaged `.zip`/ `.xpi` file, if provided).
5. Firefox will load the add-on temporarily. It will need to be loaded again after restarting Firefox.

See [Mozilla's extension background documentation](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/background) for the background-script compatibility details.

## Development

Start the Vite development server:

```bash
npm run dev
```

For a production build:

```bash
npm run build
```

## Architecture

- `src/content`: content-script entry point, store detection and Shadow DOM mounting.
- `src/adapters`: platform-specific detection and product extraction.
- `src/core`: platform-independent product model and filter engine.
- `src/ui`: React panel.
- `src/storage`: extension preferences.

## MVP constraints

The initial version will filter only products reliably discovered on the current listing page. It must not claim collection-wide results when pagination or lazy loading means only a subset is loaded. Unsupported pages should not be modified.
