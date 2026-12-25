# alfre4export-web

Web estática de ALFRE4EXPORT S.L. (https://www.alfre4export.com) para GitHub Pages.

- Contenido = salida de `node src/build.mjs --publish --out=<este repo>` del proyecto web (ES `/`, FR `/fr/`, EN `/en/`).
- `CNAME` = `www.alfre4export.com` · `.nojekyll` evita el procesado Jekyll.
- Pages: Settings → Pages → Source: «Deploy from a branch» → `main` / `(root)`. Custom domain: `www.alfre4export.com` (verificar el dominio antes con el registro TXT que indique GitHub).
