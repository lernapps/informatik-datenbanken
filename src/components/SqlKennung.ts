// TODO(app-templates sql): entfernen, sobald islands.ts jeder Insel einen eigenen idPrefix gibt.
// Ein eigener Präfix für die ids (useId) einer SqlQuery. Jede Komponente einer Seite ist eine Vue-App für sich und
// zählt ihre ids von vorn; ohne eigenen Präfix hätten zwei Abfragefelder einer Seite dieselbe id, und das Label des
// zweiten zeigte auf das erste (Fund an app-templates: islands.ts setzt idPrefix nur in der Selbsteinschätzung).
// Der Präfix kommt aus den Props: auf dem Server und im Browser derselbe.
import { getCurrentInstance } from "vue";

/** Eine kurze Kennung aus `text` (FNV-1a, 32 Bit, zur Basis 36). */
export function kennung(text: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return `sql-${hash.toString(36)}`;
}

/** Setzt den Präfix der ids der Vue-App dieser Komponente, aus `text`. Im setup aufrufen, vor der SqlQuery. */
export function eigeneIds(text: string): void {
  const app = getCurrentInstance()?.appContext.config;
  if (app !== undefined) app.idPrefix = kennung(text);
}
