# alfre4export-web

Web estática de ALFRE4EXPORT S.L. (https://www.alfre4export.com) para GitHub Pages.

- Contenido = salida de `node src/build.mjs --publish --out=<este repo>` del proyecto web (ES `/`, FR `/fr/`, EN `/en/`).
- `CNAME` = `www.alfre4export.com` · `.nojekyll` evita el procesado Jekyll.
- Pages: Settings → Pages → Source: «Deploy from a branch» → `main` / `(root)`. Custom domain: `www.alfre4export.com` (verificar el dominio antes con el registro TXT que indique GitHub).
- Repositorio PRIVADO/VACÍO hasta que Alfredo dé el OK. El plan gratuito de GitHub NO sirve Pages desde repos privados: al publicar hay que pasarlo a público (solo contiene la web ya pública; nunca `estudio/` ni `fuente/`).
