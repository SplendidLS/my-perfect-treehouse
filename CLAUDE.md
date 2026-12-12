# Hinweise für die Weiterentwicklung

- Die js-Dateien sind klassische Skripte, die sich einen globalen Gültigkeitsbereich teilen. Die Reihenfolge in index.html ist wichtig: Was beim Laden ausgeführt wird, darf nur auf Früheres zugreifen.
- Spielstand: `saveData()`, `migrate()` und `load()` in js/ui.js. Neue Felder immer mit Standardwert in `migrate()` ergänzen und `SAVE_VERSION` in js/core.js erhöhen. Bestehende Spielstände müssen weiter laden.
- Geometrien für Figuren und Gegenstände über die Caches `bx`, `cyl`, `G.sph/G.cone/G.ico` und Materialien über `MC()` erzeugen, sonst wächst der Grafikspeicher bei langem Spielen.
- Test: Headless-Chromium mit SwiftShader, three.js lokal einspeisen, `window.__tree.update(dt)` für schnelle Simulation. Lange Simulationen in kleinen Häppchen mit Pausen fahren, sonst verliert SwiftShader den WebGL-Kontext.
- Bei jeder Veröffentlichung die Versionsnummer `?v=` an allen css- und js-Verweisen in index.html erhöhen, damit Browser keine alten Dateien aus dem Cache nehmen.
- Sprache der Oberfläche: Deutsch.
- Echte Grafik: Assets in tools/assets/manifest.mjs eintragen und mit `node build.mjs <name>` bauen. Im Spiel nie auf ein Modell warten: `withModel(k,parent,ersatz,echt)` baut erst die eingebaute Grafik und tauscht später, `instModel()` für viele Kopien, `retex()` für Materialien. Bei geänderten Assets `ASSET_V` in js/assets.js erhöhen.
- Sammel-Modelle von Poly Haven (mehrere Pflanzen oder Steine nebeneinander) mit `set: true` bauen; jede Variante wird dann einzeln platziert. Größe über `w` (Breite) und `hmax` steuern, nicht nur über die Höhe.
- Poly-Haven-Pflanzen und -Bäume sind Fotoscans mit sehr vielen Dreiecken. Bäume (oft Millionen Dreiecke) eignen sich nicht direkt.
