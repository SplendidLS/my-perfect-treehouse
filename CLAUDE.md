# Hinweise für die Weiterentwicklung

- Die js-Dateien sind klassische Skripte, die sich einen globalen Gültigkeitsbereich teilen. Die Reihenfolge in index.html ist wichtig: Was beim Laden ausgeführt wird, darf nur auf Früheres zugreifen.
- Spielstand: `saveData()`, `migrate()` und `load()` in js/ui.js. Neue Felder immer mit Standardwert in `migrate()` ergänzen und `SAVE_VERSION` in js/core.js erhöhen. Bestehende Spielstände müssen weiter laden.
- Geometrien für Figuren und Gegenstände über die Caches `bx`, `cyl`, `G.sph/G.cone/G.ico` und Materialien über `MC()` erzeugen, sonst wächst der Grafikspeicher bei langem Spielen.
- Test: Headless-Chromium mit SwiftShader, three.js lokal einspeisen, `window.__tree.update(dt)` für schnelle Simulation. Lange Simulationen in kleinen Häppchen mit Pausen fahren, sonst verliert SwiftShader den WebGL-Kontext.
- Bei jeder Veröffentlichung die Versionsnummer `?v=` an allen css- und js-Verweisen in index.html erhöhen, damit Browser keine alten Dateien aus dem Cache nehmen.
- Sprache der Oberfläche: Deutsch.
