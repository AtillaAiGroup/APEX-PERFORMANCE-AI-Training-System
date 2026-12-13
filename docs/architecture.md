# Architecture — APEX PERFORMANCE

Client-only React 19 + TypeScript + Vite 6 app; no backend. The Gemini API key is injected
at build/dev time via `vite.config.ts` (`GEMINI_API_KEY` → `process.env.API_KEY`), which suits
local/coach-side use; for public deployment, proxy model calls through a server so the key
never ships to browsers.

## Modules
- `App.tsx` — four-state workflow: `UPLOAD → ANALYZING → SELECTION → PREVIEW` (`AppState` in `types.ts`).
- `services/geminiService.ts` — all Gemini 2.5 Flash calls: roster analysis and structured
  program generation returning `WorkoutProgram` JSON.
- `components/WorkoutTemplate.tsx` — printable coach-ready program view.
- `types.ts` — `Athlete`, `Exercise`, `DayPlan`, `WorkoutProgram` contracts.
- Roster parsing: SheetJS (`xlsx`) in-browser; only fields needed for generation leave the device.

## Data flow
Roster file → parsed/normalized athlete profiles → coach selects athlete (goal + injuries) →
Gemini returns day-by-day plan (exercises, sets, rest, technique, video links) → template preview.

## Safety note
Generated programs are drafts for a qualified coach. Injury context informs the prompt;
it does not replace medical or coaching judgment.
