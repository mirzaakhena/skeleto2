---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133002]
related: []
touches: []
created: 2026-12-01 13:30
---

## Background

Tes celah (UTG-3, di `REVIEW_CHECKLIST.md`, disalin ke akar aplikasi) sekarang mencocokkan peta skenario JSON dengan penanda di `src/`. Setelah peta dihapus, celah dan keputusannya hidup di kode (`TechDebt`, `Decision`), dan jumlah kerangka `Planned` perlu terhitung (UTG-5).

## Request

Tes celah membaca penanda `TechDebt <id>`, `Decision <id>`, `Assumption <id>`, dan `Recommendation <id>` langsung dari kode, tanpa peta JSON, dan melaporkan jumlah kerangka `Planned`.

## Done when

- [ ] Tes gagal bila satu id muncul di dua tempat, atau bila penanda `Decision` atau rujukan menunjuk id yang tidak pernah ada.
- [ ] Tes gagal bila penanda tidak berbentuk salah satu bentuk tetap UTG-1, atau menyebut tiket.
- [ ] Tes melaporkan jumlah kerangka use case bertanda `Planned`, dan gagal bila ada use case yang hanya melempar "not implemented" tanpa penanda itu.
- [ ] Tes membaca berkas saja, tidak menyalakan aplikasi, dan bisa disalin apa adanya ke akar aplikasi.
- [ ] Teks tes di `REVIEW_CHECKLIST.md` dan aturan UTG-3 sesuai; ada tes untuk setiap kegagalan di atas.

## Out of scope

Tes perpindahan keadaan dan tes uang.
