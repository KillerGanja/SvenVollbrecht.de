# Regeln für KI-Assistenten (ChatGPT/Codex, Claude und andere)

Webseite svenvollbrecht.de des Künstlers Sven Vollbrecht. Stand: 21.12.2026.

## Vor jeder Änderung
- Immer vom neuesten Stand von `main` ausgehen. Mehrere Personen und Werkzeuge ändern das Repo (auch der Admin-Bereich).
- Fremde Änderungen nie überschreiben oder zurücksetzen. Kein Force-Push.
- Bei grösseren oder unklaren Wünschen zuerst nachfragen, dann programmieren.
- Nur ändern, was verlangt wurde.

## Veröffentlichung
- Jeder Push auf `main` baut die Seite und stellt sie **sofort live** (`.github/workflows/deploy.yml`).
- Änderungen gehen direkt auf `main`. Deshalb klein halten und eine Änderung pro Commit.
- Nach dem Push prüfen, ob der Lauf unter "Actions" erfolgreich war.
- Ohne ausdrücklichen Auftrag nicht anfassen: `.github/workflows/`, `public/.htaccess`, `public/oauth/`.
- Keine Passwörter oder Schlüssel ins Repo schreiben (es ist öffentlich).

## Aufbau
- Astro, Deutsch und Englisch. Texte immer in beiden Sprachen pflegen.
- Inhalte: `src/content/` (works, exhibitions, press, pages, ui).
- Admin-Bereich: `public/admin/config.yml`. Er muss für den Künstler einfach bleiben.
- Originale in `public/uploads/` nicht verändern. Optimierte Varianten entstehen beim Build.

## Slugs
- Nur Kleinbuchstaben, Ziffern und Bindestrich. Umlaute ausschreiben (ae, oe, ue, ss).
- Bestehende Slugs nicht ändern. Falls doch verlangt: 301-Weiterleitung von der alten Adresse.

## Reihenfolge
- Arbeiten: `src/content/ui/works-order.json`. Ausstellungen: `src/content/ui/exhibitions-order.json`.
- Sortiert wird per Drag & Drop im Admin. Das alte Feld `order` ist nur Rückfall.
- Neue Einträge stehen bis zum Einsortieren ganz oben.

## Darstellung (so gewollt)
- Normale Werke: ein grosses Bild, links/rechts blättern (Pfeile, Wischen auf dem Handy).
- Galerie mit Vorschaubildern auf Werkseiten nur, wo sie beim Werk gewählt ist oder bei Serien.
- Videos: kein Autostart, Loop, mit Ton. Vollbild auf dem Handy möglich.
- Ausstellungen: Vorschaubilder, Klick vergrössert.

## Serien (z. B. Albtraum)
- Jeder Teil ist ein eigenes Werk mit Verweis auf das Hauptwerk (Feld `series`).
- Teile erscheinen nur auf der Seite des Hauptwerks, nicht einzeln in der Übersicht.
- Sie heissen auf der Seite "Werk 1, Werk 2 …", sortiert nach Datum/Uhrzeit.
- Unter den Teile-Karten steht nichts.
- Die Pfeile wechseln am Ende zum nächsten Teil (Rundlauf).
