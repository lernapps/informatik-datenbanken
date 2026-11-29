import { expect, test } from "vite-plus/test";
import quelle from "./SqlFeld.vue?raw";

// SqlFeld hat keine eigene Logik: Es reicht die vorgegebene Abfrage an die SqlQuery der Runtime weiter und gibt keine
// Antwort ab. Der Test sichert genau das.
test("SqlFeld gibt die vorgegebene Abfrage an SqlQuery weiter", () => {
  expect(quelle).toContain(':initial="query"');
});

test("SqlFeld ist keine Übung: keine verdeckte Datenbank, keine Antwort", () => {
  expect(quelle).not.toContain(":hidden");
  expect(quelle).not.toContain("defineEmits");
});
