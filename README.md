# BetterFilters

A Chrome Manifest V3 extension that adds an independent, automatically generated filter panel to supported e-commerce collection pages.

## Status

Initial project foundation. The first milestone is the injected panel, conservative storefront detection, and platform-independent filtering primitives. Product extraction and safe grid filtering will be implemented incrementally.

## Requirements

- Node.js 20+
- npm
- Chrome or Chromium-based browser

## Development

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
```

Load the generated `dist` directory in `chrome://extensions` with Developer mode enabled.

## Architecture

- `src/content`: content-script entry point, store detection and Shadow DOM mounting.
- `src/adapters`: platform-specific detection and product extraction.
- `src/core`: platform-independent product model and filter engine.
- `src/ui`: React panel.
- `src/storage`: extension preferences.

## MVP constraints

The initial version will filter only products reliably discovered on the current listing page. It must not claim collection-wide results when pagination or lazy loading means only a subset is loaded. Unsupported pages should not be modified.
