<div align="center">

# 🏋️ APEX PERFORMANCE

### AI Training Systems

**Turn an athlete roster spreadsheet into individualized, periodized training programs —
parsed, generated, and presented as coach-ready plans with exercise video links.**

[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![Gemini](https://img.shields.io/badge/Google_Gemini-2.5_Flash-4285f4?logo=google&logoColor=white)](https://ai.google.dev)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![AtillAI](https://img.shields.io/badge/By-AtillAI-orange)](https://atillai.ir)

[Features](#features) · [How it works](#how-it-works) · [Quickstart](#quickstart) ·
[Architecture](docs/architecture.md) · [Roadmap](docs/roadmap.md) · [Contributing](CONTRIBUTING.md)

*Train smarter. Perform better.*

</div>

![APEX Performance overview — roster spreadsheet to individualized periodized program](docs/assets/overview.svg)

![APEX architecture — four-state coach workflow from upload to preview](docs/assets/architecture.svg)

## The problem

A strength coach with 30 athletes spends hours turning roster data — age, height, weight,
goals, injuries — into individual weekly programs. Spreadsheets hold the data; the program
design still happens by hand, athlete by athlete, week by week.

**APEX** closes that loop: upload the roster, review the parsed athlete profiles, and generate
a structured multi-day program per athlete — exercises, sets/reps, rest intervals, technique
notes, and demonstration-video links — ready to preview and hand to the athlete.

## Features

- 📤 **Roster ingestion** — upload Excel/CSV rosters (parsed in-browser with SheetJS/`xlsx`);
  athlete fields (name, gender, age, height, weight, goal, injuries, phone) are extracted
  and normalized into typed profiles.
- 🧠 **AI program generation** — Google Gemini 2.5 Flash designs periodized day-by-day plans
  (`DayPlan` → `Exercise`: sets, rest, technique cues, video URL) tailored to each athlete's
  goal and injury notes.
- 👥 **Squad workflow** — a four-state flow (Upload → Analyzing → Selection → Preview) built
  for coaches working through a whole team, not one athlete at a time.
- 🖨️ **Coach-ready output** — a dedicated workout-template view for clean presentation/printing
  of each athlete's program, with subscription code and start date.
- 🔐 **Privacy-conscious by design** — roster parsing happens client-side; only the fields
  needed for program generation are sent to the model API. No athlete database is kept by the app.
- ⚡ **Fast, modern stack** — React 19 + TypeScript + Vite 6, Lucide icons, zero backend to deploy.

## How it works

```mermaid
flowchart LR
    A[Coach uploads<br/>Excel / CSV roster] --> B[SheetJS parsing<br/>+ normalization]
    B --> C[Athlete profiles<br/>goal · injuries · metrics]
    C --> D[Gemini 2.5 Flash<br/>program generation]
    D --> E[Structured plan<br/>days · exercises · sets · rest · video]
    E --> F[Preview & template<br/>coach review / print]
```

1. **Upload** — drag in the roster file.
2. **Analyze** — APEX parses and validates athlete rows into profiles.
3. **Select** — pick an athlete from the squad list; check goal and injury context.
4. **Generate & preview** — the AI returns a structured weekly program; the coach reviews it
   in the template view before handing it over.

> ⚠️ AI-generated programs are a starting draft for a qualified coach, not medical advice.
> Injury notes inform the prompt, but final load/progression decisions stay with the coach.

## Quickstart

Prerequisites: Node.js 20+ and a [Google AI Studio](https://aistudio.google.com) API key.

```bash
git clone https://github.com/AtillaAiGroup/APEX-PERFORMANCE-AI-Training-System.git
cd APEX-PERFORMANCE-AI-Training-System
npm install
echo "GEMINI_API_KEY=your_key_here" > .env.local
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build (dist/)
npm run preview    # preview the build
```

### Roster format

One row per athlete with columns for name, gender, age, height, weight, target/goal,
injuries, and phone (see the `Athlete` interface in `types.ts`). Persian day titles
(e.g. «روز اول») are supported in generated plans.

## Project structure

```
├── App.tsx                    # four-state coach workflow (upload → preview)
├── components/
│   └── WorkoutTemplate.tsx    # printable program view
├── services/
│   └── geminiService.ts       # Gemini 2.5 Flash program generation
├── types.ts                   # Athlete · Exercise · DayPlan · WorkoutProgram
├── index.tsx / index.html     # Vite entry
└── vite.config.ts             # dev server + API-key injection
```

## Roadmap

- Wearable integration (GPS, HRV, force plates) for readiness-aware load adjustment
- Athlete monitoring dashboard (compliance, RPE, progression)
- Export to PDF / Excel / TrainingPeaks
- Multi-team & multi-season support, roster-image OCR intake
- Exercise library with verified video mapping instead of model-suggested links

Full plan: [docs/roadmap.md](docs/roadmap.md) · Design notes: [docs/architecture.md](docs/architecture.md).

## Contributing

Coaches, sport scientists, and developers are all welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
Program-design feedback (periodization rules, exercise selection) is as valuable as code.

## License

[MIT](LICENSE) © AtillAI.

---

Built by **[AtillAI](https://atillai.ir)** — production AI systems for sport, health, and industry.
More open source: [github.com/AtillaAiGroup](https://github.com/AtillaAiGroup).
