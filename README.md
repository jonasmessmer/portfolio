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

Die Projekte werden in `src/content/projects.json` gepflegt. Die Bearbeitungsmaske unter `/admin/` enthält Titel, URL-Slug, Reihenfolge, Kategorie, Tags, Frontpage-Cover samt Alternativtext, Galerie, Auftraggeber und Beschreibungen. Als Cover sind auch GIFs und Videos möglich; Videos werden auf der Startseite stumm und in Endlosschleife abgespielt.

Für lokale Änderungen:

1. Starte `npm run dev`.
2. Öffne `http://localhost:4321/admin/index.html` in Chrome oder einem anderen Chromium-basierten Browser.
3. Wähle **Work with Local Repository** und anschließend den Ordner dieses Repositories.

Sveltia CMS bearbeitet die lokalen Dateien direkt; ein Proxy-Server ist nicht erforderlich. Der lokale Workflow benötigt die File System Access API und funktioniert derzeit nicht in Firefox oder Safari.

Für die CMS-Maske auf GitHub Pages verwendet Sveltia CMS einen GitHub-Token:

1. Erstelle auf GitHub ein **Fine-grained personal access token**.
2. Beschränke den Repository-Zugriff auf `jonasmessmer/portfolio`.
3. Erteile unter **Repository permissions** die Berechtigung **Contents: Read and write**. **Metadata: Read-only** wird automatisch ergänzt.
4. Öffne `/admin/`, wähle **Sign in with Token** und füge den Token dort ein. Der Token wird im lokalen Browserspeicher abgelegt; teile ihn nicht im Chat.

Die CMS-Konfiguration ist auf `jonasmessmer/portfolio` und den Branch `main` festgelegt. Eine Netlify-OAuth-Konfiguration ist für diese Anmeldung nicht erforderlich.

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
