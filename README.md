# Advanced E-commerce Frontend (Vite + React + Bootstrap)

Quick start:

```bash
npm install
npm run dev
```

Run tests:

```bash
npm test
```

Create production build and analyze bundle:

```bash
npm run build
npm run analyze
```

This scaffold includes routing, a `Header` component, a sample `Home` product list, and a `Product` page. It also includes:
- Unit test setup with `vitest` and a sample test.
- A GitHub Actions CI workflow at `.github/workflows/ci.yml` that runs tests, builds, and audits dependencies.
- A basic service worker and bundle visualizer integration.

Before submitting:
- Replace placeholder product data in `src/data/products.js` with real API integration.
- Run `npm run build` and inspect `dist/stats.html` (generated when running `npm run analyze`).
- Run Lighthouse or `npm audit` and address critical findings.

