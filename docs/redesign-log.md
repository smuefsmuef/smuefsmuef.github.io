# Redesign-Log

Entscheidungen aus dem Style-Lab (`mockups/`, lokal: `http://localhost:4100/mockups/`).

## Runde 1 — vier Richtungen

| Mockup | Kern |
|---|---|
| A · Höhle | Warm & dunkel, riesige schmale Typo (Anton), Creme/Ocker, Foto im Hero, Bilderspur am Cursor, Projekt-Vorschau folgt der Maus, Film-Korn |
| B · Stein | Hell & ruhig, Steingrau + Rostrot, Mono-Labels, Felszeichnung zeichnet sich selbst, Zielgruppen-Umschalter, Karten |
| C · Pop | Bunt, dicke Konturen + harte Schatten, Skills-Laufband, Sticker, 3D-Tilt, wechselnde Rolle |
| D · Immersiv | Foto-first, Serif (Fraunces), Masken-Reveal, horizontale Projekt-Galerie, eigener Cursor |

### Ergebnis Runde 1 (2026-12-11)
- Favorit: **D · Immersiv**, dann **A · Höhle**. B (Stein) und C (Pop) fallen weg.

## Runde 2 — sechs Kombinationen aus D + A (`combo.html?v=…`)

| Variante | Farben | Hero | Projekte |
|---|---|---|---|
| E · Ocker-Nacht | Erdbraun / Creme / Ocker | Vollbild-Foto + Serif-Headline (D) | horizontale Galerie |
| F · Riesig über Foto | Schwarz / Weiss / Lime | Riesiges PETRA/KOHLER (Anton) über S/W-Foto | Liste mit Maus-Vorschau |
| G · Salbei & Terrakotta | Waldgrün / Creme / Terrakotta | Geteilt: Name links, Foto im Bogen rechts | horizontale Galerie |
| H · Mitternacht & Koralle | Nachtblau / Koralle | Foto im Kreis, öffnet sich beim Scrollen | Liste mit Maus-Vorschau |
| I · Papier hell | Papier / Schwarz / Ocker | Foto in den Buchstaben, zoomt beim Scrollen | horizontale Galerie |
| J · Bordeaux & Gold | Bordeaux / Rosé / Gold | Riesiger Name (Playfair) über Foto | Liste mit Maus-Vorschau |

Gemeinsam: Wort-für-Wort-Intro, Film-Korn, Reveals, eigener Cursor (ausser J).

### Ergebnis Runde 2 (2026-12-11)
- **Nein:** Bilder bei Hover (Bilderspur am Cursor, Projekt-Vorschau an der Maus) → überall entfernt.
- **Ja:** Immersiv (D), Höhle (A), F · Riesig über Foto.
- **Farben:** Mitternacht & Koralle (H) und Silber gefallen.

## Runde 3 — Empfehlung: Mitternacht · Silber · Koralle
Begründung: Foto-first zeigt Petra als Fotografin; der riesige Name gibt Selbstbewusstsein; Nachtblau wirkt ruhig/vertrauenswürdig und lässt Fotos leuchten; Silber erinnert an Stein/Felszeichnungen (artelithica); Koralle sparsam für Wärme.

| Variante | Hero |
|---|---|
| K · Mitternacht-Silber, riesig | Riesiger schmaler Name (Big Shoulders) in gebürstetem Silber über dem Foto |
| L · Mitternacht-Silber, Foto | Vollbild-Foto mit grosser silberner Serifen-Headline (Instrument Serif) |

Beide: horizontale Projekt-Galerie, Serif-Intro, Film-Korn, eigener Cursor, Koralle als Akzent.

### Ergebnis Runde 3 (2026-12-11)
- **Ja:** K · Mitternacht-Silber, riesig → weiterverfolgen. Wunsch: evtl. mehr Weiss, oder Farben passend zu Petras Fotos.

## Runde 4 — K mit Petras eigenen Fotos
Fotos (Originale in `_photos-original/`, nicht im Repo; Web-Versionen in `mockups/photos/`, max. 1800 px, keine GPS-/Kamera-/Datumsdaten): rot (Rot auf Türkis), bullaugen, palmen, sandsteine, rost.

| Variante | Hero-Foto | Grund | Schrift / Akzent |
|---|---|---|---|
| M · Palmen-Nacht | palmen | Nachtblau (dunkel) | Silber / Koralle |
| N · Palmen, viel Weiss | palmen | Weiss | Nachtblau / Koralle |
| O · Bullaugen, Sepia-Silber | bullaugen | warmes Off-White | Graphit / Bernstein |
| P · Rot auf Türkis | rot | fast Weiss | Petrol / Rot |
| Q · Sand & Schiefer | sandsteine | Sand-Weiss | Schiefer / Schieferblau |
| R · Rost & Schiefer | rost | dunkler Schiefer | Silber / Rost |

Neu in allen: Foto-Band «Through my lens» mit allen fünf Fotos (Parallax).

### Nachtrag: sechstes Foto «roststeine» (Rost-/Schiefersteine, Hochformat)
| Variante | Idee |
|---|---|
| S · Name in Stein | Name mit Stein-Foto gefüllt (wie in Fels gehauen), dunkler Schiefer, Rost-Akzent, Zoom in den Stein beim Scrollen |
| T · Rost-Stein, hell | Stein-Foto abgedunkelt als Hero, Silber-Name, danach helle Seite mit Rost-Akzent |

### Ergebnis Runde 4 (2026-12-11)
- **Wichtig:** Petra ist **nicht Fotografin**. Fokus bleibt immer **Product Owner / Projektleitung**. Fotos = Stimmung, kein Thema → Foto-Band «Through my lens» entfernt.
- **Ja:** Rost & Schiefer, hell.
- **Nein:** Grosser Name direkt auf dem Foto — schwer lesbar, stört.
- Alle anderen Varianten aus der Auswahl entfernt (Dateien bleiben lokal).

## Runde 5 — Rost & Schiefer hell, Produkt-Fokus
Gemeinsam: Hero zeigt Rolle («Product Owner · Project Lead · Zurich»), Kernaussage («Leading digital products end to end — from requirements and stakeholder alignment to shipped features.») und Buttons «See projects» / «Experience». Reihenfolge: Hero → What I do → Projekte → Experience → About → Kontakt.

| Variante | Hero |
|---|---|
| U · Split | Name + Rolle + Buttons links auf Hellgrund, Foto separat rechts |
| V · Name oben, Foto-Band | Riesiger Name über volle Breite, darunter Rolle + Buttons, Foto als Band unten |
| W · Foto gedämpft | Foto vollflächig, stark schiefer-abgedunkelt, Name massiv weiss |

### Ergebnis Runde 5 (2026-12-11)
- **Gewählt: W · Foto gedämpft.**
- Texte wie vorher (About → Work → Experience, «Things I made, wrote & led.»), nicht die Produkt-Umformulierung.
- Alle Fotografin-Bezüge entfernt (Rolle «Photographer», Foto-Band). Hero: Label, Name, Buttons «See projects» / «Experience».

## Sicherheit / Abhängigkeiten
- 2026-12-11: `gsap@3.15.1` und `lenis@1.3.30` exakt gepinnt (keine Install-Skripte, Integrity-Hash im Lockfile). GSAP 4 Beta bewusst nicht verwendet.
- 2026-12-11: `npm audit fix` (ohne `--force`): 38 → 12 Lücken. Rest betrifft Build-Tools (tar, minimatch, zod via @nuxt/content); Fix würde @nuxt/content auf v2 zurückstufen → bewusst offen gelassen.
- Fonts: im Lab via Google Fonts, final selbst gehostet.
- Akzent: statt Rost ein Steingrün (#4e7462, aus den grünlichen Flecken der Steine); Hero-Tönung leicht grün-schiefer.
- Neu zum Vergleich: X · Pastell-Oliv (Flächen #b9c191 mit dunkler Button-Schrift, Text-Akzent #66703f, Grund #f3f2ea, Hero oliv-schiefer getönt).
- **Entscheid (2026-12-11): X · Pastell-Oliv** ist die gewählte Richtung.

## Umsetzung in Nuxt (2026-12-11)
- Startseite nach X gebaut: `HomeHero`, `HomeAbout`, `HomeWork` (horizontale Projekt-Galerie), `HomeExperience`, `HomeContact`; alte Startseiten-Komponenten entfernt.
- Farben/Schriften als Design-Tokens in `app/assets/css/main.css` (hell + dunkel) → `/experience` und `/projects` ziehen mit.
- Schriften selbst gehostet (`@fontsource/*` 5.3.0, exakt gepinnt, ohne Install-Skripte) → keine Anfragen mehr an Google Fonts.
- Animationen: `app/plugins/motion.client.ts` (GSAP + Lenis, lokal gebündelt), bei Reduced Motion aus. Eigener Cursor nur mit Maus.
- Hero-Foto `public/images/hero-stones.jpg` (1500 px, ohne Metadaten).
- `npm run generate` ohne Fehler. Noch nicht committet, nicht live.
- Blogpost «KI-gestützte Redaktion mit Superblökkli» (Liip, 07.12.2026) ergänzt: erste Projektkarte auf der Startseite, oben auf /projects (Blogposts jetzt neuste zuerst). Noch ohne Bild (og:image von Liip ist ein generisches Büro-Foto) → Oliv-Fläche mit Titel.
- Brickwork-Rolle: «Product Owner, Project Lead & Software Developer».
- Neue Rolle «Examination Expert (Prüfungsexpertin) EDB», Kanton Zürich, seit Juni 2026 (Monat angenommen): oben auf /experience, nicht auf der Startseite (Nebenrolle).
- Zertifikat «Commercial Employee (Kauffrau EFZ)», 2004, ergänzt.
- Projekt «Relaunch Stadt Winterthur» (Projektleitung / PO, live seit Sept. 2026) ergänzt: erste Karte auf der Startseite, erstes Projekt auf /projects, Link auf Liip-Projektseite. Bild offen (Liip-Teaser, Freigabe ausstehend).
- Reihenfolge: berufliche Einträge (Kundenprojekte + Blogposts) nach Datum, neuste zuerst → Superblökkli, Winterthur, Polybau. Winterthur-Bild: Liip-Teaser (mit Freigabe heruntergeladen, 1200×630, 115 KB, keine Metadaten) → public/images/projects/stadt-winterthur.jpg.
- Superblökkli nutzt dasselbe Bild wie der Relaunch Winterthur.
- Feld «org» ergänzt; Liip-Tag bei Superblökkli, Polybau, Relaunch Winterthur.
- Hero: Spotlight-Effekt, Kreis mit scharfer Kante zeigt die Steine in Farbe um den Mauszeiger (nur Maus, nicht bei Reduced Motion), max. 100 px Radius.
- Hero-Foto jetzt 1500×2000, Qualität 82 (vorher 1125×1500, Q62 → unscharf). Für Retina besser: Original in voller Auflösung (≥ 3000 px).
- Farbkreis-Effekt wieder entfernt; Cursor-Punkt bleibt.
- Projekte ausgeblendet (hidden: true): I need coffee, SRL App, Redesign Project Database, Icon Design.
- Madrano-Publikation: Screenshot des Buchcovers (Chronos Verlag) als Bild. Projects-Untertitel: «Projects, articles and studies from recent years.»
- Skills ergänzt: Workshop Facilitation, Open Source.
- Projekt «Optibrick» (Brickwork Ventures, PO Cloud-Version + Co-Lead Mobile-App-Konzept) mit Petras eigenem Screenshot ergänzt.
- Superblökkli: eigenes Bild (Ausschnitt der neuen stadt.winterthur.ch-Startseite, 16:10 wie die Karten, ganzes Suchfeld + Schnelllinks); Winterthur behält das Teaser-Bild.
- Skill «Developer Experience & Team Health» ergänzt; yappi und Polybau zusätzlich unter PM & Leadership (extraCategories auch für Projekte).
- Gendern mit Doppelpunkt statt Stern (Redaktor:innen, User:innen).
- Sicherheits-Härtung: rel=noopener bei allen externen Links; ausgeblendete Projekte nach content/_hidden/ verschoben (nicht mehr im Build/Payload/sql_dump); GitHub Actions auf Commit-Hashes gepinnt; Dependabot (npm + Actions, wöchentlich, gruppiert). npm audit: 12 Build-Zeit-Lücken (tar/zod/minimatch) warten auf Upstream-Fix.
- Nav: Name oben links und «Home» scrollen auf der Startseite sanft nach oben (vorher: nichts passierte), sonst Navigation zur Startseite.
- Hero-Button «Experience» führt jetzt auf /experience (statt zum Abschnitt auf der Startseite).
- Projekt-Überschrift Startseite: «Things I made, led & wrote about.»
- Zusammenfassungen Polybau + Superblökkli auf Englisch (Titel bleiben deutsch, Hinweis «Article in German»).
- Nav: «Home» entfernt (Name oben links = Home); Link «Contact» → Kontakt-Abschnitt der Startseite (/#contact), auch von Unterseiten; Motion-Plugin springt bei #anchor zum Abschnitt.
- /projects im neuen Stil («Mix: Highlights + Index»): Titel-Reveal (SplitText), Filter im Label-Stil mit Zählern, 3 Highlight-Karten (Winterthur breit, Superblökkli, Optibrick), Index mit Nummer/Display-Titel/Meta/Jahr und schwebendem Vorschaubild am Cursor (nur Maus), Thumbnails auf Mobile, Scroll-Reveals. PageIntro ohne Felszeichnung (auch /experience).
- /experience im neuen Stil: Intro-Zeile, oben Certifications & Skills in zwei Spalten (Index-Zeilen + ruhige Tags), Laufbahn als Zeitachse, die sich beim Scrollen olivgrün füllt (sticky Zeitraum, Punkte leuchten auf, «Now» pulsiert, EDB als «Alongside»), CTA «Let's work together →». Felszeichnungen + Glow samt CSS entfernt.
- Projects-Index: Cursor-Vorschau entfernt, stattdessen kleines Bild in jeder Zeile (Desktop zwischen Nummer und Titel, leicht entsättigt, beim Hover farbig). Experience: Intro gekürzt, EDB-Text im gleichen Stil wie die anderen, Austauschsemester Tec de Monterrey (Guadalajara) ergänzt, optionales `tag`-Label für Nebeneinträge.
- Barrierefreiheit: Hinweis «(opens in new tab)» für Screenreader, unsichtbare H2 «Highlights» auf /projects, deutsche Titel mit lang="de", leere Alt-Texte bei Kartenbildern (Titel steht daneben), einheitlicher olivgrüner Fokus-Rahmen. Austauschsemester ab Juli 2023.
- Hero: Stein-Foto durch Nebelwolke ersetzt (eigener WebGL-Shader `HeroFog.vue`, Domain-Warping, weicht der Maus aus, pausiert ausserhalb des Bildes, Reduced Motion = Standbild, ohne WebGL = CSS-Verlauf). Petras Wahl aus dem Hero-Lab (mockups/hero/).
- SEO: canonical-URLs, Open-Graph-/Twitter-Tags und Vorschaubild (`public/images/og-image.jpg`, 1200×630, Nebel + Name), Person-Strukturdaten (JSON-LD) auf der Startseite, `sitemap.xml`, robots.txt mit Sitemap, interne Links mit Schrägstrich am Ende (kein 301 auf GitHub Pages), präzisere Titel und Beschreibungen, veraltetes keywords-Meta entfernt.
