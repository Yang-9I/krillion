# Krillion

Ein Quizspiel mit React, bei dem nicht die richtige, sondern die **seltenste** Antwort gewinnt. Inspiriert vom Browserspiel Krillion.

Projektarbeit im ÜK 294 (Frontend einer interaktiven Webapplikation realisieren), WISS.

## Spielprinzip

- Pro Spiel gibt es 7 zufällige Prompts, z.B. "Nenne ein Land in Afrika".
- Für jeden Prompt hat man 25 Sekunden Zeit.
- Jede gültige Antwort hat eine festgelegte Seltenheitsstufe:

| Stufe    | Punkte |
| -------- | ------ |
| common   | 10     |
| uncommon | 25     |
| rare     | 50     |
| epic     | 75     |
| krillion | 100    |

- Ungültige Antworten geben 0 Punkte. Am Ende kann man seinen Highscore speichern.

## Funktionen

- Spiel mit Timer, Bewertung und Feedback nach jeder Antwort
- Highscore-Liste (Top 10)
- Admin-Bereich: Prompts und Antworten erstellen, bearbeiten und löschen (CRUD)
- Eingaben werden normalisiert (Gross-/Kleinschreibung, Leerzeichen, Akzente), Aliases erlauben alternative Schreibweisen
- Responsive Design

## Technologien

- React 19 mit Vite
- React Router (Client-Side Routing)
- json-server als REST-API
- ESLint

## Installation und Start

Voraussetzung: Node.js ist installiert.

```bash
npm install
```

Backend starten (Terminal 1):

```bash
npm run server
```

Frontend starten (Terminal 2):

```bash
npm run dev
```

Die App läuft dann auf http://localhost:5173, die API auf http://localhost:3001.

## Projektstruktur

```
src/
├── components/   Wiederverwendbare Komponenten (PromptCard, Timer, AnswerFeedback, SaveScoreForm)
├── pages/        Seiten pro Route (Home, Game, Highscore, Admin, PromptForm)
├── services/     API-Aufrufe (api.js)
├── utils/        Reine Hilfsfunktionen (scoring.js, shuffle.js)
├── App.jsx       Layout und Routing
└── main.jsx      Einstiegspunkt
db.json           Daten für json-server
```

## API-Endpoints

| Methode | Endpoint     | Beschreibung        |
| ------- | ------------ | ------------------- |
| GET     | /prompts     | Alle Prompts        |
| GET     | /prompts/:id | Ein Prompt          |
| POST    | /prompts     | Prompt erstellen    |
| PUT     | /prompts/:id | Prompt ersetzen     |
| DELETE  | /prompts/:id | Prompt löschen      |
| GET     | /highscores  | Alle Highscores     |
| POST    | /highscores  | Highscore speichern |

## Autor

Nicolas Schmid, IFZK-2524-017
