// Eigenschaftstest der SQL-Übungen: Für jede Aufgabe leitet das Skript viele falsche Abfragen aus der Musterlösung ab
// (Vergleich verschoben, AND und OR getauscht, NOT weg, Klammern weg, Zeilen abgetippt …) und führt sie wie der Build
// auf der sichtbaren und der verdeckten Datenbank aus. Eine falsche Abfrage, die auf der sichtbaren Datenbank stimmt,
// muss auf der verdeckten scheitern. Stimmt eine auf beiden, ist sie gleichwertig – oder der verdeckte Datensatz ist
// zu schwach; das Skript listet sie, und wir entscheiden.
// Die Aufgaben liest es aus jedem Block `vue-component` mit `component: SqlUebung` der Seiten in src/.
//   npm run sql-eigenschaften
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { parse } from "yaml";

const ordner = "src/datasets";
const require = createRequire(join(process.cwd(), "package.json"));
const dist = join(process.cwd(), "node_modules", "@duckdb", "duckdb-wasm", "dist");
const duckdb = require(join(dist, "duckdb-node-blocking.cjs"));
const at = (f) => join(dist, f);
const db = await duckdb.createDuckDB(
  {
    mvp: { mainModule: at("duckdb-mvp.wasm"), mainWorker: at("duckdb-node-mvp.worker.cjs") },
    eh: { mainModule: at("duckdb-eh.wasm"), mainWorker: at("duckdb-node-eh.worker.cjs") },
  },
  new duckdb.VoidLogger(),
  duckdb.NODE_RUNTIME,
);
await db.instantiate();
const c = db.connect();
// wie die Runtime (sql-tables.ts): jede Datenbank eine eigene (ATTACH), Tabellen nach dem Schema in dataset.yaml
const id = (n) => `"${n.replaceAll('"', '""')}"`;
const lit = (t) => `'${t.replaceAll("'", "''")}'`;
for (const name of readdirSync(ordner)) {
  c.query(`ATTACH ':memory:' AS ${id(name)}`);
  c.query(`USE ${id(name)}`);
  const schema = parse(readFileSync(join(ordner, name, "dataset.yaml"), "utf8")).tables ?? {};
  const dateien = readdirSync(join(ordner, name)).filter((d) => /\.csv(\.gz)?$/.test(d));
  const tabellen = [
    ...Object.keys(schema),
    ...dateien.map((d) => d.replace(/\.csv(\.gz)?$/, "")).filter((t) => !(t in schema)),
  ];
  for (const tabelle of tabellen) {
    const datei = dateien.find((d) => d.replace(/\.csv(\.gz)?$/, "") === tabelle);
    const bytes = readFileSync(join(ordner, name, datei));
    const text = datei.endsWith(".gz") ? gunzipSync(bytes) : bytes;
    const file = `${name}/${tabelle}.csv`;
    db.registerFileBuffer(file, new Uint8Array(text));
    const t = schema[tabelle];
    if (t === undefined) {
      c.query(`CREATE TABLE ${id(tabelle)} AS SELECT * FROM read_csv(${lit(file)})`);
      continue;
    }
    const spalten = Object.entries(t.columns);
    const teile = [
      ...spalten.map(([s, typ]) => `${id(s)} ${typ}`),
      ...(t.primaryKey?.length ? [`PRIMARY KEY (${t.primaryKey.map(id).join(", ")})`] : []),
      ...Object.entries(t.references ?? {}).map(([s, ziel]) => {
        const [andere, schluessel] = ziel.split(".");
        return `FOREIGN KEY (${id(s)}) REFERENCES ${id(andere)} (${id(schluessel)})`;
      }),
    ];
    c.query(`CREATE TABLE ${id(tabelle)} (${teile.join(", ")})`);
    const typen = spalten.map(([s, typ]) => `${lit(s)}: ${lit(typ)}`).join(", ");
    c.query(`INSERT INTO ${id(tabelle)} SELECT * FROM read_csv(${lit(file)}, header = true, columns = {${typen}})`);
  }
}
for (const s of ["SET enable_external_access = false", "SET lock_configuration = true"]) c.query(s);

// eine Zelle wie die Runtime (sql-result.ts): Dezimalzahl als Zahl, große Ganzzahl als Zahl, Zahlen auf 12 Stellen
const wert = (v, feld) => {
  if (v === null || v === undefined) return null;
  let x = v;
  if (feld.type.typeId === 7) x = Number(`${v}`) / 10 ** (feld.type.scale ?? 0);
  else if (typeof v === "bigint") x = Number(v);
  else if (typeof v === "object")
    x = JSON.stringify(v.toJSON?.() ?? v, (_k, p) => (typeof p === "bigint" ? Number(p) : p));
  return typeof x === "number" ? Number(x.toPrecision(12)) : x;
};
function ausfuehren(datenbank, sql) {
  c.query(`USE ${id(datenbank)}`);
  c.query("BEGIN TRANSACTION");
  try {
    const t = c.query(sql);
    const spalten = t.schema.fields.length;
    const felder = t.schema.fields;
    const zeilen = [];
    for (let r = 0; r < t.numRows; r++)
      zeilen.push(JSON.stringify(felder.map((f, i) => wert(t.getChildAt(i).get(r), f))));
    return { spalten, zeilen };
  } catch (e) {
    return { fehler: String(e.message).split("\n")[0] };
  } finally {
    try {
      c.query("ROLLBACK");
    } catch {}
  }
}
const gleich = (a, b, reihenfolge) => {
  if (a.fehler || b.fehler || a.spalten !== b.spalten || a.zeilen.length !== b.zeilen.length) return false;
  const x = reihenfolge === "exact" ? a.zeilen : [...a.zeilen].sort((p, q) => p.localeCompare(q));
  const y = reihenfolge === "exact" ? b.zeilen : [...b.zeilen].sort((p, q) => p.localeCompare(q));
  return x.every((z, i) => z === y[i]);
};

/** Falsche Abfragen, aus der Lösung abgeleitet: jede Ersetzung einzeln, an jeder Stelle. */
function ableiten(sql, sichtbar) {
  const regeln = [
    [/>=/g, ">"],
    [/<=/g, "<"],
    [/(?<![<>])>(?!=)/g, ">="],
    [/(?<![<>])<(?![=>])/g, "<="],
    [/(?<![<>!])=/g, "<>"],
    [/<>/g, "="],
    [/\bAND\b/g, "OR"],
    [/\bOR\b/g, "AND"],
    [/\bNOT /g, ""],
    [/[()]/g, ""],
    [/\bDESC\b/g, "ASC"],
    [/\bASC\b/g, "DESC"],
    [/ ORDER BY [^;]*/g, ""],
    [/'%([^%']*)%'/g, "'$1'"],
    [/'%([^%']*)%'/g, "'$1%'"],
    [/ WHERE [^;]*?(?= ORDER BY|;|$)/g, ""],
  ];
  const varianten = new Set();
  for (const [muster, ersatz] of regeln) {
    const treffer = [...sql.matchAll(new RegExp(muster.source, "g"))];
    for (const t of treffer)
      varianten.add(
        sql.slice(0, t.index) + t[0].replace(new RegExp(muster.source), ersatz) + sql.slice(t.index + t[0].length),
      );
    if (treffer.length > 1) varianten.add(sql.replace(muster, ersatz));
  }
  // eine Gruppe in Klammern ohne Klammern nach vorn: X AND (Y) -> Y AND X
  for (const t of sql.matchAll(/WHERE (.+?) (AND|OR) \((.+)\)/g))
    varianten.add(sql.replace(t[0], `WHERE ${t[3]} ${t[2]} ${t[1]}`));
  // zwei Spalten hinter SELECT getauscht
  const spalten = /^SELECT ([a-z_]+), ([a-z_]+) /.exec(sql);
  if (spalten) varianten.add(sql.replace(spalten[0], `SELECT ${spalten[2]}, ${spalten[1]} `));
  // Zahlen um eins verschoben
  // (nicht die Stellen in DECIMAL(5,2): andere Stellen speichern dieselben Werte)
  for (const t of sql.replace(/DECIMAL\(\d+,\d+\)/g, (m) => "#".repeat(m.length)).matchAll(/\b\d+\b/g))
    for (const d of [-1, 1])
      varianten.add(sql.slice(0, t.index) + (Number(t[0]) + d) + sql.slice(t.index + t[0].length));
  // die Zeilen der sichtbaren Lösung abgetippt
  if (!sichtbar.fehler && sichtbar.zeilen.length > 0 && sichtbar.zeilen.length <= 30) {
    const werte = sichtbar.zeilen.map(
      (z) =>
        "(" +
        JSON.parse(z)
          .map((v) => (typeof v === "number" || typeof v === "boolean" ? v : `'${String(v).replaceAll("'", "''")}'`))
          .join(", ") +
        ")",
    );
    varianten.add(`SELECT * FROM (VALUES ${werte.join(", ")});`);
  }
  varianten.delete(sql);
  return [...varianten];
}

/** Alle Blöcke SqlUebung in `wert`, mit ihren Aufgaben. */
function bloecke(wert, ort, liste = []) {
  if (Array.isArray(wert)) wert.forEach((w) => bloecke(w, ort, liste));
  else if (wert && typeof wert === "object") {
    if (wert.type === "vue-component" && wert.component === "SqlUebung")
      for (const t of wert.props.tasks)
        liste.push({ ...t, database: wert.props.database, hidden: wert.props.hidden, ort });
    else Object.values(wert).forEach((w) => bloecke(w, ort, liste));
  }
  return liste;
}
const seiten = readdirSync("src", { recursive: true }).filter((d) => d.endsWith(".yaml") && !d.startsWith("datasets"));
const aufgaben = seiten.flatMap((d) => bloecke(parse(readFileSync(join("src", d), "utf8")), d));
let schwach = 0;
let fehler = 0;
for (const a of aufgaben) {
  const loesung = { sichtbar: ausfuehren(a.database, a.solution), verdeckt: ausfuehren(a.hidden, a.solution) };
  if (loesung.sichtbar.fehler || loesung.verdeckt.fehler) {
    console.log(`FEHLER Lösung „${a.solution}“: ${loesung.sichtbar.fehler ?? loesung.verdeckt.fehler}`);
    fehler++;
    continue;
  }
  if (loesung.verdeckt.zeilen.length === 0) console.log(`WARNUNG „${a.solution}“: leeres Ergebnis auf ${a.hidden}`);
  // Eine Aufgabe, die ihre Daten selbst anlegt (CREATE TABLE), hat auf beiden Datenbanken dasselbe Ergebnis: Abgetippte
  // Werte kann dort keine verdeckte Datenbank erkennen. Das ist eine Grenze des Prüfens über das Ergebnis, kein Fehler.
  const ohneDaten = gleich(loesung.sichtbar, loesung.verdeckt, a.order);
  if (ohneDaten)
    console.log(
      "  Hinweis: Ergebnis auf beiden Datenbanken gleich (Daten aus der Aufgabe); abgetippte Werte nicht prüfbar",
    );
  const falsch = [
    ...ableiten(a.solution, loesung.sichtbar),
    ...(a.mistakes ?? []).filter((m) => m.sql).map((m) => m.sql),
  ];
  let gefangen = 0;
  for (const sql of falsch) {
    const s = gleich(ausfuehren(a.database, sql), loesung.sichtbar, a.order);
    const v = gleich(ausfuehren(a.hidden, sql), loesung.verdeckt, a.order);
    if (s && v && ohneDaten && sql.startsWith("SELECT * FROM (VALUES")) continue;
    if (s && v) {
      console.log(`  gleichwertig oder zu schwach: ${sql}`);
      schwach++;
    } else gefangen++;
    if (!s && v) console.log(`  nur sichtbar gefangen (ok): ${sql}`);
  }
  // je zwei typische Fehler müssen sich unterscheiden, sonst bekommt einer die Meldung des anderen
  const ergebnisse = (a.mistakes ?? [])
    .filter((m) => m.sql)
    .map((m) => [m.sql, ausfuehren(a.database, m.sql), ausfuehren(a.hidden, m.sql)]);
  ergebnisse.forEach(([sql1, s1, v1], i) =>
    ergebnisse.slice(i + 1).forEach(([sql2, s2, v2]) => {
      if (gleich(s1, s2, a.order) && gleich(v1, v2, a.order)) {
        console.log(`FEHLER zwei typische Fehler geben dasselbe Ergebnis:\n  ${sql1}\n  ${sql2}`);
        fehler++;
      }
    }),
  );
  for (const m of (a.mistakes ?? []).filter((m) => m.sql)) {
    const r = ausfuehren(a.database, m.sql);
    if (gleich(r, loesung.sichtbar, a.order) && gleich(ausfuehren(a.hidden, m.sql), loesung.verdeckt, a.order)) {
      console.log(`FEHLER typischer Fehler gilt als richtig: ${m.sql}`);
      fehler++;
    }
  }
  console.log(
    `${a.ort}: ${a.solution}\n  ${loesung.sichtbar.zeilen.length}/${loesung.verdeckt.zeilen.length} Zeilen, ${gefangen}/${falsch.length} falsche Abfragen gefangen`,
  );
}
console.log(`\n${aufgaben.length} Aufgaben, ${schwach} gleichwertig oder zu schwach, ${fehler} Fehler`);
process.exit(fehler > 0 ? 1 : 0);
