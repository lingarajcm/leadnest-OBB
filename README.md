# LeadNest OBB

Progressive Web App (PWA) wrapper for **LeadNest OBB**, loading the Google Apps Script web app inside an installable shell.

## Links
- **GitHub Pages:** `https://lingarajcm.github.io/leadnest-obb/`
- **Apps Script Web App (`/exec`):** `https://script.google.com/macros/s/AKfycbyuZPRuGY4y4qHVSgqKC6x4b549Lm7SWtiH6D3hdUn_AB9p3k4R4BQLB47JVOdPDLi47Q/exec`

## Repository Files
- `config.json` — Active `/exec` URL, app name, and release tag (`obb-v1`)
- `index.html` — Full-viewport iframe loader and service worker registration
- `manifest.json` — PWA metadata and `Logo.png` icon bindings
- `sw.js` — Cache-first static asset worker (`leadnest-obb-v1`) with network pass-through for Apps Script
- `Logo.png` — App icon shared with LeadNest Pro

## Updating Deployments
- **Code/UI edits in Apps Script:** Deploy a **New version** on the existing deployment so the `/exec` URL stays unchanged.
- **New deployment URL:** Update `execUrl` in `config.json` and `EXEC_URL` in `sw.js`, bump `CACHE_NAME`, and hard-refresh or reinstall the PWA.
