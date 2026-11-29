import { expect, test } from "vite-plus/test";
import { kennung } from "./SqlKennung.ts";

test("dieselben Props geben dieselbe Kennung, andere eine andere", () => {
  expect(kennung("bibliothek SELECT 1")).toBe(kennung("bibliothek SELECT 1"));
  expect(kennung("bibliothek SELECT 1")).not.toBe(kennung("bibliothek-gross SELECT 1"));
  expect(kennung("x")).toMatch(/^sql-[0-9a-z]+$/);
});
