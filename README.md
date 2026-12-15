# Kroko Illustration

Astro-Portfolio für Illustrationen. Inhalte und Medien liegen im Repository; die statische Website wird mit GitHub Pages veröffentlicht.

## Lokal entwickeln

Voraussetzung: Node.js 22.23.4 oder neuer.

```sh
npm install
npm run dev
```

`npm run build` erstellt die statische Seite in `dist/`.

## Projekte über die CMS-Maske bearbeiten

Die Projekte werden in `src/content/projects.json` gepflegt. Die Bearbeitungsmaske unter `/admin/` enthält Titel, URL-Slug, Reihenfolge, Kategorie, Tags, Frontpage-Cover samt Alternativtext, Galerie, Auftraggeber und Beschreibungen.

Für lokale Änderungen:

1. Terminal 1: `npm run dev`
2. Terminal 2 im Repository: `npx decap-server`
3. Öffne `http://localhost:4321/admin/index.html`

Der lokale Proxy schreibt Änderungen direkt in die Dateien dieses Repositorys. Er ist nur für die lokale Entwicklung gedacht; nicht öffentlich ins Netzwerk freigeben.

Für die CMS-Maske auf GitHub Pages muss ein GitHub-OAuth-Backend eingerichtet werden. Decap CMS kann auf GitHub Pages nicht direkt mit GitHub OAuth handeln, da GitHub dafür einen Server benötigt. `repo` in `public/admin/config.yml` ist bereits auf `jonasmessmer/portfolio` gesetzt.

Eine einfache Option ist ein separater Netlify-Site für die Authentifizierung:

1. `site_domain` in `public/admin/config.yml` muss der primären Netlify-Domain des Authentifizierungsprojekts entsprechen (aktuell `portfolio-2qpu.netlify.app`).
2. Auf Netlify eine separate Site erstellen und dort GitHub als OAuth-Provider aktivieren.
3. In GitHub unter **Settings → Developer settings → OAuth Apps** eine OAuth-App anlegen. Als Homepage-URL `https://jonasmessmer.github.io/portfolio/` und als Callback-URL `https://api.netlify.com/auth/done` eintragen.
4. Client-ID und Client-Secret der OAuth-App bei Netlify hinterlegen und die CMS-Maske neu veröffentlichen.

## GitHub Pages veröffentlichen

1. Ein GitHub-Repository erstellen und dieses lokale Repository als `main`-Branch dorthin pushen.
2. In GitHub unter **Settings → Pages** **GitHub Actions** als Quelle wählen.
3. Weitere Pushes auf `main` bauen und veröffentlichen die Website automatisch. Der Workflow kann auch manuell über **Actions** gestartet werden.

`astro.config.mjs` und der Deploy-Workflow berücksichtigen automatisch den Repository-Unterpfad bei GitHub-Pages-Projektseiten. Das Repository-Ziel ist `jonasmessmer/portfolio`.

## Weitere Inhalte

- Vorstellung, Kontakt und Layout: `src/pages/about.astro` und `src/layouts/SiteLayout.astro`
- Projekttexte und Bildpfade: `src/content/projects.json`
- Bilder: `public/images/`; Videos: `public/videos/`
- CMS-Konfiguration: `public/admin/config.yml`

Die bestehenden Beispieltexte und Beispielgrafiken vor einer Veröffentlichung durch finale Inhalte ersetzen.
