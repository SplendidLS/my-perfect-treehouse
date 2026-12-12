# My Perfect Treehouse

Ein 3D-Browsergame im Stil von „My Perfect Hotel“: Auf einer Waldlichtung steht nur ein riesiger Baum. Daraus wird Schritt für Schritt ein Baumhaus-Resort mit Rezeption, Zimmern, Kronen-Etage, Königssuite, Restaurant (vom Burger-Imbiss bis zum Fünf-Sterne-Haus), Pool mit Rutsche, Streichelzoo, Gemüsegarten, Kiosk, Modegeschäft und dem Wilden Wald mit Trollen, Runentor und der Höhle des Ober-Trolls.

Spielen: https://splendidls.github.io/my-perfect-treehouse/

Steuerung: WASD oder Pfeiltasten, auf dem Handy mit dem Finger ziehen. Der Shop rechts unten enthält Zimmer-Upgrades, Personal (mit eigenen Namen), Küche, Ausbau, Deko und unter „Du“ die Spielstand-Sicherung.

## Aufbau

| Datei | Inhalt |
|---|---|
| index.html | Seitengerüst und HUD |
| css/style.css | Gestaltung der Oberfläche |
| js/core.js | Renderer, Licht, Texturen, Materialien, Sound |
| js/world.js | Landschaft, Wilder Wald, Bildschirm-Beschriftungen |
| js/data.js | Räume, Bauplätze, Wegenetz, Kollision |
| js/actors.js | Figuren, Gerichte, tragbare Gegenstände |
| js/buildings.js | Alle Bauwerke, Deko, Shop-Daten |
| js/people.js | Spieler, Personal, Gäste, Bauplätze |
| js/ui.js | Eingabe, Shop, Herausforderungen, Speichern, Level |
| js/forest.js | Abenteuer im Wilden Wald |
| js/game.js | Spiellogik, Hinweise, Render-Schleife |

Keine Build-Schritte. three.js r128 wird von cdnjs geladen. Der Spielstand liegt versioniert im `localStorage` (Schlüssel `treehouse3d_v2`, Feld `v`) und lässt sich im Shop als Datei sichern und laden.
