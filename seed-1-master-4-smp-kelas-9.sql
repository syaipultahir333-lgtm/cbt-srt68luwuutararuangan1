-- ============================================================================
-- SEED BAGIAN 1: PENGATURAN, KELAS, PENGGUNA & SESI — SMP Kelas 9
-- Total: 1 Kelas | 1 Wali Kelas | 15 Guru | 21 Siswa | 1 Proktor | 11 Sesi
-- Jalankan di Supabase -> SQL Editor -> New Query -> Run (setelah supabase-schema.sql)
-- ============================================================================

INSERT INTO public.cbt_settings (id, exam_title, subject, duration_minutes, active_token, subjects_list, active_subjects, subjects_meta) VALUES (
  1, 'ASAS CBT SRT 68 — SMP Kelas 9', 'IPA SMP 9', 90, 'SMP926',
  '["IPA SMP 9", "Informatika SMP 9", "Bahasa Inggris SMP 9", "PJOK SMP 9", "Matematika SMP 9", "KKA SMP 9", "IPS 9", "Seni Budaya", "Prakarya 9", "Bahasa Indonesia SMP 9", "Pendidikan Pancasila SMP 9", "Pendidikan Agama Islam SMP", "Pendidikan Agama Kristen", "Pendidikan Agama Hindu"]'::jsonb,
  '["IPA SMP 9"]'::jsonb,
  '{"IPA SMP 9": {"code": "20261101-09", "level": "SMP Kelas 9"}, "Informatika SMP 9": {"code": "20261104-09", "level": "SMP Kelas 9"}, "Bahasa Inggris SMP 9": {"code": "20261106-09", "level": "SMP Kelas 9"}, "PJOK SMP 9": {"code": "20261108-09", "level": "SMP Kelas 9"}, "Matematika SMP 9": {"code": "20261110-09", "level": "SMP Kelas 9"}, "KKA SMP 9": {"code": "20261112-09", "level": "SMP Kelas 9"}, "IPS 9": {"code": "20261113-09", "level": "SMP Kelas 9"}, "Seni Budaya": {"code": "20261114", "level": "Semua Jenjang"}, "Prakarya 9": {"code": "20261115-09", "level": "SMP Kelas 9"}, "Bahasa Indonesia SMP 9": {"code": "20261117-09", "level": "SMP Kelas 9"}, "Pendidikan Pancasila SMP 9": {"code": "20261119-09", "level": "SMP Kelas 9"}, "Pendidikan Agama Islam SMP": {"code": "20261121", "level": "SMP (Kelas 7-9)"}, "Pendidikan Agama Kristen": {"code": "20261122", "level": "Semua Jenjang"}, "Pendidikan Agama Hindu": {"code": "20261123", "level": "Semua Jenjang"}}'::jsonb
) ON CONFLICT (id) DO UPDATE SET exam_title=EXCLUDED.exam_title, subject=EXCLUDED.subject, active_token=EXCLUDED.active_token, subjects_list=EXCLUDED.subjects_list, active_subjects=EXCLUDED.active_subjects, subjects_meta=EXCLUDED.subjects_meta;

-- Master Kelas
INSERT INTO public.cbt_classes (id_kelas, nama_kelas, wali_kelas_username, wali_kelas_name, keterangan) VALUES
  ('KLS-SMP-KELAS-9', 'SMP Kelas 9', 'SMP199709172025212107', 'Septi Dwi Alifah, S.Si., Gr.', 'SMP Kelas 9')
ON CONFLICT (id_kelas) DO UPDATE SET nama_kelas=EXCLUDED.nama_kelas, wali_kelas_username=EXCLUDED.wali_kelas_username, wali_kelas_name=EXCLUDED.wali_kelas_name, keterangan=EXCLUDED.keterangan;

-- Akun Pengguna (Admin, Proktor, Guru, Wali Kelas, Siswa)
INSERT INTO public.cbt_users (id, username, password, name, role, kelas, id_kelas, sesi, ruang) VALUES
  ('USR_ADMIN_1', 'admin', '123', 'Administrator Utama', 'Admin', 'Panitia SMP Kelas 9', '-', '-', '-'),
  ('USR_ADMIN_FAJAR', 'Fajar', '123', 'Fajar Jamal, S.T., Gr.', 'Admin', 'Admin & Proktor SMP Kelas 9', '-', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_PROK_9', 'proktor.9', '123', 'Proktor Ruang SMP 9', 'Proktor', 'Pengawas SMP Kelas 9', '-', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_GURU_199710282026211032', '199710282026211032', 'cbt123', 'Fajar Jamal, S.T., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200103272025212044', '200103272025212044', 'cbt123', 'Ikha Indawati, S.Pd. Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199810282026211021', '199810282026211021', 'cbt123', 'Dandi Makmur, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200007242026212005', '200007242026212005', 'cbt123', 'Dewa Agung Ayu Parwati, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199804032026211016', '199804032026211016', 'cbt124', 'Rabyeliya Ari Permana, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200103122025211029', '200103122025211029', 'cbt123', 'M. Naimul Masykuri, S.Psi., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200002012025211054', '200002012025211054', 'cbt126', 'Muhammad Muchlis Zakki Anwar, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199709172025212107', '199709172025212107', 'cbt127', 'Septi Dwi Alifah, S.Si., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200004242025212113', '200004242025212113', 'cbt128', 'Wahdania Rawiona, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199708282025212127', '199708282025212127', 'cbt129', 'Irmawati, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199907222026212001', '199907222026212001', 'cbt130', 'Ine Suari, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199907262025212088', '199907262025212088', 'cbt131', 'Fitriani, S.Pd., Gr', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199511052025212123', '199511052025212123', 'cbt132', 'Muallimatun Nisa'', S. Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199803072025212097', '199803072025212097', 'cbt133', 'Marni Marlince Lakapu, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199808152025212103', '199808152025212103', 'cbt134', 'Anggi Agustin Wahyundari, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_WALI_SMP199709172025212107', 'SMP199709172025212107', 'cbt1241', 'Septi Dwi Alifah, S.Si., Gr.', 'Wali Kelas', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', '-', '-'),
  ('USR_SISWA_20261163', '20261163', '12345663', 'AMANDA', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261164', '20261164', '12345664', 'APRILIA', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261165', '20261165', '12345665', 'ARSIH', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261166', '20261166', '12345666', 'JUVIRA ATMEDIKA', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261167', '20261167', '12345667', 'KADEK WINDAH', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261168', '20261168', '12345668', 'MERLINDA', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261169', '20261169', '12345669', 'MUH. AKRAM', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261170', '20261170', '12345670', 'MUH. ALIF', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261171', '20261171', '12345671', 'MUH. ARKAM', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261172', '20261172', '12345672', 'MUH. RENDI', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261173', '20261173', '12345673', 'MUH. SAPUTRA', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261174', '20261174', '12345674', 'MUTMAINNAH', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261175', '20261175', '12345675', 'NURUL', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261176', '20261176', '12345676', 'RANDI', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261177', '20261177', '12345677', 'RESKI', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261178', '20261178', '12345678', 'RIKI', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261179', '20261179', '12345679', 'SASKIA', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261180', '20261180', '12345680', 'SASKIA AMANDA', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261181', '20261181', '12345681', 'STEPANUS SABITA', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261182', '20261182', '12345682', 'SULKIFLI MASAMBA', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9'),
  ('USR_SISWA_20261183', '20261183', '12345683', 'YUSRY YANSYA', 'Siswa', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 9')
ON CONFLICT (username) DO UPDATE SET password=EXCLUDED.password, name=EXCLUDED.name, role=EXCLUDED.role, kelas=EXCLUDED.kelas, id_kelas=EXCLUDED.id_kelas, sesi=EXCLUDED.sesi, ruang=EXCLUDED.ruang;

-- Sesi & Ruang Ujian
INSERT INTO public.cbt_exam_spaces (id, category, name, exam_date, exam_day, start_time, end_time, capacity, note, kelas_akses, active_subjects) VALUES
  ('S_SMP9_20261130_01', 'SESSION', 'Sesi 1', '2026-11-30', 'Senin', '07:30', '09:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP9_20261130_02', 'SESSION', 'Sesi 2', '2026-11-30', 'Senin', '09:30', '11:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP9_20261201_03', 'SESSION', 'Sesi 1', '2026-12-01', 'Selasa', '07:00', '08:30', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP9_20261201_04', 'SESSION', 'Sesi 2', '2026-12-01', 'Selasa', '08:30', '10:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP9_20261201_05', 'SESSION', 'Sesi 3', '2026-12-01', 'Selasa', '10:15', '11:45', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP9_20261202_06', 'SESSION', 'Sesi 1', '2026-12-02', 'Rabu', '07:30', '09:30', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP9_20261202_07', 'SESSION', 'Sesi 2', '2026-12-02', 'Rabu', '10:00', '11:30', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP9_20261203_08', 'SESSION', 'Sesi 1', '2026-12-03', 'Kamis', '07:30', '09:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP9_20261203_09', 'SESSION', 'Sesi 2', '2026-12-03', 'Kamis', '09:30', '11:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP9_20261204_10', 'SESSION', 'Sesi 1', '2026-12-04', 'Jumat', '07:30', '09:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP9_20261204_11', 'SESSION', 'Sesi 2', '2026-12-04', 'Jumat', '09:30', '11:00', 0, '-', 'ALL', '[]'::jsonb),
  ('R_9_1', 'ROOM', 'Ruang Ujian SMP 9', NULL, NULL, NULL, NULL, 30, 'Khusus SMP Kelas 9', 'ALL', '[]'::jsonb)
ON CONFLICT (id) DO UPDATE SET name=EXCLUDED.name, exam_date=EXCLUDED.exam_date, exam_day=EXCLUDED.exam_day, start_time=EXCLUDED.start_time, end_time=EXCLUDED.end_time, capacity=EXCLUDED.capacity, note=EXCLUDED.note, kelas_akses=EXCLUDED.kelas_akses;

-- Inisialisasi Sesi Ujian Peserta (21 Siswa - Status Siap Ujian)
INSERT INTO public.cbt_sessions (student_id, name, kelas, id_kelas, ruang, status) VALUES
  ('20261163', 'AMANDA', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261164', 'APRILIA', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261165', 'ARSIH', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261166', 'JUVIRA ATMEDIKA', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261167', 'KADEK WINDAH', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261168', 'MERLINDA', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261169', 'MUH. AKRAM', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261170', 'MUH. ALIF', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261171', 'MUH. ARKAM', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261172', 'MUH. RENDI', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261173', 'MUH. SAPUTRA', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261174', 'MUTMAINNAH', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261175', 'NURUL', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261176', 'RANDI', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261177', 'RESKI', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261178', 'RIKI', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261179', 'SASKIA', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261180', 'SASKIA AMANDA', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261181', 'STEPANUS SABITA', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261182', 'SULKIFLI MASAMBA', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian'),
  ('20261183', 'YUSRY YANSYA', 'SMP Kelas 9', 'KLS-SMP-KELAS-9', 'Ruang Ujian SMP 9', 'Siap Ujian')
ON CONFLICT (student_id) DO UPDATE SET name=EXCLUDED.name, kelas=EXCLUDED.kelas, id_kelas=EXCLUDED.id_kelas, ruang=EXCLUDED.ruang;
