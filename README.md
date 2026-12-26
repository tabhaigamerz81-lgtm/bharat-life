# BHARAT LIFE

Browser game built with Vite and Three.js. The project is multi-file on purpose: keep it that way.

## Preview workflow (no terminal)

Option A, recommended: StackBlitz from GitHub
1. Push this folder to a GitHub repository (or upload the folder to one).
2. Open `https://stackblitz.com/github/<your-user>/<your-repo>`.
3. StackBlitz installs dependencies and runs `npm run dev` from `.stackblitzrc`.
4. The preview appears on the right. Each file saved in the editor hot-reloads in the preview.
5. Browser errors show in the preview's console. Compile errors show as an overlay in the page.

Option B: local dev server, started once
1. In the project folder run `npm install` once, then `npm run dev`.
2. The browser opens at http://localhost:5173. Leave the server running; edits reload automatically.
3. Other devices on the same network can use the address shown in the terminal.

Option C: static fallback without installing anything
Run `python3 -m http.server 8000` in the project folder and open http://localhost:8000. This needs the CDN for three.js (internet). Changes need a manual refresh.

## Notes

- `index.html` also includes an import map that loads three.js from a CDN. This is a fallback for Option C only; Vite uses the local `node_modules` copy.
- `src/boot.js` is the entry point. It reports startup failures on the page, not only in the console.
- The village is built procedurally. Optional GLB models go in `public/models/village/` (see `src/world/village/VillageBuilder.js`).
