# gulp-image-converter

Ein lokales [gulp.js-Tool](https://gulpjs.com/) zur einfachen Bildkonvertierung.

- Fuer die lokale Umwandlung von Bildern gedacht.
- Ohne Anmeldung nutzbar und ohne zusaetzlichen Qualitaetsverlust durch externe Dienste.
- Vollstaendig ueber die Konfiguration in `gulpfile.js` anpassbar.

---

## Inhaltsverzeichnis

- [gulp-image-converter](#gulp-image-converter)
  - [Inhaltsverzeichnis](#inhaltsverzeichnis)
  - [Was macht das Projekt?](#was-macht-das-projekt)
  - [Voraussetzungen](#voraussetzungen)
  - [Installation](#installation)
  - [Nutzung](#nutzung)
  - [Kurzablauf](#kurzablauf)
  - [Ordnerstruktur](#ordnerstruktur)
  - [Konfiguration](#konfiguration)
    - [imageConfig Basis](#imageconfig-basis)
    - [Outputs Felder](#outputs-felder)
    - [Erweiterte Optionen](#erweiterte-optionen)
    - [Unterstuetzte format-Werte](#unterstuetzte-format-werte)
    - [Unterstuetzte fit-Werte](#unterstuetzte-fit-werte)
    - [Beispielausgaben](#beispielausgaben)
  - [Output-Dateiname](#output-dateiname)

## Was macht das Projekt?

- Liest Bilder aus `images/`
- Unterstuetzt `jpg`, `jpeg`, `png`
- Erzeugt `.webp` und `.jpeg` in `620x460`
- Schreibt Ergebnisse nach `dist/`

## Voraussetzungen

- Node.js `>=18`
- npm

## Installation

Repository klonen:
```bash
git clone git@github.com:GeorgStrassberger/gulp-image-converter.git
```
In das Projekt wechseln:
```bash
cd gulp-image-converter
```
Abhaengigkeiten installieren:
```bash
npm install
```

## Nutzung

Einmalige Konvertierung:

```bash
npm run images
```

Bei Datei-Aenderungen automatisch neu konvertieren:

```bash
npm run images:watch
```

## Kurzablauf

1. Bild in `images/` ablegen.
2. Konvertierung starten: `npm run images`
3. Ergebnis in `dist/` pruefen.

## Ordnerstruktur

```text
.
|- images/                # Quellbilder
|- dist/                  # Ausgabe
|- gulpfile.js            # Gulp-Konfiguration
|- package.json
`- README.md
```

## Konfiguration

### imageConfig Basis

Alle wichtigen Einstellungen stehen in `gulpfile.js` im Objekt `imageConfig`.

- `srcDirs`: Eingabeordner
- `dest`: Ausgabeordner
- `outputs[]`: Liste der Ausgabevarianten

### Outputs Felder

Moegliche Felder pro Eintrag in `outputs[]`:

- `maxWidth` (number): maximale Breite in Pixel
- `maxHeight` (number): maximale Hoehe in Pixel
- `format` (string): Zielformat
- `fit` (string): Resize-Modus
- `allowEnlargement` (boolean, optional): vergroessert kleine Bilder, wenn `true`
- `metadata` (boolean, optional): EXIF/Metadaten in der Ausgabedatei behalten
- `formatOptions` (object, optional): optionale Sharp-Parameter je Format, z. B. Qualitaet

Regel:

- Mindestens eines von `maxWidth` oder `maxHeight` muss gesetzt sein.

### Erweiterte Optionen

Details zu den erweiterten Optionen:

- `allowEnlargement`
  - Standard: `false` (kleine Bilder werden nicht hochskaliert).
  - Wirkung: Bei `false` bleibt ein kleineres Bild kleiner als die Zielgroesse.
  - Nutzen: verhindert unscharfes Hochrechnen.
  - Beispiel:
    - Quelle: `400x300`, Ziel: `620x460`
    - `allowEnlargement: false` -> Ausgabe bleibt nahe `400x300` (je nach `fit`)
    - `allowEnlargement: true` -> Ausgabe kann auf `620x460` hochskaliert werden

- `metadata`
  - Standard: `false` (Metadaten werden nicht mitgeschrieben).
  - Wirkung: Bei `true` bleiben EXIF/ICC/XMP Informationen erhalten, soweit vorhanden.
  - Nutzen: sinnvoll, wenn Farbprofile oder Kameradaten benoetigt werden.
  - Hinweis: Dateien koennen dadurch groesser werden.

- `formatOptions`
  - Standard: kein Zusatzobjekt.
  - Wirkung: Gibt format-spezifische Encoder-Optionen direkt an Sharp weiter.
  - Nutzen: Feinsteuerung zwischen Dateigroesse und Bildqualitaet.
  - Typische Optionen:
    - fuer `webp`: `quality`, `lossless`
    - fuer `jpeg`: `quality`, `progressive`, `mozjpeg`
    - fuer `png`: `compressionLevel`, `palette`
  - Beispiel:
    ```js
    {
      format: 'webp',
      formatOptions: { quality: 78 }
    }
    ```

### Unterstuetzte format-Werte

Hauefig genutzt:

- `jpeg`, `jpg`
- `png`
- `webp`
- `gif`

Je nach installierter Sharp/libvips-Version sind zusaetzlich moeglich:

- `heif`
- `jp2k`
- `jxl`
- `tiff`
- `raw`

Hinweis: Verfuegbare Formate koennen je System leicht abweichen.

### Unterstuetzte fit-Werte

- `cover`: Fuellt die Zielgroesse komplett, Seitenverhaeltnis bleibt erhalten, Ueberstand wird abgeschnitten.
- `contain`: Komplettes Bild bleibt sichtbar, Seitenverhaeltnis bleibt erhalten, ggf. freie Flaechen.
- `fill`: Erzwingt exakt die Zielgroesse, kann das Bild dabei verzerren.
- `inside`: Skaliert so, dass alles innerhalb der Zielmasse bleibt (ohne Zuschneiden).
- `outside`: Skaliert so, dass beide Zielmasse erreicht/ueberschritten werden (kann groesser ausfallen).

### Beispielausgaben

Beispiel fuer zwei Ausgabeformate:

```js
outputs: [
  {
    maxWidth: 620,
    maxHeight: 460,
    fit: 'cover',
    format: 'webp',
    formatOptions: { quality: 80 }
  },
  {
    maxWidth: 620,
    maxHeight: 460,
    fit: 'cover',
    format: 'jpeg',
    formatOptions: { quality: 82 }
  }
]
```

## Output-Dateiname

Standardmaessig unter `dist/` z. B.:

```text
example_img.620w-460h.webp
example_img.620w-460h.jpeg
```

---
