import { expect, test } from "vite-plus/test";
import { beschreibung, MARKE, typenIn, type Woerter } from "./DatenModell.ts";

const woerter: Woerter = {
  key: "Primärschlüssel",
  foreign: "Fremdschlüssel",
  zahl: "ganze Zahl",
  kommazahl: "Kommazahl",
  text: "Text",
  wahrheitswert: "Wahrheitswert",
};

test("ein Screenreader liest Name, Schlüssel und Typ", () => {
  expect(beschreibung({ name: "buch_id", key: true, type: "zahl" }, woerter)).toBe(
    "buch_id, Primärschlüssel, ganze Zahl",
  );
  expect(beschreibung({ name: "leser_id", foreign: true, type: "zahl" }, woerter)).toBe(
    "leser_id, Fremdschlüssel, ganze Zahl",
  );
  expect(beschreibung({ name: "titel" }, woerter)).toBe("titel");
});

test("die Legende nennt nur die Typen, die vorkommen, in fester Reihenfolge", () => {
  const kaesten = [
    {
      attributes: [
        { name: "titel", type: "text" as const },
        { name: "jahr", type: "zahl" as const },
      ],
    },
    { attributes: [{ name: "zurueckgegeben", type: "wahrheitswert" as const }] },
  ];
  expect(typenIn(kaesten)).toEqual(["zahl", "text", "wahrheitswert"]);
  expect(typenIn([{ attributes: [{ name: "titel" }] }])).toEqual([]);
});

test("jede Marke hat ein eigenes Zeichen, nicht nur eine Farbe", () => {
  expect(new Set(Object.values(MARKE)).size).toBe(4);
});
