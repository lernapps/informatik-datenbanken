// Die Logik von DatenModell.vue: die Marke eines Datentyps und der Text, den ein Screenreader für einen Kasten liest.
// Die Farben der Typen sind die von informatik-tabellen (lernapps/apps#494).

/** Ein Datentyp, wie die App ihn lehrt. */
export type Typ = "zahl" | "kommazahl" | "text" | "wahrheitswert";

/** Die Wörter, die das Bild für Screenreader und Legende braucht. */
export interface Woerter {
  key: string;
  foreign: string;
  zahl: string;
  kommazahl: string;
  text: string;
  wahrheitswert: string;
}

export interface Attribut {
  name: string;
  type?: Typ;
  key?: boolean;
  foreign?: boolean;
}

/** Das Zeichen auf der Marke eines Typs. */
export const MARKE: Record<Typ, string> = { zahl: "#", kommazahl: "#.#", text: "Abc", wahrheitswert: "✓/✗" };

/** Der Text, den ein Screenreader für ein Attribut liest: Name, Schlüssel, Typ. */
export function beschreibung(attribut: Attribut, woerter: Woerter): string {
  const teile = [attribut.name];
  if (attribut.key === true) teile.push(woerter.key);
  if (attribut.foreign === true) teile.push(woerter.foreign);
  if (attribut.type !== undefined) teile.push(woerter[attribut.type]);
  return teile.join(", ");
}

/** Die Typen, die in den Kästen vorkommen, in fester Reihenfolge: für die Legende. */
export function typenIn(kaesten: readonly { attributes: readonly Attribut[] }[]): Typ[] {
  const da = new Set(kaesten.flatMap((kasten) => kasten.attributes.map((a) => a.type)));
  return (["zahl", "kommazahl", "text", "wahrheitswert"] as const).filter((typ) => da.has(typ));
}
