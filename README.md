# SK HELPERS (Phase 1 frontend)
Run: `npm install` then `npm run dev`. Build: `npm run build` (output: dist/index.html).
Demo data lives in src/data/store.tsx. No authentication or database yet.

Quiz subject and chapter are free text. In Supabase, store them as `text` columns on quizzes, not as required foreign keys.
