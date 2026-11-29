<script setup lang="ts">
// Das Datenmodell als Bild: ein Kasten je Objekttyp (Name oben, Attribute darunter, Primärschlüssel unterstrichen,
// Fremdschlüssel mit Pfeil, Datentyp als farbige Marke), zwischen zwei Kästen eine Linie mit Verb und 1 oder n an den
// Enden. Nebeneinander auf breiten Seiten, untereinander bei 360 px. Alle Texte kommen aus den Props.
import { computed } from "vue";
import { beschreibung, MARKE, typenIn } from "./DatenModell.ts";

const props = defineProps<{
  /** Die Kästen von links nach rechts (oder oben nach unten). */
  boxes: {
    /** Der Objekttyp, im Singular, z. B. Buch; oder der Name der Tabelle. */
    name: string;
    attributes: {
      /** Der Name des Attributs oder Datenfelds. */
      name: string;
      /**
       * Der Datentyp, wenn das Bild ihn zeigen soll.
       * @verbatim
       */
      type?: "zahl" | "kommazahl" | "text" | "wahrheitswert";
      /** Ob das Attribut der Primärschlüssel ist. */
      key?: boolean;
      /** Ob das Attribut ein Fremdschlüssel ist. */
      foreign?: boolean;
    }[];
  }[];
  /** Die Linien zwischen Kasten 1 und 2, 2 und 3 …; weniger Linien als Kästen-Paare lassen die übrigen frei. */
  links?: {
    /** Das Verb auf der Linie, z. B. leiht aus. */
    verb: string;
    /**
     * Die Zahl am linken (oberen) Ende.
     * @verbatim
     */
    left: "1" | "n";
    /**
     * Die Zahl am rechten (unteren) Ende.
     * @verbatim
     */
    right: "1" | "n";
  }[];
  /** Die Wörter für Schlüssel und Datentypen, für Legende und Screenreader. */
  words: {
    key: string;
    foreign: string;
    zahl: string;
    kommazahl: string;
    text: string;
    wahrheitswert: string;
  };
}>();

const typen = computed(() => typenIn(props.boxes));
const schluessel = computed(() => props.boxes.some((kasten) => kasten.attributes.some((a) => a.key === true)));
const fremd = computed(() => props.boxes.some((kasten) => kasten.attributes.some((a) => a.foreign === true)));
</script>

<template>
  <div class="datenmodell">
    <div class="datenmodell-reihe">
      <template v-for="(kasten, i) in boxes" :key="i">
        <div class="datenmodell-kasten">
          <p class="datenmodell-name">{{ kasten.name }}</p>
          <ul class="datenmodell-attribute">
            <li v-for="(attribut, j) in kasten.attributes" :key="j">
              <span class="datenmodell-sr">{{ beschreibung(attribut, words) }}</span>
              <span :class="{ 'datenmodell-schluessel': attribut.key }" aria-hidden="true">{{ attribut.name }}</span>
              <span v-if="attribut.foreign" class="datenmodell-fremd" aria-hidden="true"> →</span>
              <span v-if="attribut.type" :class="['datenmodell-marke', `typ-${attribut.type}`]" aria-hidden="true">{{
                MARKE[attribut.type]
              }}</span>
            </li>
          </ul>
        </div>
        <div v-if="links?.[i] && i < boxes.length - 1" class="datenmodell-linie">
          <span class="datenmodell-zahl">{{ links[i]?.left }}</span>
          <span class="datenmodell-strich" aria-hidden="true"></span>
          <span class="datenmodell-verb">{{ links[i]?.verb }}</span>
          <span class="datenmodell-strich" aria-hidden="true"></span>
          <span class="datenmodell-zahl">{{ links[i]?.right }}</span>
        </div>
        <div v-else-if="i < boxes.length - 1" class="datenmodell-luecke" aria-hidden="true"></div>
      </template>
    </div>
    <ul v-if="typen.length > 0 || schluessel || fremd" class="datenmodell-legende">
      <li v-if="schluessel"><span class="datenmodell-schluessel">abc</span> {{ words.key }}</li>
      <li v-if="fremd"><span class="datenmodell-fremd">→</span> {{ words.foreign }}</li>
      <li v-for="typ in typen" :key="typ">
        <span :class="['datenmodell-marke', `typ-${typ}`]">{{ MARKE[typ] }}</span> {{ words[typ] }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.datenmodell {
  container-type: inline-size;
  margin: 1rem 0;
  /* die Farben der Datentypen aus informatik-tabellen, mit Text in Weiß (Kontrast > 4.5:1) */
  --typ-zahl: #2f5fb3;
  --typ-text: #6a4c93;
  --typ-wahrheitswert: #23704a;
}
.datenmodell-reihe {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}
@container (min-width: 600px) {
  .datenmodell-reihe {
    flex-direction: row;
    align-items: center;
  }
  .datenmodell-linie {
    flex-direction: row;
    min-width: 4.5rem;
    flex: 0 1 6rem;
  }
  .datenmodell-kasten {
    font-size: 0.95rem;
  }
  .datenmodell-strich {
    border-left: 0;
    border-top: 2px solid var(--page-text);
    width: auto;
    height: 0;
    flex: 1 1 0.75rem;
  }
}
.datenmodell-kasten {
  border: 2px solid var(--page-text);
  border-radius: 4px;
  background: var(--page-surface);
  min-width: 9rem;
  flex: 1 1 auto;
}
.datenmodell-name {
  margin: 0;
  padding: 0.3rem 0.6rem;
  font-weight: bold;
  border-bottom: 2px solid var(--page-text);
  text-align: center;
}
.datenmodell-attribute {
  list-style: none;
  margin: 0;
  padding: 0.3rem 0.6rem;
}
.datenmodell-attribute li {
  display: flex;
  flex-wrap: wrap;
  overflow-wrap: anywhere;
  gap: 0.25rem;
  align-items: baseline;
  padding: 0.1rem 0;
}
.datenmodell-schluessel {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
  font-weight: bold;
}
.datenmodell-fremd {
  font-weight: bold;
}
.datenmodell-marke {
  margin-left: auto;
  padding: 0 0.3rem;
  border-radius: 3px;
  font-size: 0.8rem;
  font-family: monospace;
  color: #fff;
  white-space: nowrap;
}
.typ-zahl,
.typ-kommazahl {
  background: var(--typ-zahl);
}
.typ-text {
  background: var(--typ-text);
}
.typ-wahrheitswert {
  background: var(--typ-wahrheitswert);
}
.datenmodell-linie {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  padding: 0.25rem;
}
.datenmodell-strich {
  display: block;
  border-left: 2px solid var(--page-text);
  width: 0;
  height: 0.75rem;
}
.datenmodell-zahl {
  font-weight: bold;
}
.datenmodell-verb {
  font-style: italic;
  text-align: center;
}
.datenmodell-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.datenmodell-luecke {
  width: 1rem;
  height: 1rem;
}
.datenmodell-legende {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  padding: 0;
  margin: 0.5rem 0 0;
  font-size: 0.9rem;
  color: var(--page-muted);
}
</style>
