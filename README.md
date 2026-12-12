# EdgeDrift website

Static Astro + TypeScript project for the EdgeDrift prototype. This folder is a standalone website, not the product repository. No account, API key, tracker or runtime service is required. The demo uses local sample arrays only.

## Run (Node 24.24.0, see .nvmrc)

From this folder on macOS or Linux:

```sh
export ASTRO_TELEMETRY_DISABLED=1
npm ci
PUBLIC_HYYERCODE_URL=http://127.0.0.1:4321/ npm run build
npm run preview -- --host 127.0.0.1 --port 4322
```

Open http://127.0.0.1:4322/. Run the studio build separately on port 4321 for the footer link. Press Ctrl+C to stop the preview. For development, use `npm run dev -- --host 127.0.0.1 --port 4322`. In PowerShell use `$env:PUBLIC_HYYERCODE_URL="http://127.0.0.1:4321/"` before the build and remove it afterwards. Set `$env:ASTRO_TELEMETRY_DISABLED="1"` to opt out of CLI telemetry.

For a portable side-by-side build use `PUBLIC_PREVIEW_BASE=/edgedrift/ PUBLIC_HYYERCODE_URL=../hyyercode/ npm run build` and serve the contents of dist/ under /edgedrift/ beside /hyyercode/ on one origin. Use only trusted values for these public build settings. Leave both unset for release: the site then uses / and https://hyyercode.com/. The canonical and social metadata target https://edgedrift.io/ throughout.

## Edit and test

- Page, metadata, diagrams and research: src/pages/index.astro. Theme: src/style.css. Scoped chart and keyboard interaction: src/components/Demo.astro. Local artwork and licensed fonts: public/.
- Tab to the radio group, then use left/right arrows. Baseline is 102 ms, Degradation 328 ms, Recovery 106 ms. The three 60-second views are independent illustrations. They are not a replay of Experiment 5. Check reduced motion, narrow widths, no JavaScript and the parent link.
- The six-node measurements follow the supplied Experiment 5 summary, “Automated Mitigation End-to-End.” Check any future edits against the private research source. The conference link is a program listing, not a manuscript. Do not publish logs, infrastructure identifiers or research files.

## Release proposal only

No workflow is enabled. After explicit approval, verify the intended public edgedrift/edgedrift.github.io repository and both domains. Build with no preview overrides and inspect dist/ and the full proposed repository for private material; the template's automatic checks are limited. Set Pages to GitHub Actions, restrict the github-pages environment to main and review action versions. Move release/pages.yml.example to .github/workflows/pages.yml only when authorized. PRs build only; successful main pushes upload dist/ and deploy through the protected environment. See [GitHub Pages workflow guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

Verify the github.io site before any separately approved custom-domain cutover. Preserve the last good commit and prior DNS inventory for rollback. Do not publish any code or change DNS, forwarding, nameservers or EC2 as part of design review.
