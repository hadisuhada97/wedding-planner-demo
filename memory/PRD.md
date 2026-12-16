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

## Implemented (2026-12-11) — Stage 4
- Seserahan (/app/fitur/seserahan): tracked SEPARATELY from Budget/Tabungan (user choice; legacy budget transactions removed by migration). Hero: perkiraan total (bought price + unbought estimate), dibelanjakan, sisa perkiraan, X/Y dibeli, dikemas, hemat/lebih vs perkiraan, own editable target (seserahanBudget) with status. Tabs Seserahan / Hantaran balasan, filter chips (Semua/Belum/Sudah dibeli/Dikemas), grouped per kelompok with subtotal, buy dialog (price, buyer, date, store), unbuy with undo, Kemas toggle, add/edit/delete, Ide dialog (multi-pick templates not yet listed), share list (copy/WhatsApp)

## Implemented (2026-12-11) — Konsep
- Konsep (/app/fitur/konsep): 15 kategori in 3 groups (Dasar acara, Busana & dekorasi, Pelengkap); hero ring X/15, headline tema · adat, fix/diskusi counts, palette swatches; filters Semua/Belum/Diskusi/Fix; dialog with tip, suggestion chips (palette swatches for warna), custom choice, note, status Masih diskusi/Sudah fix, Kosongkan, link to related vendor category (count + budget); share summary (copy/WhatsApp). Home tile + feature grid now use derived d.konsepDone

## Implemented (2026-12-11) — Mood Board
- Mood Board (/app/fitur/moodboard?k=<konsepKey>): upload multiple photos from device → compressed (max 1280px JPEG 0.8) and stored in browser IndexedDB `berdua-media` (lib/imageStore.js); metadata in state.moodboard [{id, konsepKey, imgId|src, caption, fav, ratio, createdAt}]. Sample has 8 Unsplash pins. Sections grouped per konsep category (+ Inspirasi umum), filter chips (Semua/Favorit/used categories), masonry grid, favorite toggle, viewer dialog (prev/next, category change, caption, download, delete w/ confirm), hero (count, X/15 konsep, favorit, storage used, collage). Konsep cards show "n inspirasi"; Konsep dialog links to Mood Board filtered by category. IndexedDB cleared on start/reset.

## Implemented (2026-12-11) — Berkas Nikah
- Berkas (/app/fitur/berkas): data/berkas.js has requirements per agama (Islam/KUA, Kristen, Katolik, Hindu, Buddha, Konghucu + Dukcapil) grouped Dokumen pribadi / Kelurahan & instansi / Lembaga agama / Pendaftaran & hari-H; who=both (separate check per partner) or joint ("Berdua"); conditional docs via "Situasi kalian" switches (luar domisili, <21, duda/janda, TNI/Polri, WNA). state.berkas {religion, flags, checks{"religion:id"|"custom:id": {A,B,J,note}}, custom[]}; checks kept per agama when switching. Hero ring %, X/Y dokumen lengkap, progress per partner & berdua; info card per agama + disclaimer; filters Semua/Belum lengkap/Lengkap; note per doc; custom docs CRUD; share (copy/WhatsApp). Home feature shows "X/Y lengkap".

## Implemented (2026-12-11) — Undangan Online (SIMULATED RSVP, same browser only — user choice)
- Editor /app/fitur/undangan: hero (Draf/Terbit toggle, slug, Pratinjau, cover thumb, funnel Terkirim/Dibuka/Menjawab); tabs Tema (5 themes Islami/Mawar/Modern/Nusantara/Taman with generated covers in /public/img/themes, preview per theme), Isi (mempelai, kutipan & pembuka, countdown/wishes switches, acara/cerita/amplop CRUD, slug), Kirim (WA template with {nama}{link}{pasangan}, search, status filters, per guest WA link (wa.me + phone), copy personal link, open as guest, reset status), Ucapan (moderation with undo)
- Public page /u/:slug?to=<token> (outside shell): cover with guest name + "Buka Undangan", quote, mempelai, countdown, acara + Google Maps link, cerita timeline, RSVP (hadir/tidak, jumlah ≤ invited count, ucapan) → updates guest rsvp/attendCount/invite.respondedAt + wishes, generic visitors can only write wishes; opening marks openedAt; ?preview=1 (no tracking) & &tema=<key>; draft/not-found notices. Cross-tab sync via storage event.
- Data: data/invitation.js (THEMES, defaultInvitation, withInviteData adds guest.token + invite {sentAt, openedAt, respondedAt}); state.invitation, state.wishes. Dress code & live streaming intentionally excluded (user choice).

## Implemented (2026-12-11) — Deep Talk
- /app/fitur/deeptalk: 50 questions (data/deeptalk.js) across 8 topics, interleaved; daily question = index by days since deeptalk.startedAt (answered entries store qid). "Siapa yang sedang memegang HP?" switch (deeptalk.me) for single-device demo. Answer is locked; partner's answer blurred until both answered; edit own answer before reveal; WhatsApp reminder; after reveal both bubbles + emoji reaction to partner's answer + topic follow-up tip. Hero: status, streak (hari beruntun), total terbuka, rekor. Archive of past days with status (Terbuka/Hanya X/Terlewat), topic filter, dialog to complete/read. Home feature sub shows Mulai/1/2 menjawab/Terbuka.

## Backlog
- P0 (next): Honeymoon, Tutorial
- P1: Seserahan, Konsep (15 kategori), Mood Board, Berkas nikah, Undangan online
- P2: Deep Talk, Honeymoon, PDF export
- Known minor: journey next task taken across all stages; dialog aria-description warnings; Field label wrapping button groups
