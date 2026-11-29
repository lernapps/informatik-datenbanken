<script setup lang="ts">
// Ein Feld zum Ausprobieren: die SqlQuery der Runtime mit einer vorgegebenen Abfrage auf einer Datenbank der App.
// Keine Übung: Es prüft nichts und gibt keine Antwort ab. Jede Ausführung beginnt wieder mit den Starttabellen.
import { SqlQuery } from "@lernapps/app-templates/explainer/engines/sql";

defineProps<{
  /**
   * Die Datenbank, ein Ordner in src/datasets/.
   * @verbatim
   */
  database: string;
  /**
   * Die Abfrage, mit der das Feld beginnt; SQL bleibt in jeder Sprache gleich.
   * @verbatim
   */
  query: string;
  /** Ein Satz über dem Feld: was man ausprobieren soll. */
  hint: string;
  /**
   * Die Tabellen, die das Feld unter „Tabellen“ nennt, wenn nur einige gebraucht werden.
   * @verbatim
   */
  tables?: string[];
  /** Die Sprache der Seite, vom Explainer gegeben. */
  lang: string;
}>();
</script>

<template>
  <div class="sql-feld">
    <p class="sql-feld-hinweis">{{ hint }}</p>
    <SqlQuery :database="database" :initial="query" :lang="lang" :tables="tables" />
  </div>
</template>

<style scoped>
.sql-feld {
  border-left: 4px solid var(--page-accent);
  padding-left: 0.75rem;
}
.sql-feld-hinweis {
  margin-top: 0;
}
</style>
