# Skizzen der Komponenten

## DatenModell (Anzeige)

```
┌──────────────┐  leiht aus   ┌──────────────┐        ┌──────────────┐
│ Leser        │1 ─────────  n│ Ausleihe     │n ───  1│ Buch         │
├──────────────┤              ├──────────────┤        ├──────────────┤
│ leser_id  #  │ (unterstr.)  │ ausleihe_id #│        │ buch_id   #  │
│ vorname  Abc │              │ leser_id  #  │ (→)    │ titel    Abc │
│ klasse   Abc │              │ buch_id   #  │ (→)    │ jahr      #  │
└──────────────┘              │ zurueck  ✓/✗ │        └──────────────┘
                              └──────────────┘
```
- 360 px: Kästen untereinander, Linien senkrecht, „1“ und „n“ an den Enden.
- Typ-Marken optional (ab Seite tabellenschema): # blau, Abc violett, ✓/✗ grün.
- Ohne JS: Liste „Buch: buch_id (Schlüssel), titel, …“.

## SqlFeld (Anzeige)

1. Sichtbar: Hinweis-Zeile („Jede Ausführung beginnt mit den Starttabellen.“), Feld mit vorgegebener Abfrage, Knopf „Ausführen“; Hinweis der Runtime: lädt beim ersten Klick etwa 8 MB.
2. Nach „Ausführen“: Ergebnistabelle (bis 50 Zeilen, Anzahl in der Unterschrift) oder Fehlermeldung.
3. Ohne JS: Abfrage als Code und Ergebnis als Tabelle im Text.

## SqlUebung (Übung)

1. Aufgabe („Gib die Titel aller Krimis aus.“), Tabellen der Datenbank darunter (aus `describe`).
2. Feld, „Ausführen“ (Strg+Enter); Ergebnis erscheint.
3. „Prüfen“ der Seite: richtig, wenn das Ergebnis auf sichtbarer und verdeckter Datenbank dem der Lösung gleicht; sonst Hinweis (typischer Fehler, Spalten/Zeilen, „nur sichtbar richtig“).
4. „Neue Aufgabe“ geht zur nächsten Aufgabe des Blocks (Nr. 1, 2, …).
