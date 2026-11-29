// Erzeugt die Datensätze der App (erfundene Schulbibliothek der Klasse 9b), mit festem Seed:
//   node scripts/datensaetze.mjs [Zielordner]   (Standard: src/datasets)
// Vier Datenbanken mit denselben Tabellen: bibliothek (klein, sichtbar), bibliothek-verdeckt (klein, für die Prüfung),
// bibliothek-gross (einige Tausend Zeilen, sichtbar) und bibliothek-gross-verdeckt (gzipped). Alle Titel, Namen und
// Autorinnen und Autoren sind aus Wortlisten zusammengesetzt; es sind keine echten Personendaten.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const ziel = process.argv[2] ?? "src/datasets";

/** Zufallszahlen aus einem Seed (mulberry32), der Seed gemischt mit Math.imul(seed, 2654435761). */
function zufall(seed) {
  let a = Math.imul(seed, 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const GENRES = ["Krimi", "Fantasy", "Sachbuch", "Comic", "Abenteuer", "Science-Fiction", "Sport", "Roman"];
const VORNAMEN = [
  "Amira",
  "Bela",
  "Carla",
  "Deniz",
  "Emil",
  "Finn",
  "Greta",
  "Hamza",
  "Ida",
  "Jakob",
  "Kira",
  "Luca",
  "Mats",
  "Nele",
  "Oskar",
  "Paula",
  "Rania",
  "Samu",
  "Tilda",
  "Umut",
  "Vera",
  "Wanda",
  "Yara",
  "Zoe",
  "Arne",
  "Bilal",
  "Chiara",
  "Dana",
  "Elif",
  "Frida",
  "Gustav",
  "Hanna",
  "Ilyas",
  "Jule",
  "Karim",
  "Lotta",
  "Milan",
  "Noah",
];
const NACHNAMEN = [
  "Ahlers",
  "Brinkmann",
  "Corvin",
  "Dahlke",
  "Ebeling",
  "Falkner",
  "Grothe",
  "Hellwig",
  "Imhoff",
  "Jansing",
  "Kastner",
  "Lohmeier",
  "Mertens",
  "Nolting",
  "Ostendorf",
  "Prell",
  "Quandt",
  "Riedel",
  "Sander",
  "Thiele",
  "Uhlig",
  "Voss",
  "Wendland",
  "Zeller",
];
const ANFANG = [
  "Das Geheimnis",
  "Die Spur",
  "Der Schatten",
  "Das Rätsel",
  "Die Reise",
  "Der Ruf",
  "Die Nacht",
  "Das Lied",
  "Der Weg",
  "Die Insel",
  "Das Ende",
  "Die Rückkehr",
  "Der Sturm",
  "Die Stadt",
  "Das Tor",
];
const ENDE = [
  "der Möwen",
  "im Nebel",
  "des Leuchtturms",
  "am Fluss",
  "der Drachen",
  "aus Glas",
  "der Sterne",
  "im Moor",
  "der Füchse",
  "unter dem Eis",
  "des Uhrmachers",
  "am Kanal",
  "der Wölfe",
  "im Turm",
  "aus Papier",
  "der Roboter",
  "am Meer",
  "des Zirkus",
  "im Wald",
  "der Kometen",
];
const KLASSEN = ["5a", "5b", "6a", "6b", "7a", "7b", "8a", "8b", "9a", "9b", "9c", "10a", "10b"];

/** Ein CSV-Feld; Text mit Komma oder Anführungszeichen in "…". */
const feld = (wert) => {
  const text = String(wert);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};
const csv = (spalten, zeilen) =>
  [spalten.join(","), ...zeilen.map((zeile) => spalten.map((s) => feld(zeile[s])).join(","))].join("\n") + "\n";

const SPALTEN = {
  buch: ["buch_id", "titel", "autor", "genre", "jahr", "seiten"],
  leser: ["leser_id", "vorname", "klasse"],
  ausleihe: ["ausleihe_id", "leser_id", "buch_id", "zurueckgegeben"],
  ausleihliste: ["nr", "vorname", "klasse", "titel", "autor"],
};

// Die kleine Bibliothek, von Hand: die Seiten zeigen sie ganz.
const KLEIN = {
  buch: [
    [1, "Die Spur im Nebel", "Mira Falkner", "Krimi", 2019, 212],
    [2, "Das Lied der Drachen", "Jonas Imhoff", "Fantasy", 2015, 480],
    [3, "Wie Vulkane entstehen", "Elif Dahlke", "Sachbuch", 2021, 96],
    [4, "Der Schatten am Kanal", "Mira Falkner", "Krimi", 2022, 254],
    [5, "Die Insel aus Glas", "Tarek Mertens", "Abenteuer", 2010, 310],
    [6, "Robo und Rita", "Lene Voss", "Comic", 2023, 64],
    [7, "Die Stadt der Kometen", "Jonas Imhoff", "Science-Fiction", 2018, 395],
    [8, "Torjäger", "Kemal Sander", "Sport", 2020, 180],
    [9, "Das Rätsel des Uhrmachers", "Anna Grothe", "Krimi", 2012, 288],
    [10, "Bienen verstehen", "Elif Dahlke", "Sachbuch", 2017, 128],
    [11, "Die Rückkehr der Wölfe", "Tarek Mertens", "Abenteuer", 2024, 242],
    [12, "Der Ruf der Sterne", "Lene Voss", "Fantasy", 2009, 520],
  ],
  leser: [
    [1, "Jona", "9b"],
    [2, "Selin", "9b"],
    [3, "Mia", "9b"],
    [4, "Tom", "9b"],
    [5, "Ben", "9b"],
    [6, "Ali", "9b"],
    [7, "Lea", "9b"],
    [8, "Emil", "7a"],
  ],
  ausleihe: [
    [1, 1, 1, true],
    [2, 1, 7, false],
    [3, 2, 2, true],
    [4, 2, 12, false],
    [5, 3, 3, false],
    [6, 3, 10, true],
    [7, 4, 8, false],
    [8, 5, 6, true],
    [9, 5, 4, false],
    [10, 6, 5, true],
    [11, 6, 11, false],
    [12, 7, 9, false],
    [13, 8, 6, false],
    [14, 7, 1, true],
    [15, 2, 7, true],
  ],
  // Die alte Ausleihliste der Bibliothek: alles in einer Tabelle. Lea steht zweimal da, einmal mit falscher Klasse.
  ausleihliste: [
    [1, "Jona", "9b", "Die Spur im Nebel", "Mira Falkner"],
    [2, "Selin", "9b", "Das Lied der Drachen", "Jonas Imhoff"],
    [3, "Lea", "9b", "Das Rätsel des Uhrmachers", "Anna Grothe"],
    [4, "Jona", "9b", "Die Stadt der Kometen", "Jonas Imhoff"],
    [5, "Emil", "7a", "Robo und Rita", "Lene Voss"],
    [6, "Lea", "8b", "Die Spur im Nebel", "Mira Falkner"],
    [7, "Ali", "9b", "Die Insel aus Glas", "Tarek Mertens"],
    [8, "Mia", "9b", "Wie Vulkane entstehen", "Elif Dahlke"],
    [9, "Selin", "9b", "Der Ruf der Sterne", "Lene Voss"],
    [10, "Tom", "9b", "Torjäger", "Kemal Sander"],
  ],
};

// Die verdeckte kleine Bibliothek: gleiche Tabellen, andere Zeilen. Mit Grenzwerten (Jahr 2020 genau, 300 Seiten
// genau), anderen Genres und Klassen, damit Abfragen, die auf den sichtbaren Daten nur zufällig stimmen, hier scheitern.
const KLEIN_VERDECKT = {
  buch: [
    [21, "Das Tor im Turm", "Pia Riedel", "Krimi", 2020, 300],
    [22, "Die Nacht der Füchse", "Jonas Imhoff", "Fantasy", 2008, 410],
    [23, "Der Weg der Roboter", "Omar Thiele", "Science-Fiction", 2021, 299],
    [24, "Das Ende aus Papier", "Pia Riedel", "Roman", 2016, 199],
    [25, "Pässe und Paraden", "Kemal Sander", "Sport", 2011, 200],
    [26, "Die Reise unter dem Eis", "Nina Wendland", "Abenteuer", 2023, 333],
    [27, "Moore erforschen", "Elif Dahlke", "Sachbuch", 2019, 301],
    [28, "Der Sturm am Meer", "Omar Thiele", "Krimi", 2014, 199],
    [29, "Kalle Komet", "Lene Voss", "Comic", 2020, 48],
    [30, "Die Spur aus Glas", "Mira Falkner", "Krimi", 2025, 276],
    [31, "Die Insel im Moor", "Nina Wendland", "Abenteuer", 2012, 300],
    [32, "Der Ruf der Füchse", "Pia Riedel", "Fantasy", 2022, 301],
    [33, "Das Tor aus Papier", "Nina Wendland", "Fantasy", 2018, 250],
    [34, "Kalle und der Komet", "Lene Voss", "Comic", 2015, 56],
    [35, "Wale verstehen", "Elif Dahlke", "Sachbuch", 2022, 140],
    [36, "Spuren im Schnee", "Omar Thiele", "Abenteuer", 2013, 230],
  ],
  leser: [
    [11, "Hanna", "9c"],
    [12, "Milan", "9b"],
    [13, "Yara", "10a"],
    [14, "Finn", "9b"],
    [15, "Rania", "8a"],
    [16, "Oskar", "9c"],
    [17, "Lea", "9c"],
  ],
  ausleihe: [
    [31, 11, 21, false],
    [32, 11, 24, true],
    [33, 12, 23, false],
    [34, 13, 22, true],
    [35, 13, 26, false],
    [36, 14, 25, true],
    [37, 15, 29, false],
    [38, 16, 28, false],
    [39, 12, 30, true],
    [40, 14, 27, false],
    [41, 11, 30, false],
    [42, 17, 22, false],
    [43, 17, 23, true],
    [44, 17, 24, false],
  ],
  ausleihliste: [
    [1, "Hanna", "9c", "Das Tor im Turm", "Pia Riedel"],
    [2, "Milan", "9b", "Der Weg der Roboter", "Omar Thiele"],
    [3, "Hanna", "9a", "Das Ende aus Papier", "Pia Riedel"],
    [4, "Yara", "10a", "Die Nacht der Füchse", "Jonas Imhoff"],
    [5, "Finn", "9b", "Pässe und Paraden", "Kemal Sander"],
    [6, "Oskar", "9c", "Der Sturm am Meer", "Omar Thiele"],
    [7, "Lea", "9c", "Die Spur aus Glas", "Mira Falkner"],
    [8, "Lea", "9c", "Die Reise unter dem Eis", "Nina Wendland"],
  ],
};

const alsZeilen = (tabellen) =>
  Object.fromEntries(
    Object.entries(tabellen).map(([name, zeilen]) => [
      name,
      zeilen.map((werte) => Object.fromEntries(SPALTEN[name].map((spalte, i) => [spalte, werte[i]]))),
    ]),
  );

const KLEIN_TITEL = new Set([...KLEIN.buch, ...KLEIN_VERDECKT.buch].map((b) => b[1]));

/** Eine große Bibliothek aus dem Seed: `buecher` Bücher, `leser` Leserinnen und Leser, `ausleihen` Ausleihen. */
function gross(seed, { buecher, leser, ausleihen, ersteId, klassen = KLASSEN }) {
  const r = zufall(seed);
  const aus = (liste) => liste[Math.floor(r() * liste.length)];
  const zahl = (von, bis) => von + Math.floor(r() * (bis - von + 1));
  const autoren = Array.from({ length: 140 }, () => `${aus(VORNAMEN)} ${aus(NACHNAMEN)}`);
  const titel = new Set();
  const buch = [];
  for (let i = 0; i < buecher; i++) {
    let t;
    do t = `${aus(ANFANG)} ${aus(ENDE)}${r() < 0.35 ? `, Band ${zahl(2, 9)}` : ""}`;
    while (titel.has(t) && titel.size < ANFANG.length * ENDE.length * 9);
    titel.add(t);
    // Titel der kleinen Bibliothek gehören dort zu anderen Büchern: im großen Bestand als Neuauflage
    if (KLEIN_TITEL.has(t)) t = `${t} (Neuauflage)`;
    const genre = aus(GENRES);
    const seiten = genre === "Comic" ? zahl(32, 96) : genre === "Sachbuch" ? zahl(48, 260) : zahl(90, 640);
    buch.push({ buch_id: ersteId + i, titel: t, autor: aus(autoren), genre, jahr: zahl(1985, 2025), seiten });
  }
  const leserZeilen = Array.from({ length: leser }, (_, i) => ({
    leser_id: ersteId + i,
    vorname: aus(VORNAMEN),
    klasse: aus(klassen),
  }));
  const ausleihe = Array.from({ length: ausleihen }, (_, i) => ({
    ausleihe_id: ersteId + i,
    leser_id: aus(leserZeilen).leser_id,
    buch_id: aus(buch).buch_id,
    zurueckgegeben: r() < 0.8,
  }));
  // Ein Exemplar kann nur einmal zugleich ausgeliehen sein: höchstens eine offene Ausleihe je Buch (die Zufallsfolge
  // bleibt dieselbe, nur spätere offene Ausleihen desselben Buches gelten als zurückgegeben).
  const offen = new Set();
  for (const a of ausleihe) {
    if (a.zurueckgegeben) continue;
    if (offen.has(a.buch_id)) a.zurueckgegeben = true;
    else offen.add(a.buch_id);
  }
  const ausleihliste = ausleihe.slice(0, 40).map((a, i) => {
    const l = leserZeilen.find((x) => x.leser_id === a.leser_id);
    const b = buch.find((x) => x.buch_id === a.buch_id);
    return { nr: i + 1, vorname: l.vorname, klasse: l.klasse, titel: b.titel, autor: b.autor };
  });
  return { buch, leser: leserZeilen, ausleihe, ausleihliste };
}

const DATENBANKEN = [
  {
    name: "bibliothek",
    tabellen: alsZeilen(KLEIN),
    title: { de: "Die kleine Schulbibliothek der Klasse 9b", en: "The small school library of class 9b" },
  },
  {
    name: "bibliothek-verdeckt",
    tabellen: alsZeilen(KLEIN_VERDECKT),
    title: { de: "Weitere Bücher, für die Prüfung der Abfragen", en: "More books, to check the queries" },
  },
  {
    name: "bibliothek-gross",
    tabellen: gross(498, { buecher: 3000, leser: 600, ausleihen: 6000, ersteId: 1 }),
    title: { de: "Der ganze Bestand der Schulbibliothek", en: "The whole stock of the school library" },
  },
  {
    name: "bibliothek-gross-verdeckt",
    tabellen: gross(4981, {
      buecher: 2500,
      leser: 500,
      ausleihen: 5000,
      ersteId: 5001,
      klassen: [...KLASSEN, "9d", "10c"],
    }),
    title: { de: "Ein anderer Bestand, für die Prüfung der Abfragen", en: "Another stock, to check the queries" },
    gzip: true,
  },
];

for (const db of DATENBANKEN) {
  const ordner = join(ziel, db.name);
  mkdirSync(ordner, { recursive: true });
  for (const [tabelle, zeilen] of Object.entries(db.tabellen)) {
    const text = csv(SPALTEN[tabelle], zeilen);
    if (db.gzip) writeFileSync(join(ordner, `${tabelle}.csv.gz`), gzipSync(text, { level: 9 }));
    else writeFileSync(join(ordner, `${tabelle}.csv`), text);
  }
  const zeilen = Object.entries(db.tabellen)
    .map(([t, z]) => `${t} ${z.length}`)
    .join(", ");
  writeFileSync(
    join(ordner, "dataset.yaml"),
    [
      "# Erzeugt von scripts/datensaetze.mjs (festes Seed); nicht von Hand ändern.",
      `# Zeilen: ${zeilen}`,
      "title:",
      `  de: ${db.title.de}`,
      `  en: ${db.title.en}`,
      "source:",
      "  de: Erfundene Daten, mit scripts/datensaetze.mjs für diese App erzeugt",
      "  en: Made-up data, generated for this app with scripts/datensaetze.mjs",
      "licence: CC0-1.0",
      // das Schema, das die App lehrt: Typen, Primärschlüssel, Fremdschlüssel (die Runtime legt die Tabellen so an)
      "tables:",
      "  buch:",
      "    columns: { buch_id: INTEGER, titel: VARCHAR, autor: VARCHAR, genre: VARCHAR, jahr: INTEGER, seiten: INTEGER }",
      "    primaryKey: [buch_id]",
      "  leser:",
      "    columns: { leser_id: INTEGER, vorname: VARCHAR, klasse: VARCHAR }",
      "    primaryKey: [leser_id]",
      "  ausleihe:",
      "    columns: { ausleihe_id: INTEGER, leser_id: INTEGER, buch_id: INTEGER, zurueckgegeben: BOOLEAN }",
      "    primaryKey: [ausleihe_id]",
      "    references: { leser_id: leser.leser_id, buch_id: buch.buch_id }",
      "  ausleihliste:",
      "    columns: { nr: INTEGER, vorname: VARCHAR, klasse: VARCHAR, titel: VARCHAR, autor: VARCHAR }",
      "    primaryKey: [nr]",
      "",
    ].join("\n"),
  );
  console.log(`${db.name}: ${zeilen}`);
}
