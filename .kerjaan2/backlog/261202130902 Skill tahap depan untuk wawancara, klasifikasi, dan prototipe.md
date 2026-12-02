---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261202130901]
related: [261202125901, 261202130903]
touches: [skills/skeleto-depan/, test/skill-depan.test.ts]
created: 2026-12-02 13:09
---

## Background

Pemilik menyetujui rancangan tahap depan (2026-12-02; tiket 261202125901). Tahap sebelum Skeleto (cerita pengguna, wawancara, klasifikasi, prototipe) belum punya skill yang bertanggung jawab; skill `skeleto` hanya menunjuk ke aturan. Bagian yang butuh percakapan dengan pemilik (wawancara, klasifikasi, persetujuan) cocok sebagai skill, karena agent berjalan sendiri di latar belakang dan tidak bisa bertanya jawab dengan pemilik. Aturan yang menjadi milik skill ini: DEV-1, 2, 3, 4, 5, 6, 15, 16, 17, dan 18 (setelah tiket pemecahan berkas mendarat, aturan itu ada di berkas "tahap depan").

## Request

Buat skill tahap depan di `skills/` yang membimbing sesi AI dalam percakapan dengan pemilik: memulai dari cerita pengguna, mewawancarai sampai area bisnis terlihat, menerima gambar layar sebagai petunjuk, mengusulkan klasifikasi Core, Supporting, dan Generic dengan alasan dan membiarkan pemilik memutuskan, menulis draf teks, memandu prototipe dalam bahasa apa pun dengan batasan minimal (repository tiruan dengan satu metode untuk satu use case), memastikan titik jenuh, lalu memanggil agent inferensi dan membawa usulannya ke pemilik. Skill hanya memuat pengingat dan penunjuk ke aturan bernomor, tidak menyalin aturan, dan tidak terikat satu bahasa.

## Done when

- [ ] `skills/skeleto-depan/SKILL.md` (skill tahap depan; nama folder dan skill `skeleto-depan`) dengan deskripsi yang membuatnya dipilih saat pengguna memulai aplikasi dari sebuah cerita atau mewawancarai dan mengklasifikasi area; hanya pengingat dan penunjuk ke aturan bernomor di `docs/proses/tahap-depan.md` (DEV-1 sampai 6 dan 15 sampai 18), tanpa menyalin aturan.
- [ ] Urutan kerja tertulis: cerita, wawancara, klasifikasi yang diputuskan pemilik, draf teks, prototipe dengan batasan minimal (DEV-16), titik jenuh, memanggil agent inferensi (261202130903, bernama `skeleto-inferensi`), membawa usulannya ke pemilik untuk diperiksa lewat `skeleto-explorer build <dir> <out>` (halaman viewer statis), lalu menyerahkan ke skill `skeleto`.
- [ ] Usulan yang diserahkan disebut menurut keputusan pemilik: kerangka kode (penanda JSON, `Planned` pada use case yang belum dibangun, id 6 karakter dari `skeleto-explorer id`) ditambah dokumen teks pendek hanya untuk klasifikasi area dengan alasannya dan draf kontrak API, di tempat yang dijawab pemilik (pertanyaan terbuka pada tiket ini); `skeleto-explorer check` dijalankan sebelum diserahkan.
- [ ] Skill tidak menyebut bahasa atau kerangka kerja prototipe sebagai syarat; contohnya mencakup lebih dari satu bahasa.
- [ ] Berkas tes baru `test/skill-depan.test.ts` (bukan `test/skill.test.ts`): setiap nomor aturan yang dirujuk ada di dokumen, setiap tautan menuju berkas, skill tidak menyalin teks aturan; seluruh tes dan `npm run typecheck`, `npm run build` lulus.
- [ ] (owner) Dalam sesi baru yang hanya diberi skill ini dan sebuah cerita pendek, sesi itu mewawancarai dan mengusulkan klasifikasi sebagaimana mestinya.

## Out of scope

Agent inferensi (tiket terpisah); pemecahan berkas aturan (tiket terpisah); alat pembangkit kontrak.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [blocking] Same question as on 261202130903 (where the classification and the API contract draft go: docs/AREAS.md plus docs/API.md, or one docs/PROPOSAL.md). Please answer it once; the answer applies to both tickets. Recommended: docs/AREAS.md plus docs/API.md.

## Assumptions
- A1 [unseen] The front-stage skill is named skeleto-depan (skills/skeleto-depan/), the agent skeleto-inferensi
  Why: Existing skill is skeleto; names are Indonesian like the docs; both tickets must use the same agent name
  If wrong: Rename folder and agent file; one search-and-replace
