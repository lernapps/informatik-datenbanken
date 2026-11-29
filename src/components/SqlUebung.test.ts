import { expect, test } from "vite-plus/test";
import { check, describe, generate, reason, solution, unanswered, wrong } from "./SqlUebung.ts";

// Die Aufgaben der Musterseite anlegen/abfragen (erster Block): Der Build hat ihre Lösungen und typischen Fehler auf
// der sichtbaren und der verdeckten Datenbank ausgeführt.
const krimis = {
  task: "Lea will alle Krimis. Gib die Titel aller Bücher mit dem genre Krimi aus.",
  solution: "SELECT titel FROM buch WHERE genre = 'Krimi';",
  mistakes: [
    {
      sql: "SELECT * FROM buch WHERE genre = 'Krimi';",
      message: "Die Zeilen stimmen, aber du zeigst alle Spalten. Schreibe hinter SELECT nur titel.",
    },
    {
      sql: "SELECT titel FROM buch WHERE genre = 'krimi';",
      message: "Bei Text zählt die Groß- und Kleinschreibung: In der Tabelle steht Krimi mit großem K.",
    },
  ],
};
const props = { database: "bibliothek", hidden: "bibliothek-verdeckt", tasks: [krimis] };

test("die Lösung stimmt auf beiden Datenbanken, der erste typische Fehler nicht", () => {
  const task = generate(1, props);
  expect(task.expected.visible.rows.map((row) => String(row[0])).sort()).toEqual(
    ["Das Rätsel des Uhrmachers", "Der Schatten am Kanal", "Die Spur im Nebel"].sort(),
  );
  expect(check(task, solution(task))).toBe(true);
  expect(check(task, wrong(task))).toBe(false);
});

test("jeder typische Fehler bekommt seinen eigenen Hinweis", () => {
  const task = generate(1, props);
  task.mistakes.forEach((mistake, i) => {
    expect(check(task, mistake)).toBe(false);
    expect(reason(task, mistake, props, "de")).toBe(krimis.mistakes[i]?.message);
  });
});

test("eine Abfrage mit Fehler bekommt die Meldung der Datenbank", () => {
  const task = generate(1, props);
  const fehler = {
    sql: 'SELECT titel FROM buch WHERE genre = "Krimi";',
    visible: { error: "Binder Error" },
    hidden: { error: "Binder Error" },
  };
  expect(check(task, fehler)).toBe(false);
  expect(reason(task, fehler, props, "de")).toContain("Binder Error");
});

test("abgetippte Zeilen stimmen nur auf den sichtbaren Daten", () => {
  const task = generate(1, props);
  const abgetippt = { ...solution(task), sql: "SELECT 'Die Spur im Nebel' …", hidden: task.expected.visible };
  expect(check(task, abgetippt)).toBe(false);
  expect(reason(task, abgetippt, props, "de")).toContain("anderen Daten");
});

test("describe nennt Aufgabe, Tabellen und Lösung; ohne Abfrage gibt es einen Hinweis", () => {
  const task = generate(1, props);
  expect(describe(task, props, "de").task).toContain("buch (buch\\_id, titel");
  expect(describe(task, props, "de").solution).toContain("Krimi");
  expect(unanswered(props, "en")).toContain("Run");
});
