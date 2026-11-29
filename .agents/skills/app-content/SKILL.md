---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

"Daten speichern und finden: Datenbanken", explainer, strand `informatik/daten`, Klasse 9-10, German and English
(`[de, en]`, one page tree each). Epic Informatik lernapps/apps#509, assignment lernapps/apps#498.

## Curriculum

- Order and competencies: the learning map https://lernapps.net/apps/map/informatik.json (strand `daten`), source
  GI-Bildungsstandards Informatik Sek I (2025), ID-10 "modellieren und verwenden Datenbanktabellen zur Speicherung und
  Verarbeitung von Datensätzen", p. 16.
- Orientation (read, quoted in the plan): Hessen Kerncurriculum Informatik Wahlunterricht Sek I Gym (HKM 2021),
  Themenfeld Grundlagen Datenbanken, p. 19; Bayern LehrplanPLUS Gym Informatik 9 (NTG) LB 2 and 10 LB 1; NRW KLP Gym
  WP Informatik (2023) has no databases, KLP Realschule WP (2023) p. 22 names Datenbanksystem, Sortieren, Filtern.
- JOIN goes beyond the map (Bayern only in Jg. 10): the page `verknuepfen/beziehungen` marks it as "Für Profis"/"Going further".

## Competencies

| Chapter | Page (file) | Competency (map id) | "Ich kann …" |
|---|---|---|---|
| `ordnen` | `ordnen/datenbanken.yaml` | datenbanken-im-alltag | Beispiele nennen, wo im Alltag Datenbanken große Datenbestände verwalten, und erklären, wozu man sie braucht. |
| `ordnen` | `ordnen/datenmodell.yaml` | datenmodell | einen Ausschnitt der Wirklichkeit mit Objekttypen (Entitäten oder Klassen) und ihren Attributen modellieren und als Diagramm darstellen. |
| `ordnen` | `ordnen/datentypen.yaml` | recap: informatik/datentypen | (Recap) die Datentypen ganze Zahl, Kommazahl, Text und Wahrheitswert unterscheiden … |
| `ordnen` | `ordnen/tabellenschema.yaml` | tabellenschema | ein Datenmodell in ein Tabellenschema mit Datenfeldern und Datentypen überführen und Datensatz und Datenfeld unterscheiden. |
| `anlegen` | `anlegen/primaerschluessel.yaml` | primaerschluessel | erklären, wozu ein Primärschlüssel dient, und für eine Tabelle einen geeigneten Schlüssel wählen. |
| `anlegen` | `anlegen/anlegen.yaml` and, after `zaehlen`, `anlegen/aendern.yaml` | datenbank-anlegen | eine Datenbanktabelle in einem Datenbanksystem anlegen und Datensätze eingeben, ändern und löschen. |
| `anlegen` | `anlegen/bedingungen.yaml` | recap: informatik/rechnen-und-vergleichen, informatik/logische-verknuepfungen | (Recap) |
| `anlegen` | `anlegen/abfragen.yaml`, `anlegen/zaehlen.yaml` | sql-abfrage | mit SQL (SELECT, FROM, WHERE) gezielt Spalten und Datensätze aus einer Tabelle abfragen. |
| `verknuepfen` | `verknuepfen/redundanz.yaml` (ahead: beziehungen-und-fremdschluessel) | redundanz-und-konsistenz | an einem Beispiel erklären, warum doppelt gespeicherte Daten (Redundanz) zu Widersprüchen führen und wie verknüpfte Tabellen das vermeiden. |
| `verknuepfen` | `verknuepfen/beziehungen.yaml` | beziehungen-und-fremdschluessel | Beziehungen zwischen Objekttypen modellieren und sie in verknüpften Tabellen mit Fremdschlüsseln umsetzen. |

- Prerequisite of another app with a link: darstellungsformen-von-information (informatik-daten-codieren), linked on
  `ordnen/datenbanken`. informatik-tabellen (lernapps/apps#494) is not published: recap pages only, no link, until it is.
- Exercise ids: see each page's section `uebung`; SQL exercises are `vue-component` blocks of `SqlUebung`.

## Content structure

- Sections, same ids on every page, titles fit the page: `einstieg` (class chat and a first small task before any
  explanation), `erklaerung`, `beispiel` (a query or model worked through, often a `SqlFeld` to run), `uebung`.
- Each page: at most 350 words of text, at most 350 in tasks; at least 4 exercises, at least one not guessable
  (SqlUebung, matching, ordering, number, generated); a page goal near the start ("Auf dieser Seite …").
- Every page ends its text with the next step of the story.
- Recap pages (`ordnen/datentypen`, `anlegen/bedingungen`): short, named competencies, one exercise.
- **Story**: class 9b (all 14) of a school helps in the school library, which moves from a card index (Karteikasten,
  about 3000 cards) to a database: chapter 1 the model, chapter 2 creating tables and searching, chapter 3 cleaning up
  contradictions. Told as a class chat in a `text` block, one line per message, an empty line between lines:

  ```yaml
  - type: text
    text:
      de: |
        **Selin:** Frau Berg sagt, wir sollen alle Krimis raussuchen. 3000 Karten!

        **Ali:** Da sitzen wir bis Weihnachten.
  ```
- **Story table** (fixed, never change; addendum 6 of #509). All children 14 years old, class 9b; nobody changes class
  (Lea's change on `anlegen/aendern` is a thought experiment). Drawn only in `src/images/klasse-9b.svg` (markers 1–9).

  | Who | Looks | Role in the story |
  |---|---|---|
  | Frau Berg | grey short hair #9a9a9a, glasses, petrol blazer #24566b | class teacher of 9b, teaches computing, runs the school library |
  | Jona | red-blond short hair #c8642a, green jumper #2e8b57 | types the queries |
  | Selin | dark brown ponytail #3b2314, orange jacket #e07b24 | organises; has leser_id 2, three loans |
  | Mia | black curls, round glasses, purple jacket #7b4fb8 | reads a lot, knows the books |
  | Tom | short dark-blond hair #8a6a3a, dark blue jumper #1f3a5f | sport, thick books, impatient |
  | Ben | short black hair, square glasses, grey jacket #6b7280 | asks critical questions |
  | Ali | dark brown curls #2a1a10, yellow jumper #e0b324 | likes counting and numbers |
  | Lea | long light-brown hair with a plait #a0703a, turquoise jacket #1b9aaa | reads crime novels; leser_id 7; in the old list once with last year's class 8b |

  | Place, thing, number | Fixed value |
  |---|---|
  | Place | the school library, moving from a card index (about 3000 cards) to a database |
  | Small library (`bibliothek`) | 12 books, 8 readers (the seven children and Emil, 7a), 15 loans |
  | Whole stock (`bibliothek-gross`) | 3000 books, 600 readers, 6000 loans, 355 crime novels |
  | Other readers named | Paula (two in 8b, one in 7a) and Noah (6a) on `anlegen/primaerschluessel` |

## Terminology

- Address: "du"; German in plain language (ISO 24495), English plain, "you". Every term is explained where it first
  appears **on each page** (pages are opened alone) and is in the glossary (`definition` block, once per app).
- Terms, one meaning each (de | en): Objekt | object; Objekttyp (once: "auch Entitätstyp oder Klasse") | entity;
  Attribut | attribute; Attributwert | value; Datensatz (= Zeile) | record (= row); Datenfeld (= Spalte) | field
  (= column); Tabelle | table; Tabellenschema | table schema; Datenbankschema | database schema; Datentyp | data
  type; Primärschlüssel | primary key; Fremdschlüssel | foreign key; Beziehung | relationship; 1:n-Beziehung |
  one-to-many relationship; Redundanz | data redundancy; Inkonsistenz (once: "auch Anomalie") | data
  inconsistency; Datenbank | database; Datenbanksystem | database management system (DBMS); Abfrage | query;
  Ergebnistabelle | result table.
- Avoided: Relation (confused with Beziehung), Tupel, Instanz, Eintrag, "Entität" for one object; product names of
  database systems (only "ein Datenbanksystem").
- SQL in the original, never translated, its meaning in de/en beside it. Keywords upper case, names lower case
  without umlauts (`buch_id`, `zurueckgegeben`), text in single quotes, decimal point, `;` at the end. Types taught:
  `INTEGER` (ganze Zahl | integer), `DECIMAL(5,2)` (Kommazahl | decimal number), `VARCHAR` (Text | text/string),
  `BOOLEAN` (Wahrheitswert | Boolean). No DATE, no DOUBLE, no GROUP BY.
- Every run starts from the start tables again (the engine rolls back): CREATE/INSERT/UPDATE/DELETE always end with a
  SELECT in the same input, and the page says so.
- Database error messages are English: each typical mistake of a SqlUebung has its own message in de and en.

## Exercise patterns

- **SQL schreiben** (sql-abfrage, datenbank-anlegen, redundanz-und-konsistenz, beziehungen-und-fremdschluessel; not on
  `primaerschluessel`, which comes before any SQL): `vue-component` `SqlUebung`
  with `database`, `hidden` and `tasks` (`task` de/en, `solution`, `order: exact` with ORDER BY, `mistakes` with
  `sql` and `message` de/en), `examples` accepted/rejected. Example: `anlegen/abfragen.yaml`, section `uebung`.
  Every task runs through `node scripts/sql-eigenschaften.mjs` (see Adding).
- **Abfrage lesen** (sql-abfrage): `number` "how many rows" with the query as `code` and the table as `material`
  (`anlegen/abfragen` `oder-zaehlen`, `anlegen/zaehlen` `count-zeilen`); `ordering` of a sorted result
  (`zaehlen` `sortieren-vorhersagen`); mistakes: AND/OR, < and <=, COUNT gives one row.
- **Schema zeigen** (datenbank-anlegen): a CREATE TABLE task ends with `DESCRIBE <table>;` when the key or a type is
  what is asked (`anlegen/anlegen` task 1); with `SELECT *` when values are asked.
- **Ausprobieren** (every SQL page): `vue-component` `SqlFeld` with a given `query` and a `hint` saying what to change;
  `nojs` names the result. Never an exercise.
- **Begriffe zuordnen** (datenmodell, tabellenschema, redundanz): `matching`, left items short, right items under
  24 characters (360 px).
- **Typ und Wert** (datentypen, anlegen, tabellenschema): `matching` of a type and a value or field.
- Every true-false, matching and ordering question has its own `hint` (else the runtime only says "look again").
- **Zählen** (tabellenschema): `generated` from `src/data/tabellen.yaml`: how many records/fields; mistake "rows and
  columns swapped", "header counted as a record".
- Self-contained: no "oben", no "drück Prüfen"; a figure goes into the question as `material`.

## Figures

- `DatenModell` (component, display only): boxes per entity, name in singular on top, attributes below, primary key
  underlined, optional type mark: `#` Zahl blue #2f5fb3, `Abc` Text violet #6a4c93, `✓/✗` Wahrheitswert green
  #23704a; error marks red #b3261e (colours of informatik-tabellen). Lines with a verb, `1` and `n` at the ends.
  All texts as props. Stacked at 360 px.
- `SqlFeld` (component, display only): the runtime's SqlQuery with a given query to run.
- `src/images/klasse-9b.svg` ("Die Klasse 9b in der Schulbibliothek", on `ordnen/datenbanken` only): own drawing,
  CC BY 4.0, a `labelled-figure` with markers 1 Frau Berg, 2 Jona, 3 Selin, 4 Mia, 5 Tom, 6 Ben, 7 Ali, 8 Lea, 9 card
  index; ~35 units free bottom right for the licence badge.
- Caption says what to look at; `alt` what it shows.

## Sources

- Map, GI standards, Lehrpläne HE/BY/NRW as above, each opened and quoted in the plan
  (`.vibe/plans/01-informatik-datenbanken.md`, Notes).
- SQL facts only from DuckDB documentation (https://duckdb.org/docs/1.4/sql/constraints,
  https://duckdb.org/docs/1.4/sql/data_types/numeric (DuckDB 1.4.3 is the engine inside duckdb-wasm 1.32.0)) or ISO/IEC 9075.
- Data: invented, `scripts/datensaetze.mjs` (seed fixed), CC0; no real persons.

## Adding a chapter or round

1. Take the competency from the map, place it by `requires`; new page file in its chapter, listed in `chapter.yaml`.
2. Need new tables or rows: change `scripts/datensaetze.mjs` (visible and hidden), run `npm run datensaetze`.
3. Write the page: sections `einstieg`, `erklaerung`, `beispiel`, `uebung`, story line in the chat.
4. Copy SQL tasks into the test list of `scripts/sql-eigenschaften.mjs` (it reads every `SqlUebung` block of the
   pages) and run `npm run sql-eigenschaften`: no weak task, no typical mistake counted right.
5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (only
   questions that carry their table in `material`; no SqlUebung: it has no id and loads the engine).
6. `npx --no -- lernapps check`, screenshots at 360 and 1280 px, commit.

## Rules learned from mistakes

- A hidden database needs boundary rows: `LIKE '9%'` passed as right until the hidden data had a class 9d;
  `seiten > 300` needs books with exactly 300 and 301 pages.
- `genre = 'Fantasy' OR genre = 'Abenteuer' AND seiten > 300` passed as right while every fantasy book had more than
  300 pages: each part of a condition needs a row in the hidden data where only that part fails (subject review of
  the pattern page). The property test now also moves a bracketed group to the front without brackets and swaps the
  columns after SELECT.
- Column order counts in the result: a task names its columns in the order the solution has them, and swapped
  columns get their own message.
- Database errors cannot carry a message of the app (a mistake must run): double quotes and `klasse = '9a' OR '9b'`
  are explained in a "Merke" box instead.
- The characters never change class: Lea's change of class on `anlegen/aendern` is a thought experiment ("Angenommen …");
  the old `ausleihliste` shows her with last year's class 8b (whole-app subject review found 9b/9c/8b contradicting).
- A task that asks for a primary key or a data type ends with `DESCRIBE <table>;`, not `SELECT *`: only the schema
  shows the key (`PRI`) and the type; values alone let a table without key pass.
- One copy, one open loan: the generator allows at most one open loan per book (`zurueckgegeben = false`).
- Every term of the term list has one `definition` block in the app (glossary); a page that uses a term again
  explains it in a sentence.
- Since app-templates 0.31 each database is a database of its own with the schema of its `dataset.yaml` (types,
  primary keys, foreign keys of `ausleihe`): DESCRIBE shows the taught types, a loan for an unknown reader and the
  deletion of a book on loan fail. So DELETE examples before `verknuepfen/beziehungen` use the table `ausleihe`, which
  nothing points to; `beziehungen` shows both foreign-key errors live in `SqlFeld`.
- Each SqlUebung task names its `tables`; mistakes that do not run carry an `error` pattern (shared messages: unknown
  column, `OR '9b'`, decimal comma, duplicate key, true/false as text, ambiguous column in a JOIN).
- Prices end in a digit other than 0 (8.95, not 8.50): the runtime shows DECIMAL values as numbers, 8.50 as 8.5.
- Generated titles never repeat a title of the small library (else "(Neuauflage)"); series as ", Band n".
