# PRD — Berdua Wedding Planner Demo (Clone)

## Original problem statement
Bertindaklah sebagai Senior Full-Stack Developer dan UI/UX Designer. Tujuan: Bantu saya membangun ulang (clone) aplikasi web Demo Wedding Planner dengan referensi utama dari https://berduawedding.com/. Saya ingin desain visual (UI/UX), tata letak, alur pengguna (user flow), serta seluruh fitur fungsionalnya semirip mungkin dengan demo tersebut. Langkah 1 — Analisa referensi (halaman & navigasi, sistem desain, inventaris fitur, alur data). Langkah 2 — Tech: Next.js + Tailwind + Shadcn UI; localStorage; data dummy Bahasa Indonesia; responsif. Langkah 3 — Tampilkan blueprint dulu, lalu kerjakan bertahap per modul.

## User choices
- Blueprint approved. Stage 1: Home, Budget, Tabungan, Checklist, Lainnya (+ mode chooser & onboarding). No landing page clone. Stock photo of Indonesian couple.
- Platform runs React (CRA) instead of Next.js; same Tailwind + shadcn stack.

## Architecture
- Frontend only, React + react-router, state in React context (`src/store/AppStore.jsx`) persisted to localStorage key `berdua-demo-v1`.
- `src/data/constants.js` (stages, 15 categories, task templates), `src/data/seed.js` (sample Andra & Rina / custom plan), `src/store/selectors.js` (all auto calculations).
- Pages: Start `/`, Onboarding `/mulai`, `/app` (Home), `/app/budget`, `/app/tabungan`, `/app/checklist`, `/app/lainnya`, `/app/fitur/:slug` (placeholder for next modules).

## Personas
Indonesian engaged couples planning a wedding and saving together.

## Implemented (2026-12-10)
- Demo chooser (sample data / own data), 5-step onboarding (names+date, scale, budget, initial saving, contribution split)
- Home: live countdown, 7-stage journey + guide dialog, weekly savings card w/ streak, attention stats, agenda, quick tiles, feature grid
- Budget: target/collected/remaining, per-month saving, who-pays-what split, categories CRUD, settings (split slider, redistribute total)
- Tabungan: total & milestones, Menabung/Membayar dialogs, cashflow per month, installments (add/pay/delete), top spending, mutasi filter/delete with undo
- Checklist: progress ring, stage tabs filter, status filter, deadline groups, overdue labels, add/edit/delete/toggle tasks
- Lainnya: profile edit, hari-H info, menus (locked items toast), Atur Ulang Rencana, Keluar
- Header reset (reload sample) & reminder bell

## Implemented (2026-12-10) — Stage 2
- Vendor (/app/fitur/vendor): hero total kontrak/terbayar/sisa, Terpilih tab with status filters (Lunas/Sudah DP/Belum bayar), pay dialog (DP/Cicilan/Pelunasan) creating pay transactions in Budget/Tabungan, Banding harga per category (Termurah, diff vs budget, Pilih), vendor CRUD; swapping a chosen vendor that already has payments is blocked
- Tamu (/app/fitur/tamu): hero total pax, hadir/belum/tidak, side split, catering estimate (pax × katering budget/planned guests), side tabs, search, RSVP filter chips, RSVP dropdown, multi-name add, edit/delete

## Implemented (2026-12-10) — Stage 3
- Kalender (/app/fitur/kalender): month grid with prev/next/today, colored dots, day agenda + month agenda combining user events, task deadlines, installment due days and Hari-H; agenda CRUD (date, time, type, location, note)
- Rundown (/app/fitur/rundown): 15-item template per session (Persiapan/Akad/Resepsi), timeline with end times, conflict & gap warnings, CRUD, shift this & later items ±15 min, share dialog (session filter, PIC toggle, copy, WhatsApp, native share)

## Backlog
- P0 (stage 4): Seserahan, Konsep
- P1: Seserahan, Konsep (15 kategori), Mood Board, Berkas nikah, Undangan online
- P2: Deep Talk, Honeymoon, PDF export
- Known minor: journey next task taken across all stages; dialog aria-description warnings; Field label wrapping button groups
