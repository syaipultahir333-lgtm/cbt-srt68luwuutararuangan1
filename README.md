# ASAS CBT SRT 68 — SMP Kelas 9 (V4.5)

Aplikasi CBT khusus jenjang **SMP Kelas 9** untuk mempermudah pengawasan Proktor, pemisahan akses siswa, serta rekap nilai Wali Kelas.

## Ringkasan Data Terintegrasi
- **Kelas:** SMP Kelas 9 (1 kelas)
- **Jumlah Siswa:** 21 peserta
- **Wali Kelas:** 1 akun
- **Guru:** 15 akun
- **Akun Proktor Khusus:** `proktor.9` / password `123`
- **Akun Admin:** `admin` / `123` dan `Fajar` / `123`
- **Token Default:** `SMP926`
- **Jadwal Sesi:** 11 sesi ujian + 1 ruang (`Ruang Ujian SMP 9`)
- **Bank Soal:** 14 mata pelajaran (490 butir soal + 6 file gambar)
- **Rumus Penilaian:** `Nilai Akhir = (Total Poin Didapat / Poin Keseluruhan) × 100`

## Cara Deploy (Supabase + Vercel / GitHub)
1. Buat project Supabase khusus untuk **SMP Kelas 9** (agar database terpisah dari 3 jenjang lainnya).
2. Buka **Supabase -> Project Settings -> API**, salin `Project URL` dan `anon public key`, lalu masukkan ke baris 5–6 file **`shared-cbt.js`**.
3. Buka **Supabase -> SQL Editor -> New Query**, jalankan berurutan:
   - `supabase-schema.sql`
   - `seed-1-master-4-smp-kelas-9.sql`
   - Semua file `seed-2-soal-4-smp-kelas-9-bagian-*.sql` (2 file)
4. Unggah seluruh folder ini ke repositori GitHub dan hubungkan ke **Vercel** (1 project Vercel per jenjang).
