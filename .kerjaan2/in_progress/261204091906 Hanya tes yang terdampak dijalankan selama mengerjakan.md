---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261204091903, 261204104801]
related: [261204091903, 261204092303]
touches: [packages/explorer/src/command.ts, packages/explorer/src, packages/explorer/test, packages/explorer/README.md, skills/skeleto/SKILL.md, docs/proses/pengembangan.md, REVIEW_CHECKLIST.md, TEMUAN.md]
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Pemilik terganggu oleh lamanya pengembangan: menunggu tes, memperbaiki tes, dan seluruh tes dijalankan, bukan hanya yang terdampak. Usulan yang disepakati:
- Perintah explorer (misalnya `skeleto-explorer affected <berkas yang berubah>`) yang mencetak berkas tes terdampak dari grafik ketergantungan (dasar halaman Impact).
- Lapis tes: entity dan use case dengan gateway memori selama mengerjakan; seluruh suite dan tes integrasi hanya di gerbang akhir (review atau merge).
- Usulan tambahan: kerangka tes dibangkitkan dari `transitions` di penanda `@UseCase` sebelum kodenya ditulis. (Catatan: generator kode pernah dibatalkan, tiket 261118104605, karena kerangka ditulis LLM; siapa yang menulis kerangka tes ini perlu dipastikan.)

## Request

Selama mengerjakan, agent hanya menjalankan tes yang terdampak perubahan, yang ditentukan mesin dari grafik ketergantungan; seluruh suite dan integrasi hanya di gerbang akhir.

## Done when

- [ ] Explorer punya perintah yang, dari daftar berkas yang berubah, mencetak berkas tes yang terdampak: gabungan (a) semua tes di area yang sama dengan berkas yang berubah dan (b) semua tes yang terhubung lewat jejak import; dihitung dari kode setiap kali, tanpa disimpan; dengan tes pada contoh aplikasi.
- [ ] Berkas di luar grafik (bukan `.ts`, berkas konfigurasi) dan berkas terhapus mencetak semua tes dengan satu baris alasan di stderr; berkas tes yang berubah mencetak dirinya; tanpa tes terdampak tidak mencetak apa pun dan keluar 0; `main.test.ts` tidak pernah dicetak.
- [ ] (owner) Kalimat aturan lapis tes (apa yang dijalankan selama mengerjakan dan apa di gerbang akhir) disetujui pemilik.
- [ ] Skill `skeleto` memandu agent memakai perintah itu selama mengerjakan.
- [ ] Keputusan tercatat di TEMUAN.md; typecheck, tes, dan build lulus.

## Out of scope

Viewer tes yang berjalan langsung; kerangka tes dari transitions (dipisah ke 261204092303, menunggu keputusan pemilik).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] How are affected tests found? Recommended: the file import graph of src/ and test/ (read with ts-morph, as explorer already does), walked backwards from each changed file to every *.test.ts that imports it directly or through other files. Note: Skeleto binds by type name, not import, but unit tests import the use case and the in-memory gateways they run with, so the import graph reaches them. Alternative: the use case / gateway / entity graph of the Impact page, which misses plain helper files.
  → Menurut saya kode yang terdampak adalah 1. kode yang masih dalam satu area baik use case maupun entity, 2. berdasarkan jejak import. Setuju dengan rumusan: tes terdampak = gabungan (a) semua tes di area yang sama dengan berkas yang berubah dan (b) semua tes yang terhubung lewat jejak import (menangkap entity dan gateway lintas area); dihitung mesin setiap kali dari kode, tanpa agent, tanpa disimpan. (owner, 2026-12-04)
- Q2 [answered] What does the command print for a changed file outside the graph (package.json, tsconfig.json, a non-.ts file, src/config.ts that no unit test imports) and for a deleted file? Recommended: a changed non-.ts file or config file prints every test (safe side) with one line on stderr saying why; a deleted file prints the tests that imported it as last seen in git HEAD is too heavy, so it prints every test too; a changed test file prints itself; nothing affected prints nothing and exits 0.
  → setuju (berkas di luar grafik dan berkas terhapus menjalankan semua tes dengan satu baris alasan; berkas tes yang berubah menjalankan dirinya; tidak ada yang terdampak berarti tidak ada tes) (owner, 2026-12-04)
- Q3 [answered] Does the integration test main.test.ts (KOM-11) ever appear in the affected list? Recommended: no; by the test-layer rule it runs only at the final gate with the whole suite. Alternative: yes when main.ts or src/config.ts changes.
  → Saya setuju saranmu (main.test.ts tidak pernah muncul di daftar tes terdampak; hanya di gerbang akhir bersama seluruh suite) (owner, 2026-12-04)

## Assumptions
- A1 [unseen] The decision goes in a new section appended at the end of TEMUAN.md, numbered with the next free number when the ticket merges (renumbered on rebase if a sibling landed first).
  Why: TEMUAN.md sections are numbered in order (last is 23) and several tickets of this batch append one; the merge queue settles order
  If wrong: Renumber the section
- A2 [unseen] The command is 'skeleto-explorer affected <dir> <changed file>...', paths given relative to the current directory, printing one test path per line, sorted, relative to the current directory, like the other explorer commands that take <dir> first.
  Why: explorer/src/command.ts takes the application directory first for id, check and build
  If wrong: Rename the command
- A3 [unseen] An area is a folder under src/usecase/ (KOM-8); a changed file inside one (use case or the area file) brings in every test under test/usecase/<area>/. Files outside area folders (entity, gateway, config) have no area and reach tests through the import graph only. The test folder is <dir>/../test only when <dir> is named src, as in check/tests.ts.
  Why: Entities are in src/entity/ without area folders (KOM-8); check/tests.ts already fixes where tests are
  If wrong: Add an entity-to-area mapping

## Decisions
- Lane standard: new explorer command reading the import graph, plus a rule on test layers
- Waits for 261204091903: affected tests are found through the mirrored test folder it defines
- Q1 answer written into Done when (area tests union import-graph tests); blocker 261204091903 done
- 2026-12-04 moved to todo: Owner asked to keep going (wave 2, 2026-12-04); all questions answered
