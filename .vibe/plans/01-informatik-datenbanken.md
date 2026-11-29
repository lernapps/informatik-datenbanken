---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 6, explainer-readable-without-js: 1 }
---

# Plan: informatik-datenbanken, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-11-29. Explore, Plan, Code, Commit.*

## Goal

Lernende der Klassen 9 und 10 helfen mit der Klasse 9b in der Schulbibliothek: Sie modellieren Bücher und Leser,
legen Tabellen an, ändern Datensätze und suchen mit echten SQL-Abfragen im Bestand. So lernen sie, wozu Datenbanken
da sind, wie Tabellen mit Schlüsseln aufgebaut sind und wie verknüpfte Tabellen Widersprüche vermeiden.

## Key decisions

- Archetyp explainer: Seiten mit Erklärung und Übungen; echte SQL-Übungen über die geprüfte Engine (`engines: [sql]`, DuckDB-WASM 1.32.0, app-templates 0.30.1) als Übungskomponente. Vorgabe des Orchestrators (lernapps/apps#498).
- Strang informatik/daten, 8 Bausteine der Karte, 3 Kapitel; Sprachen de und en.
- Notation des Datenmodells: Kasten wie eine UML-Klasse ohne Methoden (Name im Singular oben, Attribute darunter, Primärschlüssel unterstrichen), Linie mit Verb und „1“/„n“ an den Enden. Grund: passt zu HE (ER-Diagramm) und BY (Klassendiagramm), wird 1:1 zum Tabellenschema, passt in 360 px. (Fachprüfer, vom Orchestrator angenommen)
- Begriffe: Objekt / Objekttyp (einmal: „auch Entitätstyp oder Klasse“), Attribut, Attributwert, Datensatz, Datenfeld, Tabelle, Tabellenschema, Datenbankschema, Datentyp, Primärschlüssel, Fremdschlüssel, Beziehung, 1:n-Beziehung, Redundanz, Inkonsistenz, Datenbank, Datenbanksystem, Abfrage, Ergebnistabelle. Nicht: Relation, Tupel, Instanz. (Fachprüfer, angenommen)
- SQL: Schlüsselwörter groß, Namen klein ohne Umlaute, Text in '…', Semikolon am Ende. Typen INTEGER, DECIMAL(5,2), VARCHAR, BOOLEAN (= ganze Zahl, Kommazahl, Text, Wahrheitswert), Farben aus informatik-tabellen (#494).
- Umfang: CREATE TABLE mit PRIMARY KEY, INSERT, UPDATE, DELETE, SELECT/FROM/WHERE, Vergleiche, AND/OR/NOT, LIKE, ORDER BY, COUNT(*), JOIN … ON. Ohne GROUP BY (weder Karte noch BY 9). JOIN als Erweiterung zu beziehungen-und-fremdschluessel (BY erst Jg. 10). (angenommen)
- Reihenfolge Kapitel 3: Redundanz vor Fremdschlüssel, als Grund für das Aufteilen; Seite redundanz mit `ahead`. (angenommen)
- Jede Ausführung beginnt wieder mit den Starttabellen (Rollback der Engine): Seiten sagen das; CREATE/INSERT/UPDATE/DELETE immer mit SELECT am Ende in einer Eingabe.
- Fehlermeldungen der Datenbank sind englisch: typische Fehler bekommen eigene Hinweise in de und en.
- Datensätze selbst erzeugt (scripts/datensaetze.mjs, festes Seed), klein für die ersten Seiten, groß (3000 Bücher) für Abfragen und Zählen; verdeckte Datenbanken mit Grenzwerten, geprüft mit scripts/sql-eigenschaften.mjs.
- Musterseite: `abfragen` (Kapitel 2). (Orchestrator)
- Reihenfolge Kapitel 2 geändert: primaerschluessel, anlegen, bedingungen, abfragen, zaehlen, aendern. Grund: UPDATE/DELETE brauchen WHERE, das erst auf abfragen kommt; aendern leitet mit Leas Klassenwechsel zur Redundanz in Kapitel 3 über. (guess)
- CREATE-TABLE-Aufgaben prüfen nur das Ergebnis: Werte, die jemand mit SELECT … VALUES abtippt, erkennt keine verdeckte Datenbank (die Daten stammen aus der Aufgabe). Hingenommen; das Skript meldet es als Hinweis. (guess)
- Kein `scope`: keine `open-task`, kein eigenes Material des Auftraggebers; der Tutor folgt den Seiten.

## Notes

**Strang** informatik/daten (https://lernapps.net/apps/map/informatik.json), Richtstufe 9-10.

**Bausteine nach Kapitel**
- K1 `ordnen` Daten ordnen: datenbanken-im-alltag, datenmodell, (Recap datentypen), tabellenschema
- K2 `anlegen` Tabellen anlegen und abfragen: primaerschluessel, datenbank-anlegen (2 Seiten: anlegen, aendern), (Recap rechnen-und-vergleichen, logische-verknuepfungen), sql-abfrage (2 Seiten: abfragen, zaehlen)
- K3 `verknuepfen` Tabellen verknüpfen: redundanz-und-konsistenz (ahead beziehungen-und-fremdschluessel), beziehungen-und-fremdschluessel

**Voraussetzungen, die die App nicht übt**: darstellungsformen-von-information (informatik-daten-codieren, veröffentlicht: Link auf Seite datenbanken); datentypen, rechnen-und-vergleichen, logische-verknuepfungen (informatik-tabellen #494, noch nicht veröffentlicht: Recap-Seiten, kein Link).

**Quellen (selbst geöffnet)**
- GI: Bildungsstandards Informatik Sek I (2025), ID-10 „modellieren und verwenden Datenbanktabellen zur Speicherung und Verarbeitung von Datensätzen“, S. 16. https://www.mnu.de/images/fachbereiche/Informatik/Bildungsstandards_Sek_I_2025__pdf-A_.pdf
- HE: Kerncurriculum Informatik Wahlunterricht Sek I Gym (HKM 2021), Themenfeld Grundlagen Datenbanken, S. 19. https://www.fortbildung.kultus.hessen.de/sites/kultus.hessen.de/files/2021-08/kch_informatik.pdf
- BY: LehrplanPLUS Gym Informatik 9 (NTG) LB 2 und 10 LB 1. https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/informatik
- NRW: KLP Gym WP Informatik (2023): keine Datenbanken; KLP Realschule WP (2023) S. 22: Datenbanksystem, Sortieren, Filtern. https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_wpif_klp_2023_06_01.pdf
- DuckDB-Doku (Engine): https://duckdb.org/docs/1.3/sql/constraints.html, https://duckdb.org/docs/1.3/sql/data_types/numeric.html
- Nicht geprüft: Hessen-Entwurf „KI und digitale Welt“ (404).

**Engine (getestet)**: CREATE; INSERT; SELECT in einer Eingabe läuft, danach Rollback; PRIMARY KEY wird durchgesetzt; CSV-Tabellen ohne Schlüssel, Typen BIGINT/VARCHAR/BOOLEAN (Fund an app-templates über den Orchestrator); Fehlermeldungen englisch.

**Didaktik**: Geschichte als Klassenchat der 9b (14 Jahre; Frau Berg ist Klassenlehrerin, unterrichtet Informatik und betreut die Schulbibliothek). Vom Karteikasten (Unplugged: Karten suchen und zählen) über das Modell zur Tabelle, dann Abfragen auf dem großen Bestand.

**Wie Lernende hinkommen, und welcher Fehler abgefangen wird** (nach Fachprüfer)
- datenbanken-im-alltag: Karteikasten gegen Datenbank vergleichen, Beispiele zuordnen. Fehler: Datenbank = Tabellendatei; Datenbank = Programm (Datenbanksystem); nur Firmen haben Datenbanken.
- datenmodell: Objekte der Bibliothek sortieren, Modell lesen und reparieren. Fehler: Einzelobjekt als Objekttyp; Wert als Attribut; Plural; Attribut mit mehreren Werten.
- tabellenschema: Modell in Schema überführen, Typ wählen. Fehler: Datensatz und Datenfeld vertauscht; PLZ/Telefon als Zahl; Beispielwert statt Typ; Komma statt Punkt.
- primaerschluessel: Schlüssel wählen, doppelten Schlüssel in der Engine erleben. Fehler: Name/Titel als Schlüssel; jede Zahl ist ein Schlüssel; Schlüssel darf sich wiederholen.
- datenbank-anlegen: CREATE TABLE, INSERT, UPDATE, DELETE schreiben. Fehler: Reihenfolge der Werte; Text ohne Anführungszeichen; UPDATE/DELETE ohne WHERE.
- sql-abfrage: Abfragen lesen (Ergebnis vorhersagen), dann schreiben, erst klein, dann groß. Fehler: "…" statt '…'; `klasse = '9a' OR '9b'`; AND statt OR; SELECT und WHERE vertauscht; Klammern bei AND/OR.
- redundanz-und-konsistenz: Widerspruch in der flachen Ausleihliste finden. Fehler: doppelt ist sicherer; Redundanz = doppelter Datensatz; Inkonsistenz = Tippfehler.
- beziehungen-und-fremdschluessel: Fremdschlüssel setzen, JOIN schreiben. Fehler: Fremdschlüssel auf der 1-Seite; Name statt Nummer als Verweis; JOIN ohne ON.

**Prüferrunden** (Subagenten, Funde eingearbeitet)
- Musterseite abfragen: Fachprüfer (falsche Abfrage als richtig gewertet: Bedingung umgestellt ohne Klammern; „prüft zuerst AND“ → „AND gehört enger zusammen“; weitere Meldungen) und Lernende 9. Kl. (Lösungen im Text verraten, zwei Fehler mit gleichem Ergebnis, Wahr/Falsch wiederholt Zuordnung, Tabelle leser erklärt, englische Glossen).
- Ganze App, Fachprüfer: Lea wechselte die Klasse widersprüchlich (jetzt Gedankenspiel, sie bleibt 9b); fehlender PRIMARY KEY galt als richtig (Aufgabe mit DESCRIBE); Bücher zweimal zugleich ausgeliehen (Generator: eine offene Ausleihe je Buch); Linie „hat“; Änderungsanomalie; Glossar ergänzt (Tabelle, Abfrage, Beziehung, Datenbankschema); ORDER BY ohne Garantie; <= in der Vergleichstabelle; Zählaufgaben ohne mehrwertige Angaben.
- Ganze App, Lernende 9. Kl.: Fremdschlüssel-Beispiel lief nicht (DuckDB findet REFERENCES-Tabellen nur im Schema main → Code mit Meldung, Fund an app-templates); Paula-Szene widersprach der Kartei; Übergänge zwischen Seiten; Preise 8.50 → 8.95 (Anzeige); Titel im großen Bestand ohne Dopplung mit der kleinen Bibliothek; DatenModell bricht lange Namen um; eigene Hinweise für alle Wahr/Falsch-, Zuordnungs- und Ordnungsaufgaben.
- Nicht behoben (Runtime): englische Datenbankfehler ohne eigene Meldung, Ladehinweis 8 MB/9 MB je Feld, „Tabellen“ zeigt alle Tabellen der Datenbank (auch die aus Kapitel 3), Titel trennt bei 360 px im Wort, ohne WebAssembly keine „Lösung“.

**Umfang**: drin wie unter Key decisions; nicht drin: GROUP BY, n:m-Beziehungen, DATE, Normalformen, Unterabfragen. Daten: kleine Bibliothek 12 Bücher, große 3000 Bücher/600 Leser/6000 Ausleihen. Sprachen de und en.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator zu Recherche #498: Nimm 0.30.1. Folge der README. a) Ja, UPDATE und DELETE auf einer kurzen Seite … c) Zeichne nur, wenn ein Bild sie wirklich braucht … d) Ja. Weiter zum Plan.

### Answers

- Goal: „Daten speichern und finden: Datenbanken … Baue alle drei Kapitel (alle 9-10). Strang informatik/daten.“ (Auftrag lernapps/apps#498)
- Learners: „Prüfer der Lernenden: 9. Klasse, beide Sprachen“; Klasse 9b, alle 14. (Auftrag)
- Model and focus: „SQL-Engine … echte SQL-Abfragen“; „Datenmodell-Bild … als Anzeige-Komponente … wächst mit“. (Auftrag)
- Hurdles: nicht vom Orchestrator genannt; Fehlvorstellungen vom Fachprüfer, siehe Notes. (guess)
- Content: „Datensätze selbst erzeugt (erfundene Bibliothek, Skript im Repo, festes Seed), keine echten Personendaten.“ Texte schreibe ich aus den Quellen. (Auftrag)
- Amount: „Baue alle drei Kapitel“; Umfang „CREATE TABLE, INSERT, SELECT … WHERE mit AND/OR, ORDER BY, COUNT/GROUP BY wo nötig, JOIN über einen Fremdschlüssel“; „UPDATE und DELETE auf einer kurzen Seite“. (Auftrag, Antwort Recherche)
- Languages: „de und en, ein Seitenbaum je Sprache; Englisch vollständig“. (Regeln #509)
- Look and feel: fixed by the archetype; Datentyp-Farben aus #494 (Zahl #2f5fb3, Text #6a4c93, Wahrheitswert #23704a, Fehler #b3261e). (Regeln #509)
- Terms: „Fachbegriffe wie GI-Bildungsstandards 2025“; „ein Begriff, eine Bedeutung“; Liste unter Key decisions, vom Orchestrator angenommen.
- Finding the app: nicht genannt; Katalogeintrag ist nicht meine Aufgabe (Regeln #509). (guess: Datenbanken, SQL, Klasse 9)

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator zum Plan #498: Ja, so bauen. Die Abweichungen (Objekt/Objekttyp, ohne GROUP BY, Redundanz vor Fremdschlüssel) sind gut begründet und angenommen. Musterseite: abfragen (Kap. 2).

### Content method

**Seiten** (Abschnitte `einstieg`, `erklaerung`, `beispiel`, `uebung`; jede Seite ≥ 4 Übungen, Pflichtübung, Chat der 9b)
- K1 `ordnen/datenbanken` (datenbanken-im-alltag): Einstieg Chat „3000 Karteikarten“, erste Aufgabe: Wie lange dauert es, alle Krimis zu finden? Unplugged-Anleitung (Karten suchen und zählen); SqlFeld zählt in einem Klick. Übungen: matching Alltag→was gespeichert, multiple-choice wozu, true-false Datenbank vs. Datenbanksystem, single-choice. Link zu darstellungsformen-von-information.
- K1 `ordnen/datenmodell` (datenmodell): Einstieg „Was steht auf jeder Karte?“; DatenModell Buch, Leser. Übungen: matching Objekt/Objekttyp/Attribut/Attributwert, multiple-choice Attribute, single-choice Fehler im Modell (Plural, Wert als Attribut) mit Bild als `material`, ordering.
- K1 `ordnen/datentypen` (Recap datentypen): kurz, Typ-Marken in den Farben aus #494, 1 Übung.
- K1 `ordnen/tabellenschema` (tabellenschema): Modell → Tabelle (`table`) → Schema (DatenModell mit Typ-Marken). Übungen: matching Attribut→Datentyp (PLZ als Text), `generated` Datensätze/Datenfelder zählen (Daten aus `src/data/tabellen.yaml`), true-false, single-choice Kommazahl mit Punkt.
- K2 `anlegen/primaerschluessel` (primaerschluessel): Einstieg: zwei Leser heißen Mia. Übungen: single-choice Schlüssel wählen, multiple-choice, SqlUebung (INSERT mit doppeltem Schlüssel reparieren), true-false.
- K2 `anlegen/anlegen` (datenbank-anlegen): CREATE TABLE + INSERT + SELECT in einer Eingabe; ordering der Teile einer Anweisung, SqlUebung 3 Aufgaben, matching Typ↔Beispiel, single-choice.
- K2 `anlegen/aendern` (datenbank-anlegen): UPDATE, DELETE; DELETE ohne WHERE löscht alles (im SqlFeld zeigen); SqlUebung, single-choice, true-false, ordering.
- K2 `anlegen/bedingungen` (Recap rechnen-und-vergleichen, logische-verknuepfungen): Vergleiche und UND/ODER kurz, 1 Übung.
- K2 `anlegen/abfragen` (sql-abfrage) **Musterseite**: Einstieg: Lea sucht alle Krimis; Abfrage lesen und Ergebnis vorhersagen (single-choice mit Code und Tabelle als `material`), dann schreiben: SqlUebung klein (4 Aufgaben), SqlUebung groß (2 Aufgaben), multiple-choice AND/OR.
- K2 `anlegen/zaehlen` (sql-abfrage): ORDER BY, COUNT(*), großer Bestand; SqlUebung, number, ordering.
- K3 `verknuepfen/redundanz` (redundanz-und-konsistenz, ahead beziehungen-und-fremdschluessel): flache Ausleihliste, Lea steht mit zwei Klassen da; SqlUebung (Widerspruch finden), matching, single-choice, true-false.
- K3 `verknuepfen/beziehungen` (beziehungen-und-fremdschluessel): Leser 1—n Ausleihe, Buch 1—n Ausleihe; Fremdschlüssel; JOIN … ON (als Erweiterung gekennzeichnet). SqlUebung, single-choice „wo steht der Fremdschlüssel“, matching, multiple-choice. Rückblick auf die App.

**Engagement je Seite**: Öffnung = kleine Aufgabe aus dem Chat vor der Erklärung; Wechsel = Chat lesen, Bild ansehen, Abfrage ausführen, Übung; Belohnung = die 9b kann etwas für die Bibliothek (Modell steht, Tabelle angelegt, Liste für Frau Berg); Geschichte: Bibliothek zieht vom Karteikasten in eine Datenbank (K1 Modell, K2 anlegen und suchen, K3 Widersprüche aufräumen).

**Bilder und Komponenten**
- `DatenModell.vue` (Anzeige, Texte als Props): Kästen je Objekttyp mit Attributen, Schlüssel unterstrichen, optional Typ-Marke (# Zahl, Abc Text, ✓/✗ Wahrheitswert) in den Farben aus #494; Linien mit Verb und 1/n. Lernhandlung: lesen, welche Objekttypen und Attribute es gibt; auf späteren Seiten wächst dasselbe Bild um Typen, Schlüssel, Fremdschlüssel. Ohne JS: Text als Liste. Kein Text im SVG außer aus Props.
- `SqlFeld.vue` (Anzeige): SqlQuery aus der Runtime mit vorgegebener Abfrage zum Ausprobieren; sagt, dass jede Ausführung neu mit den Starttabellen beginnt. Ohne JS: Abfrage und Ergebnis als Text (`nojs`).
- `SqlUebung.vue/.ts` (Übung): `sqlExercise` der Runtime. Prüft das Ergebnis auf sichtbarer und verdeckter Datenbank; kann nicht prüfen, wie die Abfrage geschrieben ist (nur ihr Ergebnis).
- `klasse-9b.svg`: Jona, Selin, Mia (Aussehen aus klasse-6b), dazu Tom, Ben, Ali, Lea und Frau Berg im selben Stil, nur auf Seite datenbanken; Namen als Legende, nicht im SVG.

**Datendateien**: `src/datasets/bibliothek`, `bibliothek-verdeckt`, `bibliothek-gross`, `bibliothek-gross-verdeckt` (aus `scripts/datensaetze.mjs`, festes Seed); `scripts/sql-eigenschaften.mjs` prüft jede SQL-Aufgabe der Seiten gegen abgeleitete falsche Abfragen; `src/data/tabellen.yaml` für die generierte Zählaufgabe.

**Voraussetzungen**: datentypen → Recap-Seite `ordnen/datentypen`; rechnen-und-vergleichen, logische-verknuepfungen → Recap-Seite `anlegen/bedingungen`; darstellungsformen-von-information → Link auf der Seite datenbanken.

**Ein Kapitel ergänzen**: Seite nach `requires` einordnen, Datenbankpaar wählen oder im Skript ergänzen, Aufgaben in `scripts/sql-eigenschaften.mjs` laufen lassen, DatenModell mit neuen Kästen.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Grundlagen: engines: [sql], duckdb-wasm 1.32.0, scripts/datensaetze.mjs und scripts/sql-eigenschaften.mjs, die vier Datenbanken, Komponenten SqlUebung, SqlFeld, DatenModell mit Tests; zeigt: Build läuft, Eigenschaftstest grün
- [x] Musterseite anlegen/abfragen (de+en): SELECT/FROM/WHERE, AND/OR/NOT, LIKE, Abfragen lesen und schreiben auf kleinem und großem Bestand; zeigt: alle Übungen, Text ohne JS, ohne WebAssembly, 360/1280 px
<!-- tasks: pattern (2 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Orchestrator: Musterseite abfragen ist angenommen, die übrigen Seiten folgen diesem Muster. Bild „Die Klasse 9b in der Schulbibliothek“ mit den Figuren wie beschrieben ist festgelegt.
- [x] Kapitel ordnen, Seite datenbanken (Figuren 9b, Karteikasten, Unplugged-Anleitung, SqlFeld zählt) de+en
- [x] Kapitel ordnen, Seite datenmodell (DatenModell Buch/Leser, Übungen) de+en
- [x] Kapitel ordnen, Recap datentypen und Seite tabellenschema (Typ-Marken, generated Zählaufgabe) de+en
- [x] Kapitel anlegen, Seite primaerschluessel (SqlUebung doppelter Schlüssel) de+en
- [x] Kapitel anlegen, Seiten anlegen (CREATE TABLE, INSERT) und aendern (UPDATE, DELETE) de+en
- [x] Kapitel anlegen, Recap bedingungen und Seite zaehlen (ORDER BY, COUNT) de+en
- [x] Kapitel verknuepfen, Seiten redundanz und beziehungen (Fremdschlüssel, JOIN) de+en
- [x] Prüferrunde: Lernende (9. Klasse) und Fachprüfer über die ganze App, Funde einarbeiten, Geschichte auf Widersprüche lesen
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Orchestrator: #498 ist veröffentlicht (Mensch: ja), PR #1 gemergt (a436967), Katalog in lernapps/apps#1011.
- [x] (skipped: Veröffentlicht hat der Orchestrator: PR #1 als Squash-Commit a436967 auf main (nicht meine Aufgabe laut Auftrag)) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] (skipped: Pages-Lauf und Adresse prüft der Orchestrator beim Veröffentlichen; Vorschau war grün) Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] (skipped: Katalogeintrag ist Aufgabe des Orchestrators (lernapps/apps#1011)) Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: Plan kommt laut Nachtrag 6 (#509) als PR von increment/plan; der Orchestrator merged) Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Orchestrator: #498 ist veröffentlicht (Mensch: ja), PR #1 gemergt (a436967), Katalog in lernapps/apps#1011.
- [x] (skipped: Plan kommt als PR von increment/plan (Nachtrag 6, #509)) If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Checkpoints Recherche, Plan, Musterseite und Veröffentlichen bestätigt; veröffentlicht (PR #1, a436967), App
antwortet unter https://lernapps.net/informatik-datenbanken/. Katalogeintrag durch den Orchestrator (lernapps/apps#1011).

### Creator turns after the plan

4 Nachrichten des Orchestrators nach dem Plan: (1) Musterseite angenommen, Bild der 9b festgelegt; (2) Veröffentlichen
erhalten, Reihenfolge aendern bestätigt; (3) CI abwarten, Suchwörter und Retro schicken; (4) veröffentlicht, Folge-PR
nach dem Update von app-templates. Dazu zwei Freigaben des Menschen für blockierte Befehle (init, create).

### Where I had to guess

- Reihenfolge Kapitel 2: aendern nach abfragen/zaehlen, weil UPDATE/DELETE WHERE brauchen (später bestätigt).
- CREATE-TABLE-Aufgaben prüfen nur das Ergebnis; abgetippte VALUES nicht erkennbar (hingenommen).
- Attributnamen im Englischen deutsch, mit Glossen; Objekttypen übersetzt (Book, Reader).
- Hurdles und Suchwörter ohne Vorgabe, aus Fachprüfer und Inhalt abgeleitet.
- Lücken der Vorlage, umgangen mit TODO(app-templates sql) und gemeldet: ids je Insel, Typen der virtuellen Module,
  Fremdschlüssel in Schemas; gemeldet, nicht umgehbar: englische Datenbankfehler, ohne WebAssembly keine Lösung,
  Seitentitel trennt bei 360 px im Wort.
- Plan-Vorlage passt nicht zum Epic: Repository, Veröffentlichen und Katalog macht der Orchestrator; Aufgaben 5–7 von
  Commit übersprungen.
