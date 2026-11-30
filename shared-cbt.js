// ============================================================================
// shared-cbt.js - Koneksi Cloud Real-Time Vercel <-> Supabase PostgreSQL
// ============================================================================
// ISI KREDENSIAL SUPABASE ANDA DI BAWAH INI (Dari Supabase: Project Settings -> API)
const SUPABASE_URL = 'https://lsppeqilaaoxvfniqhnu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxzcHBlcWlsYWFveHZmbmlxaG51Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5ODk4MjQsImV4cCI6MjExMTU2NTgyNH0.hyCdW5hZ2E3hDoUg6epak7_SwykY_Px-82RDVi-fDw4';

const CACHE_KEY = 'CBT_SRT68_SMP_9_V4_6';
const CLASSES_META_KEY = 'CBT_SRT68_SMP_9_V4_5_CLASSES';
const IS_CONFIGURED = SUPABASE_URL.startsWith('https://') && !SUPABASE_URL.includes('GANTI-DENGAN');

const DEFAULT_CLASSES_LIST = [{"idKelas": "KLS-SMP-KELAS-9", "namaKelas": "SMP Kelas 9", "waliKelasUsername": "SMP199709172025212107", "waliKelasName": "Septi Dwi Alifah, S.Si., Gr.", "keterangan": "SMP Kelas 9"}];

const DEFAULT_OFFICIAL_SUBJECTS = ["IPA SMP 9", "Informatika SMP 9", "Bahasa Inggris SMP 9", "PJOK SMP 9", "Matematika SMP 9", "KKA SMP 9", "IPS 9", "Seni Budaya", "Prakarya 9", "Bahasa Indonesia SMP 9", "Pendidikan Pancasila SMP 9", "Pendidikan Agama Islam SMP", "Pendidikan Agama Kristen", "Pendidikan Agama Hindu"];
const DEFAULT_OFFICIAL_SUBJECTS_META = {"IPA SMP 9": {"code": "20261101-09", "level": "SMP Kelas 9"}, "Informatika SMP 9": {"code": "20261104-09", "level": "SMP Kelas 9"}, "Bahasa Inggris SMP 9": {"code": "20261106-09", "level": "SMP Kelas 9"}, "PJOK SMP 9": {"code": "20261108-09", "level": "SMP Kelas 9"}, "Matematika SMP 9": {"code": "20261110-09", "level": "SMP Kelas 9"}, "KKA SMP 9": {"code": "20261112-09", "level": "SMP Kelas 9"}, "IPS 9": {"code": "20261113-09", "level": "SMP Kelas 9"}, "Seni Budaya": {"code": "20261114", "level": "Semua Jenjang"}, "Prakarya 9": {"code": "20261115-09", "level": "SMP Kelas 9"}, "Bahasa Indonesia SMP 9": {"code": "20261117-09", "level": "SMP Kelas 9"}, "Pendidikan Pancasila SMP 9": {"code": "20261119-09", "level": "SMP Kelas 9"}, "Pendidikan Agama Islam SMP": {"code": "20261121", "level": "SMP (Kelas 7-9)"}, "Pendidikan Agama Kristen": {"code": "20261122", "level": "Semua Jenjang"}, "Pendidikan Agama Hindu": {"code": "20261123", "level": "Semua Jenjang"}};
const DEFAULT_GURU_USERS = [{"id": "USR_GURU_199710282026211032", "username": "199710282026211032", "password": "cbt123", "name": "Fajar Jamal, S.T., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200103272025212044", "username": "200103272025212044", "password": "cbt123", "name": "Ikha Indawati, S.Pd. Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199810282026211021", "username": "199810282026211021", "password": "cbt123", "name": "Dandi Makmur, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200007242026212005", "username": "200007242026212005", "password": "cbt123", "name": "Dewa Agung Ayu Parwati, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199804032026211016", "username": "199804032026211016", "password": "cbt124", "name": "Rabyeliya Ari Permana, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200103122025211029", "username": "200103122025211029", "password": "cbt123", "name": "M. Naimul Masykuri, S.Psi., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200002012025211054", "username": "200002012025211054", "password": "cbt126", "name": "Muhammad Muchlis Zakki Anwar, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199709172025212107", "username": "199709172025212107", "password": "cbt127", "name": "Septi Dwi Alifah, S.Si., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200004242025212113", "username": "200004242025212113", "password": "cbt128", "name": "Wahdania Rawiona, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199708282025212127", "username": "199708282025212127", "password": "cbt129", "name": "Irmawati, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199907222026212001", "username": "199907222026212001", "password": "cbt130", "name": "Ine Suari, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199907262025212088", "username": "199907262025212088", "password": "cbt131", "name": "Fitriani, S.Pd., Gr", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199511052025212123", "username": "199511052025212123", "password": "cbt132", "name": "Muallimatun Nisa', S. Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199803072025212097", "username": "199803072025212097", "password": "cbt133", "name": "Marni Marlince Lakapu, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199808152025212103", "username": "199808152025212103", "password": "cbt134", "name": "Anggi Agustin Wahyundari, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}];
const DEFAULT_WALI_USERS = [{"id": "USR_WALI_SMP199709172025212107", "username": "SMP199709172025212107", "password": "cbt1241", "name": "Septi Dwi Alifah, S.Si., Gr.", "role": "Wali Kelas", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "-", "ruang": "-"}];
const DEFAULT_SISWA_USERS = [{"id": "USR_SISWA_20261163", "username": "20261163", "password": "12345663", "name": "AMANDA", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261164", "username": "20261164", "password": "12345664", "name": "APRILIA", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261165", "username": "20261165", "password": "12345665", "name": "ARSIH", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261166", "username": "20261166", "password": "12345666", "name": "JUVIRA ATMEDIKA", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261167", "username": "20261167", "password": "12345667", "name": "KADEK WINDAH", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261168", "username": "20261168", "password": "12345668", "name": "MERLINDA", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261169", "username": "20261169", "password": "12345669", "name": "MUH. AKRAM", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261170", "username": "20261170", "password": "12345670", "name": "MUH. ALIF", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261171", "username": "20261171", "password": "12345671", "name": "MUH. ARKAM", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261172", "username": "20261172", "password": "12345672", "name": "MUH. RENDI", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261173", "username": "20261173", "password": "12345673", "name": "MUH. SAPUTRA", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261174", "username": "20261174", "password": "12345674", "name": "MUTMAINNAH", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261175", "username": "20261175", "password": "12345675", "name": "NURUL", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261176", "username": "20261176", "password": "12345676", "name": "RANDI", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261177", "username": "20261177", "password": "12345677", "name": "RESKI", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261178", "username": "20261178", "password": "12345678", "name": "RIKI", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261179", "username": "20261179", "password": "12345679", "name": "SASKIA", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261180", "username": "20261180", "password": "12345680", "name": "SASKIA AMANDA", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261181", "username": "20261181", "password": "12345681", "name": "STEPANUS SABITA", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261182", "username": "20261182", "password": "12345682", "name": "SULKIFLI MASAMBA", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}, {"id": "USR_SISWA_20261183", "username": "20261183", "password": "12345683", "name": "YUSRY YANSYA", "role": "Siswa", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}];
const DEFAULT_PROKTOR_USERS = [{"id": "USR_PROK_9", "username": "proktor.9", "password": "123", "name": "Proktor Ruang SMP 9", "role": "Proktor", "kelas": "Pengawas SMP Kelas 9", "idKelas": "-", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"}];
const DEFAULT_OFFICIAL_QUESTIONS = [{"id": "Q_20261114_01", "type": "PG", "subject": "Seni Budaya", "text": "Seni rupa merupakan karya seni yang dapat dinikmati melalui indra ....", "mediaType": "none", "mediaUrl": "", "options": ["pendengaran dan penciuman", "penglihatan dan memiliki nilai keindahan", "perasa dan pendengaran", "penciuman dan peraba"], "pairs": [], "answer": "penglihatan dan memiliki nilai keindahan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_02", "type": "PG", "subject": "Seni Budaya", "text": "Unsur seni rupa yang merupakan bagian paling kecil dan menjadi awal terbentuknya garis adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["bidang", "warna", "titik", "tekstur"], "pairs": [], "answer": "titik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_03", "type": "PG", "subject": "Seni Budaya", "text": "Kumpulan titik yang memanjang dan memiliki arah tertentu disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["garis", "bidang", "bentuk", "ruang"], "pairs": [], "answer": "garis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_04", "type": "PG", "subject": "Seni Budaya", "text": "Berikut ini yang termasuk unsur seni rupa adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["keseimbangan", "kesatuan", "penekanan", "tekstur"], "pairs": [], "answer": "tekstur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_05", "type": "PG", "subject": "Seni Budaya", "text": "Permukaan benda yang memberikan kesan kasar, halus, atau licin disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["warna", "tekstur", "bidang", "bentuk"], "pairs": [], "answer": "tekstur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_06", "type": "PG", "subject": "Seni Budaya", "text": "Prinsip seni rupa yang menunjukkan pengulangan unsur secara teratur sehingga menghasilkan kesan gerak dan irama disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["proporsi", "kesatuan", "ritme", "penekanan"], "pairs": [], "answer": "ritme", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_07", "type": "PG", "subject": "Seni Budaya", "text": "Contoh penerapan ritme dalam kehidupan sehari-hari adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["sebuah meja tanpa hiasan", "susunan ubin lantai yang memiliki pola berulang", "sebuah gelas bening", "sebuah batu yang tidak beraturan"], "pairs": [], "answer": "susunan ubin lantai yang memiliki pola berulang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_08", "type": "PG", "subject": "Seni Budaya", "text": "Pengulangan bentuk, garis, warna, dan ukuran secara teratur dapat menciptakan ....", "mediaType": "none", "mediaUrl": "", "options": ["ritme", "kerusakan", "ketidakteraturan", "kekacauan"], "pairs": [], "answer": "ritme", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_09", "type": "PG", "subject": "Seni Budaya", "text": "Langkah pertama dalam strategi menciptakan gambar dengan ritme adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["memilih warna", "membuat sketsa", "mengamati objek di sekitar", "menyusun pola pengulangan"], "pairs": [], "answer": "mengamati objek di sekitar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_10", "type": "PG", "subject": "Seni Budaya", "text": "Karya seni yang menggunakan prinsip ritme adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["motif batik yang berulang", "kertas kosong", "gambar tanpa pola", "benda yang tidak memiliki hiasan"], "pairs": [], "answer": "motif batik yang berulang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_11", "type": "PG", "subject": "Seni Budaya", "text": "Perbandingan ukuran antara satu bagian dengan bagian lainnya agar terlihat sesuai dan serasi disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["komposisi", "proporsi", "tekstur", "ritme"], "pairs": [], "answer": "proporsi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_12", "type": "PG", "subject": "Seni Budaya", "text": "Cara menyusun atau menata objek dalam bidang gambar agar terlihat seimbang, rapi, dan menarik disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["komposisi", "proporsi", "garis", "bentuk"], "pairs": [], "answer": "komposisi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_13", "type": "PG", "subject": "Seni Budaya", "text": "Dalam menggambar pohon, ukuran batang dan daun harus disesuaikan agar terlihat ....", "mediaType": "none", "mediaUrl": "", "options": ["berbeda warna", "tidak beraturan", "proporsional", "berantakan"], "pairs": [], "answer": "proporsional", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_14", "type": "PG", "subject": "Seni Budaya", "text": "Komposisi yang menempatkan objek sama atau hampir sama pada kedua sisi disebut komposisi ....", "mediaType": "none", "mediaUrl": "", "options": ["asimetris", "simetris", "terpusat", "bebas"], "pairs": [], "answer": "simetris", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_15", "type": "PG", "subject": "Seni Budaya", "text": "Komposisi yang menempatkan objek utama di bagian tengah sehingga menjadi pusat perhatian disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["komposisi simetris", "komposisi asimetris", "komposisi terpusat", "komposisi acak"], "pairs": [], "answer": "komposisi terpusat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_16", "type": "PG", "subject": "Seni Budaya", "text": "Komposisi yang menggunakan objek berbeda tetapi tetap terlihat seimbang disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["simetris", "asimetris", "terpusat", "tidak beraturan"], "pairs": [], "answer": "asimetris", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_17", "type": "PG", "subject": "Seni Budaya", "text": "Salah satu cara menciptakan keseimbangan visual dalam menggambar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["meletakkan semua objek di satu sisi", "menggunakan ukuran objek secara sembarangan", "mengatur ukuran objek agar sesuai", "menghilangkan semua objek utama"], "pairs": [], "answer": "mengatur ukuran objek agar sesuai", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_18", "type": "PG", "subject": "Seni Budaya", "text": "Langkah pertama dalam menggambar objek sederhana dengan memperhatikan proporsi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menghapus gambar", "memberikan warna", "mengamati bentuk objek dengan teliti", "menambahkan hiasan"], "pairs": [], "answer": "mengamati bentuk objek dengan teliti", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_19", "type": "PG", "subject": "Seni Budaya", "text": "Makrame merupakan seni membuat karya dengan cara ....", "mediaType": "none", "mediaUrl": "", "options": ["melukis menggunakan cat air", "mengikat atau menyimpulkan tali", "memotong kertas menjadi bentuk tertentu", "menyusun batu menjadi gambar"], "pairs": [], "answer": "mengikat atau menyimpulkan tali", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_20", "type": "PG", "subject": "Seni Budaya", "text": "Berikut ini yang merupakan contoh produk karya seni makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["lukisan pemandangan", "vas bunga dari tanah liat", "gantungan pot tanaman", "patung dari kayu"], "pairs": [], "answer": "gantungan pot tanaman", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_21", "type": "PG", "subject": "Seni Budaya", "text": "Simpul yang merupakan simpul awal dalam proses pembuatan makrame disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["simpul ganda", "simpul kepala", "simpul tunggal", "simpul mati"], "pairs": [], "answer": "simpul kepala", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_22", "type": "PG", "subject": "Seni Budaya", "text": "Proses pembuatan simpul tunggal diawali dengan simpul kepala dan variasinya dapat diputar ke arah ....", "mediaType": "none", "mediaUrl": "", "options": ["atas dan bawah", "depan dan belakang", "kiri dan kanan", "dalam dan luar"], "pairs": [], "answer": "kiri dan kanan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_23", "type": "PG", "subject": "Seni Budaya", "text": "Berikut ini yang termasuk bahan utama dalam pembuatan makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["cat air", "tali katun", "kertas gambar", "pensil warna"], "pairs": [], "answer": "tali katun", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_24", "type": "PG", "subject": "Seni Budaya", "text": "Alat yang digunakan untuk memotong tali saat membuat makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["penggaris", "kuas", "gunting", "pensil"], "pairs": [], "answer": "gunting", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_25", "type": "PG", "subject": "Seni Budaya", "text": "Bahan pelengkap yang dapat digunakan dalam pembuatan karya makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["manik-manik", "cat minyak", "krayon", "spidol"], "pairs": [], "answer": "manik-manik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_26", "type": "PG", "subject": "Seni Budaya", "text": "<b>Alfajrin</b><b> membuat gambar taman. Ia menggambar dua pohon dengan ukuran yang sama di sisi kiri dan kanan rumah. Susunan tersebut membuat gambar terlihat seimbang. Prinsip komposisi yang digunakan </b><b>Alfajrin</b><b> adalah ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["asimetris", "simetris", "terpusat", "ritme"], "pairs": [], "answer": "simetris", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_27", "type": "PG", "subject": "Seni Budaya", "text": "<b>Azzam</b><b> ingin membuat gambar hiasan dengan pola daun yang berulang. Namun, ia menggambar daun dengan jarak yang tidak teratur sehingga hasilnya terlihat kurang rapi. Hal yang sebaiknya dilakukan </b><b>Azzam</b><b> adalah ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["menghapus seluruh gambar dan menggantinya dengan warna hitam", "memperbesar semua gambar daun", "mengatur pengulangan bentuk dan jarak daun secara teratur", "menggambar daun dengan bentuk berbeda-beda tanpa pola"], "pairs": [], "answer": "mengatur pengulangan bentuk dan jarak daun secara teratur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_28", "type": "PG", "subject": "Seni Budaya", "text": "<b>Fadil</b><b> ingin menggambar sebuah meja dan gelas yang berada di atasnya. Ia menggambar gelas lebih besar daripada meja sehingga terlihat tidak sesuai dengan keadaan sebenarnya. Kesalahan yang dilakukan </b><b>Fadil</b><b> berkaitan dengan prinsip ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["ritme", "proporsi", "tekstur", "warna"], "pairs": [], "answer": "proporsi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_29", "type": "PG", "subject": "Seni Budaya", "text": "<b>Riswan</b><b> ingin membuat gantungan pot tanaman menggunakan teknik makrame. Ia memiliki tali katun, gunting, manik-manik, dan penggaris. Agar dapat menghasilkan karya yang kuat dan menarik, tindakan yang paling tepat adalah ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["memotong tali tanpa mengukur panjangnya", "mengikat tali secara sembarangan tanpa pola", "mengukur tali, membuat simpul dengan benar, dan menambahkan hiasan seperlunya", "menempelkan semua tali menggunakan cat air"], "pairs": [], "answer": "mengukur tali, membuat simpul dengan benar, dan menambahkan hiasan seperlunya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_30", "type": "PG", "subject": "Seni Budaya", "text": "Kelompok siswa <b>SD</b><b> membuat hiasan dinding dari tali. Hasil karya mereka terlihat kurang rapi karena simpul yang dibuat tidak sama dan jarak antarbagian tidak teratur. Agar hasil karya menjadi lebih baik, mereka sebaiknya ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["menggunakan tali sebanyak mungkin", "memperbaiki susunan simpul dan mengatur jarak setiap bagian dengan teratur", "mengganti semua tali dengan kertas", "menambahkan warna sebanyak-banyaknya tanpa memperbaiki simpul<br><b>SELAMAT MENGERJAKAN!</b><br>Jadilah siswa yang kreatif, teliti, dan selalu semangat berkarya."], "pairs": [], "answer": "memperbaiki susunan simpul dan mengatur jarak setiap bagian dengan teratur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_01", "type": "PG", "subject": "IPA SMP 9", "text": "Di dalam inti sel makhluk hidup terdapat molekul pembawa informasi genetik yang berbentuk untai ganda berpilin (<i>double helix</i>) dan tersusun atas gugus fosfat, gula deoksiribosa, serta basa nitrogen. Molekul yang dimaksud adalah .... <i>[LOTS - C1]</i>", "mediaType": "none", "mediaUrl": "", "options": ["RNA (Ribonucleic Acid)", "DNA (Deoxyribonucleic Acid)", "Sentromer", "Ribosom"], "pairs": [], "answer": "DNA (Deoxyribonucleic Acid)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_02", "type": "PG", "subject": "IPA SMP 9", "text": "Seorang murid mengamati tanaman bunga mawar di halaman sekolah yang memiliki kelopak berwarna merah cerah. Sifat warna merah yang tampak dan dapat diamati secara langsung oleh indra disebut .... <i>[LOTS - C2]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Genotipe", "Fenotipe", "Alel resesif", "Kromosom homolog"], "pairs": [], "answer": "Fenotipe", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_03", "type": "PG", "subject": "IPA SMP 9", "text": "Kelainan genetik pada manusia yang diwariskan melalui kromosom seks (gonosom) X sehingga penderitanya mengalami gangguan pembekuan darah saat terluka adalah .... <i>[LOTS - C1]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Albino", "Talasemia", "Hemofilia", "Polidaktili"], "pairs": [], "answer": "Hemofilia", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_04", "type": "PG", "subject": "IPA SMP 9", "text": "Tanaman kacang kapri berbiji bulat (BB) disilangkan dengan kacang kapri berbiji kisut (bb). Sifat bulat dominan penuh terhadap kisut. Jika keturunan pertama (F1) disilangkan sesamanya dan menghasilkan 160 tanaman F2, jumlah tanaman F2 yang diperkirakan berbiji kisut adalah .... <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["40 tanaman", "80 tanaman", "120 tanaman", "160 tanaman"], "pairs": [], "answer": "40 tanaman", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_05", "type": "PG", "subject": "IPA SMP 9", "text": "Persilangan antara bunga pukul empat (<i>Mirabilis </i><i>jalapa</i>) warna merah (MM) dengan warna putih (mm) menghasilkan keturunan F1 berwarna merah muda (Mm) karena sifat intermediet. Jika F1 disilangkan dengan induknya yang berwarna putih (mm), persentase keturunan yang memiliki fenotipe merah muda adalah .... <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["25%", "50%", "75%", "100%"], "pairs": [], "answer": "50%", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_06", "type": "PG", "subject": "IPA SMP 9", "text": "Sepasang suami istri memiliki golongan darah masing-masing A heterozigot (IAi) dan B heterozigot (IBi). Kemungkinan golongan darah yang dapat dimiliki oleh anak-anak mereka adalah .... <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Hanya golongan darah A dan B", "Hanya golongan darah AB dan O", "Golongan darah A, B, dan AB", "Golongan darah A, B, AB, dan O"], "pairs": [], "answer": "Golongan darah A, B, AB, dan O", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_07", "type": "PG", "subject": "IPA SMP 9", "text": "Tanaman mangga berbatang tinggi buah manis memiliki genotipe heterozigot ganda (TtMm). Macam gamet yang dapat dibentuk oleh tanaman mangga tersebut sesuai Hukum II Mendel adalah .... <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["TM dan tm", "Tt dan Mm", "TM, Tm, tM, dan tm", "TT, tt, MM, dan mm"], "pairs": [], "answer": "TM, Tm, tM, dan tm", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_08", "type": "PG", "subject": "IPA SMP 9", "text": "Seorang perempuan pembawa sifat (<i>carrier</i>) buta warna (X<sup>CB</sup>X<sup>cb</sup>) menikah dengan seorang laki-laki bermata normal (X<sup>CB</sup>Y). Berapa peluang pasangan tersebut memperoleh anak laki-laki yang menderita buta warna dari seluruh kemungkinan keturunannya? <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["25%", "50%", "75%", "100%"], "pairs": [], "answer": "25%", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_09", "type": "PG", "subject": "IPA SMP 9", "text": "Pak Budi ingin memilih satu tanaman dari generasi F2 yang jika ditanam dan dibiarkan menyerbuk sendiri akan selalu menghasilkan keturunan berbuah besar dan manis (galur murni) tanpa pernah memunculkan sifat buah kecil atau kurang manis. Genotipe tanaman F2 yang harus dipilih Pak Budi beserta peluang kemunculannya di F2 adalah .... <i>[HOTS - C4]</i><br><table style=\"border-collapse:collapse; width:100%; margin:8px 0; font-size:0.88rem;\"><tr><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Stimulus untuk Soal Nomor 10<br>Perhatikan data silsilah keluarga terkait kelainan hemofilia (terpaut kromosom X resesif, Xh) berikut:<br>• Generasi I: Ayah (1) normal menikah dengan Ibu (2) normal.<br>• Generasi II: Mereka memiliki 3 anak: Anak laki-laki (3) menderita hemofilia, Anak perempuan (4) normal, dan Anak laki-laki (5) normal.<br>• Anak perempuan (4) menikah dengan laki-laki normal (6) dan memiliki seorang anak laki-laki (7) yang menderita hemofilia.</th></tr></table>", "mediaType": "none", "mediaUrl": "", "options": ["BbMm dengan peluang 4/16", "BBMM dengan peluang 1/16", "BBMm dengan peluang 2/16", "BbMM dengan peluang 2/16"], "pairs": [], "answer": "BBMM dengan peluang 1/16", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_10", "type": "ESAI", "subject": "IPA SMP 9", "text": "Berdasarkan analisis peta silsilah di atas, pernyataan evaluasi genetik manakah yang tepat? (Pilih 2 jawaban benar) <i>[HOTS - C5 (</i><i>Pilihan</i><i> Ganda </i><i>Kompleks</i><i> — </i><i>Pilih</i><i> DUA </i><i>jawaban</i><i> yang </i><i>benar</i><i>)]</i><br>[  ] A. Ibu (2) pada Generasi I dipastikan memiliki genotipe pembawa sifat (carrier) XHXh.<br>[  ] B. Ayah (1) mewariskan kromosom Xh kepada anak laki-laki (3) sehingga menderita hemofilia.<br>[  ] C. Anak perempuan (4) pada Generasi II memiliki genotipe XHXh.<br>[  ] D. Anak laki-laki (5) berpeluang 50% mewariskan gen hemofilia kepada anak perempuannya kelak.", "mediaType": "none", "mediaUrl": "", "options": [], "pairs": [], "answer": "A dan C", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_11", "type": "PG", "subject": "IPA SMP 9", "text": "Berdasarkan data hasil percobaan tersebut, analisis yang paling logis mengenai genotipe induk berbunga ungu batang tinggi yang sebenarnya digunakan murid adalah .... <i>[HOTS - C4]</i><br><table style=\"border-collapse:collapse; width:100%; margin:8px 0; font-size:0.88rem;\"><tr><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Stimulus untuk Soal Nomor 12<br>Di sebuah klinik bersalin terjadi kekeliruan penempatan gelang identitas dua bayi laki-laki yang lahir pada jam yang sama. Tim medis melakukan pemeriksaan golongan darah dan sifat lesung pipi (gen L dominan memunculkan lesung pipi, gen l resesif tidak berlesung pipi) untuk memastikan orang tua biologis masing-masing bayi:<br>• Bayi X: Golongan darah O, tidak memiliki lesung pipi.<br>• Bayi Y: Golongan darah AB, memiliki lesung pipi.<br>• Pasangan Keluarga 1: Suami bergolongan darah A (berlesung pipi), Istri bergolongan darah B (tidak berlesung pipi).<br>• Pasangan Keluarga 2: Suami bergolongan darah AB (berlesung pipi), Istri bergolongan darah O (berlesung pipi).</th></tr></table>", "mediaType": "none", "mediaUrl": "", "options": ["UUTT, karena seluruh keturunan memiliki sifat dominan penuh", "UuTT, karena semua keturunan berbatang tinggi", "UUTt, karena sifat warna ungu selalu muncul (100%) sedangkan tinggi batang terpisah 1 : 1", "uutt, karena terjadi mutasi spontan pada saat penyerbukan"], "pairs": [], "answer": "UUTt, karena sifat warna ungu selalu muncul (100%) sedangkan tinggi batang terpisah 1 : 1", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_12", "type": "ESAI", "subject": "IPA SMP 9", "text": "Berdasarkan prinsip pewarisan sifat golongan darah sistem ABO dan sifat lesung pipi, kesimpulan evaluasi yang sahih adalah .... (Pilih 2 jawaban benar) <i>[HOTS - C5 (</i><i>Pilihan</i><i> Ganda </i><i>Kompleks</i><i> — </i><i>Pilih</i><i> DUA </i><i>jawaban</i><i> yang </i><i>benar</i><i>)]</i><br>[  ] A. Bayi X adalah anak biologis dari Pasangan Keluarga 1 dengan syarat kedua orang tuanya bergenotipe golongan darah heterozigot (IAi dan IBi).<br>[  ] B. Bayi X tidak mungkin merupakan anak biologis dari Pasangan Keluarga 2 karena individu bergolongan darah AB tidak memiliki alel i.<br>[  ] C. Bayi Y adalah anak biologis dari Pasangan Keluarga 2 karena ibunya bergolongan darah O.<br>[  ] D. Pasangan Keluarga 1 tidak mungkin memiliki anak bergolongan darah O maupun AB.", "mediaType": "none", "mediaUrl": "", "options": [], "pairs": [], "answer": "A dan B", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_13", "type": "ESAI", "subject": "IPA SMP 9", "text": "Seorang peternak memiliki dua jenis sapi lokal: Sapi Jantan Bali bertubuh besar tetapi tahan penyakit rendah (BBtt) dan Sapi Betina Madura bertubuh sedang tetapi daya tahan penyakit tinggi (bbTT). Gen B (tubuh besar) dominan terhadap b (tubuh sedang), dan gen T (tahan penyakit tinggi) dominan terhadap t (tahan penyakit rendah). Rancanglah skema persilangan hingga generasi F2 beserta cara menyeleksi individu F2 agar peternak memperoleh bibit sapi galur murni bertubuh besar dan tahan penyakit tinggi! <i>[HOTS - C6]</i>", "mediaType": "none", "mediaUrl": "", "options": [], "pairs": [], "answer": "Uraian (Rubrik)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_14", "type": "PG", "subject": "IPA SMP 9", "text": "Di dalam ekosistem kebun, burung jalak sering hinggap di punggung kerbau untuk memakan kutu yang menempel pada kulit kerbau. Kerbau merasa terbantu karena kutunya berkurang, sedangkan burung jalak memperoleh makanan. Pola interaksi ini disebut .... <i>[LOTS - C1]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Komensalisme", "Mutualisme", "Parasitisme", "Kompetisi interspesifik"], "pairs": [], "answer": "Mutualisme", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_15", "type": "PG", "subject": "IPA SMP 9", "text": "Efek rumah kaca sebenarnya merupakan proses alami yang bermanfaat menjaga suhu bumi tetap hangat sehingga layak dihuni makhluk hidup. Gas-gas atmosfer berikut yang berperan menahan pantulan radiasi panas matahari (inframerah) dari permukaan bumi adalah .... <i>[LOTS - C2]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Oksigen (O<sub>2</sub>) dan Nitrogen (N<sub>2</sub>)", "Karbon dioksida (CO<sub>2</sub>) dan Metana (CH<sub>4</sub>)", "Argon (Ar) dan Helium (He)", "Hidrogen (H<sub>2</sub>) dan Neon (Ne)"], "pairs": [], "answer": "Karbon dioksida (CO<sub>2</sub>) dan Metana (CH<sub>4</sub>)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_16", "type": "PG", "subject": "IPA SMP 9", "text": "Sektor transportasi menyumbang emisi karbon dioksida (CO<sub>2</sub>) yang signifikan di wilayah perkotaan. Penyebab utama meningkatnya emisi CO<sub>2</sub> dari kendaraan bermotor konvensional adalah .... <i>[LOTS - C2]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Penggunaan ban karet sintetis pada jalan aspal", "Pembakaran bahan bakar fosil (bensin dan solar) pada mesin kendaraan", "Pendingin udara (AC) mobil yang mengeluarkan uap air", "Gesekan antara bodi kendaraan dengan udara atmosfer"], "pairs": [], "answer": "Pembakaran bahan bakar fosil (bensin dan solar) pada mesin kendaraan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_17", "type": "PG", "subject": "IPA SMP 9", "text": "Pada ekosistem sawah terdapat rantai makanan: Padi -&gt; Tikus -&gt; Ular -&gt; Elang. Apabila petani melakukan perburuan ular secara besar-besaran untuk diambil kulitnya, dampak langsung yang akan terjadi pada keseimbangan ekosistem sawah tersebut adalah .... <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Populasi padi meningkat pesat karena tidak ada hama", "Populasi tikus meningkat drastis sehingga hasil panen padi menurun", "Populasi elang meningkat karena mendapat sumber makanan baru", "Populasi tikus menurun karena kehilangan predator alaminya"], "pairs": [], "answer": "Populasi tikus meningkat drastis sehingga hasil panen padi menurun", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_18", "type": "PG", "subject": "IPA SMP 9", "text": "Jarak rumah Rina ke sekolah adalah 4 km (8 km pulang-pergi). Jika menggunakan sepeda motor, emisi karbon yang dihasilkan rata-rata sebesar 120 gram CO<sub>2</sub> per km. Apabila Rina memutuskan bersepeda ke sekolah selama 5 hari efektif dalam seminggu, total emisi karbon yang berhasil ia kurangi dalam seminggu adalah .... <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["960 gram CO<sub>2</sub>", "2.400 gram CO<sub>2</sub>", "4.800 gram CO<sub>2</sub>", "6.000 gram CO<sub>2</sub>"], "pairs": [], "answer": "4.800 gram CO<sub>2</sub>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_19", "type": "PG", "subject": "IPA SMP 9", "text": "Ekosistem hutan mangrove di wilayah pesisir Indonesia dikenal sebagai penyimpan &#x27;karbon biru&#x27; (blue carbon) yang sangat efektif dalam memitigasi perubahan iklim karena .... <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Daun mangrove memantulkan seluruh cahaya matahari kembali ke luar angkasa", "Akar dan sedimen lumpur mangrove mampu menyerap serta menyimpan karbon dalam jumlah besar dan jangka waktu lama", "Air laut di sekitar mangrove melarutkan seluruh gas metana di udara", "Pohon mangrove tidak melakukan proses respirasi pada malam hari"], "pairs": [], "answer": "Akar dan sedimen lumpur mangrove mampu menyerap serta menyimpan karbon dalam jumlah besar dan jangka waktu lama", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_20", "type": "PG", "subject": "IPA SMP 9", "text": "Dalam sebuah piramida energi ekosistem padang rumput, produsen (rumput) menangkap energi cahaya matahari dan menghasilkan energi kimia sebesar 25.000 kkal. Jika efisiensi transfer energi antar tingkat trofik mengikuti aturan 10%, energi yang diterima oleh konsumen tingkat II (ular) adalah sebesar .... <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["2.500 kkal", "250 kkal", "25 kkal", "2,5 kkal"], "pairs": [], "answer": "250 kkal", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_21", "type": "PG", "subject": "IPA SMP 9", "text": "Perubahan iklim memicu naiknya permukaan air laut yang mengancam permukiman warga di daerah pesisir pantai utara Jawa. Bentuk tindakan adaptasi yang paling tepat dilakukan masyarakat pesisir untuk menghadapi dampak tersebut adalah .... <i>[MOTS - C3]</i><br><table style=\"border-collapse:collapse; width:100%; margin:8px 0; font-size:0.88rem;\"><tr><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Stimulus untuk Soal Nomor 22<br>Data pemantauan iklim menunjukkan bahwa sejak tahun 1975 hingga 2025, konsentrasi rata-rata karbon dioksida (CO2) global meningkat dari 331 ppm menjadi lebih dari 424 ppm. Pada periode yang sama, suhu permukaan laut tropis meningkat sekitar 0,8 °C hingga 1,1 °C. Para ahli kelautan mencatat bahwa peningkatan suhu air laut memicu peristiwa pemutihan karang (coral bleaching), yaitu keluarnya alga mikroskopis (Zooxanthellae) yang hidup bersimbiosis di dalam jaringan terumbu karang.</th></tr></table>", "mediaType": "none", "mediaUrl": "", "options": ["Mengganti seluruh kendaraan bermotor dengan sepeda listrik", "Membangun rumah panggung yang tahan genangan rob dan melakukan rehabilitasi sabuk hijau mangrove", "Membuang sampah plastik ke muara sungai agar membentuk tanggul alami", "Menghentikan seluruh kegiatan penangkapan ikan di laut lepas"], "pairs": [], "answer": "Membangun rumah panggung yang tahan genangan rob dan melakukan rehabilitasi sabuk hijau mangrove", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_22", "type": "PG", "subject": "IPA SMP 9", "text": "Berdasarkan hubungan simbiosis dan data iklim pada wacana tersebut, analisis dampak lanjutan yang paling tepat apabila peristiwa pemutihan terumbu karang berlangsung dalam jangka panjang adalah .... <i>[HOTS - C4]</i><br><table style=\"border-collapse:collapse; width:100%; margin:8px 0; font-size:0.88rem;\"><tr><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Stimulus untuk Soal Nomor 23<br>Lahan gambut tropis menyimpan cadangan karbon di bawah permukaan tanah yang jauh lebih besar dibandingkan hutan mineral biasa karena kondisi tanahnya yang jenuh air menghambat dekomposisi bahan organik. Untuk membuka lahan perkebunan monokultur skala luas, sering dilakukan pengeringan lahan gambut dengan membuat kanal-kanal drainase serta pembakaran lahan.</th></tr></table>", "mediaType": "none", "mediaUrl": "", "options": ["Terumbu karang akan tumbuh lebih cepat karena tidak perlu berbagi nutrisi dengan alga", "Terumbu karang kehilangan sumber energi utama hasil fotosintesis alga sehingga mati dan merusak habitat berbagai spesies ikan", "Populasi ikan karang meningkat drastis karena air laut menjadi lebih hangat dan jernih", "Kadar oksigen terlarut di perairan dangkal meningkat tajam akibat hilangnya Zooxanthellae"], "pairs": [], "answer": "Terumbu karang kehilangan sumber energi utama hasil fotosintesis alga sehingga mati dan merusak habitat berbagai spesies ikan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_23", "type": "ESAI", "subject": "IPA SMP 9", "text": "Evaluasilah dampak ekologis dan klimatologis yang timbul akibat pengeringan dan pembakaran lahan gambut tersebut! (Pilih 2 jawaban benar) <i>[HOTS - C5 (</i><i>Pilihan</i><i> Ganda </i><i>Kompleks</i><i> — </i><i>Pilih</i><i> DUA </i><i>jawaban</i><i> yang </i><i>benar</i><i>)]</i><br>[  ] A. Pengeringan gambut membuat bahan organik terpapar oksigen sehingga mempercepat dekomposisi aerobik dan melepaskan CO<sub>2</sub> dalam jumlah masif.<br>[  ] B. Pembakaran lahan gambut meningkatkan kesuburan tanah secara permanen dan mencegah kebakaran di musim kemarau berikutnya.<br>[  ] C. Hilangnya keanekaragaman hayati asli hutan rawa gambut yang digantikan oleh satu jenis tanaman monokultur yang rentan terhadap hama.<br>[  ] D. Kanal drainase meningkatkan cadangan air tanah di musim kemarau sehingga kelembapan udara tetap terjaga.<br><table style=\"border-collapse:collapse; width:100%; margin:8px 0; font-size:0.88rem;\"><tr><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Stimulus untuk Soal Nomor 24<br>Sebuah SMP menghasilkan rata-rata 60 kg sampah per hari yang terdiri atas 65% sisa makanan dan dedaunan (organik), 25% plastik dan kertas, serta 10% residu lainnya. Selama ini, seluruh sampah tersebut diangkut tanpa pemilahan dan ditumpuk menggunung di Tempat Pemrosesan Akhir (TPA) sistem terbuka (open dumping).</th></tr></table>", "mediaType": "none", "mediaUrl": "", "options": [], "pairs": [], "answer": "A dan C", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_24", "type": "PG", "subject": "IPA SMP 9", "text": "Mengapa penumpukan 65% sampah organik sekolah di TPA terbuka tanpa pengelolaan justru memperparah laju pemanasan global dibandingkan jika sampah tersebut diolah menjadi kompos di sekolah? <i>[HOTS - C4]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Sampah organik di TPA terbuka akan terurai secara anaerob (tanpa oksigen) dan menghasilkan gas metana (CH<sub>4</sub>) yang daya tangkap panasnya jauh lebih kuat daripada CO<sub>2</sub>", "Sampah organik di TPA terbuka menyerap seluruh gas oksigen di atmosfer sehingga suhu udara naik", "Proses pengomposan di sekolah menghasilkan gas freon (CFC) yang mampu menambal lapisan ozon", "Tumpukan sampah plastik di TPA menghalangi sampah organik terkena sinar matahari langsung"], "pairs": [], "answer": "Sampah organik di TPA terbuka akan terurai secara anaerob (tanpa oksigen) dan menghasilkan gas metana (CH<sub>4</sub>) yang daya tangkap panasnya jauh lebih kuat daripada CO<sub>2</sub>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_25", "type": "ESAI", "subject": "IPA SMP 9", "text": "Jika ditinjau dari prinsip ekologi dan keberlanjutan mitigasi perubahan iklim jangka panjang, keunggulan Proposal 2 dibandingkan Proposal 1 adalah .... (Pilih 2 jawaban benar) <i>[HOTS - C5 (</i><i>Pilihan</i><i> Ganda </i><i>Kompleks</i><i> — </i><i>Pilih</i><i> DUA </i><i>jawaban</i><i> yang </i><i>benar</i><i>)]</i><br>[  ] A. Struktur vegetasi berlapis (multistrata) memaksimalkan penyerapan CO<sub>2</sub> pada berbagai ketinggian tajuk serta menurunkan suhu mikro lebih efektif.<br>[  ] B. Proposal 1 lebih tahan terhadap serangan wabah hama dan penyakit tanaman dibandingkan Proposal 2.<br>[  ] C. Keanekaragaman jenis tumbuhan pada Proposal 2 mendukung terbentuknya jaring-jaring makanan yang stabil bagi burung dan serangga penyerbuk.<br>[  ] D. Proposal 2 tidak memerlukan air sama sekali pada masa awal penanaman karena pohon lokal tidak berfotosintesis.", "mediaType": "none", "mediaUrl": "", "options": [], "pairs": [], "answer": "A dan C", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_26", "type": "ESAI", "subject": "IPA SMP 9", "text": "Desa Sukamaju merupakan wilayah pertanian padi yang dalam tiga tahun terakhir mengalami pergeseran musim hujan, kekeringan saat fase pengisian bulir padi, serta ledakan populasi hama wereng cokelat akibat hilangnya habitat burung pemakan serangga dan katak sawah. Rancanglah 3 langkah solusi terpadu yang menggabungkan prinsip pemulihan interaksi ekosistem (pengendalian hayati) dan upaya mitigasi/adaptasi perubahan iklim di desa tersebut! <i>[HOTS - C6]</i>", "mediaType": "none", "mediaUrl": "", "options": [], "pairs": [], "answer": "Uraian (Rubrik)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_27", "type": "PG", "subject": "IPA SMP 9", "text": "Penerapan bioteknologi telah dilakukan masyarakat sejak ribuan tahun lalu untuk mengolah bahan pangan. Ciri khas utama dari bioteknologi konvensional adalah .... <i>[LOTS - C1]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Memanfaatkan mikroorganisme secara langsung melalui proses fermentasi dengan peralatan sederhana", "Melakukan rekayasa genetika dengan menyisipkan gen asing ke dalam DNA organisme", "Menggunakan teknik kultur jaringan di laboratorium steril berteknologi tinggi", "Menghasilkan organisme transgenik yang memiliki sifat baru di luar spesiesnya"], "pairs": [], "answer": "Memanfaatkan mikroorganisme secara langsung melalui proses fermentasi dengan peralatan sederhana", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_28", "type": "PG", "subject": "IPA SMP 9", "text": "Pasangan yang paling tepat antara produk bioteknologi konvensional dengan jenis mikroorganisme yang berperan dalam proses pembuatannya adalah .... <i>[LOTS - C1]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Tempe — <i>Saccharomyces cerevisiae</i>", "Tapai singkong — <i>Rhizopus oryzae</i>", "Yoghurt — <i>Lactobacillus bulgaricus</i>", "Nata de coco — <i>Aspergillus </i><i>wentii</i>"], "pairs": [], "answer": "Yoghurt — <i>Lactobacillus bulgaricus</i>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_29", "type": "PG", "subject": "IPA SMP 9", "text": "Pada proses pembuatan roti manis, ragi (Saccharomyces cerevisiae) dicampurkan ke dalam adonan tepung terigu dan didiamkan selama beberapa saat sebelum dipanggang. Adonan roti dapat mengembang karena aktivitas ragi menghasilkan .... <i>[LOTS - C2]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Gas oksigen yang terperangkap di dalam jaringan gluten", "Gas karbon dioksida (CO<sub>2</sub>) dari proses fermentasi alkohol", "Asam laktat yang melunakkan butiran gula pasir", "Enzim selulase yang memecah protein tepung terigu"], "pairs": [], "answer": "Gas karbon dioksida (CO<sub>2</sub>) dari proses fermentasi alkohol", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_30", "type": "PG", "subject": "IPA SMP 9", "text": "Nata de coco merupakan produk pangan kenyal yang terbuat dari air kelapa melalui bantuan bakteri <i>Acetobacter </i><i>xylinum</i>. Bakteri tersebut mengubah gula dalam air kelapa menjadi lapisan serat padat berupa .... <i>[LOTS - C2]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Amilum (pati)", "Selulosa bakterial", "Protein kasein", "Asam lemak jenuh"], "pairs": [], "answer": "Selulosa bakterial", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_31", "type": "PG", "subject": "IPA SMP 9", "text": "Dalam pembuatan yoghurt, susu segar dipasteurisasi terlebih dahulu lalu diinokulasi dengan starter bakteri asam laktat. Perubahan rasa susu menjadi asam dan teksturnya menjadi kental terjadi karena bakteri mengubah laktosa susu menjadi .... <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Alkohol dan gas karbon dioksida sehingga protein susu larut", "Asam laktat yang menurunkan pH sehingga protein susu (kasein) menggumpal (koagulasi)", "Asam asetat yang menguapkan seluruh kandungan air dalam susu", "Glukosa sederhana yang mengikat lemak susu menjadi padat"], "pairs": [], "answer": "Asam laktat yang menurunkan pH sehingga protein susu (kasein) menggumpal (koagulasi)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_32", "type": "PG", "subject": "IPA SMP 9", "text": "Pada proses pembuatan tempe kedelai, setelah kedelai direbus dan dikupas kulit arinya, kedelai harus ditiriskan dan didinginkan terlebih dahulu sebelum ditaburi ragi tempe (<i>Rhizopus oryzae</i>). Tujuan utama tahapan pendinginan kedelai tersebut adalah .... <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Agar air di permukaan kedelai menguap dan suhu tinggi tidak mematikan spora jamur pada ragi", "Supaya kulit ari kedelai menempel kembali pada keping biji", "Untuk menghentikan kerja enzim pemecah protein pada biji kedelai", "Agar bakteri pembusuk tumbuh lebih cepat sebelum jamur berkembang"], "pairs": [], "answer": "Agar air di permukaan kedelai menguap dan suhu tinggi tidak mematikan spora jamur pada ragi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_33", "type": "PG", "subject": "IPA SMP 9", "text": "Dalam pembuatan asinan sayur (fermentasi sawi hijau/kubis), penambahan garam dapur (NaCl) sekitar 2–3% dari berat sayuran berfungsi penting untuk .... <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Memberikan warna hijau cerah permanen pada daun sayuran", "Menghambat pertumbuhan bakteri pembusuk dan memberi kondisi selektif bagi bakteri asam laktat alami", "Membunuh seluruh mikroorganisme tanpa terkecuali agar sayuran steril", "Mengubah selulosa daun menjadi alkohol dalam waktu satu jam"], "pairs": [], "answer": "Menghambat pertumbuhan bakteri pembusuk dan memberi kondisi selektif bagi bakteri asam laktat alami", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_34", "type": "PG", "subject": "IPA SMP 9", "text": "Tempe memiliki nilai cerna protein yang lebih tinggi dibandingkan kedelai rebus biasa sehingga sangat baik dikonsumsi oleh anak-anak maupun lansia. Hal ini terjadi karena selama fermentasi tempe, jamur <i>Rhizopus sp</i>. menghasilkan enzim protease yang .... <i>[MOTS - C3]</i>", "mediaType": "none", "mediaUrl": "", "options": ["Mengubah seluruh protein kedelai menjadi lemak tak jenuh", "Memecah protein kompleks kedelai menjadi asam-asam amino yang lebih sederhana dan mudah diserap tubuh", "Mengikat zat besi sehingga tidak larut dalam sistem pencernaan", "Meningkatkan kadar asam fitat penghambat penyerapan nutrisi"], "pairs": [], "answer": "Memecah protein kompleks kedelai menjadi asam-asam amino yang lebih sederhana dan mudah diserap tubuh", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_35", "type": "PG", "subject": "IPA SMP 9", "text": "Kelompok karya ilmiah remaja SMP membuat cairan serbaguna eco-enzyme menggunakan perbandingan standar 1 bagian molase (gula merah), 3 bagian limbah kulit buah/sayur segar, dan 10 bagian air di dalam wadah tertutup. Selama minggu pertama fermentasi, tutup wadah harus dibuka sebentar setiap hari dengan tujuan .... <i>[MOTS - C3]</i><br><table style=\"border-collapse:collapse; width:100%; margin:8px 0; font-size:0.88rem;\"><tr><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Stimulus untuk Soal Nomor 36<br>Kelompok praktik IPA kelas IX membuat tapai singkong. Setelah singkong dikukus hingga matang, dalam keadaan masih panas singkong langsung ditaburi ragi tapai secara berlebihan, lalu ditutup rapat menggunakan wadah plastik yang kurang bersih. Setelah disimpan selama 3 hari, tapai singkong yang dihasilkan terasa sangat asam, berair, dan tidak manis.</th></tr></table>", "mediaType": "none", "mediaUrl": "", "options": ["Memasukkan cahaya matahari langsung agar cairan berubah warna menjadi hijau", "Melepaskan gas hasil fermentasi agar tekanan di dalam wadah tidak menyebabkan wadah meledak", "Menambahkan garam dapur secara bertahap setiap pagi", "Mengaduk cairan menggunakan sendok logam agar bakteri cepat mati"], "pairs": [], "answer": "Melepaskan gas hasil fermentasi agar tekanan di dalam wadah tidak menyebabkan wadah meledak", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_36", "type": "PG", "subject": "IPA SMP 9", "text": "Berdasarkan tahapan kerja kelompok tersebut, analisis penyebab utama tapai singkong menjadi terlalu asam dan tidak manis adalah .... <i>[HOTS - C4]</i><br><table style=\"border-collapse:collapse; width:100%; margin:8px 0; font-size:0.88rem;\"><tr><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Stimulus untuk Soal Nomor 37<br>Murid melakukan percobaan pengaruh suhu inkubasi selama 8 jam terhadap kualitas yoghurt menggunakan jenis starter dan volume susu yang sama. Berikut data hasil pengamatannya:<br>• Perlakuan A (Suhu 15 °C): pH akhir 6,2 | Tekstur: Masih cair seperti susu segar | Aroma: Segar khas susu.<br>• Perlakuan B (Suhu 42 °C): pH akhir 4,5 | Tekstur: Kental lembut homogen | Aroma: Asam segar khas yoghurt.<br>• Perlakuan C (Suhu 65 °C): pH akhir 6,4 | Tekstur: Cair sedikit pecah | Aroma: Susu masak.</th></tr></table>", "mediaType": "none", "mediaUrl": "", "options": ["Ragi yang ditaburkan saat singkong masih panas mematikan khamir (<i>Saccharomyces</i>) penghasil alkohol dan rasa manis, sehingga bakteri kontaminan penghasil asam mendominasi", "Singkong yang dikukus terlalu matang kehilangan seluruh kandungan karbohidrat (amilum)", "Wadah plastik tertutup rapat menghambat masuknya oksigen yang dibutuhkan jamur untuk membuat gula", "Waktu fermentasi 3 hari terlalu singkat sehingga amilum belum sempat dipecah sama sekali"], "pairs": [], "answer": "Ragi yang ditaburkan saat singkong masih panas mematikan khamir (<i>Saccharomyces</i>) penghasil alkohol dan rasa manis, sehingga bakteri kontaminan penghasil asam mendominasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_37", "type": "ESAI", "subject": "IPA SMP 9", "text": "Berdasarkan data eksperimen tersebut, evaluasi ilmiah manakah yang paling tepat? (Pilih 2 jawaban benar) <i>[HOTS - C5 (</i><i>Pilihan</i><i> Ganda </i><i>Kompleks</i><i> — </i><i>Pilih</i><i> DUA </i><i>jawaban</i><i> yang </i><i>benar</i><i>)]</i><br>[  ] A. Suhu 42 °C merupakan suhu optimal bagi aktivitas metabolisme bakteri starter yoghurt dalam mengubah laktosa menjadi asam laktat.<br>[  ] B. Pada suhu 15 °C, bakteri yoghurt mengalami denaturasi enzim sehingga mati total.<br>[  ] C. Pada suhu 65 °C, bakteri asam laktat tidak aktif/mati akibat suhu terlalu tinggi sehingga tidak terjadi penurunan pH yang signifikan.<br>[  ] D. Semakin tinggi suhu inkubasi, semakin cepat proses pengasaman susu berlangsung tanpa batas maksimal.<br><table style=\"border-collapse:collapse; width:100%; margin:8px 0; font-size:0.88rem;\"><tr><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Stimulus untuk Soal Nomor 38<br>Di sekitar lingkungan sekolah terdapat industri rumah tangga tahu yang menghasilkan limbah cair (whey tahu) dalam jumlah banyak dan sering dibuang ke selokan sehingga menimbulkan bau tidak sedap. Selain itu, pedagang pasar tradisional membuang puluhan liter air kelapa tua setiap hari.</th></tr></table>", "mediaType": "none", "mediaUrl": "", "options": [], "pairs": [], "answer": "A dan C", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_38", "type": "PG", "subject": "IPA SMP 9", "text": "Jika murid ingin mengolah limbah air kelapa tua tersebut menjadi produk bioteknologi konvensional bernilai gizi dan ekonomi sekaligus mengurangi pencemaran lingkungan, langkah analisis bahan dan mikroorganisme yang paling tepat adalah .... <i>[HOTS - C4]</i><br><table style=\"border-collapse:collapse; width:100%; margin:8px 0; font-size:0.88rem;\"><tr><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Stimulus untuk Soal Nomor 39<br>Pengrajin tempe tradisional umumnya membungkus kedelai beragi menggunakan daun pisang, sedangkan pengrajin skala modern banyak menggunakan kantong plastik yang diberi lubang-lubang kecil menggunakan lidi/jarum. Keduanya bertujuan menjaga sirkulasi udara dan kelembapan selama pertumbuhan miselium Rhizopus sp.</th></tr></table>", "mediaType": "none", "mediaUrl": "", "options": ["Menyaring air kelapa tua, mendidihkannya dengan penambahan gula dan sumber nitrogen (ZA pangan/ekstrak kecambah), mengatur pH asam, lalu menginokulasi <i>Acetobacter </i><i>xylinum</i> untuk menghasilkan nata de coco", "Mencampur air kelapa tua dengan ragi tempe (<i>Rhizopus oryzae</i>) di tempat terbuka selama 24 jam untuk menghasilkan kecap manis", "Menambahkan ragi roti pada air kelapa tua tanpa pemanasan untuk menghasilkan keju keras", "Memfermentasi air kelapa tua menggunakan <i>Lactobacillus bulgaricus</i> hingga membentuk gumpalan tempe"], "pairs": [], "answer": "Menyaring air kelapa tua, mendidihkannya dengan penambahan gula dan sumber nitrogen (ZA pangan/ekstrak kecambah), mengatur pH asam, lalu menginokulasi <i>Acetobacter </i><i>xylinum</i> untuk menghasilkan nata de coco", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_39", "type": "ESAI", "subject": "IPA SMP 9", "text": "Evaluasilah perbandingan kedua teknik pengemasan tempe tersebut dari aspek biologis dan lingkungan! (Pilih 2 jawaban benar) <i>[HOTS - C5 (</i><i>Pilihan</i><i> Ganda </i><i>Kompleks</i><i> — </i><i>Pilih</i><i> DUA </i><i>jawaban</i><i> yang </i><i>benar</i><i>)]</i><br>[  ] A. Lubang-lubang kecil pada plastik maupun celah lipatan daun pisang mutlak diperlukan untuk menyuplai oksigen bagi respirasi aerob jamur <i>Rhizopus sp.</i><br>[  ] B. Kemasan plastik jauh lebih ramah lingkungan dibandingkan daun pisang karena dapat terurai oleh jamur tempe dalam waktu 2 hari.<br>[  ] C. Pembungkus daun pisang mampu menyerap kelebihan uap air hasil respirasi jamur sehingga mengurangi risiko pertumbuhan bakteri pembusuk akibat embun berlebih.<br>[  ] D. Jika plastik tidak diberi lubang sama sekali, jamur tempe akan tumbuh jauh lebih cepat karena kondisi anaerob total.", "mediaType": "none", "mediaUrl": "", "options": [], "pairs": [], "answer": "A dan C", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_09_40", "type": "ESAI", "subject": "IPA SMP 9", "text": "Pilihlah SATU bahan pangan lokal yang mudah ditemukan di lingkungan sekitarmu (misalnya: singkong, ketan hitam, susu sapi segar, atau air kelapa). Rancanglah sebuah proyek pembuatan produk bioteknologi konvensional sederhana yang meliputi: (a) Nama produk dan mikroorganisme yang digunakan, (b) Urutan langkah kerja kritis beserta alasan ilmiahnya (minimal 4 tahap), dan (c) Satu variabel kontrol yang harus dijaga agar produk tidak gagal! <i>[HOTS - C6]</i><br><b>BAGIAN 3: KUNCI JAWABAN, PEMBAHASAN DETAIL &amp; RUBRIK PENILAIAN</b><br><b>Panduan Umum </b><b>Penskoran</b><b> (Total Skor </b><b>Maksimal</b><b> = 100):</b><br>• Pilihan Ganda Biasa (PG — 31 soal): Jawaban benar = skor 2; Jawaban salah/kosong = skor 0. (Subtotal = 62 poin)<br>• Pilihan Ganda Kompleks (PGK — 6 soal: No. 10, 12, 23, 25, 37, 39): Memilih 2 jawaban benar tepat = skor 3; Memilih 1 jawaban benar tanpa salah = skor 1,5; Ada pilihan salah = skor 0. (Subtotal = 18 poin)<br>• Uraian HOTS (3 soal: No. 13, 26, 40): Skor maksimal per soal = 6,67 (atau gunakan bobot: No. 13 = 7 poin, No. 26 = 7 poin, No. 40 = 6 poin -&gt; Subtotal = 20 poin).<br>• Nilai Akhir = (Total Skor Perolehan / 100) × 100.", "mediaType": "none", "mediaUrl": "", "options": [], "pairs": [], "answer": "Uraian (Rubrik)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_01", "type": "PG", "subject": "Informatika SMP 9", "text": "Jaringan komputer adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kumpulan komputer yang digunakan untuk bermain game", "Kumpulan perangkat yang saling terhubung untuk berbagi informasi dan sumber daya", "Perangkat untuk mencetak dokumen", "Program untuk mengolah angka"], "pairs": [], "answer": "Kumpulan perangkat yang saling terhubung untuk berbagi informasi dan sumber daya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_02", "type": "PG", "subject": "Informatika SMP 9", "text": "Berpikir komputasional merupakan cara menyelesaikan masalah dengan ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengandalkan keberuntungan", "Berpikir logis dan sistematis", "Menghafalkan semua jawaban", "Menggunakan komputer setiap saat"], "pairs": [], "answer": "Berpikir logis dan sistematis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_03", "type": "PG", "subject": "Informatika SMP 9", "text": "Memecah masalah besar menjadi beberapa bagian kecil disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Abstraksi", "Algoritma", "Dekomposisi", "Simulasi"], "pairs": [], "answer": "Dekomposisi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_04", "type": "PG", "subject": "Informatika SMP 9", "text": "Perangkat yang berfungsi menghubungkan beberapa jaringan komputer adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Router", "Keyboard", "Monitor", "Printer"], "pairs": [], "answer": "Router", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_05", "type": "PG", "subject": "Informatika SMP 9", "text": "Perangkat yang digunakan untuk menghubungkan komputer ke jaringan nirkabel adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Scanner", "Wireless adapter", "Speaker", "Flashdisk"], "pairs": [], "answer": "Wireless adapter", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_06", "type": "PG", "subject": "Informatika SMP 9", "text": "Wi-Fi merupakan teknologi yang digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Mencetak dokumen", "Mengolah gambar", "Menghubungkan perangkat ke jaringan tanpa kabel", "Menyimpan data secara permanen"], "pairs": [], "answer": "Menghubungkan perangkat ke jaringan tanpa kabel", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_07", "type": "PG", "subject": "Informatika SMP 9", "text": "Urutan langkah-langkah logis untuk menyelesaikan masalah disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Algoritma", "Hardware", "Jaringan", "Database"], "pairs": [], "answer": "Algoritma", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_08", "type": "PG", "subject": "Informatika SMP 9", "text": "Simbol flowchart berbentuk belah ketupat digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Memulai program", "Menampilkan hasil", "Melakukan proses", "Menentukan keputusan"], "pairs": [], "answer": "Menentukan keputusan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_09", "type": "PG", "subject": "Informatika SMP 9", "text": "Aplikasi yang digunakan untuk mengakses halaman website disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Sistem operasi", "Browser", "Antivirus", "Pengolah angka"], "pairs": [], "answer": "Browser", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_10", "type": "PG", "subject": "Informatika SMP 9", "text": "Berikut yang termasuk contoh browser adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Microsoft Excel", "Microsoft Word", "Mozilla Firefox", "PowerPoint"], "pairs": [], "answer": "Mozilla Firefox", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_11", "type": "PG", "subject": "Informatika SMP 9", "text": "Google merupakan salah satu layanan yang dapat digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Mencari informasi di internet", "Memperbaiki perangkat keras", "Mencetak dokumen", "Menghapus virus secara otomatis"], "pairs": [], "answer": "Mencari informasi di internet", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_12", "type": "PG", "subject": "Informatika SMP 9", "text": "Proses mengirimkan file dari komputer ke internet disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Download", "Browsing", "Searching", "Upload"], "pairs": [], "answer": "Upload", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_13", "type": "PG", "subject": "Informatika SMP 9", "text": "Mengunduh file dari internet ke perangkat komputer disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Upload", "Download", "Sharing", "Streaming"], "pairs": [], "answer": "Download", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_14", "type": "PG", "subject": "Informatika SMP 9", "text": "Berikut yang termasuk contoh penyimpanan berbasis cloud adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Keyboard", "Monitor", "Google Drive", "Mouse"], "pairs": [], "answer": "Google Drive", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_15", "type": "PG", "subject": "Informatika SMP 9", "text": "Keuntungan menggunakan penyimpanan cloud adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Data dapat diakses melalui internet dari berbagai perangkat", "Data tidak membutuhkan pengamanan", "Komputer tidak membutuhkan sistem operasi", "Semua data otomatis menjadi publik"], "pairs": [], "answer": "Data dapat diakses melalui internet dari berbagai perangkat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_16", "type": "PG", "subject": "Informatika SMP 9", "text": "Keamanan digital bertujuan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Mempercepat koneksi internet saja", "Membuat komputer lebih mahal", "Menghapus seluruh data", "Melindungi perangkat, akun, dan informasi digital"], "pairs": [], "answer": "Melindungi perangkat, akun, dan informasi digital", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_17", "type": "PG", "subject": "Informatika SMP 9", "text": "Contoh kata sandi yang relatif kuat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["12345678", "Budi123", "R!ma2026#Kuat", "password"], "pairs": [], "answer": "R!ma2026#Kuat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_18", "type": "PG", "subject": "Informatika SMP 9", "text": "Phishing merupakan tindakan ....", "mediaType": "none", "mediaUrl": "", "options": ["Mempercepat jaringan internet", "Menipu pengguna untuk memperoleh informasi pribadi", "Memperbaiki komputer yang rusak", "Menghapus file sementara"], "pairs": [], "answer": "Menipu pengguna untuk memperoleh informasi pribadi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_19", "type": "PG", "subject": "Informatika SMP 9", "text": "Ketika menerima email yang meminta password akun, tindakan yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Memberikan password agar akun aman", "Membalas email dengan data pribadi", "Membagikan email kepada semua teman", "Mengabaikan dan memeriksa keaslian pengirim"], "pairs": [], "answer": "Mengabaikan dan memeriksa keaslian pengirim", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_20", "type": "PG", "subject": "Informatika SMP 9", "text": "Salah satu cara melindungi akun digital adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengaktifkan autentikasi dua faktor", "Menggunakan password yang sama untuk semua akun", "Membagikan password kepada teman", "Menuliskan password di media sosial"], "pairs": [], "answer": "Mengaktifkan autentikasi dua faktor", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_21", "type": "PG", "subject": "Informatika SMP 9", "text": "Malware adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Aplikasi pengolah kata", "Perangkat keras komputer", "Perangkat lunak berbahaya yang dapat merusak atau mengganggu sistem", "Sistem penyimpanan online"], "pairs": [], "answer": "Perangkat lunak berbahaya yang dapat merusak atau mengganggu sistem", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_22", "type": "PG", "subject": "Informatika SMP 9", "text": "Virus komputer dapat menyebar melalui ....", "mediaType": "none", "mediaUrl": "", "options": ["Kertas dan pensil", "File atau program yang terinfeksi", "Meja komputer", "Kursi laboratorium"], "pairs": [], "answer": "File atau program yang terinfeksi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_23", "type": "PG", "subject": "Informatika SMP 9", "text": "Fungsi antivirus adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Membuat dokumen", "Mengolah angka", "Menghubungkan komputer ke printer", "Mendeteksi dan membantu menghapus malware"], "pairs": [], "answer": "Mendeteksi dan membantu menghapus malware", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_24", "type": "PG", "subject": "Informatika SMP 9", "text": "Informasi pribadi yang sebaiknya tidak dibagikan sembarangan di internet adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Password dan kode OTP", "Nama aplikasi pengolah kata", "Nama perangkat komputer", "Jenis browser yang digunakan"], "pairs": [], "answer": "Password dan kode OTP", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_25", "type": "PG", "subject": "Informatika SMP 9", "text": "Microsoft Excel merupakan aplikasi yang digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengedit video", "Mengolah angka dan data dalam bentuk tabel", "Membuat animasi", "Menjelajahi internet"], "pairs": [], "answer": "Mengolah angka dan data dalam bentuk tabel", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_26", "type": "PG", "subject": "Informatika SMP 9", "text": "Dalam Microsoft Excel, pertemuan antara baris dan kolom disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Workbook", "Worksheet", "Cell", "Folder"], "pairs": [], "answer": "Cell", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_27", "type": "PG", "subject": "Informatika SMP 9", "text": "Rumus Excel untuk menjumlahkan data dari sel A1 sampai A5 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["=SUM(A1:A5)", "=AVERAGE(A1:A5)", "=MAX(A1:A5)", "=MIN(A1:A5)"], "pairs": [], "answer": "=SUM(A1:A5)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_28", "type": "PG", "subject": "Informatika SMP 9", "text": "Fungsi AVERAGE dalam Microsoft Excel digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghitung nilai terbesar", "Menghitung nilai terkecil", "Menghitung jumlah data", "Menghitung nilai rata-rata"], "pairs": [], "answer": "Menghitung nilai rata-rata", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_29", "type": "PG", "subject": "Informatika SMP 9", "text": "Jika ingin mengetahui nilai tertinggi dari sekumpulan data, fungsi yang digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["SUM", "MAX", "MIN", "COUNT"], "pairs": [], "answer": "MAX", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_30", "type": "PG", "subject": "Informatika SMP 9", "text": "Dalam Microsoft Word, fitur Bold digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Memiringkan tulisan", "Menggarisbawahi tulisan", "Menebalkan tulisan", "Menghapus tulisan"], "pairs": [], "answer": "Menebalkan tulisan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_31", "type": "PG", "subject": "Informatika SMP 9", "text": "Dalam kehidupan sehari-hari, contoh penerapan algoritma adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bermain tanpa aturan", "Mengikuti langkah-langkah membuat nasi goreng", "Menonton televisi", "Mendengarkan musik"], "pairs": [], "answer": "Mengikuti langkah-langkah membuat nasi goreng", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_32", "type": "PG", "subject": "Informatika SMP 9", "text": "Komponen komputer yang dapat dilihat dan disentuh secara fisik disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Software", "Hardware", "Brainware", "Malware"], "pairs": [], "answer": "Hardware", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_33", "type": "PG", "subject": "Informatika SMP 9", "text": "Menemukan kesamaan atau keteraturan dari beberapa permasalahan disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Algoritma", "Pengenalan pola", "Pemrograman", "Komunikasi"], "pairs": [], "answer": "Pengenalan pola", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_34", "type": "PG", "subject": "Informatika SMP 9", "text": "Mengabaikan informasi yang tidak relevan dan mengambil bagian penting dari suatu masalah disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Dekomposisi", "Pengenalan pola", "Abstraksi", "Simulasi"], "pairs": [], "answer": "Abstraksi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_35", "type": "PG", "subject": "Informatika SMP 9", "text": "Berikut yang termasuk perangkat input adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Monitor", "Printer", "Keyboard", "Speaker"], "pairs": [], "answer": "Keyboard", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_36", "type": "PG", "subject": "Informatika SMP 9", "text": "Dalam pemrograman, struktur IF-ELSE digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menyimpan data", "Menampilkan gambar", "Menghapus program", "Menjalankan perintah berdasarkan kondisi"], "pairs": [], "answer": "Menjalankan perintah berdasarkan kondisi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_37", "type": "PG", "subject": "Informatika SMP 9", "text": "Perhatikan pernyataan berikut: Jika nilai siswa lebih dari atau sama dengan 75, maka siswa dinyatakan lulus. Jika kurang dari 75, maka tidak lulus. Konsep yang digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Perulangan", "Percabangan", "Penyimpanan", "Pengurutan"], "pairs": [], "answer": "Percabangan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_38", "type": "PG", "subject": "Informatika SMP 9", "text": "Jika sebuah instruksi dijalankan berulang kali selama kondisi tertentu terpenuhi, konsep tersebut disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Percabangan", "Dekomposisi", "Perulangan", "Abstraksi"], "pairs": [], "answer": "Perulangan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_39", "type": "PG", "subject": "Informatika SMP 9", "text": "Ketika menemukan informasi yang belum jelas kebenarannya di media sosial, sebaiknya ....", "mediaType": "none", "mediaUrl": "", "options": ["Memeriksa sumber dan membandingkan dengan informasi terpercaya", "Langsung menyebarkannya", "Menganggapnya selalu benar", "Mengubah isi informasi tersebut"], "pairs": [], "answer": "Memeriksa sumber dan membandingkan dengan informasi terpercaya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_09_40", "type": "PG", "subject": "Informatika SMP 9", "text": "Sikap yang tepat dalam menggunakan teknologi informasi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menggunakan internet untuk menyebarkan berita bohong", "Mengambil karya orang lain tanpa mencantumkan sumber", "Membagikan data pribadi orang lain tanpa izin", "Menggunakan teknologi secara bertanggung jawab dan menghargai privasi orang lain"], "pairs": [], "answer": "Menggunakan teknologi secara bertanggung jawab dan menghargai privasi orang lain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_01", "type": "PG", "subject": "Matematika SMP 9", "text": "<b>MATEMATIKA KELAS 9</b><br>Bentuk umum persamaan linear dua variabel adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["ax+b=0", "ax<sup>2</sup>+by=c", "ax+by=c", "<i>axy</i> = <i>c</i>"], "pairs": [], "answer": "ax+by=c", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_02", "type": "PG", "subject": "Matematika SMP 9", "text": "Berikut yang merupakan persamaan linear dua variabel adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["2x + 3 = 9", "3x + 2y = 12", "x<sup>2</sup>+y = 10", "xy = 15"], "pairs": [], "answer": "3x + 2y = 12", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_03", "type": "PG", "subject": "Matematika SMP 9", "text": "Diketahui persamaan x+y=7. Jika x=3, maka nilai y adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["2", "3", "4", "5"], "pairs": [], "answer": "4", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_04", "type": "PG", "subject": "Matematika SMP 9", "text": "Persamaan 7x=21 bukan merupakan PLDV karena ....", "mediaType": "none", "mediaUrl": "", "options": ["Memiliki dua variabel", "Variabelnya berpangkat dua", "Tidak memiliki konstanta", "Hanya memiliki satu variable"], "pairs": [], "answer": "Hanya memiliki satu variable", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_05", "type": "PG", "subject": "Matematika SMP 9", "text": "Diketahui persamaan 3x + y = 10. Jika x = 2, nilai y adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["2", "3", "4", "5"], "pairs": [], "answer": "4", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_06", "type": "PG", "subject": "Matematika SMP 9", "text": "Pasangan nilai x dan y yang memenuhi persamaan x + y = 8 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["(2, 5)", "(3, 4)", "(5, 3)", "(6, 3)"], "pairs": [], "answer": "(5, 3)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_07", "type": "PG", "subject": "Matematika SMP 9", "text": "Persamaan 4x-2y=10 termasuk PLDV karena ....", "mediaType": "none", "mediaUrl": "", "options": ["Memiliki satu variabel", "Memiliki dua variabel dan berpangkat satu", "Memiliki dua variabel berpangkat dua", "Tidak memiliki konstanta"], "pairs": [], "answer": "Memiliki dua variabel dan berpangkat satu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_08", "type": "PG", "subject": "Matematika SMP 9", "text": "Diketahui:<br>2x + y = 11<br>x + y = 7<br>Nilai x dan y berturut-turut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["3 dan 4", "4 dan 3", "5 dan 2", "2 dan 5"], "pairs": [], "answer": "4 dan 3", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_09", "type": "PG", "subject": "Matematika SMP 9", "text": "Harga 1 buku adalah x rupiah dan harga 1 pensil adalah y rupiah. Rina membeli 3 buku dan 2 pensil dengan harga Rp16.000. Model matematika yang sesuai adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["x+y=16.000", "3x+2y=16.000", "3x-2y=16.000", "2x+3y=16.000"], "pairs": [], "answer": "3x+2y=16.000", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_10", "type": "PG", "subject": "Matematika SMP 9", "text": "Metode penyelesaian SPLDV dengan cara menghilangkan salah satu variabel disebut metode ....", "mediaType": "none", "mediaUrl": "", "options": ["substitusi", "eliminasi", "grafik", "distribusi"], "pairs": [], "answer": "eliminasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_11", "type": "PG", "subject": "Matematika SMP 9", "text": "Harga 2 buku dan 1 pensil adalah Rp11.000,00. Harga 1 buku dan 1 pensil adalah Rp7.000,00. Harga 1 buku adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Rp3.000,00", "Rp4.000,00", "Rp5.000,00", "Rp6.000,00"], "pairs": [], "answer": "Rp4.000,00", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_12", "type": "PG", "subject": "Matematika SMP 9", "text": "Pada SPLDV<br>(2x+3y=12x-y=1)variabel yang digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["2 dan 3", "x dan y", "12 dan 1", "x dan 12"], "pairs": [], "answer": "x dan y", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_13", "type": "PG", "subject": "Matematika SMP 9", "text": "Jika dua garis pada grafik SPLDV <b>sejajar dan tidak pernah bertemu</b>, maka SPLDV tersebut memiliki ....", "mediaType": "none", "mediaUrl": "", "options": ["Satu penyelesaian", "Dua penyelesaian", "Tidak memiliki penyelesaian", "Tak hingga banyak penyelesaian"], "pairs": [], "answer": "Tidak memiliki penyelesaian", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_14", "type": "PG", "subject": "Matematika SMP 9", "text": "Harga 2 buku dan 3 pensil adalah Rp21.000, sedangkan harga 3 buku dan 2 pensil adalah Rp23.000. Jika harga sebuah buku adalah x dan harga sebuah pensil adalah y, model matematika yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["2x + 3y = 21.000 dan 3x + 2y = 23.000", "2x + 3y = 23.000 dan 3x + 2y = 21.000", "3x + 2y = 21.000 dan 2x + 3y = 23.000", "2x + 2y = 21.000 dan 3x + 3y = 23.000"], "pairs": [], "answer": "2x + 3y = 21.000 dan 3x + 2y = 23.000", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_15", "type": "PG", "subject": "Matematika SMP 9", "text": "Ibu membeli 3 kg apel dan 1 kg jeruk dengan harga Rp40.000. Ayah membeli 1 kg apel dan 2 kg jeruk dengan harga Rp30.000. Harga 1 kg apel dan 1 kg jeruk masing-masing adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Rp8.000 dan Rp12.000", "Rp12.000 dan Rp8.000", "Rp14.000 dan Rp6.000", "Rp10.000 dan Rp10.000"], "pairs": [], "answer": "Rp10.000 dan Rp10.000", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_16", "type": "PG", "subject": "Matematika SMP 9", "text": "Di kantin sekolah, 2 nasi goreng dan 1 es teh berharga Rp25.000. Sementara itu, 1 nasi goreng dan 2 es teh berharga Rp20.000. Harga 1 nasi goreng dan 1 es teh masing-masing adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Rp10.000 dan Rp5.000", "Rp8.000 dan Rp7.000", "Rp12.000 dan Rp4.000", "Rp15.000 dan Rp5.000"], "pairs": [], "answer": "Rp10.000 dan Rp5.000", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_17", "type": "PG", "subject": "Matematika SMP 9", "text": "Untuk menentukan median, langkah pertama yang harus dilakukan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menjumlahkan seluruh data", "mengurutkan data dari terkecil ke terbesar", "mencari data yang paling sering muncul", "membagi jumlah data dengan dua"], "pairs": [], "answer": "mengurutkan data dari terkecil ke terbesar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_18", "type": "PG", "subject": "Matematika SMP 9", "text": "Ukuran pemusatan data yang menunjukkan nilai yang paling sering muncul disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["mean", "median", "modus", "jangkauan"], "pairs": [], "answer": "modus", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_19", "type": "PG", "subject": "Matematika SMP 9", "text": "Jika ingin mengetahui nilai rata-rata ulangan seluruh murid, ukuran pemusatan data yang digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["modus", "median", "jangkauan", "mean"], "pairs": [], "answer": "mean", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_20", "type": "PG", "subject": "Matematika SMP 9", "text": "Nilai tengah dari suatu data setelah data diurutkan adalah?", "mediaType": "none", "mediaUrl": "", "options": ["Median", "Modus", "Mean", "Peluang"], "pairs": [], "answer": "Median", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_21", "type": "PG", "subject": "Matematika SMP 9", "text": "Nilai ulangan matematika seorang murid adalah 70, 80, 90, dan 100. Mean dari data tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["80", "85", "90", "95"], "pairs": [], "answer": "85", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_22", "type": "PG", "subject": "Matematika SMP 9", "text": "Hasil panen ikan dari beberapa kolam adalah 18, 15, 20, 17, 16, 19, 21, 15, dan 18 kg. Median dari data tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["16 kg", "17 kg", "18 kg", "19 kg"], "pairs": [], "answer": "18 kg", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_23", "type": "PG", "subject": "Matematika SMP 9", "text": "Data jumlah buku yang dibaca oleh 12 siswa dalam satu bulan adalah:<br>2, 3, 4, 3, 5, 4, 3, 6, 4, 3, 5, 2<br>Modus dari data tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["2", "3", "4", "5"], "pairs": [], "answer": "3", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_24", "type": "PG", "subject": "Matematika SMP 9", "text": "Tinggi badan murid dalam satuan cm adalah 150, 145, 155, 160, 148, 152, 158, 150, 147, 155, 162, dan 154. Median dari data tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["150 cm", "152 cm", "153 cm", "155 cm"], "pairs": [], "answer": "153 cm", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_25", "type": "PG", "subject": "Matematika SMP 9", "text": "Perhatikan data berikut:<br>10, 6, 7, 8, 8, 9, 10, 8, 7, 8, 9, 8, 6<br>Pernyataan yang benar berdasarkan data tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mean = 7, modus = 8, median = 8", "Mean = 8, modus = 8, median = 8", "Mean = 9, modus = 7, median = 8", "Mean = 8, modus = 9, median = 7"], "pairs": [], "answer": "Mean = 8, modus = 8, median = 8", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_26", "type": "PG", "subject": "Matematika SMP 9", "text": "Sebuah dadu dilempar sebanyak 25 kali. Hasil pelemparan dadu tersebut adalah sebagai berikut:<br>1, 2, 3, 4, 5, 5, 6, 2, 3, 4, 5, 6, 6, 4, 3, 2, 1, 4, 3, 5, 6, 6, 5, 4, 5.<br>Modus dari data hasil pelemparan dadu tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["3", "4", "5", "6"], "pairs": [], "answer": "5", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_27", "type": "PG", "subject": "Matematika SMP 9", "text": "Data berikut merupakan hasil ulangan IPA sekelompok murid.<br><table style=\"border-collapse:collapse; width:100%; margin:8px 0; font-size:0.88rem;\"><tr><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Nilai</th><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">60</th><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">70</th><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">75</th><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">80</th><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">90</th><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">100</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Frekuensi</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">3</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">6</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">7</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">8</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">4</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">2</td></tr></table><br>Nilai yang paling banyak diperoleh murid dalam ulangan IPA tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["70", "75", "80", "90"], "pairs": [], "answer": "80", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_28", "type": "PG", "subject": "Matematika SMP 9", "text": "Hasil panen kakek selama 5 bulan dalam ton adalah 10, 6, 7, 9, 8. Rata-rata hasil panen kakek tiap bulan adalah .... ton.", "mediaType": "none", "mediaUrl": "", "options": ["10", "9", "8", "7"], "pairs": [], "answer": "8", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_29", "type": "PG", "subject": "Matematika SMP 9", "text": "Hasil pengukuran tinggi badan murid kelas IX adalah sebagai berikut:<br>145, 150, 155, 148, 150, 152, 155, 145, 150, 148<br>152, 155, 150, 145, 148, 150, 155, 152, 150, 148<br>145, 150, 152, 155, 148, 150, 145, 155, 152, 150<br>148, 155, 150, 145, 152, 148, 150, 155, 145, 150<br>Modus dan median dari data di atas adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["148 dan 150", "150 dan 150", "152 dan 150", "155 dan 152"], "pairs": [], "answer": "150 dan 150", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_30", "type": "PG", "subject": "Matematika SMP 9", "text": "Rumus untuk menghitung volume kubus adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["s × s × s", "s × s", "4 × s", "6 × s"], "pairs": [], "answer": "s × s × s", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_31", "type": "PG", "subject": "Matematika SMP 9", "text": "Bangun ruang kubus memiliki jumlah sisi sebanyak ....", "mediaType": "none", "mediaUrl": "", "options": ["4", "6", "8", "12"], "pairs": [], "answer": "6", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_32", "type": "PG", "subject": "Matematika SMP 9", "text": "Sebuah kubus memiliki panjang rusuk 5 cm. Volume kubus tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["25 cm³", "75 cm³", "100 cm³", "125 cm³"], "pairs": [], "answer": "125 cm³", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_33", "type": "PG", "subject": "Matematika SMP 9", "text": "Sebuah kubus memiliki panjang rusuk 8 cm. Luas permukaan kubus tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["256 cm²", "324 cm²", "384 cm²", "512 cm²"], "pairs": [], "answer": "384 cm²", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_34", "type": "PG", "subject": "Matematika SMP 9", "text": "Banyak titik sudut yang dimiliki oleh bangun ruang balok adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["6", "8", "10", "12"], "pairs": [], "answer": "8", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_35", "type": "PG", "subject": "Matematika SMP 9", "text": "Salah satu sifat kubus adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["memiliki 6 sisi berbentuk persegi panjang", "memiliki 12 rusuk yang sama panjang", "memiliki 8 sisi", "memiliki 10 titik sudut"], "pairs": [], "answer": "memiliki 12 rusuk yang sama panjang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_36", "type": "PG", "subject": "Matematika SMP 9", "text": "Rumus untuk menghitung volume balok adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["p × l", "2 × (p + l)", "p × l × t", "6 × s²"], "pairs": [], "answer": "p × l × t", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_37", "type": "PG", "subject": "Matematika SMP 9", "text": "Bangun ruang balok memiliki jumlah sisi sebanyak ....", "mediaType": "none", "mediaUrl": "", "options": ["4", "5", "6", "8"], "pairs": [], "answer": "6", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_38", "type": "PG", "subject": "Matematika SMP 9", "text": "Sebuah balok memiliki panjang 12 cm, lebar 5 cm, dan tinggi 3 cm. Volume balok tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["150 cm³", "160 cm³", "170 cm³", "180 cm³"], "pairs": [], "answer": "180 cm³", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_39", "type": "PG", "subject": "Matematika SMP 9", "text": "Sisi-sisi yang berhadapan pada bangun ruang balok memiliki ukuran ....", "mediaType": "none", "mediaUrl": "", "options": ["berbeda", "sama besar", "selalu berbentuk persegi", "tidak beraturan"], "pairs": [], "answer": "sama besar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_09_40", "type": "PG", "subject": "Matematika SMP 9", "text": "Sebuah balok memiliki panjang 10 cm, lebar 6 cm, dan tinggi 4 cm. Luas alas balok tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["24 cm²", "40 cm²", "60 cm²", "100 cm²"], "pairs": [], "answer": "60 cm²", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_09_01", "type": "PG", "subject": "KKA SMP 9", "text": "Kecerdasan Artifisial (AI) merupakan teknologi yang memungkinkan komputer untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menggantikan seluruh pekerjaan manusia", "Melakukan tugas yang membutuhkan kemampuan kecerdasan tertentu", "Menghilangkan seluruh informasi", "Mengoperasikan perangkat tanpa program"], "pairs": [], "answer": "Melakukan tugas yang membutuhkan kemampuan kecerdasan tertentu", "weight": 10, "explanation": "Melakukan tugas yang membutuhkan kemampuan kecerdasan tertentu"}, {"id": "Q_20261112_09_02", "type": "PG", "subject": "KKA SMP 9", "text": "Machine Learning merupakan bagian dari AI yang memungkinkan komputer ....", "mediaType": "none", "mediaUrl": "", "options": ["Bekerja tanpa sumber listrik", "Menghapus seluruh data", "Mempelajari pola dari data untuk membuat prediksi", "Menggantikan semua perangkat keras"], "pairs": [], "answer": "Mempelajari pola dari data untuk membuat prediksi", "weight": 10, "explanation": "Mempelajari pola dari data untuk membuat prediksi"}, {"id": "Q_20261112_09_03", "type": "PG", "subject": "KKA SMP 9", "text": "Berpikir komputasional adalah cara berpikir untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghafalkan semua rumus komputer", "Menyelesaikan masalah secara logis dan sistematis", "Menggunakan komputer sepanjang waktu", "Menghindari penggunaan teknologi"], "pairs": [], "answer": "Menyelesaikan masalah secara logis dan sistematis", "weight": 10, "explanation": "Menyelesaikan masalah secara logis dan sistematis"}, {"id": "Q_20261112_09_04", "type": "PG", "subject": "KKA SMP 9", "text": "Proses memecah masalah besar menjadi bagian-bagian kecil disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Abstraksi", "Algoritma", "Dekomposisi", "Simulasi"], "pairs": [], "answer": "Dekomposisi", "weight": 10, "explanation": "Dekomposisi"}, {"id": "Q_20261112_09_05", "type": "PG", "subject": "KKA SMP 9", "text": "Urutan langkah-langkah logis untuk menyelesaikan suatu masalah disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Algoritma", "Jaringan", "Perangkat keras", "Database"], "pairs": [], "answer": "Algoritma", "weight": 10, "explanation": "Algoritma"}, {"id": "Q_20261112_09_06", "type": "PG", "subject": "KKA SMP 9", "text": "Jika model AI memberikan hasil yang kurang akurat, salah satu tindakan yang dapat dilakukan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghapus seluruh program", "Menghentikan semua proses komputer", "Memperbaiki kualitas data dan melakukan pelatihan ulang", "Mengganti monitor"], "pairs": [], "answer": "Memperbaiki kualitas data dan melakukan pelatihan ulang", "weight": 10, "explanation": "Memperbaiki kualitas data dan melakukan pelatihan ulang"}, {"id": "Q_20261112_09_07", "type": "PG", "subject": "KKA SMP 9", "text": "Kemampuan AI untuk mengenali dan mengolah gambar disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Computer Vision", "Natural Language Processing", "Cloud Computing", "Word Processing"], "pairs": [], "answer": "Computer Vision", "weight": 10, "explanation": "Computer Vision"}, {"id": "Q_20261112_09_08", "type": "PG", "subject": "KKA SMP 9", "text": "Dalam berpikir komputasional, abstraksi berarti ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghapus semua informasi", "Memperhatikan informasi yang penting dan mengabaikan detail yang tidak relevan", "Membagi masalah menjadi beberapa bagian", "Menyalin informasi dari internet"], "pairs": [], "answer": "Memperhatikan informasi yang penting dan mengabaikan detail yang tidak relevan", "weight": 10, "explanation": "Memperhatikan informasi yang penting dan mengabaikan detail yang tidak relevan"}, {"id": "Q_20261112_09_09", "type": "PG", "subject": "KKA SMP 9", "text": "Sistem pengenalan wajah pada smartphone merupakan contoh penerapan ....", "mediaType": "none", "mediaUrl": "", "options": ["Pengolah angka", "Computer Vision", "Pengolah kata", "Penyimpanan data"], "pairs": [], "answer": "Penyimpanan data", "weight": 10, "explanation": "Penyimpanan Data"}, {"id": "Q_20261112_09_10", "type": "PG", "subject": "KKA SMP 9", "text": "Contoh penerapan algoritma dalam kehidupan sehari-hari adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Membaca buku tanpa tujuan", "Mengikuti langkah-langkah membuat mi instan", "Menonton televisi", "Mendengarkan musik"], "pairs": [], "answer": "Mengikuti langkah-langkah membuat mi instan", "weight": 10, "explanation": "Mengikuti langkah-langkah membuat mi instan"}, {"id": "Q_20261112_09_11", "type": "PG", "subject": "KKA SMP 9", "text": "Salah satu contoh AI generatif adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["ChatGPT", "Keyboard", "Printer", "Flashdisk"], "pairs": [], "answer": "ChatGPT", "weight": 10, "explanation": "ChatGPT"}, {"id": "Q_20261112_09_12", "type": "PG", "subject": "KKA SMP 9", "text": "Simbol flowchart berbentuk belah ketupat digunakan untuk menunjukkan ....", "mediaType": "none", "mediaUrl": "", "options": ["Proses", "Awal atau akhir", "Keputusan atau percabangan", "Input atau output"], "pairs": [], "answer": "Keputusan atau percabangan", "weight": 10, "explanation": "Keputusan atau percabangan"}, {"id": "Q_20261112_09_13", "type": "PG", "subject": "KKA SMP 9", "text": "Prompt yang paling efektif untuk meminta AI membuat materi pembelajaran adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["&quot;Buat sesuatu tentang komputer.&quot;", "&quot;Buat materi pengenalan jaringan komputer untuk siswa SMP kelas 9, lengkap dengan contoh dan penjelasan sederhana.&quot;", "&quot;Tolong jawab.&quot;", "&quot;Buatkan apa saja.&quot;"], "pairs": [], "answer": "&quot;Buat materi pengenalan jaringan komputer untuk siswa SMP kelas 9, lengkap dengan contoh dan penjelasan sederhana.&quot;", "weight": 10, "explanation": "\"Buat materi pengenalan jaringan komputer untuk siswa SMP kelas 9, lengkap dengan contoh dan penjelasan sederhana.\""}, {"id": "Q_20261112_09_14", "type": "PG", "subject": "KKA SMP 9", "text": "Salah satu kelemahan AI generatif adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Tidak dapat menghasilkan teks", "Tidak bisa digunakan untuk belajar", "Dapat menghasilkan informasi yang keliru atau dibuat-buat", "Tidak dapat menerima instruksi"], "pairs": [], "answer": "Dapat menghasilkan informasi yang keliru atau dibuat-buat", "weight": 10, "explanation": "Dapat menghasilkan informasi yang keliru atau dibuat-buat"}, {"id": "Q_20261112_09_15", "type": "PG", "subject": "KKA SMP 9", "text": "Simbol flowchart berbentuk persegi panjang menunjukkan ....", "mediaType": "none", "mediaUrl": "", "options": ["Proses", "Keputusan", "Awal", "Penghubung"], "pairs": [], "answer": "Proses", "weight": 10, "explanation": "Proses"}, {"id": "Q_20261112_09_16", "type": "PG", "subject": "KKA SMP 9", "text": "Salah satu cara mengurangi risiko kesalahan informasi dari AI adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Memercayai seluruh hasil AI", "Menyalin jawaban tanpa membaca", "Mengabaikan sumber informasi lain", "Memeriksa jawaban melalui sumber terpercaya"], "pairs": [], "answer": "Memeriksa jawaban melalui sumber terpercaya", "weight": 10, "explanation": "Memeriksa jawaban melalui sumber terpercaya"}, {"id": "Q_20261112_09_17", "type": "PG", "subject": "KKA SMP 9", "text": "Jika suatu algoritma memiliki kondisi &quot;jika nilai lebih dari atau sama dengan 75, maka lulus&quot;, struktur yang digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Perulangan", "Percabangan", "Pengurutan", "Pengulangan tanpa kondisi"], "pairs": [], "answer": "Percabangan", "weight": 10, "explanation": "Percabangan"}, {"id": "Q_20261112_09_18", "type": "PG", "subject": "KKA SMP 9", "text": "Kesalahan dalam program yang menyebabkan program tidak berjalan sesuai harapan disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Bug", "Folder", "File", "Browser"], "pairs": [], "answer": "Bug", "weight": 10, "explanation": "Bug"}, {"id": "Q_20261112_09_19", "type": "PG", "subject": "KKA SMP 9", "text": "Dalam bidang pendidikan, AI dapat digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Memberikan bantuan belajar yang disesuaikan dengan kebutuhan siswa", "Menghilangkan kebutuhan guru sepenuhnya", "Menghapus seluruh tugas siswa", "Menggantikan seluruh proses pembelajaran"], "pairs": [], "answer": "Memberikan bantuan belajar yang disesuaikan dengan kebutuhan siswa", "weight": 10, "explanation": "Memberikan bantuan belajar yang disesuaikan dengan kebutuhan siswa"}, {"id": "Q_20261112_09_20", "type": "PG", "subject": "KKA SMP 9", "text": "Etika penggunaan AI penting untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Membuat AI bekerja tanpa aturan", "Menghilangkan kebutuhan manusia", "Mempercepat seluruh perangkat", "Memastikan AI digunakan secara aman, adil, dan bertanggung jawab"], "pairs": [], "answer": "Memastikan AI digunakan secara aman, adil, dan bertanggung jawab", "weight": 10, "explanation": "Memastikan AI digunakan secara aman, adil, dan bertanggung jawab"}, {"id": "Q_20261112_09_21", "type": "PG", "subject": "KKA SMP 9", "text": "Algoritma adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Perangkat keras untuk mengolah data", "Urutan langkah logis dan sistematis untuk menyelesaikan masalah", "Aplikasi untuk menjelajahi internet", "Alat untuk mencetak dokumen"], "pairs": [], "answer": "Urutan langkah logis dan sistematis untuk menyelesaikan masalah", "weight": 10, "explanation": "Urutan langkah logis dan sistematis untuk menyelesaikan masalah"}, {"id": "Q_20261112_09_22", "type": "PG", "subject": "KKA SMP 9", "text": "Koding merupakan kegiatan ....", "mediaType": "none", "mediaUrl": "", "options": ["Memperbaiki perangkat keras", "Menulis instruksi menggunakan bahasa pemrograman", "Menggambar menggunakan pensil", "Menghapus data komputer"], "pairs": [], "answer": "Menulis instruksi menggunakan bahasa pemrograman", "weight": 10, "explanation": "Menulis instruksi menggunakan bahasa pemrograman"}, {"id": "Q_20261112_09_23", "type": "PG", "subject": "KKA SMP 9", "text": "Perhatikan kode berikut:<br>x = 10<br>y = 5<br>print(x + y)<br>Hasil yang ditampilkan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["5", "10", "15", "50"], "pairs": [], "answer": "15", "weight": 10, "explanation": "15 (10 + 5 = 15)"}, {"id": "Q_20261112_09_24", "type": "PG", "subject": "KKA SMP 9", "text": "Pengenalan pola digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghapus data yang tersimpan", "Memperbaiki perangkat keras", "Mengganti sistem operasi", "Menemukan kesamaan atau keteraturan dalam suatu permasalahan"], "pairs": [], "answer": "Menemukan kesamaan atau keteraturan dalam suatu permasalahan", "weight": 10, "explanation": "Menemukan kesamaan atau keteraturan dalam suatu permasalahan"}, {"id": "Q_20261112_09_25", "type": "PG", "subject": "KKA SMP 9", "text": "Struktur perulangan dalam pemrograman digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengulang instruksi tertentu", "Menghapus seluruh program", "Mengubah perangkat keras", "Mematikan komputer"], "pairs": [], "answer": "Mengulang instruksi tertentu", "weight": 10, "explanation": "Mengulang instruksi tertentu"}, {"id": "Q_20261112_09_26", "type": "PG", "subject": "KKA SMP 9", "text": "Struktur IF-ELSE digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menyimpan data", "Menghapus program", "Menentukan tindakan berdasarkan kondisi", "Mencetak dokumen"], "pairs": [], "answer": "Menentukan tindakan berdasarkan kondisi", "weight": 10, "explanation": "Menentukan tindakan berdasarkan kondisi"}, {"id": "Q_20261112_09_27", "type": "PG", "subject": "KKA SMP 9", "text": "Perhatikan algoritma berikut:<br>Jika nilai lebih dari atau sama dengan 75, tampilkan &quot;Lulus&quot;.<br>Jika nilai kurang dari 75, tampilkan &quot;Tidak Lulus&quot;.<br>Struktur yang digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Percabangan", "Perulangan", "Penyimpanan", "Pengurutan"], "pairs": [], "answer": "Percabangan", "weight": 10, "explanation": "Percabangan"}, {"id": "Q_20261112_09_28", "type": "PG", "subject": "KKA SMP 9", "text": "Jika sebuah perintah dijalankan sebanyak lima kali secara berulang, struktur yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Percabangan", "Perulangan", "Input", "Output"], "pairs": [], "answer": "Perulangan", "weight": 10, "explanation": "Perulangan"}, {"id": "Q_20261112_09_29", "type": "PG", "subject": "KKA SMP 9", "text": "Dalam pemrograman, perulangan digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghapus program", "Menjalankan instruksi secara berulang", "Mengganti perangkat keras", "Menutup aplikasi"], "pairs": [], "answer": "Menjalankan instruksi secara berulang", "weight": 10, "explanation": "Menjalankan instruksi secara berulang"}, {"id": "Q_20261112_09_30", "type": "PG", "subject": "KKA SMP 9", "text": "Perhatikan perintah berikut:<br>Ulangi 4 kali:<br>Tampilkan &quot;Belajar KKA&quot;<br>Berapa kali tulisan &quot;Belajar KKA&quot; ditampilkan?", "mediaType": "none", "mediaUrl": "", "options": ["2 kali", "3 kali", "4 kali", "5 kali"], "pairs": [], "answer": "4 kali", "weight": 10, "explanation": "4 kali"}, {"id": "Q_20261112_09_31", "type": "PG", "subject": "KKA SMP 9", "text": "Kecerdasan Artifisial atau Artificial Intelligence (AI) adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Teknologi yang membuat mesin mampu melakukan tugas yang membutuhkan kecerdasan", "Perangkat untuk mencetak dokumen", "Sistem untuk memperbaiki kabel komputer", "Alat untuk menyimpan listrik"], "pairs": [], "answer": "Teknologi yang membuat mesin mampu melakukan tugas yang membutuhkan kecerdasan", "weight": 10, "explanation": "Teknologi yang membuat mesin mampu melakukan tugas yang membutuhkan kecerdasan"}, {"id": "Q_20261112_09_32", "type": "PG", "subject": "KKA SMP 9", "text": "Jika A = 12 dan B = 8, maka hasil A + B adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["4", "16", "18", "20"], "pairs": [], "answer": "20", "weight": 10, "explanation": "20 (12 + 8 = 20)"}, {"id": "Q_20261112_09_33", "type": "PG", "subject": "KKA SMP 9", "text": "Berikut ini merupakan contoh penerapan AI dalam kehidupan sehari-hari, yaitu ....", "mediaType": "none", "mediaUrl": "", "options": ["Meja belajar", "Asisten virtual", "Penggaris", "Buku tulis"], "pairs": [], "answer": "Asisten virtual", "weight": 10, "explanation": "Asisten virtual"}, {"id": "Q_20261112_09_34", "type": "PG", "subject": "KKA SMP 9", "text": "Teknologi AI yang digunakan untuk mengenali wajah seseorang disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Face recognition", "Word processing", "File sharing", "Data entry"], "pairs": [], "answer": "Face recognition", "weight": 10, "explanation": "Face recognition"}, {"id": "Q_20261112_09_35", "type": "PG", "subject": "KKA SMP 9", "text": "Pengujian program dilakukan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Memastikan program bekerja sesuai tujuan", "Menghapus semua kode", "Memperlambat komputer", "Mengganti perangkat keras"], "pairs": [], "answer": "Memastikan program bekerja sesuai tujuan", "weight": 10, "explanation": "Memastikan program bekerja sesuai tujuan"}, {"id": "Q_20261112_09_36", "type": "PG", "subject": "KKA SMP 9", "text": "Contoh penggunaan AI dalam bidang pendidikan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Sistem pembelajaran adaptif", "Papan tulis biasa", "Kursi kelas", "Penghapus papan"], "pairs": [], "answer": "Sistem pembelajaran adaptif", "weight": 10, "explanation": "Sistem pembelajaran adaptif"}, {"id": "Q_20261112_09_37", "type": "PG", "subject": "KKA SMP 9", "text": "Salah satu bahaya penyalahgunaan AI adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Membantu menerjemahkan bahasa", "Membuat berita atau video palsu untuk menyesatkan orang", "Membantu memahami materi", "Mempermudah pencarian informasi"], "pairs": [], "answer": "Membuat berita atau video palsu untuk menyesatkan orang", "weight": 10, "explanation": "Membuat berita atau video palsu untuk menyesatkan orang"}, {"id": "Q_20261112_09_38", "type": "PG", "subject": "KKA SMP 9", "text": "Chatbot merupakan teknologi yang dapat ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengolah makanan", "Berinteraksi dengan pengguna melalui percakapan", "Memperbaiki layar komputer", "Mengisi tinta printer"], "pairs": [], "answer": "Berinteraksi dengan pengguna melalui percakapan", "weight": 10, "explanation": "Berinteraksi dengan pengguna melalui percakapan"}, {"id": "Q_20261112_09_39", "type": "PG", "subject": "KKA SMP 9", "text": "Informasi pribadi yang tidak boleh diberikan sembarangan kepada AI adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Password dan kode OTP", "Nama mata pelajaran", "Pertanyaan umum tentang komputer", "Topik pembelajaran"], "pairs": [], "answer": "Password dan kode OTP", "weight": 10, "explanation": "Password dan kode OTP"}, {"id": "Q_20261112_09_40", "type": "PG", "subject": "KKA SMP 9", "text": "Sikap yang paling tepat dalam menghadapi perkembangan AI adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menolak seluruh perkembangan teknologi", "Mempercayai semua hasil AI", "Menggunakan AI tanpa batas", "Memanfaatkan AI secara kritis, kreatif, dan bertanggung jawab"], "pairs": [], "answer": "Memanfaatkan AI secara kritis, kreatif, dan bertanggung jawab", "weight": 10, "explanation": "Memanfaatkan AI secara kritis, kreatif, dan bertanggung jawab"}, {"id": "Q_20261113_09_01", "type": "PG", "subject": "IPS 9", "text": "Proses meluasnya pengaruh ekonomi, budaya, dan teknologi ke seluruh dunia sehingga batas antarnegara semakin kabur disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["modernisasi", "globalisasi", "urbanisasi", "industrialisasi"], "pairs": [], "answer": "globalisasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_02", "type": "PG", "subject": "IPS 9", "text": "Faktor utama yang mendorong terjadinya globalisasi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["meningkatnya isolasi wilayah", "menurunnya perdagangan antarnegara", "kemajuan teknologi informasi dan komunikasi", "kuatnya tradisi yang tertutup"], "pairs": [], "answer": "kemajuan teknologi informasi dan komunikasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_03", "type": "PG", "subject": "IPS 9", "text": "Berikut ini yang merupakan dampak positif globalisasi di bidang ekonomi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["produk lokal tersingkir oleh barang impor", "ketergantungan pada negara maju", "kesenjangan antara yang kaya dan miskin", "peluang ekspor produk dalam negeri semakin luas"], "pairs": [], "answer": "peluang ekspor produk dalam negeri semakin luas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_04", "type": "PG", "subject": "IPS 9", "text": "Berikut ini yang merupakan dampak negatif globalisasi di bidang budaya adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["lunturnya budaya lokal", "bertambahnya wawasan", "pertukaran ilmu pengetahuan", "kemudahan berkomunikasi"], "pairs": [], "answer": "lunturnya budaya lokal", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_05", "type": "PG", "subject": "IPS 9", "text": "Sikap yang paling tepat dalam menghadapi pengaruh globalisasi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menolak semua budaya asing", "menerima semua budaya asing", "selektif menyaring budaya asing sesuai nilai-nilai Pancasila", "menutup diri dari pergaulan dunia"], "pairs": [], "answer": "selektif menyaring budaya asing sesuai nilai-nilai Pancasila", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_06", "type": "PG", "subject": "IPS 9", "text": "Berikut ini yang merupakan contoh globalisasi di bidang teknologi komunikasi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["bertukar kabar dengan merpati pos", "rapat daring (video call) dengan rekan di luar negeri", "mengirim pesan melalui kurir antarkota", "memberi pengumuman dengan kentongan"], "pairs": [], "answer": "rapat daring (video call) dengan rekan di luar negeri", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_07", "type": "PG", "subject": "IPS 9", "text": "Berikut ini yang merupakan dampak negatif globalisasi di bidang sosial adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["meningkatnya gotong royong", "meningkatnya toleransi", "menguatnya solidaritas", "munculnya sikap individualistis"], "pairs": [], "answer": "munculnya sikap individualistis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_08", "type": "PG", "subject": "IPS 9", "text": "Istilah &quot;desa global&quot; (<i>global village</i>) dipopulerkan oleh Marshall McLuhan untuk menggambarkan ....", "mediaType": "none", "mediaUrl": "", "options": ["kota yang sangat padat penduduk", "dunia yang terasa semakin kecil akibat kemajuan komunikasi", "desa yang menolak teknologi", "pasar bebas antarnegara"], "pairs": [], "answer": "dunia yang terasa semakin kecil akibat kemajuan komunikasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_09", "type": "PG", "subject": "IPS 9", "text": "Berikut ini upaya yang tepat untuk melestarikan budaya lokal di era globalisasi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mengenalkan dan memainkan kesenian daerah di sekolah", "meninggalkan penggunaan bahasa daerah", "menganggap budaya asing lebih unggul", "melarang pertunjukan seni tradisional"], "pairs": [], "answer": "mengenalkan dan memainkan kesenian daerah di sekolah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_10", "type": "PG", "subject": "IPS 9", "text": "Membeli barang bermerek luar negeri hanya demi gengsi, bukan karena kebutuhan, merupakan contoh perilaku ....", "mediaType": "none", "mediaUrl": "", "options": ["hemat", "produktif", "konsumtif", "mandiri"], "pairs": [], "answer": "konsumtif", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_11", "type": "PG", "subject": "IPS 9", "text": "Lembaga sosial adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["kumpulan orang yang tinggal di satu wilayah", "kumpulan norma yang berpusat pada kebutuhan pokok masyarakat", "organisasi yang hanya bergerak di bidang politik", "tempat berkumpulnya penduduk untuk berdagang"], "pairs": [], "answer": "kumpulan norma yang berpusat pada kebutuhan pokok masyarakat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_12", "type": "PG", "subject": "IPS 9", "text": "Salah satu fungsi lembaga sosial adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["memberi pedoman bagi anggota masyarakat dalam bersikap dan bertindak", "menambah jumlah penduduk", "mengurangi kerja sama antarwarga", "menghapus norma dalam masyarakat"], "pairs": [], "answer": "memberi pedoman bagi anggota masyarakat dalam bersikap dan bertindak", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_13", "type": "PG", "subject": "IPS 9", "text": "Lembaga keluarga berfungsi utama sebagai ....", "mediaType": "none", "mediaUrl": "", "options": ["tempat mencari keuntungan", "pengatur pemerintahan", "pembuat undang-undang", "tempat sosialisasi pertama dan utama bagi anak"], "pairs": [], "answer": "tempat sosialisasi pertama dan utama bagi anak", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_14", "type": "PG", "subject": "IPS 9", "text": "Fungsi lembaga pendidikan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menghasilkan barang dan jasa", "mengatur lalu lintas", "mewariskan ilmu pengetahuan, keterampilan, dan nilai-nilai kepada generasi muda", "menjaga keamanan wilayah"], "pairs": [], "answer": "mewariskan ilmu pengetahuan, keterampilan, dan nilai-nilai kepada generasi muda", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_15", "type": "PG", "subject": "IPS 9", "text": "Berikut ini yang termasuk lembaga ekonomi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["koperasi", "puskesmas", "masjid", "DPR"], "pairs": [], "answer": "koperasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_16", "type": "PG", "subject": "IPS 9", "text": "Berikut ini yang termasuk lembaga politik adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["sekolah", "DPR", "pasar", "keluarga"], "pairs": [], "answer": "DPR", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_17", "type": "PG", "subject": "IPS 9", "text": "Lembaga agama berfungsi untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["mengatur kegiatan ekonomi", "menyelenggarakan pemilihan umum", "menjaga kesehatan masyarakat", "memenuhi kebutuhan spiritual dan menjadi pedoman hubungan manusia dengan Tuhan"], "pairs": [], "answer": "memenuhi kebutuhan spiritual dan menjadi pedoman hubungan manusia dengan Tuhan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_18", "type": "PG", "subject": "IPS 9", "text": "Berikut ini yang termasuk lembaga sosial informal adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["sekolah", "pengadilan", "arisan", "kantor pemerintah"], "pairs": [], "answer": "arisan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_19", "type": "PG", "subject": "IPS 9", "text": "Contoh simbol atau lambang pada lembaga keluarga adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["cincin kawin", "seragam", "bendera partai", "kitab undang-undang"], "pairs": [], "answer": "cincin kawin", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_20", "type": "PG", "subject": "IPS 9", "text": "Puskesmas dan rumah sakit merupakan contoh lembaga sosial yang memenuhi kebutuhan masyarakat di bidang ....", "mediaType": "none", "mediaUrl": "", "options": ["pendidikan", "kesehatan", "politik", "ekonomi"], "pairs": [], "answer": "kesehatan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_21", "type": "PG", "subject": "IPS 9", "text": "Mitigasi bencana adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["kegiatan membangun kembali daerah yang rusak", "pemberian bantuan setelah bencana terjadi", "pencarian korban saat bencana", "serangkaian upaya untuk mengurangi risiko bencana"], "pairs": [], "answer": "serangkaian upaya untuk mengurangi risiko bencana", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_22", "type": "PG", "subject": "IPS 9", "text": "Berikut ini yang termasuk bencana nonalam adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["gempa bumi", "wabah penyakit", "tsunami", "letusan gunung api"], "pairs": [], "answer": "wabah penyakit", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_23", "type": "PG", "subject": "IPS 9", "text": "Berikut ini yang termasuk mitigasi struktural adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membangun bangunan tahan gempa dan tanggul", "memberikan penyuluhan kepada warga", "menyusun peta rawan bencana", "mengadakan simulasi evakuasi"], "pairs": [], "answer": "membangun bangunan tahan gempa dan tanggul", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_24", "type": "PG", "subject": "IPS 9", "text": "Berikut ini yang termasuk mitigasi nonstruktural adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membangun tanggul penahan banjir", "memasang pemecah ombak", "penyuluhan dan simulasi evakuasi bencana", "membuat bangunan tahan gempa"], "pairs": [], "answer": "penyuluhan dan simulasi evakuasi bencana", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_25", "type": "PG", "subject": "IPS 9", "text": "<b>2</b>5. Ketika terjadi gempa saat berada di dalam ruangan, tindakan yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["berlari menggunakan lift", "berlindung di bawah meja yang kokoh dan menjauhi kaca", "berdiri dekat jendela", "bersembunyi di bawah tangga yang rapuh"], "pairs": [], "answer": "berlindung di bawah meja yang kokoh dan menjauhi kaca", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_26", "type": "PG", "subject": "IPS 9", "text": "Setelah gempa kuat di daerah pantai, air laut tiba-tiba surut. Tindakan yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mendekati pantai untuk mengambil ikan", "berfoto di tepi pantai", "menunggu di rumah dekat pantai", "segera menuju tempat yang tinggi"], "pairs": [], "answer": "segera menuju tempat yang tinggi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_27", "type": "PG", "subject": "IPS 9", "text": "Tahapan penanggulangan bencana secara berurutan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["prabencana, tanggap darurat, pascabencana", "tanggap darurat, prabencana, pascabencana", "pascabencana, prabencana, tanggap darurat", "pascabencana, tanggap darurat, prabencana"], "pairs": [], "answer": "prabencana, tanggap darurat, pascabencana", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_28", "type": "PG", "subject": "IPS 9", "text": "Lembaga pemerintah yang bertugas menanggulangi bencana di tingkat nasional adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["BMKG", "Basarnas", "BNPB", "Kementerian Sosial"], "pairs": [], "answer": "BNPB", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_29", "type": "PG", "subject": "IPS 9", "text": "Upaya memperbaiki dan membangun kembali sarana yang rusak setelah bencana disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["mitigasi dan evakuasi", "rehabilitasi dan rekonstruksi", "kesiapsiagaan", "peringatan dini"], "pairs": [], "answer": "rehabilitasi dan rekonstruksi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_30", "type": "PG", "subject": "IPS 9", "text": "Berikut ini yang termasuk kegiatan kesiapsiagaan sebelum bencana adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membagikan makanan di pengungsian", "membangun rumah kembali", "mencari korban yang hilang", "menyiapkan tas siaga bencana dan jalur evakuasi"], "pairs": [], "answer": "menyiapkan tas siaga bencana dan jalur evakuasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_31", "type": "PG", "subject": "IPS 9", "text": "Kegiatan membeli barang dari luar negeri disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["ekspor", "investasi", "impor", "konsumsi"], "pairs": [], "answer": "impor", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_32", "type": "PG", "subject": "IPS 9", "text": "Perdagangan internasional terjadi karena adanya ....", "mediaType": "none", "mediaUrl": "", "options": ["kesamaan sumber daya antarnegara", "perbedaan sumber daya alam, iklim, dan teknologi antarnegara", "keinginan menutup pasar dalam negeri", "kemampuan semua negara memproduksi semua barang"], "pairs": [], "answer": "perbedaan sumber daya alam, iklim, dan teknologi antarnegara", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_33", "type": "PG", "subject": "IPS 9", "text": "Alat pembayaran luar negeri yang diperoleh negara dari kegiatan ekspor disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["devisa", "subsidi", "pajak", "royalti"], "pairs": [], "answer": "devisa", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_34", "type": "PG", "subject": "IPS 9", "text": "Apabila nilai impor lebih besar daripada nilai ekspor, neraca perdagangan suatu negara disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["surplus", "seimbang", "devisa", "defisit"], "pairs": [], "answer": "defisit", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_35", "type": "PG", "subject": "IPS 9", "text": "Pungutan negara atas barang yang masuk dari luar negeri disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["subsidi", "bea masuk", "royalti", "retribusi"], "pairs": [], "answer": "bea masuk", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_36", "type": "PG", "subject": "IPS 9", "text": "Berikut ini yang termasuk komoditas ekspor utama Indonesia adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["gandum", "kedelai", "minyak kelapa sawit", "susu"], "pairs": [], "answer": "minyak kelapa sawit", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_37", "type": "PG", "subject": "IPS 9", "text": "Pembatasan jumlah barang impor tertentu yang dilakukan pemerintah disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["kuota", "subsidi", "royalti", "retribusi"], "pairs": [], "answer": "kuota", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_38", "type": "PG", "subject": "IPS 9", "text": "Organisasi internasional yang mengatur aturan perdagangan antarnegara adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["UNESCO", "FAO", "IMF", "WTO"], "pairs": [], "answer": "WTO", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_39", "type": "PG", "subject": "IPS 9", "text": "Salah satu manfaat perdagangan internasional bagi konsumen adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["harga barang selalu naik", "pilihan barang menjadi terbatas", "tersedia lebih banyak pilihan barang dengan harga bersaing", "kualitas barang selalu menurun"], "pairs": [], "answer": "tersedia lebih banyak pilihan barang dengan harga bersaing", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_40", "type": "PG", "subject": "IPS 9", "text": "Dampak negatif impor yang berlebihan terhadap perekonomian dalam negeri adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["produsen dalam negeri sulit bersaing", "devisa negara bertambah", "lapangan kerja bertambah", "produk lokal semakin laris"], "pairs": [], "answer": "produsen dalam negeri sulit bersaing", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_41", "type": "PG", "subject": "IPS 9", "text": "Sebagian besar masyarakat Indonesia menggunakan bahasa yang berasal dari rumpun ....", "mediaType": "none", "mediaUrl": "", "options": ["Indo-Eropa", "Austronesia", "Semit", "Bantu"], "pairs": [], "answer": "Austronesia", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_42", "type": "PG", "subject": "IPS 9", "text": "Menurut teori Yunnan, nenek moyang bangsa Indonesia berasal dari ....", "mediaType": "none", "mediaUrl": "", "options": ["Taiwan", "Afrika", "Nusantara", "Yunnan di Tiongkok bagian selatan"], "pairs": [], "answer": "Yunnan di Tiongkok bagian selatan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_43", "type": "PG", "subject": "IPS 9", "text": "Teori <i>Out of Taiwan</i> dikemukakan oleh ....", "mediaType": "none", "mediaUrl": "", "options": ["Peter Bellwood", "Stephen Oppenheimer", "Mohammad Yamin", "J.H.C. Kern"], "pairs": [], "answer": "Peter Bellwood", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_44", "type": "PG", "subject": "IPS 9", "text": "Teori yang menyatakan bahwa nenek moyang bangsa Indonesia berasal dari Nusantara sendiri dikemukakan oleh ....", "mediaType": "none", "mediaUrl": "", "options": ["Peter Bellwood", "Robert von Heine-Geldern", "Mohammad Yamin", "J.H.C. Kern"], "pairs": [], "answer": "Mohammad Yamin", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_45", "type": "PG", "subject": "IPS 9", "text": "Gelombang pertama migrasi bangsa Austronesia ke Nusantara sekitar 2000 SM disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Deutero Melayu", "Proto Melayu", "Melanesoid", "Weddoid"], "pairs": [], "answer": "Proto Melayu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_46", "type": "PG", "subject": "IPS 9", "text": "Deutero Melayu datang ke Nusantara sekitar 500 SM dengan membawa kebudayaan ....", "mediaType": "none", "mediaUrl": "", "options": ["Paleolitikum", "Mesolitikum", "Neolitikum", "Dongson (perunggu)"], "pairs": [], "answer": "Dongson (perunggu)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_47", "type": "PG", "subject": "IPS 9", "text": "Berikut ini suku bangsa yang termasuk keturunan Proto Melayu adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Toraja", "Bugis", "Minangkabau", "Jawa"], "pairs": [], "answer": "Toraja", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_48", "type": "PG", "subject": "IPS 9", "text": "Salah satu bukti keterkaitan bangsa-bangsa Austronesia adalah persebaran rumpun bahasanya dari ....", "mediaType": "none", "mediaUrl": "", "options": ["Eropa sampai Afrika", "Amerika sampai Eropa", "Madagaskar hingga Kepulauan Pasifik", "India sampai Arab"], "pairs": [], "answer": "Madagaskar hingga Kepulauan Pasifik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_49", "type": "PG", "subject": "IPS 9", "text": "Teori <i>Out of </i><i>Sundaland</i> dikemukakan oleh ....", "mediaType": "none", "mediaUrl": "", "options": ["Peter Bellwood", "Stephen Oppenheimer", "Mohammad Yamin", "J.H.C. Kern"], "pairs": [], "answer": "Stephen Oppenheimer", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_09_50", "type": "PG", "subject": "IPS 9", "text": "Ras Melanesoid merupakan nenek moyang penduduk ....", "mediaType": "none", "mediaUrl": "", "options": ["Aceh dan Sumatra Utara", "Jawa dan Bali", "Sulawesi Utara", "Papua dan kepulauan Melanesia"], "pairs": [], "answer": "Papua dan kepulauan Melanesia", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_01", "type": "PG", "subject": "Prakarya 9", "text": "Material berupa lembaran yang berasal dari serat alami tumbuhan maupun hewan yang diolah menjadi benang atau kain melalui proses pemintalan, penenunan, perajutan, atau teknik pengolahan lainnya.", "mediaType": "none", "mediaUrl": "", "options": ["benang", "makrame", "tapestri", "tekstil"], "pairs": [], "answer": "tekstil", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_02", "type": "PG", "subject": "Prakarya 9", "text": "Bahan alam dari tumbuhan yang dapat dipintal menjadi benang untuk tekstil adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["nilon", "poliester", "akrilik", "kapas"], "pairs": [], "answer": "kapas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_03", "type": "PG", "subject": "Prakarya 9", "text": "Pernyataan yang tepat tentang perbedaan tekstil dan produk kerajinan tekstil adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["tekstil adalah kerajinan jadi, sedangkan produk kerajinan tekstil adalah benang hasil pemintalan", "tekstil adalah material hasil pemintalan benang, sedangkan produk kerajinan tekstil adalah kerajinan yang memakai tekstil sebagai material utamanya", "tekstil hanya dibuat dari bahan sintetis, sedangkan produk kerajinan tekstil hanya dari bahan alam", "tekstil dan produk kerajinan tekstil tidak memiliki perbedaan sama sekali"], "pairs": [], "answer": "tekstil adalah material hasil pemintalan benang, sedangkan produk kerajinan tekstil adalah kerajinan yang memakai tekstil sebagai material utamanya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_04", "type": "PG", "subject": "Prakarya 9", "text": "Teknik membuat motif pada kain dengan cara ikat-celup secara manual disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["ecoprint", "tie dye", "bordir", "renda"], "pairs": [], "answer": "tie dye", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_05", "type": "PG", "subject": "Prakarya 9", "text": "Alat yang digunakan untuk menorehkan malam (lilin) pada kain saat membuat batik tulis adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["hakpen", "jarum sulam", "canting", "spanram"], "pairs": [], "answer": "canting", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_06", "type": "PG", "subject": "Prakarya 9", "text": "Ciri teknik ecoprint dalam menghias permukaan kain adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menorehkan malam dengan canting lalu mencelupkan kain ke pewarna alami", "mencetak motif memakai bahan alami ramah lingkungan, seperti daun dan bunga", "menusukkan jarum dan benang pada kain yang sudah berpola", "menyimpul benang dengan jarum hingga menjadi kain"], "pairs": [], "answer": "mencetak motif memakai bahan alami ramah lingkungan, seperti daun dan bunga", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_07", "type": "PG", "subject": "Prakarya 9", "text": "Teknik menghias kain yang mirip sulam tetapi memakai mesin jahit sebagai alat kreasinya disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["bordir", "shibori", "tapestri", "makrame"], "pairs": [], "answer": "bordir", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_08", "type": "PG", "subject": "Prakarya 9", "text": "Teknik shibori menghias kain dengan cara ....", "mediaType": "none", "mediaUrl": "", "options": ["menorehkan malam dengan canting lalu mewarnai kain", "mencetak daun pada kain dengan cara dipukul atau dikukus", "mengikat, menjahit, dan melipat kain kemudian mencelupnya ke pewarna", "menyilangkan benang dengan alat tenun vertical"], "pairs": [], "answer": "mengikat, menjahit, dan melipat kain kemudian mencelupnya ke pewarna", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_09", "type": "PG", "subject": "Prakarya 9", "text": "Proses membuat kain dengan cara menganyam benang pada posisi horizontal dan vertikal menggunakan alat tenun disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["batik", "sulam", "ecoprint", "tenun"], "pairs": [], "answer": "tenun", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_10", "type": "PG", "subject": "Prakarya 9", "text": "Tapestri hampir mirip dengan tenun, tetapi teknik pembuatannya berbeda, yaitu menggunakan ....", "mediaType": "none", "mediaUrl": "", "options": ["mesin jahit untuk menusukkan jarum", "malam dan canting untuk membuat pola", "jarum rajut untuk menautkan benang", "alat tenun vertikal yang menjadikan dua benang saling bersilangan"], "pairs": [], "answer": "alat tenun vertikal yang menjadikan dua benang saling bersilangan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_11", "type": "PG", "subject": "Prakarya 9", "text": "Perbedaan teknik rajut dan makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["rajut memakai mesin jahit, sedangkan makrame memakai canting kemudian diberi warna", "rajut menautkan benang memakai jarum, sedangkan makrame menyimpul tali tanpa jarum", "rajut hanya untuk kain polos, sedangkan makrame hanya untuk batik", "keduanya sama persis, baik alat maupun hasilnya"], "pairs": [], "answer": "rajut menautkan benang memakai jarum, sedangkan makrame menyimpul tali tanpa jarum", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_12", "type": "PG", "subject": "Prakarya 9", "text": "Ciri tekstil non-tenun adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["dibuat dengan menganyam benang secara horizontal dan vertical hingga menjadi lembaran", "dibuat dengan menyulam benang pada kain berpola hingga menjadi kerajinan tekstil yang menarik", "dibuat dari kain yang diikat lalu dicelup warna", "Dibuat dengan menyatukan serat melalui proses mekanis, kimiawi, atau termal tanpa proses tenun"], "pairs": [], "answer": "Dibuat dengan menyatukan serat melalui proses mekanis, kimiawi, atau termal tanpa proses tenun", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_13", "type": "PG", "subject": "Prakarya 9", "text": "Perhatikan langkah berikut!<br>1)	Menyiapkan alat dan bahan<br>2)	Membuat desain<br>3)	Finishing dan pengemasan<br>4)	Membuat produk<br>Urutan yang tepat dalam pembuatan kerajinan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["1-2-3-4", "2-4-1-3", "2-1-4-3", "1-4-2-3"], "pairs": [], "answer": "2-1-4-3", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_14", "type": "PG", "subject": "Prakarya 9", "text": "Sebuah rumah produksi menerima pesanan ribuan meter kain dalam waktu singkat. Energi yang paling sesuai untuk mempercepat produksi dan meringankan pekerjaan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["ATBM yang digerakkan tenaga manusia", "alat pintal tangan sederhana", "tenaga mesin modern", "tenaga satu orang penenun"], "pairs": [], "answer": "tenaga mesin modern", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_15", "type": "PG", "subject": "Prakarya 9", "text": "Di sebuah desa, penenun mengerjakan kain dengan alat tenun bukan mesin (ATBM) yang pengoperasiannya dibantu tenaga manusia. Jenis energi yang digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["energi mesin modern", "energi manual (tradisional)", "energi listrik sepenuhnya", "energi bahan bakar minyak"], "pairs": [], "answer": "energi manual (tradisional)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_16", "type": "PG", "subject": "Prakarya 9", "text": "Perhatikan dua kegiatan berikut!<br>Kegiatan 1: Dina menggambar motif pada selembar kain polos, menorehkan malam dengan canting, lalu mencelupkan kain ke pewarna.<br>Kegiatan 2: Rani menganyam benang secara horizontal dan vertikal dengan alat tenun hingga menjadi lembaran kain.<br>Analisis yang tepat tentang kedua kegiatan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["kegiatan 1 termasuk pengolahan bahan (structure design), kegiatan 2 termasuk pengolahan permukaan bahan (surface design)", "keduanya pengolahan permukaan bahan karena sama-sama menghasilkan kain", "kegiatan 1 termasuk pengolahan permukaan bahan (surface design), kegiatan 2 termasuk pengolahan bahan (structure design)", "keduanya pengolahan bahan karena sama-sama menghasilkan motif"], "pairs": [], "answer": "kegiatan 1 termasuk pengolahan permukaan bahan (surface design), kegiatan 2 termasuk pengolahan bahan (structure design)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_17", "type": "PG", "subject": "Prakarya 9", "text": "Berikut yang termasuk serat alam dari tumbuhan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["nilon, rayon, poliestes", "kapas, rami, serat pisang", "akrilik, nilon, wol", "poliester, sutra, nilon"], "pairs": [], "answer": "kapas, rami, serat pisang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_18", "type": "PG", "subject": "Prakarya 9", "text": "Ibu memakai taplak meja dan sarung bantal dari kain untuk mendukung aktivitas seluruh anggota keluarga di rumah. Produk kerajinan tekstil tersebut memenuhi kebutuhan ....", "mediaType": "none", "mediaUrl": "", "options": ["keluarga", "individu", "masyarakat", "pasar global"], "pairs": [], "answer": "keluarga", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_19", "type": "PG", "subject": "Prakarya 9", "text": "Warga sebuah desa memakai kain tenun khas daerahnya pada upacara adat dan perayaan hari tertentu secara bersama-sama. Fungsi kain tersebut adalah memenuhi kebutuhan ....", "mediaType": "none", "mediaUrl": "", "options": ["individu", "keluarga", "industri pakaian", "masyarakat"], "pairs": [], "answer": "masyarakat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_20", "type": "PG", "subject": "Prakarya 9", "text": "Serat sutra merupakan serat alam yang berasal dari ....", "mediaType": "none", "mediaUrl": "", "options": ["tanaman kapas", "batang pohon", "kepompong ulat sutra", "daun pandan"], "pairs": [], "answer": "kepompong ulat sutra", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_21", "type": "PG", "subject": "Prakarya 9", "text": "Kancing baju surjan sebanyak tiga pasang (6 biji) melambangkan ....", "mediaType": "none", "mediaUrl": "", "options": ["jumlah hari dalam sepekan", "rukun iman", "enam daerah penghasil lurik", "tingkatan kasta pemakainya"], "pairs": [], "answer": "rukun iman", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_22", "type": "PG", "subject": "Prakarya 9", "text": "Perhatikan gambar berikut!<br>Kain tenun tersebut digunakan sebagai mahar dalam upacara perkawinan yang ditukarkan dengan gelang dan gading gajah yang memiliki nilai berharga. Kain tenun tersebut merupakan khas…", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0045.jpg", "options": ["Lembata-NTT", "Sumbawa-NTB", "Bantul-Yogyakarta", "Makassar-Sulawesi Selatan"], "pairs": [], "answer": "Lembata-NTT", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_23", "type": "PG", "subject": "Prakarya 9", "text": "Perhatikan gambar kerajinan tekstil dibawah ini!<br>Gambar tersebut merupakan kerajinan tekstil Batik Tanah Liek. Warna utama yang digunakan pada batik tersebut besasal dari….", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0046.jpg", "options": ["Tanah liat", "Daun", "Remasol", "Indigosol"], "pairs": [], "answer": "Tanah liat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_24", "type": "PG", "subject": "Prakarya 9", "text": "Produk kerajinan tekstil Nusantara dapat meraih tempat di pasar global karena ....", "mediaType": "none", "mediaUrl": "", "options": ["semua daerah di Nusantara membuat corak yang seragam dan sama persis", "hanya dibuat memakai mesin pabrik", "tidak memanfaatkan material lokal", "memiliki corak khas dari setiap daerah dan medium pembuatan yang unik"], "pairs": [], "answer": "memiliki corak khas dari setiap daerah dan medium pembuatan yang unik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_25", "type": "PG", "subject": "Prakarya 9", "text": "Seorang pemuda melihat kain tenun tradisional di daerahnya kurang diminati remaja karena hanya dijual berupa lembaran kain. Ia ingin melestarikan sekaligus meningkatkan daya jualnya. Mengacu pada contoh batik kontemporer Cantingan Nenek, langkah yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mengolah kain dengan motif baru yang terinspirasi kegiatan masyarakat menjadi produk fungsional, seperti tas, syal, atau tempat pensil", "menghentikan produksi tenun lalu beralih ke kain pabrik tanpa motif", "menjual lembaran kain dengan harga lebih murah dari modal", "menghapus semua motif khas daerah agar terlihat modern"], "pairs": [], "answer": "mengolah kain dengan motif baru yang terinspirasi kegiatan masyarakat menjadi produk fungsional, seperti tas, syal, atau tempat pensil", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_26", "type": "PG", "subject": "Prakarya 9", "text": "Proses mengumpulkan informasi dari berbagai sumber, lalu mengolahnya ke dalam kreasi bentuk yang menarik disebut membuat ....", "mediaType": "none", "mediaUrl": "", "options": ["tenun lurik", "jurnal visual", "pola jahit", "laporan keuangan"], "pairs": [], "answer": "jurnal visual", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_27", "type": "PG", "subject": "Prakarya 9", "text": "Ketika menggunakan pewarna remasol dalam pewarnaan kain batik dengan teknik shibori, setelah dicelupkan ke pewarna remasol kemudian dicelupkan ke larutan ....", "mediaType": "none", "mediaUrl": "", "options": ["air bersih", "waterglass", "garam", "napthol"], "pairs": [], "answer": "waterglass", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_28", "type": "PG", "subject": "Prakarya 9", "text": "Dina membuat jurnal visual tentang tenun lurik Bayat. Setelah mengumpulkan foto dan tulisan, langkah berikutnya yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menempel semua informasi sekaligus tanpa rancangan", "memberi hiasan sebanyak-banyaknya hingga informasi tertutup", "membuat sketsa mind mapping gambaran umum tampilan jurnal", "menulis kesimpulan tanpa memakai informasi yang dikumpulkan"], "pairs": [], "answer": "membuat sketsa mind mapping gambaran umum tampilan jurnal", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_29", "type": "PG", "subject": "Prakarya 9", "text": "Alat yang dipilih untuk membuat kerajinan tekstil harus disesuaikan dengan ....", "mediaType": "none", "mediaUrl": "", "options": ["warna favorit yang membuat kerajinan tekstil bahan alam", "harga alat yang paling mahal", "karakter bahan, jenis bahan, dan teknik yang digunakan", "jumlah alat yang tersedia di toko"], "pairs": [], "answer": "karakter bahan, jenis bahan, dan teknik yang digunakan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_30", "type": "PG", "subject": "Prakarya 9", "text": "Rani akan memotong kain katun halus untuk produk kerajinan tekstil. Persiapan alat yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["memakai pisau dapur agar cepat selesai", "memakai gunting kertas yang tumpul", "menyobek kain dengan tangan yang sebelumnya kain sudah diukur dengan penggaris", "menyiapkan gunting khusus kain agar potongan kain tidak rusak"], "pairs": [], "answer": "menyiapkan gunting khusus kain agar potongan kain tidak rusak", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_31", "type": "PG", "subject": "Prakarya 9", "text": "Kegiatan menghias permukaan kain katun atau sutra menggunakan teknik batik, ecoprint, dan shibori termasuk ....", "mediaType": "none", "mediaUrl": "", "options": ["pengolahan permukaan bahan (surface design)", "pengolahan bahan menjadi tali", "pengolahan bahan tekstil (structure design)", "Pembuatan kemasan kardus"], "pairs": [], "answer": "pengolahan permukaan bahan (surface design)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_32", "type": "PG", "subject": "Prakarya 9", "text": "Siswa ingin membuat hiasan dinding tapestri, tetapi sulit menemukan jarum khusus tapestri di daerahnya. Tindakan yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membatalkan seluruh kegiatan membuat produk kerajinan tersebut", "menunggu jarum khusus tersedia selama berbulan-bulan", "menggunakan teknik lain atau mencari alat alternatif yang sesuai", "memaksa memakai alat yang tidak sesuai bahan"], "pairs": [], "answer": "menggunakan teknik lain atau mencari alat alternatif yang sesuai", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_33", "type": "PG", "subject": "Prakarya 9", "text": "Busana dan aksesoris merupakan kerajinan tekstil yang berfungsi untuk memenuhi kebutuhan….", "mediaType": "none", "mediaUrl": "", "options": ["Individu", "keluarga", "masyarakat", "negara"], "pairs": [], "answer": "Individu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_34", "type": "PG", "subject": "Prakarya 9", "text": "Sebuah sekolah berada di dekat kebun-kebun. Pohon pisang tumbuh melimpah dan mudah didapat, sedangkan benang wol sulit ditemukan dan mahal. Peserta didik terampil menganyam. Keputusan yang paling tepat dalam memilih bahan dan produk adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membeli benang wol dari luar kota untuk hiasan tapestri meskipun mahal", "memakai serat pelepah pohon pisang untuk membuat topi karena mudah didapat, terjangkau, dan sesuai kemampuan serta potensi lokal", "membatalkan kegiatan karena benang wol tidak tersedia", "mendatangkan kain sutra impor agar hasilnya terlihat mewah"], "pairs": [], "answer": "memakai serat pelepah pohon pisang untuk membuat topi karena mudah didapat, terjangkau, dan sesuai kemampuan serta potensi lokal", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_35", "type": "PG", "subject": "Prakarya 9", "text": "Penerapan nilai ergonomis dalam desain produk kerajinan tekstil berarti produk tersebut ....", "mediaType": "none", "mediaUrl": "", "options": ["berwarna sangat mencolok", "nyaman digunakan", "dibuat dari bahan langka", "dijual dengan harga tinggi"], "pairs": [], "answer": "nyaman digunakan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_36", "type": "PG", "subject": "Prakarya 9", "text": "Alat dan bahan yang diperlukan untuk membuat sketsa produk kerajinan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["kertas gambar, pensil, dan penghapus", "canting, malam, dan wajan", "jarum sulam, bingkai sulam, dan kain strimin", "batu gilingan, daun, dan tawas"], "pairs": [], "answer": "kertas gambar, pensil, dan penghapus", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_37", "type": "PG", "subject": "Prakarya 9", "text": "Dewi membuat tas dari tali dengan bahan yang sangat mahal sehingga biaya modal membengkak jauh di atas harga jual yang wajar. Prinsip desain yang kurang diperhatikan Dewi adalah nilai ....", "mediaType": "none", "mediaUrl": "", "options": ["ergonomis", "ekonomis", "budaya", "historis"], "pairs": [], "answer": "ekonomis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_38", "type": "PG", "subject": "Prakarya 9", "text": "Batik yang proses pembentukan motifnya menggunakan cap dari tembaga disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["batik tulis", "batik cap", "batik jumputan", "batik lukis"], "pairs": [], "answer": "batik cap", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_39", "type": "PG", "subject": "Prakarya 9", "text": "Salah satu produk yang dapat dibuat dengan teknik rajut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["tas", "batik tulis", "kain cap", "kain ecoprint"], "pairs": [], "answer": "tas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_40", "type": "PG", "subject": "Prakarya 9", "text": "Agar produk tidak hanya bernilai estetika tetapi juga memuat nilai budaya, motif yang dirancang sebaiknya ....", "mediaType": "none", "mediaUrl": "", "options": ["menggali kearifan lokal dan budaya di sekitar tempat tinggal", "meniru seluruh motif daerah lain tanpa perubahan agar terlihat bagus", "dibuat acak tanpa makna", "memakai motif asing yang sedang populer saja"], "pairs": [], "answer": "menggali kearifan lokal dan budaya di sekitar tempat tinggal", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_41", "type": "PG", "subject": "Prakarya 9", "text": "Dika membuat sketsa tas makrame. Setelah dicoba, tali bahunya sempit dan keras sehingga melukai bahu, sedangkan biaya bahan melebihi harga jual yang wajar. Revisi desain yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mempertahankan desain dan menambah hiasan agar terlihat mahal", "memperlebar dan memperlembut tali bahu agar nyaman, serta memilih bahan yang lebih terjangkau agar modal sebanding dengan harga jual", "mengecilkan tali bahu agar bahan lebih hemat", "mengganti tali dengan bahan yang lebih keras agar kuat"], "pairs": [], "answer": "memperlebar dan memperlembut tali bahu agar nyaman, serta memilih bahan yang lebih terjangkau agar modal sebanding dengan harga jual", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_42", "type": "PG", "subject": "Prakarya 9", "text": "Perbedaan utama antara teknik batik dan sibori terletak pada ....", "mediaType": "none", "mediaUrl": "", "options": ["cara membentuk motif pada kain", "jenis kain yang digunakan", "ukuran kain", "fungsi kain"], "pairs": [], "answer": "cara membentuk motif pada kain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_43", "type": "PG", "subject": "Prakarya 9", "text": "Perhatikan gambar kerajinan logo sekolah dan nama berikut!<br>Keratinan logo sekolah dihasilkan dengan teknik menghias kain yang hampir sama<br>dengan sulam, namun menggunakan mesin jahit sebagai alat kreasinya. Teknik pembuatan kerajinan ini disebut…<br><img src=\"./assets/soal/soal-0047.jpg\" style=\"max-width:100%; border-radius:8px; margin-top:6px;\"><br><img src=\"./assets/soal/soal-0048.jpg\" style=\"max-width:100%; border-radius:8px; margin-top:6px;\">", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0049.jpg", "options": ["bordir", "rajut", "makrame", "tenun"], "pairs": [], "answer": "bordir", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_44", "type": "PG", "subject": "Prakarya 9", "text": "Kain strimin dipasang pada bingkai sulam saat menyulam hiasan dinding benang wol agar ....", "mediaType": "none", "mediaUrl": "", "options": ["kain menjadi tahan air", "warna benang berubah sendiri", "motif tercetak otomatis", "proses menyulam lebih mudah"], "pairs": [], "answer": "proses menyulam lebih mudah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_45", "type": "PG", "subject": "Prakarya 9", "text": "Seorang pengrajin membuat tas dari kain katun kemudian menghias permukaannya dengan motif daun menggunakan teknik ecoprint. Nilai yang ditambahkan melalui kegiatan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["nilai kerusakan", "nilai limbah", "nilai estetika", "nilai pengurangan fungsi"], "pairs": [], "answer": "nilai estetika", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_46", "type": "PG", "subject": "Prakarya 9", "text": "Sebuah kelompok usaha memproduksi kain ecoprint. Mereka menemukan bahwa penggunaan daun dari jenis yang berbeda menghasilkan motif dan warna yang berbeda pula. Untuk meningkatkan konsistensi kualitas, langkah yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menggunakan semua jenis daun secara acak pada setiap produksi", "menghilangkan tahap pengujian agar proses lebih cepat", "mencatat jenis daun, kondisi bahan, proses pemanasan, dan perlakuan penguncian warna", "mengganti bahan kain setiap kali produksi tanpa melakukan pencatatan"], "pairs": [], "answer": "mencatat jenis daun, kondisi bahan, proses pemanasan, dan perlakuan penguncian warna", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_47", "type": "PG", "subject": "Prakarya 9", "text": "Perhatikan gambar berikut!<br>Produk tersebut merupakan hasil kerajinan tekstil dengan teknik…", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0050.jpg", "options": ["makrame", "rajut", "renda", "sibori"], "pairs": [], "answer": "makrame", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_48", "type": "PG", "subject": "Prakarya 9", "text": "Pada pewarnaan kain dengan teknik shibori memakai pewarna remasol, waterglass (water glass/natrium silikat) digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["mengunci warna agar melekat kuat pada serat kain", "menghilangkan malam (lilin) dari kain", "mengencerkan zat warna agar lebih muda", "mengikat kain agar motif terbentuk"], "pairs": [], "answer": "mengunci warna agar melekat kuat pada serat kain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_49", "type": "PG", "subject": "Prakarya 9", "text": "Pada pembuatan taplak meja dari kain perca katun, setelah kain perca dicuci bersih dan digunting sesuai desain, langkah berikutnya adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membakar tepi kain perca", "merendam kain dalam larutan tawas selama seminggu kemudian dicuci dan dijemur", "menumbuk kain dengan batu gilingan", "menjahit tiap bagian kain hingga menjadi selembar kain, lalu menjahit seluruh tepinya"], "pairs": [], "answer": "menjahit tiap bagian kain hingga menjadi selembar kain, lalu menjahit seluruh tepinya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_09_50", "type": "PG", "subject": "Prakarya 9", "text": "Aldi membuat syal batik warna alam. Setelah direndam di rebusan secang, kain ia peras kuat lalu dijemur di bawah terik matahari, dan ia melewatkan perendaman larutan tawas. Hasilnya, warna syal pucat dan mudah pudar. Analisis penyebab yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["kain diperas dan dijemur langsung di bawah matahari, serta warna tidak dikunci dengan larutan tawas", "canting yang dipakai terlalu kecil", "motif yang digambar terlalu rumit", "ukuran kain terlalu kecil"], "pairs": [], "answer": "kain diperas dan dijemur langsung di bawah matahari, serta warna tidak dikunci dengan larutan tawas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_01", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Objek yang dideskripsikan dalam teks tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Gunung Bromo", "Danau Toba", "Pantai Losari", "Danau Tempe"], "pairs": [], "answer": "Danau Toba", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_02", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Bagaimana warna air Danau Toba berdasarkan teks?", "mediaType": "none", "mediaUrl": "", "options": ["Hitam kecokelatan", "Merah keemasan", "Biru kehijauan", "Putih keabu-abuan"], "pairs": [], "answer": "Biru kehijauan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_03", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Apa yang terdapat di tengah Danau Toba?", "mediaType": "none", "mediaUrl": "", "options": ["Pulau Samosir", "Gunung Merapi", "Hutan mangrove", "Air terjun"], "pairs": [], "answer": "Pulau Samosir", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_04", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Suasana di sekitar Danau Toba pada pagi hari adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Panas dan berdebu", "Sejuk dan menenangkan", "Ramai dan bising", "Gelap dan menyeramkan"], "pairs": [], "answer": "Sejuk dan menenangkan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_05", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Kalimat yang menunjukkan penggunaan indra penglihatan adalah ....<br>Teks 2 untuk soal nomor 6–10<br>Cara Membuat Teh Manis Hangat<br>Teh manis hangat merupakan minuman sederhana yang mudah dibuat di rumah. Untuk membuatnya, siapkan satu kantong teh, dua sendok gula, satu gelas air panas, dan sebuah sendok.<br>Langkah pertama, masukkan kantong teh ke dalam gelas. Kedua, tuangkan air panas ke dalam gelas tersebut. Setelah itu, diamkan selama beberapa menit hingga air berubah warna menjadi kecokelatan.<br>Selanjutnya, masukkan gula ke dalam gelas dan aduk hingga larut. Terakhir, angkat kantong teh dan teh manis hangat siap disajikan.", "mediaType": "none", "mediaUrl": "", "options": ["Udara di sekitar danau terasa sejuk.", "Kabut tipis menyelimuti permukaan air.", "Suara burung terdengar dari kejauhan.", "Aroma bunga tercium di sekitar danau."], "pairs": [], "answer": "Kabut tipis menyelimuti permukaan air.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_06", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Tujuan teks tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menggambarkan rasa teh", "Menjelaskan cara membuat teh manis hangat", "Menceritakan pengalaman minum teh", "Menjelaskan sejarah teh"], "pairs": [], "answer": "Menjelaskan cara membuat teh manis hangat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_07", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Bahan yang diperlukan untuk membuat teh manis adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kopi, susu, dan gula", "Teh, gula, dan air panas", "Cokelat, air dingin, dan garam", "Sirup, es batu, dan susu"], "pairs": [], "answer": "Teh, gula, dan air panas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_08", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Apa yang dilakukan setelah memasukkan kantong teh ke dalam gelas?", "mediaType": "none", "mediaUrl": "", "options": ["Memasukkan es batu", "Menuangkan air panas", "Menambahkan garam", "Mengangkat kantong teh"], "pairs": [], "answer": "Menuangkan air panas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_09", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Mengapa gula harus diaduk hingga larut?", "mediaType": "none", "mediaUrl": "", "options": ["Agar warna teh berubah menjadi putih", "Agar gula tercampur merata dengan teh", "Agar air menjadi dingin", "Agar teh tidak memiliki aroma"], "pairs": [], "answer": "Agar gula tercampur merata dengan teh", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_10", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Kata penghubung yang menunjukkan urutan langkah dalam teks tersebut adalah ....<br>Teks 3 untuk soal nomor 11–15<br>Ruang Kelasku<br>Ruang kelasku terletak di lantai dua gedung sekolah. Ruangan tersebut cukup luas dan memiliki jendela besar di bagian samping. Dindingnya berwarna putih dengan hiasan hasil karya siswa.<br>Di bagian depan terdapat papan tulis berwarna putih dan meja guru. Sementara itu, meja dan kursi siswa tersusun rapi dalam beberapa baris. Di sudut ruangan terdapat lemari yang digunakan untuk menyimpan buku dan perlengkapan belajar.<br>Ruang kelas kami selalu dijaga kebersihannya. Setiap pagi, siswa melaksanakan piket agar suasana belajar tetap nyaman.", "mediaType": "none", "mediaUrl": "", "options": ["Tetapi", "Karena", "Selanjutnya", "Walaupun"], "pairs": [], "answer": "Selanjutnya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_11", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Di manakah letak ruang kelas berdasarkan teks?", "mediaType": "none", "mediaUrl": "", "options": ["Di lantai satu", "Di lantai dua", "Di lantai tiga", "Di belakang gedung sekolah"], "pairs": [], "answer": "Di lantai dua", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_12", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Bagaimana warna dinding ruang kelas tersebut?", "mediaType": "none", "mediaUrl": "", "options": ["Biru", "Hijau", "Putih", "Kuning"], "pairs": [], "answer": "Putih", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_13", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Apa fungsi lemari di sudut ruangan?", "mediaType": "none", "mediaUrl": "", "options": ["Menyimpan sepatu siswa", "Menyimpan buku dan perlengkapan belajar", "Menyimpan makanan", "Menyimpan alat olahraga"], "pairs": [], "answer": "Menyimpan buku dan perlengkapan belajar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_14", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Mengapa siswa melaksanakan piket setiap pagi?", "mediaType": "none", "mediaUrl": "", "options": ["Agar kelas terlihat lebih ramai", "Agar suasana belajar tetap nyaman", "Agar siswa tidak mengikuti pelajaran", "Agar meja dan kursi dapat dipindahkan"], "pairs": [], "answer": "Agar suasana belajar tetap nyaman", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_15", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Kalimat yang menunjukkan gambaran kondisi ruang kelas adalah ....<br>Teks 4 untuk soal nomor 16–20<br>Cara Membuat Tempat Pensil dari Botol Bekas<br>Botol plastik bekas dapat dimanfaatkan menjadi tempat pensil yang menarik. Selain mengurangi sampah, kegiatan ini juga melatih kreativitas.<br>Alat dan bahan:<br>Botol plastik bekas<br>Gunting<br>Lem<br>Kertas warna<br>Pita hias<br>Langkah-langkah:<br>Bersihkan botol plastik bekas hingga tidak ada kotoran yang menempel.<br>Potong bagian atas botol menggunakan gunting dengan hati-hati.<br>Lapisi bagian luar botol menggunakan kertas warna.<br>Tempelkan pita hias agar tempat pensil terlihat lebih menarik.<br>Diamkan beberapa saat hingga lem mengering.<br>Tempat pensil dari botol bekas siap digunakan.", "mediaType": "none", "mediaUrl": "", "options": ["Setiap pagi siswa datang ke sekolah.", "Ruangan tersebut cukup luas dan memiliki jendela besar.", "Guru memberikan tugas kepada siswa.", "Siswa belajar Bahasa Indonesia."], "pairs": [], "answer": "Ruangan tersebut cukup luas dan memiliki jendela besar.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_16", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Bahan utama yang digunakan dalam kegiatan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kardus bekas", "Botol plastik bekas", "Kaleng makanan", "Kain perca"], "pairs": [], "answer": "Botol plastik bekas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_17", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Apa yang dilakukan sebelum memotong botol?", "mediaType": "none", "mediaUrl": "", "options": ["Membersihkan botol", "Menempelkan pita", "Mengeringkan lem", "Melapisi botol dengan kertas"], "pairs": [], "answer": "Membersihkan botol", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_18", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Mengapa botol harus dipotong dengan hati-hati?", "mediaType": "none", "mediaUrl": "", "options": ["Agar botol berubah warna", "Agar tidak melukai tangan", "Agar lem cepat mengering", "Agar kertas mudah dilepas"], "pairs": [], "answer": "Agar tidak melukai tangan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_19", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Apa manfaat kegiatan tersebut selain menghasilkan tempat pensil?", "mediaType": "none", "mediaUrl": "", "options": ["Menambah jumlah sampah", "Mengurangi sampah dan melatih kreativitas", "Menghabiskan bahan plastik baru", "Membuat lingkungan semakin kotor"], "pairs": [], "answer": "Mengurangi sampah dan melatih kreativitas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_20", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Langkah terakhir sebelum tempat pensil digunakan adalah ....<br>Teks 5 untuk soal nomor 21–25<br>Perpustakaan Daerah<br>Perpustakaan daerah merupakan tempat yang menyediakan berbagai jenis bahan bacaan untuk masyarakat. Bangunannya cukup besar dengan desain yang sederhana. Bagian depan gedung dihiasi tanaman bunga yang tersusun rapi.<br>Ketika memasuki perpustakaan, pengunjung akan melihat rak-rak buku yang tersusun berdasarkan jenisnya. Ada buku cerita, ensiklopedia, buku sejarah, dan buku pengetahuan umum. Ruang bacanya dilengkapi meja dan kursi yang nyaman.<br>Suasana perpustakaan sangat tenang. Pengunjung dapat membaca buku, mengerjakan tugas, atau mencari informasi yang dibutuhkan.", "mediaType": "none", "mediaUrl": "", "options": ["Memotong botol", "Membersihkan botol", "Menunggu lem mengering", "Mengambil kertas warna"], "pairs": [], "answer": "Menunggu lem mengering", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_21", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Apa yang disediakan oleh perpustakaan daerah?", "mediaType": "none", "mediaUrl": "", "options": ["Berbagai jenis bahan bacaan", "Berbagai jenis makanan", "Peralatan olahraga", "Pakaian dan sepatu"], "pairs": [], "answer": "Berbagai jenis bahan bacaan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_22", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Bagaimana kondisi rak buku di perpustakaan?", "mediaType": "none", "mediaUrl": "", "options": ["Berantakan", "Kosong", "Tersusun berdasarkan jenisnya", "Diletakkan di luar gedung"], "pairs": [], "answer": "Tersusun berdasarkan jenisnya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_23", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Kegiatan yang dapat dilakukan pengunjung di perpustakaan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bermain sepak bola", "Membaca buku dan mengerjakan tugas", "Memasak makanan", "Menjual pakaian"], "pairs": [], "answer": "Membaca buku dan mengerjakan tugas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_24", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Mengapa suasana perpustakaan dibuat tenang?", "mediaType": "none", "mediaUrl": "", "options": ["Agar pengunjung dapat membaca dengan nyaman", "Agar pengunjung tidak boleh berbicara selamanya", "Agar buku tidak terlihat", "Agar tidak ada orang yang datang"], "pairs": [], "answer": "Agar pengunjung dapat membaca dengan nyaman", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_25", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Simpulan yang tepat berdasarkan teks adalah ....<br>Teks 6 untuk soal nomor 26–30<br>Cara Mencuci Tangan yang Benar<br>Mencuci tangan merupakan salah satu cara menjaga kebersihan dan kesehatan tubuh. Tangan yang kotor dapat menjadi tempat menempelnya kuman penyebab penyakit.<br>Berikut langkah-langkah mencuci tangan yang benar:<br>Basahi kedua tangan menggunakan air bersih.<br>Tuangkan sabun secukupnya ke telapak tangan.<br>Gosok kedua telapak tangan hingga berbusa.<br>Bersihkan sela-sela jari dan bagian punggung tangan.<br>Bilas tangan menggunakan air mengalir.<br>Keringkan tangan dengan tisu atau handuk bersih.<br>Dengan mencuci tangan secara benar, kita dapat mengurangi risiko penyebaran kuman dan penyakit.", "mediaType": "none", "mediaUrl": "", "options": ["Perpustakaan merupakan tempat untuk berjualan.", "Perpustakaan menyediakan bahan bacaan dan tempat yang nyaman untuk belajar.", "Perpustakaan hanya menyediakan buku cerita.", "Perpustakaan merupakan tempat bermain."], "pairs": [], "answer": "Perpustakaan menyediakan bahan bacaan dan tempat yang nyaman untuk belajar.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_26", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Apa tujuan utama teks tersebut?", "mediaType": "none", "mediaUrl": "", "options": ["Menggambarkan bentuk tangan", "Menjelaskan cara mencuci tangan yang benar", "Menceritakan pengalaman mencuci tangan", "Menjelaskan sejarah sabun"], "pairs": [], "answer": "Menjelaskan cara mencuci tangan yang benar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_27", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Apa yang harus dilakukan setelah membasahi kedua tangan?", "mediaType": "none", "mediaUrl": "", "options": ["Mengeringkan tangan", "Menuangkan sabun", "Membilas tangan", "Menggunakan handuk"], "pairs": [], "answer": "Menuangkan sabun", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_28", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Bagian tangan yang harus dibersihkan selain telapak tangan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Rambut dan wajah", "Sela-sela jari dan punggung tangan", "Kaki dan lutut", "Bahu dan siku"], "pairs": [], "answer": "Sela-sela jari dan punggung tangan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_29", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Apa akibat jika seseorang tidak menjaga kebersihan tangannya?", "mediaType": "none", "mediaUrl": "", "options": ["Risiko penyebaran kuman dapat meningkat", "Tubuh menjadi lebih kuat", "Tangan selalu bersih", "Penyakit tidak akan menyerang"], "pairs": [], "answer": "Risiko penyebaran kuman dapat meningkat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_30", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Mengapa langkah-langkah dalam teks prosedur harus disusun secara berurutan?", "mediaType": "none", "mediaUrl": "", "options": ["Agar teks terlihat lebih panjang", "Agar pembaca dapat mengikuti petunjuk dengan benar", "Agar pembaca merasa bingung", "Agar tidak perlu menggunakan alat"], "pairs": [], "answer": "Agar pembaca dapat mengikuti petunjuk dengan benar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_31", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Teks deskripsi adalah teks yang bertujuan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menjelaskan langkah-langkah membuat sesuatu", "Menggambarkan suatu objek secara terperinci", "Menceritakan pengalaman pribadi", "Menyampaikan berita terbaru"], "pairs": [], "answer": "Menggambarkan suatu objek secara terperinci", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_32", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Salah satu ciri teks deskripsi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menggunakan gambaran yang melibatkan pancaindra", "Berisi langkah-langkah kerja", "Selalu menggunakan dialog", "Berisi konflik antartokoh"], "pairs": [], "answer": "Menggunakan gambaran yang melibatkan pancaindra", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_33", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Struktur teks deskripsi yang berisi pengenalan objek disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Identifikasi", "Komplikasi", "Resolusi", "Penutup"], "pairs": [], "answer": "Identifikasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_34", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Bagian teks deskripsi yang menjelaskan ciri-ciri objek secara terperinci disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Orientasi", "Deskripsi bagian", "Komplikasi", "Koda"], "pairs": [], "answer": "Deskripsi bagian", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_35", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Kalimat berikut yang termasuk kalimat deskripsi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Masukkan gula ke dalam gelas.", "Pantai itu memiliki pasir putih yang lembut dan air laut yang jernih.", "Pertama, siapkan alat dan bahan.", "Setelah itu, tekan tombol mulai."], "pairs": [], "answer": "Pantai itu memiliki pasir putih yang lembut dan air laut yang jernih.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_36", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Kata yang termasuk kata sifat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Berlari", "Menulis", "Indah", "Membaca"], "pairs": [], "answer": "Indah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_37", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Teks prosedur adalah teks yang berisi ....", "mediaType": "none", "mediaUrl": "", "options": ["Gambaran suatu objek", "Langkah-langkah untuk melakukan atau membuat sesuatu", "Cerita khayalan", "Pendapat tentang suatu masalah"], "pairs": [], "answer": "Langkah-langkah untuk melakukan atau membuat sesuatu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_38", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Tujuan utama teks prosedur adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghibur pembaca", "Memberikan petunjuk agar suatu kegiatan dapat dilakukan dengan benar", "Menggambarkan keindahan alam", "Menceritakan pengalaman penulis"], "pairs": [], "answer": "Memberikan petunjuk agar suatu kegiatan dapat dilakukan dengan benar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_39", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Struktur teks prosedur yang berisi benda atau perlengkapan yang diperlukan disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Tujuan", "Alat dan bahan", "Penutup", "Deskripsi bagian"], "pairs": [], "answer": "Alat dan bahan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_40", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Kalimat yang termasuk kalimat imperatif adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Ibu sedang memasak di dapur.", "Apakah kamu sudah makan?", "Masukkan tepung ke dalam wadah!", "Adik bermain di halaman."], "pairs": [], "answer": "Masukkan tepung ke dalam wadah!", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_41", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Kalimat imperatif adalah kalimat yang berisi ....", "mediaType": "none", "mediaUrl": "", "options": ["Perintah atau larangan", "Pertanyaan", "Pernyataan tentang keadaan", "Cerita pengalaman"], "pairs": [], "answer": "Perintah atau larangan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_42", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Kata berikut yang termasuk konjungsi temporal adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Karena", "Tetapi", "Kemudian", "Meskipun"], "pairs": [], "answer": "Kemudian", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_43", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Konjungsi temporal digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menunjukkan hubungan waktu atau urutan peristiwa", "Menunjukkan pertentangan", "Menunjukkan sebab", "Menunjukkan pilihan"], "pairs": [], "answer": "Menunjukkan hubungan waktu atau urutan peristiwa", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_44", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Berikut ini yang termasuk contoh kalimat larangan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Cucilah tangan sebelum makan!", "Jangan membuang sampah sembarangan!", "Masukkan air ke dalam botol!", "Aduk adonan hingga merata!"], "pairs": [], "answer": "Jangan membuang sampah sembarangan!", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_45", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Kalimat yang menggunakan konjungsi temporal adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bunga itu sangat indah.", "Ayah pergi ke kantor.", "Setelah air mendidih, masukkan mi ke dalam panci.", "Rumah itu berada di dekat sekolah."], "pairs": [], "answer": "Setelah air mendidih, masukkan mi ke dalam panci.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_46", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Berikut ini yang merupakan contoh teks prosedur adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Keindahan Pantai Tanjung Bira", "Cara Membuat Jus Mangga", "Gambaran Ruang Kelasku", "Pesona Gunung Bromo"], "pairs": [], "answer": "Cara Membuat Jus Mangga", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_47", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Perbedaan utama teks deskripsi dan teks prosedur adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Teks deskripsi menggambarkan objek, sedangkan teks prosedur menjelaskan langkah-langkah melakukan sesuatu.", "Teks deskripsi berisi perintah, sedangkan teks prosedur berisi khayalan.", "Teks deskripsi selalu menggunakan angka, sedangkan teks prosedur tidak.", "Keduanya memiliki tujuan yang sama."], "pairs": [], "answer": "Teks deskripsi menggambarkan objek, sedangkan teks prosedur menjelaskan langkah-langkah melakukan sesuatu.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_48", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Perhatikan kalimat berikut!<br>&quot;Aduk adonan hingga tercampur rata.&quot;<br>Kalimat tersebut termasuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Kalimat tanya", "Kalimat berita", "Kalimat imperatif", "Kalimat deskripsi"], "pairs": [], "answer": "Kalimat imperatif", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_49", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Dalam teks prosedur, penggunaan nomor pada setiap langkah bertujuan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Memperindah tampilan teks saja", "Memudahkan pembaca mengikuti urutan kegiatan", "Menambah jumlah paragraf", "Menggantikan judul teks"], "pairs": [], "answer": "Memudahkan pembaca mengikuti urutan kegiatan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_09_50", "type": "PG", "subject": "Bahasa Indonesia SMP 9", "text": "Jika seseorang ingin menggambarkan keindahan sebuah tempat secara terperinci, jenis teks yang tepat digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Teks prosedur", "Teks deskripsi", "Teks berita", "Teks persuasi"], "pairs": [], "answer": "Teks deskripsi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_01", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Hak warga negara adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Sesuatu yang harus dilakukan oleh warga negara", "Sesuatu yang diterima atau diperoleh warga negara dari negara", "Hukuman yang diberikan negara", "Larangan yang harus ditaati warga negara"], "pairs": [], "answer": "Sesuatu yang diterima atau diperoleh warga negara dari negara", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_02", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Kewajiban warga negara adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Sesuatu yang harus dilaksanakan oleh warga negara kepada negara", "Hadiah dari negara", "Sesuatu yang boleh dilakukan atau tidak", "Kebebasan tanpa batas"], "pairs": [], "answer": "Sesuatu yang harus dilaksanakan oleh warga negara kepada negara", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_03", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Hak Asasi Manusia (HAM) adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Hak yang hanya dimiliki oleh pejabat", "Hak dasar yang melekat pada diri manusia sejak lahir sebagai anugerah Tuhan", "Hak yang diberikan setelah dewasa", "Hak yang hanya berlaku di Indonesia"], "pairs": [], "answer": "Hak dasar yang melekat pada diri manusia sejak lahir sebagai anugerah Tuhan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_04", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Contoh HAM adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Hak untuk hidup dan hak untuk beribadah", "Hak untuk membolos sekolah", "Hak untuk mencuri", "Hak untuk menghina orang lain"], "pairs": [], "answer": "Hak untuk hidup dan hak untuk beribadah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_05", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "HAM bersifat universal, artinya...", "mediaType": "none", "mediaUrl": "", "options": ["Hanya berlaku untuk orang kaya", "Berlaku untuk semua manusia tanpa membedakan suku, agama, ras, dan golongan", "Hanya berlaku di kota besar", "Hanya berlaku untuk warga negara Indonesia"], "pairs": [], "answer": "Berlaku untuk semua manusia tanpa membedakan suku, agama, ras, dan golongan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_06", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "HAM tidak dapat dicabut oleh siapapun. Sifat ini disebut...", "mediaType": "none", "mediaUrl": "", "options": ["Hakiki", "Sementara", "Terbatas", "Bisa dibatalkan"], "pairs": [], "answer": "Hakiki", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_07", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Hak warga negara diatur dalam...", "mediaType": "none", "mediaUrl": "", "options": ["Tata tertib sekolah", "UUD NRI Tahun 1945", "Peraturan RT", "Sumpah Pemuda"], "pairs": [], "answer": "UUD NRI Tahun 1945", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_08", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Berikut ini yang termasuk hak warga negara adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Mendapatkan pendidikan", "Membayar pajak", "Membela negara", "Menaati hukum"], "pairs": [], "answer": "Mendapatkan pendidikan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_09", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Berikut ini yang termasuk kewajiban warga negara adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Mendapatkan pekerjaan yang layak", "Membayar pajak", "Mendapatkan perlindungan hukum", "Beribadah sesuai agama"], "pairs": [], "answer": "Membayar pajak", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_10", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Perbedaan utama HAM dan Hak Warga Negara terletak pada...", "mediaType": "none", "mediaUrl": "", "options": ["HAM melekat sejak lahir dan berlaku untuk semua manusia, hak warga negara berlaku karena status kewarganegaraan", "HAM hanya untuk orang Indonesia, hak warga negara untuk semua orang", "HAM bisa dicabut, hak warga negara tidak bisa dicabut", "Tidak ada perbedaan sama sekali"], "pairs": [], "answer": "HAM melekat sejak lahir dan berlaku untuk semua manusia, hak warga negara berlaku karena status kewarganegaraan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_11", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Hak untuk memilih dalam pemilu adalah contoh...", "mediaType": "none", "mediaUrl": "", "options": ["HAM", "Hak warga negara", "Kewajiban asasi", "Hak anak"], "pairs": [], "answer": "Hak warga negara", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_12", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Hak untuk hidup adalah contoh...", "mediaType": "none", "mediaUrl": "", "options": ["Hak warga negara saja", "HAM", "Kewajiban warga negara", "Hak istimewa"], "pairs": [], "answer": "HAM", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_13", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Seseorang yang bukan warga negara Indonesia tetap memiliki...", "mediaType": "none", "mediaUrl": "", "options": ["Hak warga negara Indonesia", "HAM", "Hak untuk memilih presiden Indonesia", "Hak untuk menjadi TNI"], "pairs": [], "answer": "HAM", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_14", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Kewajiban asasi adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Kewajiban dasar yang melekat pada manusia untuk menghormati HAM orang lain", "Kewajiban membayar pajak", "Kewajiban mengikuti upacara", "Kewajiban memakai seragam"], "pairs": [], "answer": "Kewajiban dasar yang melekat pada manusia untuk menghormati HAM orang lain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_15", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Contoh kewajiban asasi adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Tidak merampas hak hidup orang lain", "Membayar pajak tepat waktu", "Mengikuti pemilu", "Membela negara"], "pairs": [], "answer": "Tidak merampas hak hidup orang lain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_16", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Contoh kewajiban warga negara adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Menghormati hak orang lain untuk hidup", "Mengikuti pendidikan dasar", "Tidak membunuh orang lain", "Menghargai perbedaan"], "pairs": [], "answer": "Mengikuti pendidikan dasar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_17", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Kaitan antara hak dan kewajiban adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Hak dan kewajiban harus dilaksanakan secara seimbang", "Hak lebih penting daripada kewajiban", "Kewajiban tidak perlu dilaksanakan", "Hak boleh diambil tanpa melaksanakan kewajiban"], "pairs": [], "answer": "Hak dan kewajiban harus dilaksanakan secara seimbang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_18", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Seseorang yang hanya menuntut hak tetapi tidak melaksanakan kewajiban disebut...", "mediaType": "none", "mediaUrl": "", "options": ["Bertanggung jawab", "Egois dan tidak adil", "Bijaksana", "Disiplin"], "pairs": [], "answer": "Egois dan tidak adil", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_19", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Jika kita ingin mendapatkan hak untuk hidup aman, maka kewajiban kita adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Menjaga keamanan dan tidak mengganggu orang lain", "Membuat keributan", "Mengabaikan aturan", "Melanggar hukum"], "pairs": [], "answer": "Menjaga keamanan dan tidak mengganggu orang lain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_20", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Pentingnya melaksanakan hak dan kewajiban adalah agar...", "mediaType": "none", "mediaUrl": "", "options": ["Tercipta kehidupan yang tertib, adil, dan harmonis", "Semua orang bebas semaunya", "Negara menjadi kacau", "Orang kaya semakin kaya"], "pairs": [], "answer": "Tercipta kehidupan yang tertib, adil, dan harmonis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_21", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Hak untuk mendapatkan pendidikan terdapat dalam UUD NRI Tahun 1945 Pasal...", "mediaType": "none", "mediaUrl": "", "options": ["27 ayat 1", "31 ayat 1", "28A", "30 ayat 1"], "pairs": [], "answer": "31 ayat 1", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_22", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "HAM bersifat universal, artinya...", "mediaType": "none", "mediaUrl": "", "options": ["Hanya berlaku untuk orang kaya", "Berlaku untuk semua manusia tanpa membedakan suku, agama, ras, dan golongan", "Hanya berlaku di kota besar", "Hanya berlaku untuk warga negara Indonesia"], "pairs": [], "answer": "Hanya berlaku untuk orang kaya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_23", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Kewajiban membayar pajak diatur dalam UUD NRI Tahun 1945 Pasal...", "mediaType": "none", "mediaUrl": "", "options": ["23A", "27 ayat 1", "28E", "30 ayat 2"], "pairs": [], "answer": "23A", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_24", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Hak untuk memilih dalam pemilu adalah contoh...", "mediaType": "none", "mediaUrl": "", "options": ["HAM", "Hak warga negara", "Kewajiban asasi", "Hak anak"], "pairs": [], "answer": "HAM", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_25", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Berikut ini contoh pemenuhan hak di lingkungan keluarga adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Anak mendapatkan kasih sayang dan makanan yang cukup", "Anak disuruh bekerja terus", "Anak tidak boleh sekolah", "Anak tidak diberi makan"], "pairs": [], "answer": "Anak mendapatkan kasih sayang dan makanan yang cukup", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_26", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Berikut ini contoh pemenuhan hak di lingkungan sekolah adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Siswa mendapatkan pelajaran dan fasilitas belajar yang layak", "Siswa dipaksa bekerja", "Siswa tidak boleh bertanya", "Siswa dihukum tanpa alasan"], "pairs": [], "answer": "Siswa mendapatkan pelajaran dan fasilitas belajar yang layak", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_27", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Berikut ini contoh pemenuhan kewajiban di lingkungan sekolah adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Siswa menaati tata tertib dan mengerjakan tugas", "Siswa membolos", "Siswa merusak fasilitas sekolah", "Siswa mengejek guru"], "pairs": [], "answer": "Siswa menaati tata tertib dan mengerjakan tugas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_28", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Berikut ini contoh pemenuhan hak di lingkungan keluarga adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Anak mendapatkan kasih sayang dan makanan yang cukup", "Anak disuruh bekerja terus", "Anak tidak boleh sekolah", "Anak tidak diberi makan"], "pairs": [], "answer": "Anak mendapatkan kasih sayang dan makanan yang cukup", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_29", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Berikut ini contoh pemenuhan kewajiban di lingkungan keluarga adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Anak menghormati orang tua dan membantu pekerjaan rumah", "Anak melawan orang tua", "Anak tidak mau belajar", "Anak bermain HP terus"], "pairs": [], "answer": "Anak menghormati orang tua dan membantu pekerjaan rumah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_30", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Berikut ini contoh pemenuhan hak di lingkungan masyarakat adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Warga mendapatkan pelayanan kesehatan dan keamanan", "Warga tidak boleh berpendapat", "Warga dilarang beribadah", "Warga tidak mendapatkan air bersih"], "pairs": [], "answer": "Warga mendapatkan pelayanan kesehatan dan keamanan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_31", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Berikut ini contoh pemenuhan kewajiban di lingkungan masyarakat adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Warga ikut gotong royong dan menjaga kebersihan lingkungan", "Warga membuang sampah sembarangan", "Warga tidak ikut ronda", "Warga membuat keributan"], "pairs": [], "answer": "Warga ikut gotong royong dan menjaga kebersihan lingkungan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_32", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Permasalahan pemenuhan hak dan kewajiban di Indonesia misalnya...", "mediaType": "none", "mediaUrl": "", "options": ["Masih ada anak putus sekolah dan kasus bullying", "Semua anak sudah sekolah", "Tidak ada kemacetan", "Semua warga sudah membayar pajak"], "pairs": [], "answer": "Masih ada anak putus sekolah dan kasus bullying", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_33", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Contoh pelanggaran hak anak adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Anak dipaksa bekerja dan tidak boleh sekolah", "Anak diberi kesempatan bermain", "Anak diberi makanan bergizi", "Anak diajari membaca"], "pairs": [], "answer": "Anak dipaksa bekerja dan tidak boleh sekolah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_34", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Contoh pelanggaran kewajiban warga negara adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Tidak membayar pajak dan membuang sampah sembarangan", "Mengikuti pemilu", "Menjaga kebersihan lingkungan", "Membayar pajak tepat waktu"], "pairs": [], "answer": "Tidak membayar pajak dan membuang sampah sembarangan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_35", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Contoh pelanggaran HAM adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Penyiksaan dan pembunuhan", "Menolong orang sakit", "Menghormati pendapat orang lain", "Memberi bantuan kepada korban bencana"], "pairs": [], "answer": "Penyiksaan dan pembunuhan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_36", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Salah satu penyebab permasalahan pemenuhan hak dan kewajiban adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Kurangnya kesadaran warga negara akan hak dan kewajibannya", "Semua warga sudah sadar hukum", "Tidak ada kemiskinan", "Pemerintah sudah sempurna"], "pairs": [], "answer": "Kurangnya kesadaran warga negara akan hak dan kewajibannya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_37", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Sikap egois dan hanya mementingkan diri sendiri dapat menyebabkan...", "mediaType": "none", "mediaUrl": "", "options": ["Hak orang lain terlanggar", "Kehidupan menjadi rukun", "Semua hak terpenuhi", "Masyarakat menjadi damai"], "pairs": [], "answer": "Hak orang lain terlanggar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_38", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Rendahnya pendidikan dan kurangnya sosialisasi hukum dapat menyebabkan...", "mediaType": "none", "mediaUrl": "", "options": ["Masyarakat tidak tahu hak dan kewajibannya", "Masyarakat semakin taat hukum", "Tidak ada pelanggaran", "Semua hak terpenuhi"], "pairs": [], "answer": "Masyarakat tidak tahu hak dan kewajibannya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_39", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Kemiskinan dapat menjadi penyebab tidak terpenuhinya hak karena...", "mediaType": "none", "mediaUrl": "", "options": ["Orang miskin sulit mendapatkan pendidikan dan kesehatan yang layak", "Orang miskin tidak punya hak", "Orang miskin tidak perlu sekolah", "Kemiskinan tidak berpengaruh"], "pairs": [], "answer": "Orang miskin sulit mendapatkan pendidikan dan kesehatan yang layak", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_40", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Penyalahgunaan kekuasaan oleh aparat dapat menyebabkan...", "mediaType": "none", "mediaUrl": "", "options": ["Hak warga negara terlanggar", "Hak warga negara terpenuhi", "Masyarakat semakin percaya", "Hukum menjadi adil"], "pairs": [], "answer": "Hak warga negara terlanggar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_41", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Upaya untuk menghormati hak dan kewajiban di Indonesia adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Menumbuhkan sikap toleransi dan saling menghargai", "Mengejek perbedaan", "Melanggar aturan", "Bersikap egois"], "pairs": [], "answer": "Menumbuhkan sikap toleransi dan saling menghargai", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_42", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Upaya pemerintah dalam memenuhi hak warga negara adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Menyediakan pendidikan gratis dan layanan kesehatan", "Melarang warga berpendapat", "Menutup sekolah", "Menaikkan harga tanpa alasan"], "pairs": [], "answer": "Menyediakan pendidikan gratis dan layanan kesehatan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_43", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Sebagai pelajar, upaya menghormati hak orang lain adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Tidak membully teman dan menghargai pendapat teman", "Mengejek teman yang berbeda", "Mengganggu teman belajar", "Mengambil barang teman"], "pairs": [], "answer": "Tidak membully teman dan menghargai pendapat teman", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_44", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Jika kita melihat teman dibully, sikap yang tepat adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Melaporkan kepada guru dan membela korban dengan cara baik", "Ikut membully", "Merekam dan menyebarkan videonya", "Diam dan menertawakan"], "pairs": [], "answer": "Melaporkan kepada guru dan membela korban dengan cara baik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_45", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Jika kita ingin menyampaikan pendapat, cara yang sesuai dengan penghormatan hak adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Menyampaikan dengan sopan dan tidak menghina orang lain", "Berteriak dan memaki", "Memaksakan pendapat sendiri", "Menyebarkan hoaks"], "pairs": [], "answer": "Menyampaikan dengan sopan dan tidak menghina orang lain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_46", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Lembaga negara yang bertugas melindungi HAM di Indonesia adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Komnas HAM", "DPR", "BPK", "KPU"], "pairs": [], "answer": "Komnas HAM", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_47", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Jika ada pelanggaran HAM, warga negara dapat...", "mediaType": "none", "mediaUrl": "", "options": ["Melaporkan ke Komnas HAM atau aparat penegak hukum", "Membalas dengan kekerasan", "Diam saja", "Menyebarkan fitnah"], "pairs": [], "answer": "Melaporkan ke Komnas HAM atau aparat penegak hukum", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_48", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Contoh upaya menghormati hak di lingkungan masyarakat adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Menghargai tetangga yang berbeda agama dan tidak mengganggu ibadahnya", "Mengganggu ibadah tetangga", "Melarang tetangga beribadah", "Mengejek agama tetangga"], "pairs": [], "answer": "Menghargai tetangga yang berbeda agama dan tidak mengganggu ibadahnya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_49", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Keseimbangan hak dan kewajiban akan terwujud jika...", "mediaType": "none", "mediaUrl": "", "options": ["Setiap orang melaksanakan kewajibannya sebelum menuntut haknya", "Setiap orang hanya menuntut hak", "Setiap orang mengabaikan kewajiban", "Hak hanya untuk pejabat"], "pairs": [], "answer": "Setiap orang melaksanakan kewajibannya sebelum menuntut haknya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_09_50", "type": "PG", "subject": "Pendidikan Pancasila SMP 9", "text": "Tujuan utama menghormati hak dan kewajiban adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Tercipta keadilan, ketertiban, dan kesejahteraan bagi seluruh rakyat Indonesia", "Agar satu kelompok berkuasa", "Agar masyarakat takut", "Agar negara menjadi kacau"], "pairs": [], "answer": "Tercipta keadilan, ketertiban, dan kesejahteraan bagi seluruh rakyat Indonesia", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_09_01", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "What do you say when you meet your teacher in the morning?", "mediaType": "none", "mediaUrl": "", "options": ["Good night", "Good morning", "Goodbye", "See you"], "pairs": [], "answer": "Good morning", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_02", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Your teacher says, \"Open your book, please!\" What should you do?", "mediaType": "none", "mediaUrl": "", "options": ["Close your book", "Open your book", "Put your book away", "Leave the classroom"], "pairs": [], "answer": "Open your book", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_03", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "What do you say when you want to ask permission to go to the toilet?", "mediaType": "none", "mediaUrl": "", "options": ["May I go to the toilet?", "Can you help me?", "What is your name?", "Good afternoon"], "pairs": [], "answer": "May I go to the toilet?", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_04", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "\"Please be quiet!\" means ....", "mediaType": "none", "mediaUrl": "", "options": ["Tolong berdiri", "Tolong berlari", "Tolong diam", "Tolong membaca"], "pairs": [], "answer": "Tolong diam", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_05", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "What should you say when you do not understand the lesson?", "mediaType": "none", "mediaUrl": "", "options": ["I am hungry", "I don't understand", "I am finished", "I am happy"], "pairs": [], "answer": "I don't understand", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_06", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Your teacher says, \"Raise your hand!\" It means ....", "mediaType": "none", "mediaUrl": "", "options": ["Angkat tanganmu", "Turunkan tanganmu", "Cuci tanganmu", "Lipat tanganmu"], "pairs": [], "answer": "Angkat tanganmu", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_07", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "What do you say after someone helps you?", "mediaType": "none", "mediaUrl": "", "options": ["Sorry", "Goodbye", "Thank you", "Good night"], "pairs": [], "answer": "Thank you", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_08", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The synonym of \"Big\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["Small", "Large", "Short", "Thin"], "pairs": [], "answer": "Large", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_09", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The antonym of \"Hot\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["Warm", "Cold", "Big", "Tall"], "pairs": [], "answer": "Cold", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_10", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The synonym of \"Happy\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["Sad", "Angry", "Glad", "Tired"], "pairs": [], "answer": "Glad", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_11", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The antonym of \"Tall\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["High", "Long", "Short", "Big"], "pairs": [], "answer": "Short", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_12", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The synonym of \"Beautiful\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["Pretty", "Ugly", "Dirty", "Bad"], "pairs": [], "answer": "Pretty", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_13", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The antonym of \"Clean\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["Neat", "Dirty", "Fresh", "Good"], "pairs": [], "answer": "Dirty", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_14", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The synonym of \"Fast\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["Slow", "Quick", "Late", "Weak"], "pairs": [], "answer": "Quick", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_15", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who teaches students at school is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Doctor", "Farmer", "Teacher", "Driver"], "pairs": [], "answer": "Teacher", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_16", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who treats sick people is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Doctor", "Pilot", "Farmer", "Tailor"], "pairs": [], "answer": "Doctor", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_17", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who flies an airplane is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Chef", "Pilot", "Nurse", "Police officer"], "pairs": [], "answer": "Pilot", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_18", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who cooks food in a restaurant is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Teacher", "Farmer", "Chef", "Dentist"], "pairs": [], "answer": "Chef", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_19", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who grows rice and vegetables is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Farmer", "Singer", "Doctor", "Carpenter"], "pairs": [], "answer": "Farmer", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_20", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who catches criminals and keeps people safe is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Pilot", "Police officer", "Tailor", "Teacher"], "pairs": [], "answer": "Police officer", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_21", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Your friend does not understand the teacher's explanation. What should you suggest?", "mediaType": "none", "mediaUrl": "", "options": ["Please be quiet!", "Ask the teacher to explain again.", "Close your book!", "Go home!"], "pairs": [], "answer": "Ask the teacher to explain again.", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_22", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The teacher says, \"Work in pairs!\" What should the students do?", "mediaType": "none", "mediaUrl": "", "options": ["Work alone", "Work with one friend", "Work with the teacher only", "Go outside"], "pairs": [], "answer": "Work with one friend", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_23", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Which expression is used to ask someone to repeat a sentence?", "mediaType": "none", "mediaUrl": "", "options": ["Can you repeat that, please?", "May I go home?", "Thank you very much.", "See you tomorrow."], "pairs": [], "answer": "Can you repeat that, please?", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_24", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Your teacher asks you to clean the whiteboard. What should you say?", "mediaType": "none", "mediaUrl": "", "options": ["I don't know you.", "Certainly, Ma'am.", "Good night.", "I am sleeping."], "pairs": [], "answer": "Certainly, Ma'am.", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_25", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Which expression is suitable when you want to borrow a friend's ruler?", "mediaType": "none", "mediaUrl": "", "options": ["May I borrow your ruler?", "Close your ruler!", "I don't like your ruler.", "Where is your teacher?"], "pairs": [], "answer": "May I borrow your ruler?", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_26", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The teacher says, \"Submit your homework tomorrow!\" What does it mean?", "mediaType": "none", "mediaUrl": "", "options": ["Kerjakan PR sekarang", "Kumpulkan PR besok", "Baca buku besok", "Bawa tas besok"], "pairs": [], "answer": "Kumpulkan PR besok", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_27", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Your teacher asks, \"Do you understand the lesson?\" You understand it. What should you answer?", "mediaType": "none", "mediaUrl": "", "options": ["No, I don't.", "I am sorry.", "Yes, I do.", "I don't know."], "pairs": [], "answer": "Yes, I do.", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_28", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The synonym of \"Smart\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["Clever", "Lazy", "Weak", "Stupid"], "pairs": [], "answer": "Clever", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_29", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The antonym of \"Expensive\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["Costly", "Cheap", "Beautiful", "Valuable"], "pairs": [], "answer": "Cheap", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_30", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The synonym of \"Begin\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["Finish", "Stop", "Start", "Close"], "pairs": [], "answer": "Start", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_31", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The antonym of \"Difficult\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["Hard", "Easy", "Complicated", "Heavy"], "pairs": [], "answer": "Easy", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_32", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The synonym of \"Angry\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["Mad", "Happy", "Calm", "Friendly"], "pairs": [], "answer": "Mad", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_33", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "The antonym of \"Strong\" is ....", "mediaType": "none", "mediaUrl": "", "options": ["Powerful", "Brave", "Weak", "Healthy"], "pairs": [], "answer": "Weak", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_34", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Choose the word that has the same meaning as \"Quick\".", "mediaType": "none", "mediaUrl": "", "options": ["Slow", "Fast", "Late", "Careful"], "pairs": [], "answer": "Fast", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_35", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "My mother works in a hospital. She takes care of patients and helps doctors. She is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Farmer", "Nurse", "Pilot", "Tailor"], "pairs": [], "answer": "Nurse", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_36", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who repairs cars and motorcycles is called a ....", "mediaType": "none", "mediaUrl": "", "options": ["Singer", "Dentist", "Teacher", "Mechanic"], "pairs": [], "answer": "Mechanic", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261106_09_37", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who makes clothes and repairs them is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Chef", "Carpenter", "Tailor", "Driver"], "pairs": [], "answer": "Tailor", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_38", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "My father works on a ship and helps people travel across the sea. He is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Sailor", "Doctor", "Farmer", "Dentist"], "pairs": [], "answer": "Sailor", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_39", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who designs buildings and plans their construction is an ....", "mediaType": "none", "mediaUrl": "", "options": ["Architect", "Artist", "Farmer", "Cashier"], "pairs": [], "answer": "Architect", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_40", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who puts out fires and rescues people is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Policeman", "Firefighter", "Fisherman", "Carpenter"], "pairs": [], "answer": "Firefighter", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_41", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Your teacher is explaining a lesson, but you cannot hear clearly. What is the most polite expression?", "mediaType": "none", "mediaUrl": "", "options": ["Speak louder!", "I cannot hear you!", "Could you speak louder, please?", "Stop talking!"], "pairs": [], "answer": "Could you speak louder, please?", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_42", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Your friend says, \"I have finished my assignment.\" What is the opposite of \"finished\"?", "mediaType": "none", "mediaUrl": "", "options": ["Completed", "Done", "Started", "Ended"], "pairs": [], "answer": "Done", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_43", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Choose the synonym of the underlined word.<br>\"The examination was difficult for the students.\"", "mediaType": "none", "mediaUrl": "", "options": ["Easy", "Hard", "Simple", "Light"], "pairs": [], "answer": "Hard", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_44", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Choose the antonym of the underlined word.<br>\"My grandfather is very healthy.\"", "mediaType": "none", "mediaUrl": "", "options": ["Strong", "Fit", "Sick", "Active"], "pairs": [], "answer": "Sick", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_45", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who works in a laboratory and studies chemicals and scientific materials is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Scientist", "Farmer", "Carpenter", "Waiter"], "pairs": [], "answer": "Scientist", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_46", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Mr. Andi works in a bank. He helps customers save money and manages financial transactions. He is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Cashier", "Farmer", "Fisherman", "Tailor"], "pairs": [], "answer": "Cashier", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261106_09_47", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who represents clients and gives legal advice in court is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Dentist", "Lawyer", "Architect", "Mechanic"], "pairs": [], "answer": "Lawyer", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_48", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Choose the correct synonym of \"Brave\".", "mediaType": "none", "mediaUrl": "", "options": ["Afraid", "Cowardly", "Courageous", "Weak"], "pairs": [], "answer": "Courageous", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261106_09_49", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "Sinta wants to ask her teacher for permission to leave the classroom early. Which expression is the most polite?", "mediaType": "none", "mediaUrl": "", "options": ["I am going home now!", "May I leave the classroom early, please?", "You must let me go!", "I don't want to study!"], "pairs": [], "answer": "May I leave the classroom early, please?", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261106_09_50", "type": "PG", "subject": "Bahasa Inggris SMP 9", "text": "A person who studies weather conditions and predicts rain, storms, and temperature is a ....", "mediaType": "none", "mediaUrl": "", "options": ["Meteorologist", "Biologist", "Dentist", "Journalist"], "pairs": [], "answer": "Meteorologist", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_01", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pemain ingin mengoper bola kepada temannya yang berada pada jarak dekat dengan tingkat ketepatan tinggi. Bagian kaki yang paling tepat digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kaki bagian dalam", "Kaki bagian luar", "Ujung kaki", "Tumit"], "pairs": [], "answer": "Kaki bagian dalam", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_02", "type": "PG", "subject": "PJOK SMP 9", "text": "Ketika menerima operan mendatar dari teman, seorang pemain menggunakan telapak kaki untuk menghentikan bola. Tujuan utama gerakan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mempercepat laju bola", "Mengubah arah bola ke atas", "Menguasai bola agar mudah dimainkan kembali", "Mengoper bola secara langsung kepada lawan"], "pairs": [], "answer": "Menguasai bola agar mudah dimainkan kembali", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_03", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam permainan sepak bola, seorang pemain melakukan operan jarak jauh kepada rekannya. Teknik menendang yang paling tepat agar bola melambung adalah menggunakan ....", "mediaType": "none", "mediaUrl": "", "options": ["Kaki bagian dalam", "Punggung kaki", "Tumit kaki", "Telapak kaki"], "pairs": [], "answer": "Punggung kaki", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_04", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pemain menerima bola dengan kecepatan tinggi. Jika ia langsung menendang bola tanpa mengontrolnya, kemungkinan yang terjadi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bola lebih mudah diarahkan", "Bola bergerak semakin lambat", "Bola menjadi lebih mudah dikuasai", "Bola sulit dikendalikan dan berpotensi kehilangan penguasaan"], "pairs": [], "answer": "Bola sulit dikendalikan dan berpotensi kehilangan penguasaan", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_09_05", "type": "PG", "subject": "PJOK SMP 9", "text": "Perhatikan situasi berikut!<br>Pemain A mengoper bola kepada pemain B. Pemain B menghentikan bola menggunakan kaki bagian dalam, kemudian mengoper kembali kepada pemain C.<br>Kombinasi gerak yang dilakukan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menendang dan menyundul", "Menggiring dan melempar", "Mengumpan dan menghentikan bola", "Menyundul dan menendang"], "pairs": [], "answer": "Mengumpan dan menghentikan bola", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_06", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pemain menggiring bola melewati dua pemain lawan dengan menggunakan kaki bagian dalam dan luar secara bergantian. Tujuan utama variasi gerakan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Memperlambat permainan", "Mempertahankan penguasaan bola dan melewati lawan", "Menghindari kerja sama dengan teman", "Mengurangi ruang gerak sendiri"], "pairs": [], "answer": "Mempertahankan penguasaan bola dan melewati lawan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_07", "type": "PG", "subject": "PJOK SMP 9", "text": "Ketika menggiring bola, seorang pemain selalu melihat bola dan tidak memperhatikan posisi lawan maupun teman. Kelemahan utama dari tindakan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Pemain sulit melihat situasi permainan dan menentukan keputusan", "Bola akan bergerak lebih cepat", "Pemain lebih mudah mencetak gol", "Penguasaan bola menjadi lebih kuat"], "pairs": [], "answer": "Pemain sulit melihat situasi permainan dan menentukan keputusan", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_08", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam situasi serangan, bola melambung ke arah seorang pemain. Untuk mengarahkan bola kepada teman menggunakan kepala, bagian kepala yang tepat digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bagian belakang kepala", "Bagian atas kepala", "Bagian pelipis", "Bagian dahi"], "pairs": [], "answer": "Bagian dahi", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_09_09", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pemain akan melakukan lemparan ke dalam setelah bola keluar melewati garis samping lapangan. Ketentuan teknik lemparan yang benar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bola dilempar menggunakan satu tangan dari samping badan", "Bola dilempar dari belakang kepala dengan kedua tangan dan kedua kaki tetap menyentuh tanah", "Bola dilempar menggunakan kedua tangan dari depan dada", "Bola dilempar sambil melompat ke depan"], "pairs": [], "answer": "Bola dilempar dari belakang kepala dengan kedua tangan dan kedua kaki tetap menyentuh tanah", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_10", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam sebuah pertandingan, pemain penyerang mendapatkan bola di dekat gawang. Ia melihat penjaga gawang bergerak ke sisi kanan. Keputusan paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menendang bola ke arah penjaga gawang", "Menghentikan permainan", "Menendang bola ke ruang kosong di sisi kiri gawang", "Menggiring bola menjauhi gawang"], "pairs": [], "answer": "Menendang bola ke ruang kosong di sisi kiri gawang", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_11", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam permainan sepak bola yang dimodifikasi, jumlah pemain dikurangi menjadi lima orang setiap tim. Tujuan utama modifikasi tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Memberikan kesempatan lebih banyak kepada setiap pemain untuk menguasai bola", "Menghilangkan kebutuhan kerja sama tim", "Membuat permainan menjadi lebih sulit", "Mengurangi keterlibatan pemain dalam permainan"], "pairs": [], "answer": "Memberikan kesempatan lebih banyak kepada setiap pemain untuk menguasai bola", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_12", "type": "PG", "subject": "PJOK SMP 9", "text": "Sebuah tim sering kehilangan bola karena pemain terlalu lama menggiring bola sendiri. Strategi yang paling tepat untuk memperbaiki permainan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengurangi jumlah pemain bertahan", "Menggiring bola sepanjang lapangan", "Menendang bola ke luar lapangan", "Meningkatkan kerja sama melalui operan dan pergerakan tanpa bola"], "pairs": [], "answer": "Meningkatkan kerja sama melalui operan dan pergerakan tanpa bola", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_09_13", "type": "PG", "subject": "PJOK SMP 9", "text": "Saat menghadapi lawan yang memiliki pertahanan rapat, seorang pemain melakukan kombinasi menggiring bola, mengumpan, dan bergerak mencari ruang kosong. Strategi tersebut bertujuan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Memperlambat serangan", "Membuka ruang pertahanan lawan", "Menghindari penguasaan bola", "Memperbanyak pelanggaran"], "pairs": [], "answer": "Membuka ruang pertahanan lawan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_14", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pemain melakukan sundulan dengan mata tertutup karena takut terkena bola. Risiko utama dari tindakan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bola akan bergerak lebih jauh", "Sundulan menjadi lebih kuat", "Arah bola sulit dikendalikan dan berisiko menimbulkan cedera", "Pemain lebih mudah menguasai bola"], "pairs": [], "answer": "Arah bola sulit dikendalikan dan berisiko menimbulkan cedera", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_15", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam permainan sepak bola, seorang pemain bertahan berhasil merebut bola dari lawan. Agar tim dapat segera melakukan serangan balik, tindakan terbaik adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Segera mengoper bola kepada teman yang berada di posisi strategis", "Membawa bola kembali ke daerah pertahanan sendiri tanpa tujuan", "Menendang bola keluar lapangan", "Menunggu lawan mendekat"], "pairs": [], "answer": "Segera mengoper bola kepada teman yang berada di posisi strategis", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_16", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam permainan bola voli, passing bawah biasanya digunakan untuk menerima bola yang datang dengan posisi ....", "mediaType": "none", "mediaUrl": "", "options": ["Tinggi di atas kepala", "Rendah atau setinggi pinggang", "Tepat di belakang tubuh", "Jauh di luar lapangan"], "pairs": [], "answer": "Rendah atau setinggi pinggang", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_17", "type": "PG", "subject": "PJOK SMP 9", "text": "Ketika melakukan passing bawah, kedua lengan harus dirapatkan dan diluruskan. Tujuan utama posisi tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Memperluas bidang pantul bola agar lebih terarah", "Mempercepat gerakan kaki", "Mengurangi keseimbangan tubuh", "Membuat bola bergerak ke belakang"], "pairs": [], "answer": "Memperluas bidang pantul bola agar lebih terarah", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_18", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pemain menerima servis lawan yang datang cukup tinggi. Teknik yang paling tepat digunakan untuk mengarahkan bola kepada pengumpan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Smes", "Block", "Passing bawah", "Passing atas"], "pairs": [], "answer": "Passing atas", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_09_19", "type": "PG", "subject": "PJOK SMP 9", "text": "Kesalahan yang sering terjadi ketika melakukan passing bawah adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kedua lutut sedikit ditekuk", "Badan sedikit condong ke depan", "Kedua lengan tidak rapat ketika menerima bola", "Pandangan diarahkan ke bola"], "pairs": [], "answer": "Kedua lengan tidak rapat ketika menerima bola", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_20", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam permainan bola voli, passing atas dilakukan menggunakan ....", "mediaType": "none", "mediaUrl": "", "options": ["Kedua telapak tangan yang terbuka di atas depan dahi", "Kedua lengan bawah", "Satu tangan yang mengepal", "Ujung kaki"], "pairs": [], "answer": "Kedua telapak tangan yang terbuka di atas depan dahi", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_21", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pemain melakukan passing atas, tetapi bola sering berputar dan tidak terarah. Kemungkinan kesalahan teknik yang dilakukan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Posisi kaki terlalu terbuka", "Bola terkena telapak tangan secara berlebihan", "Pandangan mengikuti arah bola", "Lutut sedikit ditekuk"], "pairs": [], "answer": "Bola terkena telapak tangan secara berlebihan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_22", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pemain melakukan servis bawah dengan posisi badan menghadap net, salah satu kaki berada di depan, dan bola dipegang dengan satu tangan. Gerakan selanjutnya yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Melempar bola setinggi mungkin", "Memukul bola menggunakan siku", "Memukul bola menggunakan bagian bawah telapak tangan atau kepalan tangan", "Menendang bola ke arah net"], "pairs": [], "answer": "Memukul bola menggunakan bagian bawah telapak tangan atau kepalan tangan", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_23", "type": "PG", "subject": "PJOK SMP 9", "text": "Perbedaan utama servis bawah dan servis atas terletak pada ....", "mediaType": "none", "mediaUrl": "", "options": ["Jumlah pemain yang melakukan servis", "Tinggi net yang digunakan", "Posisi pemain ketika menerima bola", "Posisi bola dan teknik ayunan tangan saat memukul"], "pairs": [], "answer": "Posisi bola dan teknik ayunan tangan saat memukul", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_09_24", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pemain melakukan servis atas, tetapi bola selalu menyangkut di net. Hal yang perlu diperbaiki adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengarahkan pukulan ke atas dan ke depan dengan perkenaan bola yang tepat", "Mengurangi kekuatan ayunan tangan secara berlebihan", "Memukul bola menggunakan kaki", "Membelakangi net saat melakukan servis"], "pairs": [], "answer": "Mengarahkan pukulan ke atas dan ke depan dengan perkenaan bola yang tepat", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_25", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam permainan bola voli, smes dilakukan dengan tujuan ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghentikan permainan", "Mengembalikan bola secara perlahan", "Menyerang daerah lawan dengan pukulan keras dan terarah", "Mengoper bola kepada pemain belakang"], "pairs": [], "answer": "Menyerang daerah lawan dengan pukulan keras dan terarah", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_26", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pemain akan melakukan smes. Urutan gerakan yang benar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Melompat, awalan, mendarat, memukul", "Awalan, tolakan, melayang dan memukul bola, kemudian mendarat", "Mendarat, melompat, awalan, memukul", "Memukul, awalan, melompat, mendarat"], "pairs": [], "answer": "Awalan, tolakan, melayang dan memukul bola, kemudian mendarat", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_27", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam melakukan smes, seorang pemain sering gagal memukul bola karena waktu lompatan tidak sesuai dengan datangnya bola. Faktor utama yang perlu diperbaiki adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Posisi berdiri setelah melakukan smes", "Kekuatan otot kaki saja", "Posisi tangan saat menerima servis", "Koordinasi awalan, tolakan, dan waktu perkenaan bola"], "pairs": [], "answer": "Koordinasi awalan, tolakan, dan waktu perkenaan bola", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_09_28", "type": "PG", "subject": "PJOK SMP 9", "text": "Teknik block dalam permainan bola voli bertujuan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Membendung serangan smes dari pihak lawan", "Memulai permainan", "Mengoper bola kepada pengumpan", "Mengarahkan servis ke belakang lapangan"], "pairs": [], "answer": "Membendung serangan smes dari pihak lawan", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_29", "type": "PG", "subject": "PJOK SMP 9", "text": "Ketika melakukan block, kedua tangan diangkat melewati net dengan jari-jari terbuka. Hal tersebut bertujuan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Memperlambat gerakan pemain", "Memperluas bidang bendungan agar bola tidak mudah melewati tangan", "Mengurangi jangkauan lompatan", "Menghindari bola yang datang"], "pairs": [], "answer": "Memperluas bidang bendungan agar bola tidak mudah melewati tangan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_30", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam pertandingan bola voli, sebuah tim memiliki pemain yang mampu melakukan smes dengan baik, tetapi sering gagal mencetak poin karena umpan dari rekannya kurang tepat. Solusi terbaik adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengurangi jumlah pemain penyerang", "Menghentikan penggunaan teknik smes", "Meningkatkan koordinasi antara passing, set-up, dan smes", "Membiarkan pemain melakukan smes tanpa umpan"], "pairs": [], "answer": "Meningkatkan koordinasi antara passing, set-up, dan smes", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_31", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam permainan bola voli yang dimodifikasi, tinggi net diturunkan dan jumlah pemain dikurangi. Manfaat utama modifikasi tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mempermudah peserta didik mempelajari teknik dasar dan meningkatkan keterlibatan bermain", "Menghilangkan aturan permainan", "Membuat permainan hanya berfokus pada smes", "Mengurangi kesempatan melakukan passing"], "pairs": [], "answer": "Mempermudah peserta didik mempelajari teknik dasar dan meningkatkan keterlibatan bermain", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_32", "type": "PG", "subject": "PJOK SMP 9", "text": "Sebuah tim selalu gagal menerima servis lawan karena semua pemain berdiri terlalu berdekatan. Perbaikan strategi yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Semua pemain berpindah ke depan net", "Pemain hanya menunggu bola jatuh", "Mengurangi komunikasi antarpemain", "Mengatur formasi penerimaan servis dan membagi wilayah tanggung jawab"], "pairs": [], "answer": "Mengatur formasi penerimaan servis dan membagi wilayah tanggung jawab", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_09_33", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam pencak silat, sikap pasang merupakan sikap ....", "mediaType": "none", "mediaUrl": "", "options": ["Istirahat setelah melakukan pertandingan", "Siap menghadapi serangan dan melakukan pembelaan atau serangan", "Berdiri santai tanpa memperhatikan lawan", "Menghindari seluruh bentuk gerakan"], "pairs": [], "answer": "Siap menghadapi serangan dan melakukan pembelaan atau serangan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_34", "type": "PG", "subject": "PJOK SMP 9", "text": "Sikap kuda-kuda dalam pencak silat memiliki fungsi utama untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Mempercepat gerakan tangan", "Memperindah penampilan", "Menjaga keseimbangan dan memperkuat posisi tubuh", "Mengurangi kekuatan tubuh"], "pairs": [], "answer": "Menjaga keseimbangan dan memperkuat posisi tubuh", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_35", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pesilat melakukan kuda-kuda depan dengan salah satu kaki ditekuk di depan dan kaki lainnya lurus di belakang. Fungsi utama gerakan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menjaga keseimbangan dan mempersiapkan serangan ke depan", "Menghindari semua bentuk serangan", "Mengurangi kekuatan tendangan", "Memperlambat perpindahan posisi"], "pairs": [], "answer": "Menjaga keseimbangan dan mempersiapkan serangan ke depan", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_36", "type": "PG", "subject": "PJOK SMP 9", "text": "Pola langkah dalam pencak silat merupakan gerakan ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengayunkan tangan ke atas", "Melakukan pukulan secara berulang", "Menggerakkan kepala ke samping", "Mengatur perpindahan posisi kaki untuk mendukung serangan dan pembelaan"], "pairs": [], "answer": "Mengatur perpindahan posisi kaki untuk mendukung serangan dan pembelaan", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_09_37", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pesilat menggunakan pola langkah segitiga ketika menghadapi lawan. Tujuan penggunaan pola langkah tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mempertahankan posisi tanpa bergerak", "Mengatur sudut gerak untuk mencari posisi yang menguntungkan", "Mempersempit ruang gerak sendiri", "Menghindari penggunaan kuda-kuda"], "pairs": [], "answer": "Mengatur sudut gerak untuk mencari posisi yang menguntungkan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_38", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam pencak silat, pukulan lurus dilakukan dengan arah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menyamping ke arah samping tubuh", "Memutar ke belakang", "Lurus ke arah sasaran di depan", "Mengarah ke bawah tanpa sasaran"], "pairs": [], "answer": "Lurus ke arah sasaran di depan", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_39", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pesilat melakukan tendangan dengan menggunakan bagian punggung kaki dan mengayunkan kaki ke depan. Jenis tendangan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Tendangan lurus", "Tendangan belakang", "Tendangan T", "Tendangan sabit"], "pairs": [], "answer": "Tendangan lurus", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_40", "type": "PG", "subject": "PJOK SMP 9", "text": "Ketika lawan melakukan pukulan lurus ke arah dada, seorang pesilat menggerakkan tangannya untuk membelokkan serangan tersebut. Teknik pembelaan yang dilakukan disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Elakan", "Tangkisan", "Serangan", "Kuncian"], "pairs": [], "answer": "Tangkisan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_41", "type": "PG", "subject": "PJOK SMP 9", "text": "Perbedaan antara tangkisan dan elakan dalam pencak silat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Tangkisan dilakukan dengan kaki, sedangkan elakan dilakukan dengan tangan", "Tangkisan digunakan untuk menyerang, sedangkan elakan untuk menjatuhkan lawan", "Tangkisan dilakukan dengan menahan atau membelokkan serangan, sedangkan elakan dilakukan dengan menghindari serangan melalui perpindahan posisi tubuh", "Tangkisan dan elakan memiliki gerakan yang sama"], "pairs": [], "answer": "Tangkisan dilakukan dengan menahan atau membelokkan serangan, sedangkan elakan dilakukan dengan menghindari serangan melalui perpindahan posisi tubuh", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_42", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang pesilat menghadapi lawan yang memiliki tendangan cepat. Ia menggeser tubuh ke samping sehingga tendangan lawan tidak mengenai sasaran. Gerakan tersebut termasuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Pukulan", "Tangkapan", "Tangkisan", "Elakan"], "pairs": [], "answer": "Elakan", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_09_43", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam sebuah pertandingan pencak silat, seorang pesilat selalu melakukan serangan tanpa memperhatikan posisi kuda-kuda. Akibat yang paling mungkin terjadi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kehilangan keseimbangan dan mudah diserang lawan", "Serangan menjadi semakin kuat", "Gerakan menjadi lebih terarah", "Pertahanan menjadi lebih kokoh"], "pairs": [], "answer": "Kehilangan keseimbangan dan mudah diserang lawan", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_44", "type": "PG", "subject": "PJOK SMP 9", "text": "Perhatikan situasi berikut!<br>Seorang pesilat melakukan sikap pasang, kemudian melangkah ke samping untuk menghindari pukulan lawan, dilanjutkan dengan tendangan ke arah sasaran yang diperbolehkan.<br>Kombinasi teknik yang dilakukan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kuda-kuda, pukulan, dan tangkisan", "Sikap pasang, pola langkah, elakan, dan tendangan", "Sikap istirahat, pukulan, dan kuncian", "Pola langkah, tangkapan, dan sikap duduk"], "pairs": [], "answer": "Sikap pasang, pola langkah, elakan, dan tendangan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_45", "type": "PG", "subject": "PJOK SMP 9", "text": "Tujuan utama melakukan lompat jauh adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Melompat setinggi mungkin", "Berlari secepat mungkin tanpa melompat", "Mencapai jarak lompatan sejauh mungkin dengan teknik yang benar", "Melompat melewati rintangan setinggi mungkin"], "pairs": [], "answer": "Mencapai jarak lompatan sejauh mungkin dengan teknik yang benar", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_46", "type": "PG", "subject": "PJOK SMP 9", "text": "Dalam lompat jauh, gerakan awalan dilakukan dengan cara ....", "mediaType": "none", "mediaUrl": "", "options": ["Berjalan perlahan menuju papan tolakan", "Berlari dengan kecepatan yang meningkat dan terkontrol menuju papan tolakan", "Melompat terlebih dahulu sebelum berlari", "Berdiri diam di depan bak pasir"], "pairs": [], "answer": "Berlari dengan kecepatan yang meningkat dan terkontrol menuju papan tolakan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_09_47", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang peserta didik melakukan awalan dengan kecepatan tinggi, tetapi sering melewati papan tolakan sehingga lompatannya dinyatakan tidak sah. Solusi terbaik adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengatur panjang langkah dan mengontrol kecepatan saat mendekati papan tolakan", "Mengurangi seluruh kecepatan saat berlari", "Melakukan tolakan sebelum papan tolakan", "Melompat dari luar lintasan"], "pairs": [], "answer": "Mengatur panjang langkah dan mengontrol kecepatan saat mendekati papan tolakan", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_09_48", "type": "PG", "subject": "PJOK SMP 9", "text": "Pada tahap tolakan lompat jauh, kaki yang digunakan untuk menolak harus ....", "mediaType": "none", "mediaUrl": "", "options": ["Menginjak bagian luar bak pasir", "Ditekuk tanpa menyentuh papan tolakan", "Menggunakan kedua kaki secara bersamaan", "Menggunakan salah satu kaki terkuat pada papan tolakan"], "pairs": [], "answer": "Menggunakan salah satu kaki terkuat pada papan tolakan", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_09_49", "type": "PG", "subject": "PJOK SMP 9", "text": "Ketika berada di udara, seorang pelompat mengayunkan kedua tangan dan kaki untuk menjaga keseimbangan tubuh serta mempersiapkan pendaratan. Gerakan tersebut merupakan bagian dari tahap ....", "mediaType": "none", "mediaUrl": "", "options": ["Awalan", "Tolakan", "Melayang", "Pendaratan"], "pairs": [], "answer": "Melayang", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_09_50", "type": "PG", "subject": "PJOK SMP 9", "text": "Seorang peserta didik melakukan lompat jauh dengan awalan dan tolakan yang baik, tetapi saat mendarat tubuhnya jatuh ke belakang sehingga jarak lompatan menjadi lebih pendek. Perbaikan teknik yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mendarat dengan satu kaki terlebih dahulu", "Menjulurkan kedua kaki ke depan, kemudian membawa badan ke depan saat menyentuh pasir", "Mendarat dengan posisi badan tegak dan kaki lurus ke belakang", "Menahan kedua tangan di belakang tubuh saat mendarat"], "pairs": [], "answer": "Menjulurkan kedua kaki ke depan, kemudian membawa badan ke depan saat menyentuh pasir", "weight": 10, "explanation": "Kunci jawaban: B."}];

(function bootstrapV37Defaults() {
  try {
    const existingList = JSON.parse(localStorage.getItem('CBT_MAPEL_LIST_V1_SMP9') || 'null');
    if (!Array.isArray(existingList) || existingList.length < 10) {
      localStorage.setItem('CBT_MAPEL_LIST_V1_SMP9', JSON.stringify(DEFAULT_OFFICIAL_SUBJECTS));
    }
    const existingMeta = JSON.parse(localStorage.getItem('CBT_MAPEL_META_V1_SMP9') || 'null') || {};
    localStorage.setItem('CBT_MAPEL_META_V1_SMP9', JSON.stringify({ ...DEFAULT_OFFICIAL_SUBJECTS_META, ...existingMeta }));
  } catch (e) {}
})();


function loadSavedClassesMeta() {
  try {
    const rawStr = localStorage.getItem(CLASSES_META_KEY);
    if (rawStr !== null) {
      const raw = JSON.parse(rawStr);
      if (Array.isArray(raw)) return raw;
    }
  } catch (e) {}
  return [];
}

let DB_CACHE = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null') || {
  settings: {
    examTitle: 'ASAS CBT SRT 68 — SMP Kelas 9',
    subject: "IPA SMP 9",
    durationMinutes: 90,
    activeToken: 'SMP926',
    shuffleQuestions: true,
    shuffleOptions: true,
    showReviewAfterSubmit: true,
    maxViolations: 3,
    subjectsList: [...DEFAULT_OFFICIAL_SUBJECTS],
    subjectsMeta: { ...DEFAULT_OFFICIAL_SUBJECTS_META }
  },
  classesList: loadSavedClassesMeta(),
  users: [
    {
      id: 'USR_ADMIN_1',
      username: 'admin',
      password: '123',
      name: 'Administrator Utama',
      role: 'Admin',
      kelas: "Panitia SMP Kelas 9",
      idKelas: '-',
      sesi: '-',
      ruang: '-'
    },
    {"id": "USR_ADMIN_FAJAR", "username": "Fajar", "password": "123", "name": "Fajar Jamal, S.T., Gr.", "role": "Admin", "kelas": "Admin & Proktor SMP Kelas 9", "idKelas": "-", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 9"},
    ...DEFAULT_PROKTOR_USERS,
    ...DEFAULT_GURU_USERS,
    ...DEFAULT_WALI_USERS,
    ...DEFAULT_SISWA_USERS
  ],
  questions: [...DEFAULT_OFFICIAL_QUESTIONS],
  sessionsList: [{"id": "S_SMP9_20261130_01", "name": "Sesi 1", "examDate": "2026-11-30", "examDay": "Senin", "start": "07:30", "end": "09:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP9_20261130_02", "name": "Sesi 2", "examDate": "2026-11-30", "examDay": "Senin", "start": "09:30", "end": "11:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP9_20261201_03", "name": "Sesi 1", "examDate": "2026-12-01", "examDay": "Selasa", "start": "07:00", "end": "08:30", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP9_20261201_04", "name": "Sesi 2", "examDate": "2026-12-01", "examDay": "Selasa", "start": "08:30", "end": "10:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP9_20261201_05", "name": "Sesi 3", "examDate": "2026-12-01", "examDay": "Selasa", "start": "10:15", "end": "11:45", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP9_20261202_06", "name": "Sesi 1", "examDate": "2026-12-02", "examDay": "Rabu", "start": "07:30", "end": "09:30", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP9_20261202_07", "name": "Sesi 2", "examDate": "2026-12-02", "examDay": "Rabu", "start": "10:00", "end": "11:30", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP9_20261203_08", "name": "Sesi 1", "examDate": "2026-12-03", "examDay": "Kamis", "start": "07:30", "end": "09:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP9_20261203_09", "name": "Sesi 2", "examDate": "2026-12-03", "examDay": "Kamis", "start": "09:30", "end": "11:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP9_20261204_10", "name": "Sesi 1", "examDate": "2026-12-04", "examDay": "Jumat", "start": "07:30", "end": "09:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP9_20261204_11", "name": "Sesi 2", "examDate": "2026-12-04", "examDay": "Jumat", "start": "09:30", "end": "11:00", "kelasAkses": "ALL", "activeSubjects": []}],
  roomsList: [{"id": "R_9_1", "name": "Ruang Ujian SMP 9", "capacity": 30, "note": "Khusus SMP Kelas 9", "kelasAkses": "ALL"}],
  sessions: {"20261163": {"studentId": "20261163", "name": "AMANDA", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261164": {"studentId": "20261164", "name": "APRILIA", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261165": {"studentId": "20261165", "name": "ARSIH", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261166": {"studentId": "20261166", "name": "JUVIRA ATMEDIKA", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261167": {"studentId": "20261167", "name": "KADEK WINDAH", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261168": {"studentId": "20261168", "name": "MERLINDA", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261169": {"studentId": "20261169", "name": "MUH. AKRAM", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261170": {"studentId": "20261170", "name": "MUH. ALIF", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261171": {"studentId": "20261171", "name": "MUH. ARKAM", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261172": {"studentId": "20261172", "name": "MUH. RENDI", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261173": {"studentId": "20261173", "name": "MUH. SAPUTRA", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261174": {"studentId": "20261174", "name": "MUTMAINNAH", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261175": {"studentId": "20261175", "name": "NURUL", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261176": {"studentId": "20261176", "name": "RANDI", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261177": {"studentId": "20261177", "name": "RESKI", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261178": {"studentId": "20261178", "name": "RIKI", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261179": {"studentId": "20261179", "name": "SASKIA", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261180": {"studentId": "20261180", "name": "SASKIA AMANDA", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261181": {"studentId": "20261181", "name": "STEPANUS SABITA", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261182": {"studentId": "20261182", "name": "SULKIFLI MASAMBA", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261183": {"studentId": "20261183", "name": "YUSRY YANSYA", "kelas": "SMP Kelas 9", "idKelas": "KLS-SMP-KELAS-9", "ruang": "Ruang Ujian SMP 9", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}}
};

if (DB_CACHE && DB_CACHE.settings) {
  DB_CACHE.settings.maxViolations = 3;
}
if (!Array.isArray(DB_CACHE.classesList)) {
  DB_CACHE.classesList = loadSavedClassesMeta();
}
if (DB_CACHE && Array.isArray(DB_CACHE.users)) {
  if (!DB_CACHE.users.some(u => u.username === 'admin')) {
    DB_CACHE.users.unshift({
      id: 'USR_ADMIN_1',
      username: 'admin',
      password: '123',
      name: 'Administrator Utama',
      role: 'Admin',
      kelas: 'Panitia Ujian',
      idKelas: '-',
      sesi: '-',
      ruang: '-'
    });
  }
}

function generateCbtToken(len = 6) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let token = '';
  for (let i = 0; i < len; i++) token += chars[Math.floor(Math.random() * chars.length)];
  return token;
}

function sbHeaders(extra = {}) {
  return {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra
  };
}

// Pengunci operasi mutasi cloud agar polling 3 detik tidak menimpa data yang baru dihapus/diubah
let _pendingCloudOps = 0;
let _lastMutationAt = 0;
let _mutationVersion = 0;

function trackCloudOp(promise) {
  _pendingCloudOps++;
  _lastMutationAt = Date.now();
  return Promise.resolve(promise).finally(() => {
    _pendingCloudOps = Math.max(0, _pendingCloudOps - 1);
    _lastMutationAt = Date.now();
  });
}

// Ambil seluruh baris dari tabel Supabase secara bertahap (mengatasi limit bawaan 1000 baris PostgREST)
async function sbFetchAll(table, queryParams = 'select=*', pageSize = 1000) {
  const allRows = [];
  let from = 0;

  while (true) {
    const to = from + pageSize - 1;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${queryParams}`, {
      headers: sbHeaders({
        'Range-Unit': 'items',
        'Range': `${from}-${to}`
      })
    });

    if (!res.ok) {
      if (res.status === 416) break;
      throw new Error(`Gagal memuat ${table} (HTTP ${res.status})`);
    }

    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;

    allRows.push(...batch);
    if (batch.length < pageSize) break;
    from += pageSize;
  }

  return allRows;
}

// Sinkronisasi seluruh data dari Supabase PostgreSQL ke memori browser
async function syncFromMySQL(callback) {
  if (!IS_CONFIGURED) {
    console.warn('Supabase belum dikonfigurasi di shared-cbt.js. Berjalan dalam mode lokal sementara.');
    if (typeof callback === 'function') callback(DB_CACHE);
    return;
  }

  if (_cloudSaveTimer !== null || _pendingCloudOps > 0 || (Date.now() - _lastMutationAt) < 2000) return;
  const startMutationVersion = _mutationVersion;

  try {
    const [setRows, usrRows, queRows, sesRows] = await Promise.all([
      sbFetchAll('cbt_settings', 'id=eq.1&select=*'),
      sbFetchAll('cbt_users', 'select=*&order=created_at.asc,id.asc'),
      sbFetchAll('cbt_questions', 'select=*&order=created_at.asc,id.asc'),
      sbFetchAll('cbt_sessions', 'select=*&order=student_id.asc')
    ]);

    // Ambil cbt_classes jika tabel tersedia
    let classesList = loadSavedClassesMeta();
    try {
      const clsRows = await sbFetchAll('cbt_classes', 'select=*&order=created_at.asc,id_kelas.asc');
      if (Array.isArray(clsRows)) {
        classesList = clsRows.map(c => ({
          idKelas: c.id_kelas,
          namaKelas: c.nama_kelas,
          waliKelasUsername: c.wali_kelas_username || '-',
          waliKelasName: c.wali_kelas_name || '-',
          keterangan: c.keterangan || '-'
        }));
        try { localStorage.setItem(CLASSES_META_KEY, JSON.stringify(classesList)); } catch (e) {}
      }
    } catch (e) {}

    // Ambil cbt_exam_spaces (Sesi & Ruang Ujian)
    const savedMeta = JSON.parse(localStorage.getItem('CBT_SESI_RUANG_META_V1_SMP9') || 'null');
    let sessionsList = (savedMeta && Array.isArray(savedMeta.sessionsList))
      ? savedMeta.sessionsList.map(s => ({ ...s, kelasAkses: s.kelasAkses || 'ALL' }))
      : DB_CACHE.sessionsList;
    let roomsList = (savedMeta && Array.isArray(savedMeta.roomsList))
      ? savedMeta.roomsList.map(r => ({ ...r, kelasAkses: r.kelasAkses || 'ALL' }))
      : DB_CACHE.roomsList;

    try {
      const spcRows = await sbFetchAll('cbt_exam_spaces', 'select=*&order=created_at.asc,id.asc');
      if (Array.isArray(spcRows) && spcRows.length > 0) {
          const dbSessions = spcRows.filter(x => x.category === 'SESSION').map(x => {
            let parsedSubjects = Array.isArray(x.active_subjects) ? x.active_subjects : [];
            if (parsedSubjects.length === 0 && typeof x.note === 'string' && x.note.startsWith('MAPEL:')) {
              try { parsedSubjects = JSON.parse(x.note.slice(6)); } catch (e) {}
            }
            const localSess = (savedMeta?.sessionsList || []).find(ls => ls.id === x.id || ls.name === x.name);
            if (parsedSubjects.length === 0 && localSess && Array.isArray(localSess.activeSubjects)) {
              parsedSubjects = localSess.activeSubjects;
            }
            const eDate = x.exam_date || (localSess?.examDate || '');
            const eDay = x.exam_day || getIndonesianDayName(eDate) || (localSess?.examDay || '');
            return {
              id: x.id,
              name: x.name,
              examDate: eDate,
              examDay: eDay,
              start: x.start_time || '07:30',
              end: x.end_time || '09:30',
              kelasAkses: x.kelas_akses || 'ALL',
              activeSubjects: parsedSubjects
            };
          });
          const dbRooms = spcRows.filter(x => x.category === 'ROOM').map(x => ({
            id: x.id,
            name: x.name,
            capacity: Number(x.capacity || 36),
            note: x.note || '-',
            kelasAkses: x.kelas_akses || 'ALL'
          }));
          if (dbSessions.length > 0) sessionsList = dbSessions;
          if (dbRooms.length > 0) roomsList = dbRooms;
          try { localStorage.setItem('CBT_SESI_RUANG_META_V1_SMP9', JSON.stringify({ sessionsList, roomsList })); } catch (e) {}
      }
    } catch (e) {}

    const sRow = setRows[0] || {};
    if (!setRows || setRows.length === 0) {
      sbUpsert('cbt_settings', {
        id: 1,
        exam_title: DB_CACHE.settings.examTitle,
        subject: DB_CACHE.settings.subject,
        active_subjects: getGlobalActiveSubjects(DB_CACHE),
        subjects_meta: getSubjectsMetaMap(DB_CACHE),
        duration_minutes: DB_CACHE.settings.durationMinutes,
        active_token: DB_CACHE.settings.activeToken,
        shuffle_questions: DB_CACHE.settings.shuffleQuestions,
        shuffle_options: DB_CACHE.settings.shuffleOptions,
        show_review_after_submit: DB_CACHE.settings.showReviewAfterSubmit,
        max_violations: 3,
        subjects_list: getAllSubjectsList(DB_CACHE),
        updated_at: new Date().toISOString()
      });
    }
    const parsedDbSubjects = Array.isArray(sRow.subjects_list)
      ? sRow.subjects_list
      : (typeof sRow.subjects_list === 'string' ? (() => { try { return JSON.parse(sRow.subjects_list); } catch(e) { return []; } })() : []);
    const parsedDbActiveSubjects = Array.isArray(sRow.active_subjects)
      ? sRow.active_subjects
      : (typeof sRow.active_subjects === 'string' ? (() => { try { return JSON.parse(sRow.active_subjects); } catch(e) { return []; } })() : []);
    if (parsedDbActiveSubjects.length > 0) {
      DB_CACHE.settings.activeSubjects = parsedDbActiveSubjects;
      localStorage.setItem('CBT_ACTIVE_MAPELS_V1_SMP9', JSON.stringify(parsedDbActiveSubjects));
    }
    const parsedDbSubjectsMeta = (sRow.subjects_meta && typeof sRow.subjects_meta === 'object')
      ? sRow.subjects_meta
      : (typeof sRow.subjects_meta === 'string' ? (() => { try { return JSON.parse(sRow.subjects_meta); } catch(e) { return {}; } })() : {});
    if (parsedDbSubjectsMeta && Object.keys(parsedDbSubjectsMeta).length > 0) {
      DB_CACHE.settings.subjectsMeta = parsedDbSubjectsMeta;
      try { localStorage.setItem('CBT_MAPEL_META_V1_SMP9', JSON.stringify(parsedDbSubjectsMeta)); } catch (e) {}
    }
    const mergedMapelList = parsedDbSubjects.length > 0
      ? Array.from(new Set(parsedDbSubjects.filter(Boolean)))
      : Array.from(new Set([...DEFAULT_OFFICIAL_SUBJECTS, ...(sRow.subject ? [sRow.subject] : [])])).filter(Boolean);
    if (mergedMapelList.length > 0) {
      try { localStorage.setItem('CBT_MAPEL_LIST_V1_SMP9', JSON.stringify(mergedMapelList)); } catch (e) {}
    }

    const sessionsMap = {};
    (sesRows || []).forEach(r => {
      sessionsMap[r.student_id] = {
        studentId: r.student_id,
        name: r.name,
        kelas: r.kelas,
        idKelas: r.id_kelas || resolveIdKelasFromName(r.kelas, classesList),
        ruang: r.ruang,
        status: r.status,
        progress: Number(r.progress || 0),
        violations: Number(r.violations || 0),
        violationLogs: r.violation_logs || [],
        extraMinutes: Number(r.extra_minutes || 0),
        broadcastMsg: r.broadcast_msg || '',
        unblockToken: r.unblock_token || (DB_CACHE.sessions[r.student_id]?.unblockToken || ''),
        answers: r.answers || {},
        essayScores: r.essay_scores || {},
        autoScore: Number(r.auto_score || 0),
        essayScore: Number(r.essay_score || 0),
        finalScore: Number(r.final_score || 0),
        submittedAt: r.submitted_at || null,
        subjectResults: r.subject_results || {}
      };
    });

    // Jika terjadi perubahan/penghapusan lokal saat fetch cloud berlangsung, batalkan penimpaan agar data yang dihapus tidak muncul lagi
    if (_mutationVersion !== startMutationVersion || _cloudSaveTimer !== null || _pendingCloudOps > 0) {
      return;
    }

    DB_CACHE = {
      settings: {
        examTitle: sRow.exam_title || DB_CACHE.settings.examTitle,
        subject: sRow.subject || DB_CACHE.settings.subject,
        activeSubjects: parsedDbActiveSubjects.length > 0
          ? parsedDbActiveSubjects
          : getGlobalActiveSubjects(DB_CACHE),
        subjectsMeta: (parsedDbSubjectsMeta && Object.keys(parsedDbSubjectsMeta).length > 0)
          ? parsedDbSubjectsMeta
          : getSubjectsMetaMap(DB_CACHE),
        durationMinutes: Number(sRow.duration_minutes || 45),
        activeToken: sRow.active_token || 'CBT2026',
        shuffleQuestions: sRow.shuffle_questions !== false,
        shuffleOptions: sRow.shuffle_options !== false,
        showReviewAfterSubmit: sRow.show_review_after_submit !== false,
        maxViolations: 3,
        subjectsList: mergedMapelList.length > 0 ? mergedMapelList : getAllSubjectsList(DB_CACHE)
      },
      classesList,
      users: (() => {
        const mappedCloudUsers = (usrRows || []).map(u => {
          const localUser = (DB_CACHE.users || []).find(x => x.id === u.id || x.username === u.username);
          const savedPhotos = getSavedUserPhotosMap();
          const resolvedPhoto = u.photo_url || savedPhotos[u.username] || (localUser && localUser.photoUrl) || '';
          return {
            id: u.id, username: u.username, password: u.password,
            name: u.name, role: u.role, kelas: u.kelas,
            idKelas: u.role === 'Guru'
              ? (u.id_kelas || '-')
              : (u.id_kelas || resolveIdKelasFromName(u.kelas, classesList)),
            sesi: u.sesi, ruang: u.ruang,
            photoUrl: resolvedPhoto
          };
        });
        if (!mappedCloudUsers.some(x => x.username === 'admin')) {
          mappedCloudUsers.unshift({
            id: 'USR_ADMIN_1', username: 'admin', password: '123',
            name: 'Administrator Utama', role: 'Admin', kelas: 'Panitia Ujian',
            idKelas: '-', sesi: '-', ruang: '-'
          });
        }
        return mappedCloudUsers;
      })(),
      questions: Array.isArray(queRows)
        ? queRows.map(q => ({
            id: q.id, type: q.type, subject: q.subject, text: q.text,
            mediaType: q.media_type || 'none', mediaUrl: q.media_url || '',
            options: q.options || [], pairs: q.pairs || [],
            answer: q.answer, weight: Number(q.weight || 10), explanation: q.explanation || ''
          }))
        : [],
      sessionsList,
      roomsList,
      sessions: sessionsMap
    };

    DB_LAST_SYNCED_SNAPSHOT = JSON.parse(JSON.stringify(DB_CACHE));
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(DB_CACHE)); } catch (e) {}
    if (typeof callback === 'function') callback(DB_CACHE);

    // Mode bersih tanpa auto-seed dummy (V2.5)
  } catch (err) {
    console.warn('Sinkronisasi Supabase tertunda:', err);
  }
}

// Sinkronisasi ringan khusus 1 sesi siswa (hemat bandwidth untuk 100+ peserta)
async function syncSessionOnly(studentId, callback) {
  if (!IS_CONFIGURED || !studentId) {
    if (typeof callback === 'function') callback(DB_CACHE.sessions[studentId] || null);
    return;
  }
  if (_cloudSaveTimer !== null) return;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/cbt_sessions?student_id=eq.${encodeURIComponent(studentId)}&select=*`, { headers: sbHeaders() });
    if (!res.ok) return;
    const rows = await res.json();
    if (Array.isArray(rows) && rows.length > 0) {
      const r = rows[0];
      const existing = DB_CACHE.sessions[studentId] || {};
      const merged = {
        ...existing,
        studentId: r.student_id,
        name: r.name,
        kelas: r.kelas,
        idKelas: r.id_kelas || existing.idKelas || '-',
        ruang: r.ruang,
        status: r.status,
        extraMinutes: Number(r.extra_minutes || 0),
        broadcastMsg: r.broadcast_msg || '',
        unblockToken: r.unblock_token || (DB_CACHE.sessions[r.student_id]?.unblockToken || ''),
        violations: Math.max(Number(r.violations || 0), Number(existing.violations || 0))
      };
      DB_CACHE.sessions[studentId] = merged;
      DB_LAST_SYNCED_SNAPSHOT.sessions = DB_LAST_SYNCED_SNAPSHOT.sessions || {};
      DB_LAST_SYNCED_SNAPSHOT.sessions[studentId] = JSON.parse(JSON.stringify(merged));
      localStorage.setItem(CACHE_KEY, JSON.stringify(DB_CACHE));
      if (typeof callback === 'function') callback(merged);
    }
  } catch (err) {
    console.warn('Polling sesi siswa tertunda:', err);
  }
}

// Sinkronisasi ringan seluruh sesi ujian + token untuk layar Proktor
async function syncSessionsForProctor(callback) {
  if (!IS_CONFIGURED) {
    if (typeof callback === 'function') callback(DB_CACHE);
    return;
  }
  if (_cloudSaveTimer !== null || _pendingCloudOps > 0 || (Date.now() - _lastMutationAt) < 2000) return;
  const startMutationVersion = _mutationVersion;
  try {
    const [setRows, sesRows] = await Promise.all([
      sbFetchAll('cbt_settings', 'id=eq.1&select=active_token,duration_minutes,max_violations'),
      sbFetchAll('cbt_sessions', 'select=*&order=student_id.asc')
    ]);
    if (_mutationVersion !== startMutationVersion || _cloudSaveTimer !== null || _pendingCloudOps > 0) return;
    if (setRows && setRows[0]) {
      DB_CACHE.settings.activeToken = setRows[0].active_token || DB_CACHE.settings.activeToken;
      DB_CACHE.settings.durationMinutes = Number(setRows[0].duration_minutes || DB_CACHE.settings.durationMinutes);
      DB_CACHE.settings.maxViolations = Number(setRows[0].max_violations || DB_CACHE.settings.maxViolations);
    }
    const classesList = getClassesList(DB_CACHE);
    const sessionsMap = {};
    (sesRows || []).forEach(r => {
      sessionsMap[r.student_id] = {
        studentId: r.student_id,
        name: r.name,
        kelas: r.kelas,
        idKelas: r.id_kelas || resolveIdKelasFromName(r.kelas, classesList),
        ruang: r.ruang,
        status: r.status,
        progress: Number(r.progress || 0),
        violations: Number(r.violations || 0),
        violationLogs: r.violation_logs || [],
        extraMinutes: Number(r.extra_minutes || 0),
        broadcastMsg: r.broadcast_msg || '',
        unblockToken: r.unblock_token || (DB_CACHE.sessions[r.student_id]?.unblockToken || ''),
        answers: r.answers || {},
        essayScores: r.essay_scores || {},
        autoScore: Number(r.auto_score || 0),
        essayScore: Number(r.essay_score || 0),
        finalScore: Number(r.final_score || 0),
        submittedAt: r.submitted_at || null,
        subjectResults: r.subject_results || {}
      };
    });
    DB_CACHE.sessions = sessionsMap;
    DB_LAST_SYNCED_SNAPSHOT = JSON.parse(JSON.stringify(DB_CACHE));
    localStorage.setItem(CACHE_KEY, JSON.stringify(DB_CACHE));
    if (typeof callback === 'function') callback(DB_CACHE);
  } catch (err) {
    console.warn('Polling proktor tertunda:', err);
  }
}

let DB_LAST_SYNCED_SNAPSHOT = JSON.parse(JSON.stringify(DB_CACHE));
let _cloudSaveTimer = null;

function getDB() {
  return DB_CACHE;
}

function getSavedUserPhotosMap() {
  try {
    return JSON.parse(localStorage.getItem('CBT_USER_PHOTOS_V1') || '{}');
  } catch (e) {
    return {};
  }
}

function setSavedUserPhoto(username, photoUrl) {
  if (!username) return;
  const map = getSavedUserPhotosMap();
  if (photoUrl) {
    map[username] = photoUrl;
  } else {
    delete map[username];
  }
  localStorage.setItem('CBT_USER_PHOTOS_V1', JSON.stringify(map));
}

async function sbUpsert(table, payload, keepalive = false) {
  if (!IS_CONFIGURED) return;
  return trackCloudOp((async () => {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify(payload),
      keepalive
    });
    if (!res.ok && table === 'cbt_users' && payload && Object.prototype.hasOwnProperty.call(payload, 'photo_url')) {
      const fallbackPayload = { ...payload };
      delete fallbackPayload.photo_url;
      await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(fallbackPayload),
        keepalive
      });
    }
    if (!res.ok && table === 'cbt_sessions' && payload && Object.prototype.hasOwnProperty.call(payload, 'unblock_token')) {
      const fallbackSess = { ...payload };
      delete fallbackSess.unblock_token;
      await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(fallbackSess),
        keepalive
      });
    }
    if (!res.ok && table === 'cbt_settings' && payload && (Object.prototype.hasOwnProperty.call(payload, 'active_subjects') || Object.prototype.hasOwnProperty.call(payload, 'subjects_meta'))) {
      const fallbackNoExtra = { ...payload };
      delete fallbackNoExtra.active_subjects;
      delete fallbackNoExtra.subjects_meta;
      const res2 = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(fallbackNoExtra),
        keepalive
      });
      if (!res2.ok && Object.prototype.hasOwnProperty.call(fallbackNoExtra, 'subjects_list')) {
        const fallbackMinimal = { ...fallbackNoExtra };
        delete fallbackMinimal.subjects_list;
        await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
          method: 'POST',
          headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
          body: JSON.stringify(fallbackMinimal),
          keepalive
        });
      }
      return;
    }
    if (!res.ok && table === 'cbt_settings' && payload && Object.prototype.hasOwnProperty.call(payload, 'subjects_list')) {
      const fallbackSettings = { ...payload };
      delete fallbackSettings.subjects_list;
      await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(fallbackSettings),
        keepalive
      });
    }
  } catch (e) {
    console.error(`Gagal menyimpan ke Supabase (${table}):`, e);
  }
  })());
}

async function sbDelete(table, filterQuery) {
  if (!IS_CONFIGURED) return;
  return trackCloudOp((async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${filterQuery}`, {
        method: 'DELETE',
        headers: sbHeaders({ 'Prefer': 'return=minimal' })
      });
      if (!res.ok) {
        console.error(`Supabase menolak DELETE pada ${table} (${filterQuery}): HTTP ${res.status}`);
      }
    } catch (e) {
      console.error(`Gagal menghapus dari Supabase (${table}):`, e);
    }
  })());
}

function flushCloudSave(keepalive = false) {
  if (_cloudSaveTimer !== null) {
    clearTimeout(_cloudSaveTimer);
    _cloudSaveTimer = null;
  }
  if (!IS_CONFIGURED) return;

  const db = DB_CACHE;
  const prev = DB_LAST_SYNCED_SNAPSHOT || {};

  // 1. Settings (termasuk subjects_list)
  const currentSubjectsList = Array.isArray(db.settings.subjectsList) ? db.settings.subjectsList : getAllSubjectsList(db);
  if (JSON.stringify(prev.settings) !== JSON.stringify(db.settings) || JSON.stringify(prev.settings?.subjectsList) !== JSON.stringify(currentSubjectsList)) {
    sbUpsert('cbt_settings', {
      id: 1,
      exam_title: db.settings.examTitle,
      subject: db.settings.subject,
      duration_minutes: db.settings.durationMinutes,
      active_token: db.settings.activeToken,
      shuffle_questions: db.settings.shuffleQuestions,
      shuffle_options: db.settings.shuffleOptions,
      show_review_after_submit: db.settings.showReviewAfterSubmit,
      max_violations: db.settings.maxViolations,
      subjects_list: currentSubjectsList,
      active_subjects: getGlobalActiveSubjects(db),
      subjects_meta: getSubjectsMetaMap(db),
      updated_at: new Date().toISOString()
    }, keepalive);
  }

  // 2. Users
  const prevUserIds = new Set((prev.users || []).map(u => u.id));
  const currUserIds = new Set((db.users || []).map(u => u.id));
  (db.users || []).forEach(u => {
    const oldU = (prev.users || []).find(x => x.id === u.id);
    if (!oldU || JSON.stringify(oldU) !== JSON.stringify(u)) {
      sbUpsert('cbt_users', {
        id: u.id,
        username: u.username,
        password: u.password,
        name: u.name,
        role: u.role,
        kelas: u.kelas || '-',
        id_kelas: u.idKelas || '-',
        sesi: u.sesi || '-',
        ruang: u.ruang || '-',
        photo_url: u.photoUrl || ''
      }, keepalive);
    }
  });
  prevUserIds.forEach(id => {
    if (!currUserIds.has(id)) sbDelete('cbt_users', `id=eq.${encodeURIComponent(id)}`);
  });

  // 3. Questions
  const prevQIds = new Set((prev.questions || []).map(q => q.id));
  const currQIds = new Set((db.questions || []).map(q => q.id));
  (db.questions || []).forEach(q => {
    const oldQ = (prev.questions || []).find(x => x.id === q.id);
    if (!oldQ || JSON.stringify(oldQ) !== JSON.stringify(q)) {
      sbUpsert('cbt_questions', {
        id: q.id,
        type: q.type,
        subject: q.subject || db.settings.subject,
        text: q.text,
        media_type: q.mediaType || 'none',
        media_url: q.mediaUrl || '',
        options: q.options || [],
        pairs: q.pairs || [],
        answer: q.answer,
        weight: q.weight || 10,
        explanation: q.explanation || ''
      }, keepalive);
    }
  });
  prevQIds.forEach(id => {
    if (!currQIds.has(id)) sbDelete('cbt_questions', `id=eq.${encodeURIComponent(id)}`);
  });

  // 4. Sessions (hanya baris siswa yang berubah dibanding snapshot terakhir)
  Object.keys(db.sessions || {}).forEach(sid => {
    const oldS = (prev.sessions || {})[sid];
    const newS = db.sessions[sid];
    if (!oldS || JSON.stringify(oldS) !== JSON.stringify(newS)) {
      sbUpsert('cbt_sessions', {
        student_id: newS.studentId,
        name: newS.name,
        kelas: newS.kelas || '-',
        id_kelas: newS.idKelas || '-',
        ruang: newS.ruang || '-',
        status: newS.status || 'Siap Ujian',
        progress: newS.progress || 0,
        violations: newS.violations || 0,
        violation_logs: newS.violationLogs || [],
        extra_minutes: newS.extraMinutes || 0,
        broadcast_msg: newS.broadcastMsg || '',
          unblock_token: newS.unblockToken || '',
        answers: newS.answers || {},
        essay_scores: newS.essayScores || {},
        auto_score: newS.autoScore || 0,
        essay_score: newS.essayScore || 0,
        final_score: newS.finalScore || 0,
        submitted_at: newS.submittedAt || null,
        subject_results: newS.subjectResults || {},
        updated_at: new Date().toISOString()
      }, keepalive);
    }
  });
  Object.keys(prev.sessions || {}).forEach(sid => {
    if (!db.sessions || !Object.prototype.hasOwnProperty.call(db.sessions, sid)) {
      sbDelete('cbt_sessions', `student_id=eq.${encodeURIComponent(sid)}`);
    }
  });

  // 5. Classes (cbt_classes)
  if (Array.isArray(db.classesList)) {
    const prevClsIds = new Set((prev.classesList || []).map(c => c.idKelas));
    const currClsIds = new Set(db.classesList.map(c => c.idKelas));
    db.classesList.forEach(c => {
      const oldC = (prev.classesList || []).find(x => x.idKelas === c.idKelas);
      if (!oldC || JSON.stringify(oldC) !== JSON.stringify(c)) {
        sbUpsert('cbt_classes', {
          id_kelas: c.idKelas,
          nama_kelas: c.namaKelas,
          wali_kelas_username: c.waliKelasUsername || '-',
          wali_kelas_name: c.waliKelasName || '-',
          keterangan: c.keterangan || '-'
        }, keepalive);
      }
    });
    prevClsIds.forEach(idK => {
      if (!currClsIds.has(idK)) sbDelete('cbt_classes', `id_kelas=eq.${encodeURIComponent(idK)}`);
    });
  }

  // 6. Exam Spaces (cbt_exam_spaces: Sesi & Ruang)
  if (Array.isArray(db.sessionsList) || Array.isArray(db.roomsList)) {
    const prevSpaceIds = new Set([
      ...(prev.sessionsList || []).map(s => s.id),
      ...(prev.roomsList || []).map(r => r.id)
    ]);
    const currSpaceIds = new Set([
      ...(db.sessionsList || []).map(s => s.id),
      ...(db.roomsList || []).map(r => r.id)
    ]);

    (db.sessionsList || []).forEach(s => {
      const oldS = (prev.sessionsList || []).find(x => x.id === s.id);
      if (!oldS || JSON.stringify(oldS) !== JSON.stringify(s)) {
        const subjs = Array.isArray(s.activeSubjects) ? s.activeSubjects : [];
        sbUpsert('cbt_exam_spaces', {
          id: s.id,
          category: 'SESSION',
          name: s.name,
          exam_date: s.examDate || null,
          exam_day: s.examDay || getIndonesianDayName(s.examDate) || null,
          start_time: s.start,
          end_time: s.end,
          capacity: 0,
          note: subjs.length > 0 ? ('MAPEL:' + JSON.stringify(subjs)) : '-',
          kelas_akses: s.kelasAkses || 'ALL'
        }, keepalive);
      }
    });

    (db.roomsList || []).forEach(r => {
      const oldR = (prev.roomsList || []).find(x => x.id === r.id);
      if (!oldR || JSON.stringify(oldR) !== JSON.stringify(r)) {
        sbUpsert('cbt_exam_spaces', {
          id: r.id,
          category: 'ROOM',
          name: r.name,
          start_time: null,
          end_time: null,
          capacity: Number(r.capacity || 36),
          note: r.note || '-',
          kelas_akses: r.kelasAkses || 'ALL'
        }, keepalive);
      }
    });

    prevSpaceIds.forEach(idSpc => {
      if (!currSpaceIds.has(idSpc)) sbDelete('cbt_exam_spaces', `id=eq.${encodeURIComponent(idSpc)}`);
    });
  }

  DB_LAST_SYNCED_SNAPSHOT = JSON.parse(JSON.stringify(db));
}

function saveDB(db, options = {}) {
  _mutationVersion++;
  _lastMutationAt = Date.now();
  DB_CACHE = db;
  if (Array.isArray(db.classesList)) {
    try { localStorage.setItem(CLASSES_META_KEY, JSON.stringify(db.classesList)); } catch (e) {}
  }
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(db)); } catch (e) {}
  if (!IS_CONFIGURED) return;

  const debounceMs = Number(options.debounceMs || 0);
  if (debounceMs > 0) {
    if (_cloudSaveTimer !== null) clearTimeout(_cloudSaveTimer);
    _cloudSaveTimer = setTimeout(() => {
      _cloudSaveTimer = null;
      flushCloudSave(false);
    }, debounceMs);
  } else {
    flushCloudSave(false);
  }
}

// Pastikan perubahan tertunda langsung terkirim saat tab ditutup/berpindah
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => flushCloudSave(true));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushCloudSave(true);
  });
}

// ============================================================================
// HELPER MASTER KELAS, ID KELAS & WALI KELAS
// ============================================================================
function getClassesList(db = getDB()) {
  if (Array.isArray(db.classesList)) return db.classesList;
  return loadSavedClassesMeta();
}

function resolveIdKelasFromName(namaKelas, classesList = getClassesList()) {
  if (!namaKelas || namaKelas === '-') return '-';
  const found = classesList.find(c => c.namaKelas.toLowerCase() === String(namaKelas).trim().toLowerCase());
  return found ? found.idKelas : '-';
}

function parseSubjectsString(rawStr) {
  if (!rawStr || rawStr === '-') return [];
  if (Array.isArray(rawStr)) {
    return rawStr.map(s => String(s || '').trim()).filter(s => s && s !== '-');
  }
  return String(rawStr)
    .split(/[,;|]+/)
    .map(s => s.trim())
    .filter(s => s && s !== '-');
}

function getAllSubjectsList(db = getDB()) {
  const saved = JSON.parse(localStorage.getItem('CBT_MAPEL_LIST_V1_SMP9') || 'null');
  const set = new Set([
    ...(typeof DEFAULT_OFFICIAL_SUBJECTS !== 'undefined' ? DEFAULT_OFFICIAL_SUBJECTS : []),
    ...(Array.isArray(saved) ? saved : [])
  ]);
  if (db.settings && db.settings.subject) set.add(db.settings.subject);
  if (Array.isArray(db.settings?.subjectsList)) {
    db.settings.subjectsList.forEach(m => { if (m) set.add(m); });
  }
  (db.questions || []).forEach(q => { if (q.subject) set.add(q.subject); });
  (db.users || []).forEach(u => {
    if (u.role === 'Guru' && u.kelas && u.kelas !== '-') {
      parseSubjectsString(u.kelas).forEach(m => set.add(m));
    }
    if ((u.role === 'Guru' || u.role === 'Wali Kelas') && u.subject && u.subject !== '-') {
      parseSubjectsString(u.subject).forEach(m => set.add(m));
    }
  });
  Object.values(db.sessions || {}).forEach(s => {
    if (s.subjectResults) {
      Object.keys(s.subjectResults).forEach(m => set.add(m));
    }
  });
  return Array.from(set);
}

function inferJenjangFromClassName(namaKelas) {
  const info = parseStudentGradeInfo(namaKelas);
  if (info.gradeNum !== null) {
    if (info.gradeNum >= 1 && info.gradeNum <= 3) return 'SD Rendah (Kelas 1-3)';
    if (info.gradeNum >= 4 && info.gradeNum <= 6) return 'SD Tinggi (Kelas 4-6)';
    if (info.gradeNum === 7) return 'SMP Kelas 7';
    if (info.gradeNum === 8) return 'SMP Kelas 8';
    if (info.gradeNum === 9) return 'SMP Kelas 9';
    if (info.gradeNum >= 10 && info.gradeNum <= 12) return 'SMK (Kelas 10-12)';
  }
  if (info.jenjang === 'SD') return 'SD (Semua Kelas 1-6)';
  if (info.jenjang === 'SMP') return 'SMP (Kelas 7-9)';
  if (info.jenjang === 'SMK') return 'SMK (Kelas 10-12)';
  return '';
}

function getWaliHeldSubjects(clsOrIdKelas, db = getDB()) {
  const classes = getClassesList(db);
  const clsObj = (typeof clsOrIdKelas === 'object' && clsOrIdKelas !== null)
    ? clsOrIdKelas
    : classes.find(c => c.idKelas === clsOrIdKelas);
  if (!clsObj) return [];

  const held = new Set(parseSubjectsString(clsObj.waliMapelList || []));
  const waliUser = (db.users || []).find(u =>
    u.role === 'Wali Kelas' && (
      (clsObj.waliKelasUsername && u.username === clsObj.waliKelasUsername) ||
      (clsObj.idKelas && u.idKelas === clsObj.idKelas)
    )
  );
  if (waliUser && waliUser.subject && waliUser.subject !== '-') {
    parseSubjectsString(waliUser.subject).forEach(m => held.add(m));
  }
  return Array.from(held);
}

function getClassSubjectsList(clsOrIdKelas, db = getDB()) {
  const allSubjects = getAllSubjectsList(db);
  const classes = getClassesList(db);
  const clsObj = (typeof clsOrIdKelas === 'object' && clsOrIdKelas !== null)
    ? clsOrIdKelas
    : classes.find(c => c.idKelas === clsOrIdKelas);

  if (!clsObj) return allSubjects;

  const heldByWali = getWaliHeldSubjects(clsObj, db);
  const explicitClassMapels = parseSubjectsString(clsObj.subjectsList || []);

  // Jika admin sudah menetapkan daftar mapel khusus pada kelas ini
  if (explicitClassMapels.length > 0) {
    const merged = new Set(explicitClassMapels);
    heldByWali.forEach(m => merged.add(m));
    return Array.from(merged);
  }

  // Cocokkan berdasarkan jenjang kelas atau nama kelas
  const levelHint = (clsObj.jenjang && clsObj.jenjang !== '-' && clsObj.jenjang !== 'Semua Jenjang')
    ? clsObj.jenjang
    : (clsObj.namaKelas || '');

  if (!levelHint || levelHint === '-') {
    return allSubjects;
  }

  const matched = allSubjects.filter(subj => doesSubjectMatchStudentClass(subj, levelHint, db));
  const resultSet = new Set(matched.length > 0 ? matched : allSubjects);
  heldByWali.forEach(m => resultSet.add(m));
  return Array.from(resultSet);
}

function getStudentsByClassId(idKelas, db = getDB()) {
  const classes = getClassesList(db);
  const clsObj = classes.find(c => c.idKelas === idKelas);
  const targetNamaKelas = clsObj ? clsObj.namaKelas.toLowerCase() : '';

  const siswaUsers = (db.users || []).filter(u => {
    if (u.role !== 'Siswa') return false;
    if (u.idKelas && u.idKelas === idKelas) return true;
    if (targetNamaKelas && u.kelas && u.kelas.toLowerCase() === targetNamaKelas) return true;
    return false;
  });

  const seenIds = new Set();
  const result = [];

  siswaUsers.forEach(u => {
    seenIds.add(u.username);
    const sess = (db.sessions || {})[u.username] || {
      studentId: u.username,
      name: u.name,
      kelas: u.kelas,
      idKelas: u.idKelas || idKelas,
      ruang: u.ruang || '-',
      status: 'Belum Ujian',
      answers: {},
      essayScores: {},
      subjectResults: {}
    };
    result.push({
      studentId: u.username,
      name: u.name,
      kelas: u.kelas || (clsObj ? clsObj.namaKelas : '-'),
      idKelas: u.idKelas || idKelas,
      session: sess
    });
  });

  Object.values(db.sessions || {}).forEach(s => {
    if (seenIds.has(s.studentId)) return;
    const matchById = s.idKelas && s.idKelas === idKelas;
    const matchByName = targetNamaKelas && s.kelas && s.kelas.toLowerCase() === targetNamaKelas;
    if (matchById || matchByName) {
      seenIds.add(s.studentId);
      result.push({
        studentId: s.studentId,
        name: s.name,
        kelas: s.kelas,
        idKelas: s.idKelas || idKelas,
        session: s
      });
    }
  });

  return result;
}

// Helper: Hitung Nilai Akhir Skala 100 = (Total Poin Didapat / Total Poin Keseluruhan) x 100
function computeNormalizedFinalScore(earnedPoints, maxPoints) {
  const earned = Number(earnedPoints || 0);
  const total = Number(maxPoints || 0);
  if (total <= 0) return 0;
  return Math.round(((earned / total) * 100) * 100) / 100;
}

// Helper: Hitung & Ambil Rekap Nilai per Mata Pelajaran untuk setiap peserta
function getStudentSubjectMetrics(session, subjectName, db = getDB()) {
  const defaultSubj = db.settings?.subject || 'Informatika & Literasi Digital';
  const subjQuestions = (db.questions || []).filter(q => (q.subject || defaultSubj) === subjectName);

  const savedRes = (session.subjectResults && session.subjectResults[subjectName]) || null;
  const answers = session.answers || {};
  const essayScores = session.essayScores || {};

  let autoScore = 0;
  let essayScore = 0;
  let maxPoints = 0;
  let answeredCount = 0;

function isCbtAnswerCorrect(q, userRawAns) {
  if (!q) return false;
  const ans = String(userRawAns || '').trim();
  if (!ans) return false;
  if (q.type === 'ISIAN') {
    return stripHtmlToPlainText(ans).toLowerCase() === stripHtmlToPlainText(q.answer || '').toLowerCase();
  }
  if (q.type === 'PGK') {
    const userSet = Array.from(new Set(ans.split('||').map(x => normalizeAnswerValue(x)).filter(Boolean))).sort();
    const keySet = Array.from(new Set(String(q.answer || '').split('||').map(x => normalizeAnswerValue(x)).filter(Boolean))).sort();
    if (keySet.length === 0 || userSet.length !== keySet.length) return false;
    return userSet.every((val, idx) => val === keySet[idx]);
  }
  return normalizeAnswerValue(ans) === normalizeAnswerValue(q.answer);
}

  subjQuestions.forEach(q => {
    const w = Number(q.weight || 0);
    maxPoints += w;
    const ans = (answers[q.id] || '').trim();
    if (ans) answeredCount++;
    if (q.type === 'ESAI') {
      essayScore += Number(essayScores[q.id] || 0);
    } else if (ans) {
      if (isCbtAnswerCorrect(q, ans)) autoScore += w;
    }
  });

  if (subjQuestions.length > 0 && (answeredCount > 0 || essayScore > 0)) {
    const isCurrentActiveSubj = (db.settings?.subject === subjectName);
    const status = savedRes?.status || (isCurrentActiveSubj ? session.status : 'Selesai');
    const submittedAt = savedRes?.submittedAt || (isCurrentActiveSubj ? session.submittedAt : null);
    const earnedPoints = autoScore + essayScore;
    const finalScore = computeNormalizedFinalScore(earnedPoints, maxPoints);
    return {
      subject: subjectName,
      questionCount: subjQuestions.length,
      answeredCount,
      autoScore,
      essayScore,
      earnedPoints,
      maxPoints,
      finalScore,
      status,
      submittedAt
    };
  }

  if (savedRes) {
    const sAuto = Number(savedRes.autoScore || 0);
    const sEssay = Number(savedRes.essayScore || 0);
    const sEarned = savedRes.earnedPoints != null ? Number(savedRes.earnedPoints) : (sAuto + sEssay);
    const sMax = savedRes.maxPoints != null ? Number(savedRes.maxPoints) : maxPoints;
    const sFinal = sMax > 0
      ? computeNormalizedFinalScore(sEarned, sMax)
      : Number(savedRes.finalScore || 0);
    return {
      subject: subjectName,
      questionCount: subjQuestions.length,
      answeredCount: savedRes.answeredCount || 0,
      autoScore: sAuto,
      essayScore: sEssay,
      earnedPoints: sEarned,
      maxPoints: sMax,
      finalScore: sFinal,
      status: savedRes.status || 'Selesai',
      submittedAt: savedRes.submittedAt || null
    };
  }

  const isCurrentActiveSubj = (db.settings?.subject === subjectName);
  return {
    subject: subjectName,
    questionCount: subjQuestions.length,
    answeredCount: 0,
    autoScore: 0,
    essayScore: 0,
    earnedPoints: 0,
    maxPoints,
    finalScore: 0,
    status: isCurrentActiveSubj ? (session.status || 'Siap Ujian') : 'Belum Ujian',
    submittedAt: null
  };
}

function downloadCSV(filename, rows) {
  const csvContent = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

// Helper Navigasi Dinamis Berdasarkan Peran Login (Admin / Guru / Wali Kelas / Proktor)
function getStaffAuth() {
  try {
    return JSON.parse(sessionStorage.getItem('CBT_STAFF_AUTH') || 'null');
  } catch (e) {
    return null;
  }
}

function logoutStaff() {
  const auth = getStaffAuth();
  const nama = auth ? auth.name : 'Pengguna';
  showCBTConfirm({
    type: 'warning',
    title: 'Konfirmasi Keluar (Logout)',
    message: `Apakah Anda yakin ingin keluar dari sesi akun "${nama}"?`,
    confirmText: 'Ya, Keluar Sekarang',
    cancelText: 'Batal'
  }).then(ok => {
    if (!ok) return;
    sessionStorage.removeItem('CBT_STAFF_AUTH');
    showCBTNotification('info', 'Berhasil Keluar', 'Sesi Anda telah diakhiri. Mengalihkan ke Portal Login...', 2000);
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 900);
  });
}

function applyRoleNavigation(activeFile) {
  const navEl = document.querySelector('.top-nav');
  const navLinksEl = document.querySelector('.top-nav .nav-links');
  if (!navEl || !navLinksEl) return;

  document.body.classList.add('has-sidebar');
  const auth = getStaffAuth();

  if (auth && auth.role === 'Guru') {
    const dbNow = getDB();
    const liveUser = (dbNow.users || []).find(u => u.id === auth.id || u.username === auth.username);
    const savedPhotos = getSavedUserPhotosMap();
    const photoSrc = (liveUser && liveUser.photoUrl) || auth.photoUrl || savedPhotos[auth.username] || '';
    const initials = (auth.name || 'GR')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(w => w[0].toUpperCase())
      .join('');
    const avatarHtml = photoSrc
      ? `<img src="${photoSrc}" alt="Foto ${auth.name}" class="sidebar-avatar">`
      : `<div class="sidebar-avatar">${initials || '<i class="fa-solid fa-user-tie"></i>'}</div>`;

    const guruMapels = parseSubjectsString((liveUser && liveUser.kelas) || auth.subject);
    const guruJenjang = parseSubjectsString((liveUser && liveUser.idKelas) || auth.idKelas);
    const mapelDisplay = guruMapels.length > 0
      ? guruMapels.map(m => `<div style="margin-top:2px;">• <strong style="color:#fff;">${m}</strong></div>`).join('')
      : '';
    const jenjangDisplay = guruJenjang.length > 0
      ? `<div style="margin-top:0.4rem; padding-top:0.35rem; border-top:1px dashed rgba(255,255,255,0.28);"><i class="fa-solid fa-layer-group" style="margin-right:5px;"></i>Kelas Mengajar:<br><strong style="color:#fde047;">${guruJenjang.join(', ')}</strong></div>`
      : '';
    const profileCard = `
      <div class="sidebar-profile-card">
        <div class="sidebar-profile-top">
          ${avatarHtml}
          <div style="min-width:0; flex:1;">
            <div style="font-weight:700; color:#fff; font-size:0.8rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${auth.name}</div>
            <div style="font-size:0.69rem; color:#fbcfe8;">NIP/User: ${auth.username}</div>
          </div>
        </div>
        ${guruMapels.length > 0 ? `<div><i class="fa-solid fa-book-bookmark" style="margin-right:5px;"></i>Mapel Guru (${guruMapels.length}):${mapelDisplay}</div>` : ''}
        ${jenjangDisplay}
      </div>
    `;
    navLinksEl.innerHTML = `
      ${profileCard}
      <a href="2a-mata-pelajaran.html" class="${activeFile === '2a-mata-pelajaran.html' ? 'active' : ''}"><i class="fa-solid fa-book-bookmark"></i><span>Input Mata Pelajaran</span></a>
      <a href="2-bank-soal.html" class="${activeFile === '2-bank-soal.html' ? 'active' : ''}"><i class="fa-solid fa-file-circle-question"></i><span>Buat Soal & Bank Soal</span></a>
      <a href="5-penilaian-analisis.html" class="${activeFile === '5-penilaian-analisis.html' ? 'active' : ''}"><i class="fa-solid fa-chart-column"></i><span>Penilaian & Rekap Nilai</span></a>
      <a href="7-pengaturan-guru.html" class="${activeFile === '7-pengaturan-guru.html' ? 'active' : ''}"><i class="fa-solid fa-user-gear"></i><span>Pengaturan Guru</span></a>
      <a href="8-panduan-alur.html" class="${activeFile === '8-panduan-alur.html' ? 'active' : ''}"><i class="fa-solid fa-circle-question"></i><span>Panduan & Alur CBT</span></a>
      <a href="#" class="logout-link" onclick="logoutStaff(); return false;"><i class="fa-solid fa-right-from-bracket"></i><span>Keluar (${auth.name})</span></a>
    `;
  } else if (auth && auth.role === 'Wali Kelas') {
    const dbNow = getDB();
    const classesNow = getClassesList(dbNow);
    const liveWali = (dbNow.users || []).find(u => u.username === auth.username);
    const matchedCls = classesNow.find(c => c.waliKelasUsername === auth.username)
      || classesNow.find(c => c.idKelas === (liveWali ? liveWali.idKelas : auth.idKelas));
    const idKls = matchedCls ? matchedCls.idKelas : ((liveWali && liveWali.idKelas) || auth.idKelas || '-');
    const nmKls = matchedCls ? matchedCls.namaKelas : ((liveWali && liveWali.kelas) || auth.kelas || auth.subject || 'Belum Ditugaskan');
    const waliInfo = `<div style="font-size:0.74rem; color:#fbcfe8; padding:0.5rem 0.75rem; background:rgba(219,39,119,0.38); border-radius:8px; margin-bottom:0.45rem;"><i class="fa-solid fa-id-badge" style="margin-right:6px;"></i>Wali Kelas (${auth.name}):<br><strong style="color:#fff;">${nmKls}</strong><br><span style="font-size:0.7rem; color:#fde047;">ID Kelas: ${idKls}</span></div>`;
    navLinksEl.innerHTML = `
      ${waliInfo}
      <a href="6-rekap-wali-kelas.html" class="${activeFile === '6-rekap-wali-kelas.html' ? 'active' : ''}"><i class="fa-solid fa-chalkboard-user"></i><span>Rekap Mapel Wali Kelas</span></a>
      <a href="8-panduan-alur.html" class="${activeFile === '8-panduan-alur.html' ? 'active' : ''}"><i class="fa-solid fa-circle-question"></i><span>Panduan & Alur CBT</span></a>
      <a href="#" class="logout-link" onclick="logoutStaff(); return false;"><i class="fa-solid fa-right-from-bracket"></i><span>Keluar (${auth.name})</span></a>
    `;
  } else {
    const labelOut = auth ? `Keluar (${auth.name})` : 'Portal Login';
    navLinksEl.innerHTML = `
      <a href="1-manajemen-data-pengguna.html" class="${activeFile === '1-manajemen-data-pengguna.html' ? 'active' : ''}"><i class="fa-solid fa-users-gear"></i><span>Data, Kelas & Pengguna</span></a>
      <a href="2a-mata-pelajaran.html" class="${activeFile === '2a-mata-pelajaran.html' ? 'active' : ''}"><i class="fa-solid fa-book-bookmark"></i><span>Input Mata Pelajaran</span></a>
      <a href="2-bank-soal.html" class="${activeFile === '2-bank-soal.html' ? 'active' : ''}"><i class="fa-solid fa-file-circle-question"></i><span>Buat Soal & Bank Soal</span></a>
      <a href="3-ujian-peserta.html" class="${activeFile === '3-ujian-peserta.html' ? 'active' : ''}"><i class="fa-solid fa-laptop-file"></i><span>Ujian Peserta</span></a>
      <a href="4-proctoring-pengawas.html" class="${activeFile === '4-proctoring-pengawas.html' ? 'active' : ''}"><i class="fa-solid fa-shield-halved"></i><span>Proctoring</span></a>
      <a href="5-penilaian-analisis.html" class="${activeFile === '5-penilaian-analisis.html' ? 'active' : ''}"><i class="fa-solid fa-chart-column"></i><span>Penilaian & Analisis</span></a>
      <a href="6-rekap-wali-kelas.html" class="${activeFile === '6-rekap-wali-kelas.html' ? 'active' : ''}"><i class="fa-solid fa-chalkboard-user"></i><span>Rekap Wali Kelas</span></a>
      <a href="8-panduan-alur.html" class="${activeFile === '8-panduan-alur.html' ? 'active' : ''}"><i class="fa-solid fa-circle-question"></i><span>Panduan & Alur CBT</span></a>
      <a href="#" class="logout-link" onclick="logoutStaff(); return false;"><i class="fa-solid fa-right-from-bracket"></i><span>${labelOut}</span></a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const refreshAllViews = () => {
    if (typeof renderUsers === 'function') renderUsers();
    if (typeof renderClassesTable === 'function') renderClassesTable();
    if (typeof populateSesiAndRoomSelects === 'function') populateSesiAndRoomSelects();
    if (typeof renderSesiAndRooms === 'function') renderSesiAndRooms();
    const activeElId = document.activeElement ? document.activeElement.id : '';
    const isEditingCfg = ['cfgTitle', 'cfgDuration', 'cfgShuffleQ', 'cfgShuffleOpt'].includes(activeElId);
    if (typeof loadConfig === 'function' && !isEditingCfg) loadConfig();
    if (typeof populateMapelDropdowns === 'function') populateMapelDropdowns(true);
    if (typeof renderMapelTable === 'function') renderMapelTable();
    if (typeof renderQuestions === 'function') renderQuestions();
    if (typeof renderProctoring === 'function') renderProctoring();
    if (typeof renderGrades === 'function') renderGrades();
    if (typeof renderItemAnalysis === 'function') renderItemAnalysis();
    if (typeof renderWaliKelasRekap === 'function') renderWaliKelasRekap();
  };
  syncFromMySQL(refreshAllViews);
  setInterval(() => syncFromMySQL(refreshAllViews), 3000);
});

// ============================================================================
// HAK AKSES ADMIN & AKSES SEMUA KELAS UNTUK RUANG UJIAN & SESI UJIAN
// ============================================================================
function isCurrentUserAdmin() {
  const auth = getStaffAuth();
  return !!(auth && auth.role === 'Admin');
}

function getAllAvailableClasses(db = getDB()) {
  const classSet = new Set();
  getClassesList(db).forEach(c => {
    if (c.namaKelas && c.namaKelas !== '-') classSet.add(c.namaKelas.trim());
  });
  (db.users || []).forEach(u => {
    if (u.role === 'Siswa' && u.kelas && u.kelas !== '-') classSet.add(u.kelas.trim());
  });
  Object.values(db.sessions || {}).forEach(s => {
    if (s.kelas && s.kelas !== '-') classSet.add(s.kelas.trim());
  });
  return Array.from(classSet).sort();
}

function canClassAccessRoomOrSession(item, studentKelas) {
  if (!item) return true;
  const akses = item.kelasAkses || 'ALL';
  if (akses === 'ALL' || akses === 'Semua Kelas') return true;
  if (Array.isArray(akses)) return akses.includes('ALL') || akses.includes(studentKelas);
  return String(akses).split(',').map(x => x.trim()).includes(studentKelas);
}


// ============================================================================
// SISTEM NOTIFIKASI TOAST MODERN (OTOMATIS MENGGANTIKAN ALERT STANDAR)
// ============================================================================
function showCBTNotification(type = 'info', title = 'Informasi', message = '', duration = 4200) {
  const renderToast = () => {
    let container = document.getElementById('cbt-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'cbt-toast-container';
      document.body.appendChild(container);
    }

    const icons = {
      success: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
      warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
      error: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
      info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
    };

    const toast = document.createElement('div');
    toast.className = `cbt-toast ${type}`;
    toast.style.setProperty('--duration', `${duration}ms`);

    toast.innerHTML = `
      <div class="cbt-toast-icon">${icons[type] || icons.info}</div>
      <div class="cbt-toast-body">
        <div class="cbt-toast-title">${title}</div>
        ${message ? `<div class="cbt-toast-msg">${message}</div>` : ''}
      </div>
      <button class="cbt-toast-close" aria-label="Tutup">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <div class="cbt-toast-progress"></div>
    `;

    const removeToast = () => {
      if (toast.classList.contains('closing')) return;
      toast.classList.add('closing');
      setTimeout(() => toast.remove(), 350);
    };

    toast.querySelector('.cbt-toast-close').addEventListener('click', removeToast);

    let remaining = duration;
    let start = Date.now();
    let timer = setTimeout(removeToast, remaining);

    toast.addEventListener('mouseenter', () => {
      clearTimeout(timer);
      remaining -= Date.now() - start;
    });

    toast.addEventListener('mouseleave', () => {
      start = Date.now();
      timer = setTimeout(removeToast, remaining);
    });

    container.appendChild(toast);
  };

  if (document.body) {
    renderToast();
  } else {
    window.addEventListener('DOMContentLoaded', renderToast, { once: true });
  }
}

window.alert = function(rawMessage) {
  const msg = String(rawMessage || '');
  const lower = msg.toLowerCase();

  let type = 'info';
  let title = 'Informasi Sistem';

  if (
    lower.includes('diblokir') ||
    lower.includes('ditolak') ||
    lower.includes('salah') ||
    lower.includes('tidak valid') ||
    lower.includes('tidak sesuai') ||
    lower.includes('tidak dibuka') ||
    lower.includes('kosong') ||
    lower.includes('gagal')
  ) {
    type = 'error';
    title = 'Akses / Validasi Gagal';
  } else if (
    lower.includes('peringatan') ||
    lower.includes('minimal harus') ||
    lower.includes('harus lebih') ||
    lower.includes('sudah terdaftar') ||
    lower.includes('sudah digunakan') ||
    lower.includes('tuliskan isi') ||
    lower.includes('waktu ujian telah habis')
  ) {
    type = 'warning';
    title = 'Perhatian';
  } else if (
    lower.includes('berhasil') ||
    lower.includes('diperbarui') ||
    lower.includes('ditambahkan') ||
    lower.includes('disimpan') ||
    lower.includes('terkirim') ||
    lower.includes('dirilis') ||
    lower.includes('dibuka') ||
    lower.includes('selesai') ||
    lower.includes('dikonfirmasi')
  ) {
    type = 'success';
    title = 'Berhasil';
  }

  const duration = (type === 'error' || type === 'warning') ? 5200 : 4000;
  showCBTNotification(type, title, msg, duration);
};


// ============================================================================
// DIALOG KONFIRMASI MODERN
// ============================================================================
function showCBTConfirm({
  type = 'danger',
  title = 'Konfirmasi Tindakan',
  message = 'Apakah Anda yakin ingin melanjutkan?',
  confirmText = 'Ya, Lanjutkan',
  cancelText = 'Batal'
} = {}) {
  return new Promise((resolve) => {
    const icons = {
      danger: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`,
      warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>`,
      info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
    };

    const backdrop = document.createElement('div');
    backdrop.className = 'cbt-modal-backdrop';
    backdrop.innerHTML = `
      <div class="cbt-modal-box" role="dialog" aria-modal="true">
        <div class="cbt-modal-icon ${type}">${icons[type] || icons.info}</div>
        <div class="cbt-modal-title">${title}</div>
        <div class="cbt-modal-msg">${message}</div>
        <div class="cbt-modal-actions">
          <button type="button" class="cbt-modal-btn cancel" id="cbtModalCancel">${cancelText}</button>
          <button type="button" class="cbt-modal-btn ${type}" id="cbtModalConfirm">${confirmText}</button>
        </div>
      </div>
    `;

    const closeModal = (result) => {
      document.removeEventListener('keydown', onKeyDown);
      backdrop.classList.add('closing');
      setTimeout(() => {
        backdrop.remove();
        resolve(result);
      }, 190);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal(false);
    };

    backdrop.querySelector('#cbtModalCancel').addEventListener('click', () => closeModal(false));
    backdrop.querySelector('#cbtModalConfirm').addEventListener('click', () => closeModal(true));
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(false);
    });
    document.addEventListener('keydown', onKeyDown);

    document.body.appendChild(backdrop);
    backdrop.querySelector('#cbtModalConfirm').focus();
  });
}


// ============================================================================
// UTILITAS IMPOR & TEMPLAT MICROSOFT WORD (.DOCX) TANPA DEPENDENSI EKSTERNAL
// ============================================================================
function _cbtCrc32(bytes) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc & 1) ? ((crc >>> 1) ^ 0xEDB88320) : (crc >>> 1);
    }
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function _cbtXmlEscape(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Membuat & mengunduh file Microsoft Word (.docx) valid berisi tabel terformat
 */
function downloadDOCX(filename, docTitle, docSubtitle, headers, rows) {
  const enc = new TextEncoder();

  const headerCellsXml = headers.map(h => `
    <w:tc>
      <w:tcPr>
        <w:shd w:val="clear" w:color="auto" w:fill="831843"/>
        <w:tcMar>
          <w:top w:w="100" w:type="dxa"/><w:bottom w:w="100" w:type="dxa"/>
          <w:left w:w="120" w:type="dxa"/><w:right w:w="120" w:type="dxa"/>
        </w:tcMar>
      </w:tcPr>
      <w:p><w:r><w:rPr><w:b/><w:color w:val="FFFFFF"/><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${_cbtXmlEscape(h)}</w:t></w:r></w:p>
    </w:tc>`).join('');

  const dataRowsXml = rows.map(r => {
    const cellsXml = headers.map((_, idx) => {
      const val = r[idx] !== undefined ? r[idx] : '';
      return `
      <w:tc>
        <w:tcPr>
          <w:tcMar>
            <w:top w:w="80" w:type="dxa"/><w:bottom w:w="80" w:type="dxa"/>
            <w:left w:w="120" w:type="dxa"/><w:right w:w="120" w:type="dxa"/>
          </w:tcMar>
        </w:tcPr>
        <w:p><w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${_cbtXmlEscape(val)}</w:t></w:r></w:p>
      </w:tc>`;
    }).join('');
    return `<w:tr>${cellsXml}</w:tr>`;
  }).join('');

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    <w:p>
      <w:r>
        <w:rPr><w:b/><w:color w:val="831843"/><w:sz w:val="28"/></w:rPr>
        <w:t>${_cbtXmlEscape(docTitle)}</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:rPr><w:i/><w:color w:val="475569"/><w:sz w:val="19"/></w:rPr>
        <w:t>${_cbtXmlEscape(docSubtitle)}</w:t>
      </w:r>
    </w:p>
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="5000" w:type="pct"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tr>${headerCellsXml}</w:tr>
      ${dataRowsXml}
    </w:tbl>
    <w:p/>
    <w:sectPr>
      <w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>
      <w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720"/>
    </w:sectPr>
  </w:body>
</w:document>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const files = [
    { name: '[Content_Types].xml', data: enc.encode(contentTypesXml) },
    { name: '_rels/.rels', data: enc.encode(relsXml) },
    { name: 'word/document.xml', data: enc.encode(documentXml) }
  ];

  const blob = _cbtBuildZipBlob(files, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename.endsWith('.docx') ? filename : filename + '.docx';
  link.click();
}

function _cbtBuildZipBlob(files, mimeType) {
  const enc = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  files.forEach(f => {
    const nameBytes = enc.encode(f.name);
    const crc = _cbtCrc32(f.data);
    const size = f.data.length;

    const lfh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lfh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    lfh.set(nameBytes, 30);

    localParts.push(lfh, f.data);

    const cdh = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(cdh.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    cdh.set(nameBytes, 46);

    centralParts.push(cdh);
    offset += lfh.length + size;
  });

  const cdOffset = offset;
  const cdSize = centralParts.reduce((acc, b) => acc + b.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, cdOffset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, eocd], { type: mimeType });
}

function _cbtExcelColName(colIdxZeroBased) {
  let n = colIdxZeroBased + 1;
  let name = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    name = String.fromCharCode(65 + rem) + name;
    n = Math.floor((n - 1) / 26);
  }
  return name;
}

/**
 * Membuat & mengunduh file Microsoft Excel (.xlsx) valid tanpa dependensi eksternal
 */
function downloadXLSX(filename, sheetName, headers, rows) {
  const enc = new TextEncoder();
  const safeSheetName = String(sheetName || 'Data')
    .replace(/[\\/?*\[\]:]/g, ' ')
    .trim()
    .slice(0, 31) || 'Data';

  const colWidths = headers.map((h, cIdx) => {
    let maxLen = String(h || '').length;
    rows.forEach(r => {
      const val = r[cIdx] !== undefined && r[cIdx] !== null ? String(r[cIdx]) : '';
      if (val.length > maxLen) maxLen = val.length;
    });
    return Math.min(48, Math.max(12, maxLen + 4));
  });

  const colsXml = colWidths.map((w, idx) =>
    `<col min="${idx + 1}" max="${idx + 1}" width="${w}" customWidth="1"/>`
  ).join('');

  const headerCellsXml = headers.map((h, cIdx) => {
    const ref = `${_cbtExcelColName(cIdx)}1`;
    return `<c r="${ref}" t="inlineStr" s="1"><is><t>${_cbtXmlEscape(h)}</t></is></c>`;
  }).join('');

  const dataRowsXml = rows.map((r, rIdx) => {
    const rowNum = rIdx + 2;
    const styleIdx = (rIdx % 2 === 1) ? '3' : '2';
    const cellsXml = headers.map((_, cIdx) => {
      const ref = `${_cbtExcelColName(cIdx)}${rowNum}`;
      const rawVal = r[cIdx];
      if (typeof rawVal === 'number' && Number.isFinite(rawVal)) {
        return `<c r="${ref}" s="${styleIdx}"><v>${rawVal}</v></c>`;
      }
      const strVal = rawVal !== undefined && rawVal !== null ? String(rawVal) : '';
      return `<c r="${ref}" t="inlineStr" s="${styleIdx}"><is><t xml:space="preserve">${_cbtXmlEscape(strVal)}</t></is></c>`;
    }).join('');
    return `<row r="${rowNum}" ht="20" customHeight="1">${cellsXml}</row>`;
  }).join('');

  const lastColRef = _cbtExcelColName(Math.max(0, headers.length - 1));
  const lastRowNum = Math.max(1, rows.length + 1);
  const dimensionRef = `A1:${lastColRef}${lastRowNum}`;

  const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <dimension ref="${dimensionRef}"/>
  <sheetViews>
    <sheetView workbookViewId="0">
      <pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>
    </sheetView>
  </sheetViews>
  <sheetFormatPr defaultRowHeight="20"/>
  <cols>${colsXml}</cols>
  <sheetData>
    <row r="1" ht="24" customHeight="1">${headerCellsXml}</row>
    ${dataRowsXml}
  </sheetData>
  <autoFilter ref="${dimensionRef}"/>
</worksheet>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font><sz val="11"/><name val="Calibri"/><color rgb="FF1E293B"/></font>
    <font><b/><sz val="11"/><name val="Calibri"/><color rgb="FFFFFFFF"/></font>
  </fonts>
  <fills count="4">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF831843"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFDF2F8"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="4">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">
      <alignment horizontal="center" vertical="center" wrapText="1"/>
    </xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1">
      <alignment vertical="center"/>
    </xf>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1">
      <alignment vertical="center"/>
    </xf>
  </cellXfs>
</styleSheet>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${_cbtXmlEscape(safeSheetName)}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;

  const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

  const files = [
    { name: '[Content_Types].xml', data: enc.encode(contentTypesXml) },
    { name: '_rels/.rels', data: enc.encode(rootRelsXml) },
    { name: 'xl/workbook.xml', data: enc.encode(workbookXml) },
    { name: 'xl/_rels/workbook.xml.rels', data: enc.encode(workbookRelsXml) },
    { name: 'xl/styles.xml', data: enc.encode(stylesXml) },
    { name: 'xl/worksheets/sheet1.xml', data: enc.encode(sheetXml) }
  ];

  const blob = _cbtBuildZipBlob(files, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename.endsWith('.xlsx') ? filename : filename + '.xlsx';
  link.click();
}

/**
 * Membaca file .docx di browser (mendukung tabel Word maupun paragraf teks)
 */
async function parseDocxFile(file) {
  if (!file || !file.name.toLowerCase().endsWith('.docx')) {
    throw new Error('Format file harus berupa dokumen Microsoft Word (.docx).');
  }
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  const view = new DataView(buf);

  // Cari End of Central Directory (0x06054b50) dari belakang
  let eocdPos = -1;
  const minPos = Math.max(0, bytes.length - 65557);
  for (let i = bytes.length - 22; i >= minPos; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdPos = i;
      break;
    }
  }
  if (eocdPos < 0) {
    throw new Error('File .docx tidak valid atau rusak (struktur ZIP tidak ditemukan).');
  }

  const totalEntries = view.getUint16(eocdPos + 10, true);
  let cdPos = view.getUint32(eocdPos + 16, true);
  const dec = new TextDecoder('utf-8');
  let docXmlBytes = null;
  let compressionMethod = 0;

  for (let i = 0; i < totalEntries; i++) {
    if (cdPos + 46 > bytes.length || view.getUint32(cdPos, true) !== 0x02014b50) break;
    const method = view.getUint16(cdPos + 10, true);
    const compSize = view.getUint32(cdPos + 20, true);
    const nameLen = view.getUint16(cdPos + 28, true);
    const extraLen = view.getUint16(cdPos + 30, true);
    const commentLen = view.getUint16(cdPos + 32, true);
    const lfhOffset = view.getUint32(cdPos + 42, true);

    const entryName = dec.decode(bytes.subarray(cdPos + 46, cdPos + 46 + nameLen));
    if (entryName === 'word/document.xml') {
      const lfhNameLen = view.getUint16(lfhOffset + 26, true);
      const lfhExtraLen = view.getUint16(lfhOffset + 28, true);
      const dataStart = lfhOffset + 30 + lfhNameLen + lfhExtraLen;
      docXmlBytes = bytes.subarray(dataStart, dataStart + compSize);
      compressionMethod = method;
      break;
    }
    cdPos += 46 + nameLen + extraLen + commentLen;
  }

  if (!docXmlBytes) {
    throw new Error('Konten dokumen (word/document.xml) tidak ditemukan di dalam file .docx.');
  }

  let xmlText = '';
  if (compressionMethod === 0) {
    xmlText = dec.decode(docXmlBytes);
  } else if (compressionMethod === 8) {
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    writer.write(docXmlBytes);
    writer.close();
    const decompressedBuf = await new Response(ds.readable).arrayBuffer();
    xmlText = dec.decode(decompressedBuf);
  } else {
    throw new Error('Metode kompresi ZIP pada file .docx tidak didukung.');
  }

  const xmlDoc = new DOMParser().parseFromString(xmlText, 'application/xml');
  const getParaText = (pNode) => {
    const texts = [];
    const walker = xmlDoc.createTreeWalker(pNode, NodeFilter.SHOW_ELEMENT, null);
    let node = walker.nextNode();
    while (node) {
      const ln = node.localName;
      if (ln === 't') texts.push(node.textContent || '');
      else if (ln === 'tab') texts.push('\t');
      else if (ln === 'br' || ln === 'cr') texts.push('\n');
      node = walker.nextNode();
    }
    return texts.join('').trim();
  };

  // Ekstrak seluruh tabel (<w:tbl>)
  const tables = [];
  const tblNodes = Array.from(xmlDoc.getElementsByTagName('*')).filter(n => n.localName === 'tbl');
  tblNodes.forEach(tbl => {
    const rows = [];
    const trNodes = Array.from(tbl.childNodes).filter(n => n.localName === 'tr');
    trNodes.forEach(tr => {
      const cells = [];
      const tcNodes = Array.from(tr.childNodes).filter(n => n.localName === 'tc');
      tcNodes.forEach(tc => {
        const pNodes = Array.from(tc.childNodes).filter(n => n.localName === 'p');
        const cellText = pNodes.map(getParaText).filter(Boolean).join('\n').trim();
        cells.push(cellText);
      });
      if (cells.some(c => c !== '')) rows.push(cells);
    });
    if (rows.length > 0) tables.push(rows);
  });

  // Ekstrak paragraf di luar tabel (<w:body> > <w:p>)
  const bodyNode = Array.from(xmlDoc.getElementsByTagName('*')).find(n => n.localName === 'body');
  const paragraphs = [];
  if (bodyNode) {
    Array.from(bodyNode.childNodes).forEach(n => {
      if (n.localName === 'p') {
        const txt = getParaText(n);
        if (txt) paragraphs.push(txt);
      }
    });
  }

  return { tables, paragraphs };
}

/**
 * Toggle tampilkan / sembunyikan password pada kolom input
 */
function togglePasswordVisibility(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  if (btnEl) {
    btnEl.setAttribute('aria-label', isHidden ? 'Sembunyikan password' : 'Lihat password');
    btnEl.setAttribute('title', isHidden ? 'Sembunyikan password' : 'Lihat password');
    const icon = btnEl.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-eye', !isHidden);
      icon.classList.toggle('fa-eye-slash', isHidden);
    }
  }
}


// ============================================================================
// HELPER KONTEN KAYA (EDITOR WORD, RUMUS MATEMATIKA & KOMPRESI GAMBAR)
// ============================================================================
function sanitizeCbtRichHtml(rawHtml) {
  if (rawHtml === null || rawHtml === undefined) return '';
  const str = String(rawHtml);
  // Jika teks biasa tanpa tag HTML, pertahankan baris baru
  if (!/<[a-z][\s\S]*>/i.test(str)) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br>');
  }
  const tpl = document.createElement('template');
  tpl.innerHTML = str;

  // Hapus elemen berbahaya
  tpl.content.querySelectorAll('script, style, iframe, object, embed, form, input, button, link, meta').forEach(el => el.remove());

  // Bersihkan atribut event handler (onclick, onerror, onload, dll.)
  tpl.content.querySelectorAll('*').forEach(el => {
    Array.from(el.attributes).forEach(attr => {
      const name = attr.name.toLowerCase();
      const val = (attr.value || '').trim().toLowerCase();
      if (name.startsWith('on') || val.startsWith('javascript:')) {
        el.removeAttribute(attr.name);
      }
    });
    if (el.tagName === 'IMG') {
      el.classList.add('cbt-img-zoomable');
    }
  });

  return tpl.innerHTML;
}

function stripHtmlToPlainText(htmlStr) {
  if (!htmlStr) return '';
  const div = document.createElement('div');
  div.innerHTML = String(htmlStr);
  return (div.textContent || div.innerText || '').replace(/\s+/g, ' ').trim();
}

function normalizeAnswerValue(val) {
  if (!val) return '';
  return String(val)
    .replace(/contenteditable="true"/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function compressImageFileToDataUrl(file, maxWidth = 900, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      return reject(new Error('File harus berupa gambar (JPG, PNG, WebP, GIF, atau SVG).'));
    }
    // SVG langsung baca sebagai Data URL tanpa rasterisasi
    if (file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Gagal membaca file SVG.'));
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxWidth) {
          h = Math.round((h * maxWidth) / w);
          w = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        const outType = (file.type === 'image/png' && file.size < 180000) ? 'image/png' : 'image/jpeg';
        const dataUrl = canvas.toDataURL(outType, quality);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('File gambar tidak dapat diproses.'));
      img.src = ev.target.result;
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });
}

function openCbtImageZoom(src) {
  if (!src) return;
  let lb = document.getElementById('cbtGlobalLightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'cbtGlobalLightbox';
    lb.className = 'cbt-lightbox';
    lb.innerHTML = '<img id="cbtGlobalLightboxImg" src="" alt="Perbesar Gambar">';
    lb.onclick = () => { lb.style.display = 'none'; };
    document.body.appendChild(lb);
  }
  document.getElementById('cbtGlobalLightboxImg').src = src;
  lb.style.display = 'flex';
}


function getSubjectsMetaMap(db = getDB()) {
  let localMeta = {};
  try {
    localMeta = JSON.parse(localStorage.getItem('CBT_MAPEL_META_V1_SMP9') || '{}') || {};
  } catch (e) {
    localMeta = {};
  }
  const dbMeta = (db.settings && typeof db.settings.subjectsMeta === 'object' && db.settings.subjectsMeta)
    ? db.settings.subjectsMeta
    : {};
  return { ...(typeof DEFAULT_OFFICIAL_SUBJECTS_META !== 'undefined' ? DEFAULT_OFFICIAL_SUBJECTS_META : {}), ...localMeta, ...dbMeta };
}

function parseStudentGradeInfo(studentKelas) {
  const raw = String(studentKelas || '').trim();
  const upper = raw.toUpperCase();
  let gradeNum = null;

  // Match Roman numerals VII, VIII, IX, X, XI, XII or digits 1..12
  if (/IX/.test(upper)) gradeNum = 9;
  else if (/VIII/.test(upper)) gradeNum = 8;
  else if (/VII/.test(upper)) gradeNum = 7;
  else if (/XII/.test(upper)) gradeNum = 12;
  else if (/XI/.test(upper)) gradeNum = 11;
  else if (/X/.test(upper) && !/IX/.test(upper)) gradeNum = 10;
  else {
    const m = upper.match(/(?:KELAS\s*)?(\d{1,2})/);
    if (m) gradeNum = parseInt(m[1], 10);
  }

  let jenjang = 'UNKNOWN';
  if (upper.includes('SMK') || upper.includes('SMA') || (gradeNum !== null && gradeNum >= 10 && gradeNum <= 12)) {
    jenjang = 'SMK';
  } else if (upper.includes('SMP') || upper.includes('MTS') || (gradeNum !== null && gradeNum >= 7 && gradeNum <= 9)) {
    jenjang = 'SMP';
  } else if (upper.includes('SD') || upper.includes('MI') || (gradeNum !== null && gradeNum >= 1 && gradeNum <= 6)) {
    jenjang = 'SD';
  }

  return { raw, upper, gradeNum, jenjang };
}

function doesSubjectMatchStudentClass(subjectName, studentKelas, db = getDB()) {
  if (!studentKelas || String(studentKelas).trim() === '' || String(studentKelas).trim() === '-') {
    return true;
  }
  const metaMap = getSubjectsMetaMap(db);
  const info = metaMap[subjectName] || {};
  const targetLevel = String(info.level || 'Semua Jenjang').trim();
  const normLevel = targetLevel.toLowerCase();

  if (!targetLevel || normLevel === 'semua jenjang' || normLevel === 'all') {
    return true;
  }

  const st = parseStudentGradeInfo(studentKelas);

  // Specific SMP grades
  if (normLevel === 'smp kelas 7' || normLevel.includes('kelas 7)')) {
    return st.gradeNum === 7 || (st.gradeNum === null && st.upper.includes('7'));
  }
  if (normLevel === 'smp kelas 8' || normLevel.includes('kelas 8)')) {
    return st.gradeNum === 8 || (st.gradeNum === null && st.upper.includes('8'));
  }
  if (normLevel === 'smp kelas 9' || normLevel.includes('kelas 9)')) {
    return st.gradeNum === 9 || (st.gradeNum === null && st.upper.includes('9'));
  }

  // General SMP (Kelas 7-9)
  if (normLevel.startsWith('smp')) {
    return st.jenjang === 'SMP' || (st.gradeNum !== null && st.gradeNum >= 7 && st.gradeNum <= 9);
  }

  // SD Rendah (Kelas 1-3)
  if (normLevel.includes('sd rendah') || normLevel.includes('1-3')) {
    return (st.gradeNum !== null && st.gradeNum >= 1 && st.gradeNum <= 3);
  }

  // SD Tinggi (Kelas 4-6)
  if (normLevel.includes('sd tinggi') || normLevel.includes('4-6')) {
    return (st.gradeNum !== null && st.gradeNum >= 4 && st.gradeNum <= 6);
  }

  // General SD (Semua Kelas 1-6)
  if (normLevel.startsWith('sd')) {
    return st.jenjang === 'SD' || (st.gradeNum !== null && st.gradeNum >= 1 && st.gradeNum <= 6);
  }

  // SMK / Kejuruan
  if (normLevel.startsWith('smk') || normLevel.includes('kejuruan')) {
    return st.jenjang === 'SMK' || (st.gradeNum !== null && st.gradeNum >= 10 && st.gradeNum <= 12);
  }

  return true;
}

function getGlobalActiveSubjects(db = getDB()) {
  const savedActive = JSON.parse(localStorage.getItem('CBT_ACTIVE_MAPELS_V1_SMP9') || 'null');
  if (Array.isArray(db.settings?.activeSubjects) && db.settings.activeSubjects.length > 0) {
    return db.settings.activeSubjects;
  }
  if (Array.isArray(savedActive) && savedActive.length > 0) {
    return savedActive;
  }
  const fallback = db.settings?.subject || 'Informatika & Literasi Digital';
  return [fallback];
}

function getIndonesianDayName(dateStr) {
  if (!dateStr) return '';
  const parts = String(dateStr).split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return '';
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  return days[d.getDay()] || '';
}

function formatIndonesianDate(dateStr) {
  if (!dateStr) return '';
  const parts = String(dateStr).split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return dateStr;
  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  return `${String(parts[2]).padStart(2, '0')} ${months[parts[1] - 1] || ''} ${parts[0]}`;
}

function formatSessionScheduleLabel(s) {
  if (!s) return '-';
  const dayName = s.examDay || getIndonesianDayName(s.examDate);
  const dateFmt = s.examDate ? formatIndonesianDate(s.examDate) : '';
  const datePart = dayName && dateFmt ? ` - ${dayName}, ${dateFmt}` : (dateFmt ? ` - ${dateFmt}` : '');
  return `${s.name}${datePart} (${s.start} - ${s.end})`;
}

function getSessionActiveSubjects(sesiLabel, db = getDB(), studentKelas = null) {
  const savedMeta = JSON.parse(localStorage.getItem('CBT_SESI_RUANG_META_V1_SMP9') || 'null');
  const sessionsList = (savedMeta && Array.isArray(savedMeta.sessionsList) && savedMeta.sessionsList.length > 0)
    ? savedMeta.sessionsList
    : (db.sessionsList || []);

  const norm = String(sesiLabel || '').trim().toLowerCase();
  const matchedSesi = sessionsList.find(s => {
    const labelWithDate = formatSessionScheduleLabel(s).toLowerCase();
    const legacyLabel = `${s.name} (${s.start} - ${s.end})`.toLowerCase();
    return labelWithDate === norm || legacyLabel === norm || String(s.name || '').trim().toLowerCase() === norm;
  });

  let rawSubjects = [];
  if (matchedSesi && Array.isArray(matchedSesi.activeSubjects) && matchedSesi.activeSubjects.length > 0) {
    rawSubjects = matchedSesi.activeSubjects;
  } else {
    rawSubjects = getGlobalActiveSubjects(db);
  }

  if (studentKelas && String(studentKelas).trim() !== '' && String(studentKelas).trim() !== '-') {
    return rawSubjects.filter(subj => doesSubjectMatchStudentClass(subj, studentKelas, db));
  }
  return rawSubjects;
}


function isClassAllowedInAccess(kelasAkses, studentKelas) {
  if (!kelasAkses || kelasAkses === 'ALL' || kelasAkses === 'Semua Kelas') return true;
  if (!studentKelas) return false;
  const norm = s => String(s || '').trim().toLowerCase();
  const target = norm(studentKelas);
  const allowed = Array.isArray(kelasAkses)
    ? kelasAkses.map(norm)
    : String(kelasAkses).split(',').map(norm).filter(Boolean);
  return allowed.includes('all') || allowed.includes('semua kelas') || allowed.includes(target);
}
