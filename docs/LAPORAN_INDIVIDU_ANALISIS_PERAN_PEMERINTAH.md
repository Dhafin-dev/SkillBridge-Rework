# TUGAS INDIVIDU
# ANALISIS PERAN PEMERINTAH DALAM DUKUNGAN TERHADAP EKOSISTEM INOVASI DI DAERAH ATAU NASIONAL
### *Studi Kasus: Platform Kolaborasi Digital Mahasiswa dan UMKM "SkillBridge"*
**MATA KULIAH: INOVASI SISTEM INFORMASI DAN TEKNOLOGI (KELAS I1)**

<p align="center">
  <img src="../template_assets/word/media/image1.png" alt="Logo Universitas Airlangga" width="220" />
</p>

<p align="center">
  <b>Disusun Oleh:</b><br>
  <b>AHMAD DHAFIN AL FARISY</b><br>
  <b>NIM. 187241057</b><br><br>
  <b>Dosen Pengampu:</b><br>
  Badrus Zaman, S.Kom., M.Cs.<br>
  NIP. 197801262006041001<br><br>
  <b>PROGRAM STUDI SARJANA SISTEM INFORMASI</b><br>
  <b>FAKULTAS SAINS DAN TEKNOLOGI</b><br>
  <b>UNIVERSITAS AIRLANGGA SURABAYA</b><br>
  <b>2026</b>
</p>

---

## KATA PENGANTAR

Puji dan syukur penulis panjatkan ke hadirat Allah Subhanahu Wa Ta'ala, Tuhan Yang Maha Esa, karena atas limpahan rahmat, taufik, dan hidayah-Nya, penulis dapat menyelesaikan penyusunan laporan tugas individu mata kuliah **Inovasi Sistem Informasi dan Teknologi (ISIT)** yang berjudul:

> **"ANALISIS PERAN PEMERINTAH DALAM DUKUNGAN TERHADAP EKOSISTEM INOVASI DI DAERAH ATAU NASIONAL (Studi Kasus: Platform Kolaborasi Digital Mahasiswa dan UMKM 'SkillBridge')"**

Laporan akademis ini disusun sebagai wujud pertanggungjawaban evaluasi pembelajaran mandiri pada Program Studi Sarjana Sistem Informasi, Fakultas Sains dan Teknologi, Universitas Airlangga Surabaya tahun akademik 2026. Fokus kajian diarahkan pada pembongkaran peran krusial pemerintah—baik di tingkat pusat maupun daerah—dalam menstimulasi, meregulasi, mendanai, memfasilitasi, dan menyediakan infrastruktur bagi ekosistem inovasi digital, dengan mengevaluasi platform interaktif **SkillBridge** ([https://skillbridge-tau-sand.vercel.app/](https://skillbridge-tau-sand.vercel.app/)) sebagai artefak empiris inovasi sistem informasi.

Penulis menyampaikan ucapan terima kasih dan apresiasi yang setinggi-tingginya kepada berbagai pihak yang telah memberikan bimbingan, wawasan berharga, dan dorongan moril selama proses analisis:
1. **Bapak Badrus Zaman, S.Kom., M.Cs.**, selaku Dosen Pengampu mata kuliah Inovasi Sistem Informasi dan Teknologi Kelas I1, yang senantiasa menanamkan pemikiran kritis, pemahaman mendalam atas manajemen inovasi, dan keterkaitan antara kebijakan publik dengan teknologi informasi.
2. Pimpinan dan jajaran dosen Program Studi Sistem Informasi serta Fakultas Sains dan Teknologi Universitas Airlangga Surabaya, atas fasilitas akademik yang terus mendukung penciptaan ekosistem riset yang kondusif.
3. Rekan-rekan mahasiswa Kelas I1, khususnya rekan dalam tim inisiasi ide inovasi Kelompok 10 (**Sakha' Imtinan** dan **Isa Jahwa Fatimiyah**), atas dialektika intelektual dan diskursus inspiratif terkait integrasi teknologi kecerdasan buatan dalam pemberdayaan sektor riil.
4. Seluruh pihak dan entitas ekosistem UMKM serta akademisi yang telah memberikan inspirasi kebutuhan nyata di lapangan.

Penulis menyadari bahwa di dalam laporan ini masih terdapat keterbatasan dan ruang penyempurnaan. Oleh karena itu, kritik dan saran konstruktif sangat diharapkan demi perbaikan kualitas karya ilmiah di masa mendatang. Semoga laporan ini dapat memberikan kontribusi konseptual dan terapan bagi perumusan kebijakan inovasi digital di Indonesia.

<p align="right">
  Surabaya, 22 November 2026<br><br>
  <b>Ahmad Dhafin Al Farisy</b><br>
  NIM. 187241057
</p>

---

## RINGKASAN

Sektor Usaha Mikro, Kecil, dan Menengah (UMKM) merupakan pilar utama perekonomian nasional Indonesia yang mencakup 64,6 juta unit usaha (98,67% dari total pelaku usaha nasional) dan menyerap hingga 89,04% angkatan kerja. Meskipun memiliki peran vital, tingkat adopsi teknologi dan kematangan digital pada sektor usaha mikro masih sangat rendah, di mana baru sekitar 13% hingga 20% yang telah berhasil masuk ke dalam rantai pasok ekonomi digital. Kendala utama bersumber dari keterbatasan permodalan untuk menyewa agensi perangkat lunak profesional, minimnya literasi digital, serta tingginya asimetri informasi antara kebutuhan riil bisnis dengan talenta teknologi yang tersedia.

Di sisi lain, perguruan tinggi di Indonesia menghasilkan ratusan ribu lulusan sarjana rumpun ilmu komputer dan sistem informasi setiap tahunnya yang menghadapi tantangan jurang kesiapan kerja (*talent readiness gap*) akibat minimnya portofolio industri terverifikasi dan pengalaman proyek berskala produksi riil. Berangkat dari fenomena kegagalan pasar (*market failure*) tersebut, inovasi platform digital **"SkillBridge"** (diakses melalui `https://skillbridge-tau-sand.vercel.app/`) hadir sebagai sistem kolaboratif berbasis kecerdasan buatan (*Artificial Intelligence*) dan arsitektur modern (*Decoupled Client-BaaS-AI*) yang mempertemukan kebutuhan digitalisasi UMKM dengan keahlian mahasiswa secara presisi.

Laporan akademis ini menganalisis secara komprehensif peran multidimensi pemerintah—baik pemerintah pusat melalui kementerian terkait maupun pemerintah daerah (Pemerintah Provinsi Jawa Timur dan Kota Surabaya)—dalam menopang dan mengorkestrasi ekosistem inovasi digital tersebut. Menggunakan kerangka teoritis *National Innovation Systems* (NIS), *Regional Innovation Systems* (RIS), serta model heliks inovasi kontemporer (*Quadruple Helix*), laporan ini mengevaluasi peran pemerintah dalam lima tipologi utama: **Regulator** (tata kelola dan regulasi data), **Fasilitator/Broker** (penghubung lintas entitas dan penyelarasan kurikulum Kampus Merdeka), **Katalisator** (pembentuk pasar awal dan stimulus program), **Investor/Funder** (skema matching fund dan subsidi stipend UMKM), serta **Operator/Penyedia Infrastruktur** (infrastruktur komputasi awan dan jaringan berkecepatan tinggi).

Melalui observasi dan pengujian sistem langsung secara mendalam menggunakan Chrome DevTools MCP pada portal aktif SkillBridge, dievaluasi alur interaksi dua sisi (*two-sided market*): sisi mitra UMKM (fitur perumusan brief proyek berbantuan Google Gemini AI, posting kebutuhan, pelacakan pelamar, talent search berbasis AI matching, dan review hasil kerja) dan sisi mahasiswa (eksplorasi pasar proyek, analisis keselarasan keahlian berbantuan AI, kolaborasi pada workspace interaktif terintegrasi, dan penerbitan portofolio terverifikasi). Berdasarkan temuan empiris, disusun analisis kesenjangan (*gap analysis*) dan rekomendasi kebijakan holistik jangka pendek, menengah, dan panjang guna mentransformasikan inisiatif berbasis platform digital menjadi lokomotif inovasi nasional yang berdaya saing dan berkelanjutan.

---

## DAFTAR ISI

- [HALAMAN JUDUL / COVER](#tugas-individu)
- [KATA PENGANTAR](#kata-pengantar)
- [RINGKASAN](#ringkasan)
- [DAFTAR ISI](#daftar-isi)
- [DAFTAR GAMBAR](#daftar-gambar)
- [DAFTAR TABEL](#daftar-tabel)
- [BAB I PENDAHULUAN](#bab-i-pendahuluan)
  - [1.1 Latar Belakang](#11-latar-belakang)
  - [1.2 Rumusan Masalah](#12-rumusan-masalah)
  - [1.3 Tujuan Penelitian dan Analisis](#13-tujuan-penelitian-dan-analisis)
  - [1.4 Manfaat Penelitian dan Analisis](#14-manfaat-penelitian-dan-analisis)
  - [1.5 Batasan Masalah](#15-batasan-masalah)
- [BAB II TINJAUAN PUSTAKA](#bab-ii-tinjauan-pustaka)
  - [2.1 Konsep dan Teori Ekosistem Inovasi (NIS dan RIS)](#21-konsep-dan-teori-ekosistem-inovasi-nis-dan-ris)
  - [2.2 Tipologi Kebijakan dan Peran Pemerintah dalam Inovasi](#22-tipologi-kebijakan-dan-peran-pemerintah-dalam-inovasi)
  - [2.3 Teori Triple Helix Menuju Quadruple Helix](#23-teori-triple-helix-menuju-quadruple-helix)
  - [2.4 Kesenjangan Keterampilan Digital dan Transformasi UMKM](#24-kesenjangan-keterampilan-digital-dan-transformasi-umkm)
  - [2.5 Inovasi Terbuka dan Peran AI dalam Platform Sistem Informasi](#25-inovasi-terbuka-dan-peran-ai-dalam-platform-sistem-informasi)
- [BAB III METODOLOGI ANALISIS DAN PROFIL OBJEK STUDI](#bab-iii-metodologi-analisis-dan-profil-objek-studi)
  - [3.1 Pendekatan dan Metodologi Analisis](#31-pendekatan-dan-metodologi-analisis)
  - [3.2 Profil Platform Inovasi Sistem Informasi: SkillBridge](#32-profil-platform-inovasi-sistem-informasi-skillbridge)
  - [3.3 Kerangka Analisis Interaksi Quadruple Helix pada SkillBridge](#33-kerangka-analisis-interaksi-quadruple-helix-pada-skillbridge)
- [BAB IV PEMBAHASAN DAN HASIL ANALISIS](#bab-iv-pembahasan-dan-hasil-analisis)
  - [4.1 Pemetaan Kebijakan Inovasi Pemerintah Indonesia dan Daerah](#41-pemetaan-kebijakan-inovasi-pemerintah-indonesia-dan-daerah)
  - [4.2 Evaluasi Empiris Fungsionalitas Platform SkillBridge](#42-evaluasi-empiris-fungsionalitas-platform-skillbridge)
    - [4.2.1 Landing Page dan Proposisi Nilai](#421-landing-page-dan-proposisi-nilai)
    - [4.2.2 Modul UMKM: Penyusunan Brief Berbantuan Gemini AI](#422-modul-umkm-penyusunan-brief-berbantuan-gemini-ai)
    - [4.2.3 Talent Search & Rekomendasi Kecocokan Berbasis AI](#423-talent-search--rekomendasi-kecocokan-berbasis-ai)
    - [4.2.4 Modul Mahasiswa: Marketplace dan Analisis Keselarasan Profil](#424-modul-mahasiswa-marketplace-dan-analisis-keselarasan-profil)
    - [4.2.5 Collaboration Workspace dan Evaluasi Deliverables](#425-collaboration-workspace-dan-evaluasi-deliverables)
  - [4.3 Analisis Peran Pemerintah dalam Mendukung Platform SkillBridge](#43-analisis-peran-pemerintah-dalam-mendukung-platform-skillbridge)
    - [4.3.1 Peran sebagai Regulator (Kepastian Hukum dan Tata Kelola)](#431-peran-sebagai-regulator-kepastian-hukum-dan-tata-kelola)
    - [4.3.2 Peran sebagai Fasilitator (Penyelarasan MBKM dan Pajak)](#432-peran-sebagai-fasilitator-penyelarasan-mbkm-dan-pajak)
    - [4.3.3 Peran sebagai Katalisator dan Funder (Matching Fund & Stipend)](#433-peran-sebagai-katalisator-dan-funder-matching-fund--stipend)
    - [4.3.4 Peran sebagai Penyedia Infrastruktur TIK dan Data](#434-peran-sebagai-penyedia-infrastruktur-tik-dan-data)
  - [4.4 Analisis Kesenjangan (Gap Analysis) Dukungan Pemerintah](#44-analisis-kesenjangan-gap-analysis-dukungan-pemerintah)
  - [4.5 Rekomendasi Strategi Formulasi Kebijakan Penguatan Ekosistem](#45-rekomendasi-strategi-formulasi-kebijakan-penguatan-ekosistem)
- [BAB V KESIMPULAN DAN SARAN](#bab-v-kesimpulan-dan-saran)
  - [5.1 Kesimpulan](#51-kesimpulan)
  - [5.2 Saran](#52-saran)
- [DAFTAR PUSTAKA](#daftar-pustaka)
- [LAMPIRAN](#lampiran)

---

## DAFTAR GAMBAR

| Nomor Gambar | Judul Gambar | Halaman |
| :---: | :--- | :---: |
| **Gambar 2.1** | Kerangka Model Quadruple Helix dalam Ekosistem Inovasi Digital | 10 |
| **Gambar 3.1** | Model Alur Interaksi Multi-Aktor SkillBridge dalam Ekosistem Inovasi | 18 |
| **Gambar 4.1** | Halaman Beranda (Landing Page) SkillBridge: Jembatan Kolaborasi Akademisi dan UMKM | 22 |
| **Gambar 4.2** | Dashboard Interaktif Mitra UMKM pada Platform SkillBridge | 23 |
| **Gambar 4.3** | Formulir Publikasi Kebutuhan Proyek Digitalisasi UMKM Berbantuan Gemini AI | 24 |
| **Gambar 4.4** | Fitur Talent Search & Rekomendasi Kecocokan Kandidat Berbasis AI Matchmaking | 25 |
| **Gambar 4.5** | Ruang Kerja Kolaboratif (Collaboration Workspace) Mahasiswa & UMKM dengan Manajemen Deliverables | 28 |
| **Gambar 4.6** | Dashboard Mahasiswa dengan Pelacakan Aktivitas Kolaborasi dan Portofolio Terverifikasi | 29 |

---

## DAFTAR TABEL

| Nomor Tabel | Judul Tabel | Halaman |
| :---: | :--- | :---: |
| **Tabel 2.1** | Tipologi Peran Pemerintah dalam Ekosistem Inovasi (Rothwell & Zegveld, 1981; Edler & Fagerberg, 2017) | 8 |
| **Tabel 2.2** | Perbandingan Karakteristik Model Triple Helix dan Quadruple Helix | 10 |
| **Tabel 3.1** | Matriks Peran Pemerintah Indonesia (Nasional & Daerah) dalam Ekosistem Inovasi Digital | 19 |
| **Tabel 4.1** | Pemetaan Fitur Platform SkillBridge terhadap Dimensi Dukungan Kebijakan Pemerintah | 30 |
| **Tabel 4.2** | Analisis Kesenjangan (Gap Analysis) Dukungan Pemerintah AS-IS vs Rekomendasi TO-BE untuk Platform SkillBridge | 34 |
| **Tabel L.1** | Matriks Hasil Pengujian Fungsionalitas Platform SkillBridge via Chrome DevTools | 45 |
| **Tabel L.2** | Skema Basis Data Relasional Utama SkillBridge pada Supabase (PostgreSQL 15+) | 47 |

---

# BAB I: PENDAHULUAN

### 1.1 Latar Belakang
Sektor Usaha Mikro, Kecil, dan Menengah (UMKM) merupakan tulang punggung dan katalisator fundamental perekonomian nasional Indonesia. Berdasarkan data resmi Kementerian Koperasi dan UKM Republik Indonesia, unit usaha mikro dan kecil merepresentasikan lebih dari 64,6 juta unit atau mencakup sekitar 98,67% dari keseluruhan populasi pelaku usaha di tanah air. Sektor ini memberikan kontribusi lebih dari 61% terhadap Produk Domestik Bruto (PDB) serta menyerap 89,04% dari total angkatan kerja nasional (Kementerian Koperasi dan UKM, 2021; Badan Pusat Statistik, 2025). Mengingat perannya yang sangat dominan, keberlanjutan dan ketahanan ekonomi nasional sangat bergantung pada daya saing dan produktivitas sektor UMKM.

Kendati memiliki kontribusi kuantitatif yang masif, mayoritas UMKM di Indonesia menghadapi perangkap produktivitas rendah (*low productivity trap*) akibat lambatnya proses transformasi digital. Laporan Katadata Insight Center (2024) serta Kementerian Komunikasi dan Informatika mencatat bahwa dari puluhan juta unit usaha mikro, baru sekitar 13% hingga 20% yang telah mengintegrasikan usahanya ke dalam ekosistem digital. Hambatan yang dihadapi pelaku usaha mikro bersifat struktural dan multidimensional: (1) keterbatasan likuiditas dan anggaran permodalan untuk mengakses jasa konsultansi atau agensi pengembang perangkat lunak profesional; (2) rendahnya indeks literasi digital dan kapabilitas teknis internal; serta (3) ketidakmampuan merumuskan kebutuhan teknis bisnis ke dalam spesifikasi teknologi informasi secara tepat.

Pada kutub yang berseberangan, institusi pendidikan tinggi di Indonesia meluluskan puluhan ribu sarjana dari bidang Sistem Informasi, Teknik Informatika, dan Ilmu Komputer setiap tahunnya. Namun, fenomena kesenjangan keterampilan kerja (*skill mismatch*) tetap menjadi problem kronis ketenagakerjaan terdidik. Lulusan perguruan tinggi kerap dinilai kekurangan pengalaman praktis dalam menangani kasus industri riil berskala produksi. Pembelajaran teoritis di ruang kelas sering kali berjarak dengan dinamika operasional sektor bisnis, sehingga mahasiswa memerlukan portofolio proyek terverifikasi yang mampu membuktikan kompetensi teknis, komunikasi bisnis, dan kemampuan penyelesaian masalah secara langsung.

Kondisi ketidaksesuaian ini merefleksikan kegagalan pasar (*market failure*) murni: UMKM sangat membutuhkan solusi digital terjangkau untuk menaikkan skala bisnisnya, sementara mahasiswa membutuhkan arena proyek industri nyata untuk membangun rekam jejak profesional, namun tidak ada saluran orkestrasi yang efisien untuk mempertemukan keduanya. Dalam literatur manajemen inovasi modern, mekanisme pasar bebas terbukti tidak mampu menyelesaikan disproporsi asimetri informasi ini secara mandiri (Trott, 2017). Di sinilah konsep Sistem Inovasi Nasional (*National Innovation Systems* - NIS) dan Sistem Inovasi Daerah (*Regional Innovation Systems* - RIS) menuntut kehadiran intervensi negara secara terencana (Freeman, 1987; Lundvall, 1992; Mazzucato, 2013).

Sebagai respon terobosan terhadap kesenjangan tersebut, platform digital inovatif bertajuk **SkillBridge** (dapat diakses pada `https://skillbridge-tau-sand.vercel.app/`) dikembangkan. SkillBridge dirancang sebagai ekosistem digital dua sisi (*two-sided collaborative platform*) yang memanfaatkan kecerdasan buatan (*Artificial Intelligence*) untuk mempertemukan problem riil UMKM dengan keahlian mahasiswa. Namun, keberhasilan implementasi platform inovasi semacam ini tidak dapat bertumpu pada inisiatif teknologi semata. Keberlanjutan ekosistem inovasi ini membutuhkan dukungan terpadu dari pemerintah dalam berbagai dimensi kebijakan: regulasi perlindungan data dan kontrak kerja mikro, fasilitasi integrasi kurikulum kampus, insentif finansial dan fiskal, serta penyediaan infrastruktur publik digital. Oleh karena itu, analisis mendalam mengenai peran pemerintah dalam mendukung ekosistem inovasi di tingkat nasional dan daerah menjadi sangat krusial untuk dikaji.

### 1.2 Rumusan Masalah
Berdasarkan latar belakang masalah yang telah dipaparkan, maka rumusan masalah dalam penelitian dan analisis ini dirumuskan ke dalam pertanyaan-pertanyaan penelitian berikut:
1. Bagaimana peran dan tipologi kebijakan pemerintah (baik pemerintah pusat maupun daerah) dalam mendukung dan mengorkestrasi ekosistem inovasi digital di Indonesia?
2. Bagaimana platform sistem informasi SkillBridge mengoperasionalkan model inovasi Quadruple Helix yang menyinergikan akademisi, pelaku usaha UMKM, mahasiswa, dan pemerintah?
3. Apa saja tantangan serta kesenjangan (*gap*) dukungan pemerintah yang saat ini dihadapi oleh platform kolaboratif kampus-UMKM seperti SkillBridge, dan bagaimana rekomendasi strategi formulasi kebijakan yang tepat untuk mengakselerasi keberlanjutannya?

### 1.3 Tujuan Penelitian dan Analisis
Adapun tujuan yang hendak dicapai melalui penyusunan laporan analisis ini adalah:
1. Menganalisis secara teoritis dan empiris tipologi peran pemerintah sebagai regulator, fasilitator, katalisator, investor/funder, dan penyedia infrastruktur dalam ekosistem inovasi nasional dan daerah.
2. Mengevaluasi fungsionalitas, arsitektur, dan nilai inovasi platform SkillBridge melalui observasi dan pengujian langsung sistem berbasis Chrome DevTools pada lingkungan produksi web.
3. Mengidentifikasi kesenjangan dukungan kebijakan yang ada serta menyusun rekomendasi strategi kebijakan publik (*policy recommendations*) yang terstruktur dan aplikatif bagi pemangku kepentingan ekosistem inovasi.

### 1.4 Manfaat Penelitian dan Analisis
Laporan analisis ini diharapkan dapat memberikan kontribusi manfaat teoritis dan praktis:
1. **Manfaat Teoretis / Akademis:** Memperkaya kajian literatur dalam bidang keilmuan Inovasi Sistem Informasi dan Teknologi, khususnya dalam penerapan teori National/Regional Innovation Systems, State Policies for Innovation, model Quadruple Helix, serta peranan teknologi kecerdasan buatan dalam memfasilitasi inovasi terbuka (*open innovation*).
2. **Manfaat Praktis bagi Pembuat Kebijakan:** Memberikan kerangka rekomendasi konkret bagi Kementerian Koperasi dan UKM, Kementerian Komunikasi dan Digital, Kementerian Pendidikan Tinggi, Sains, dan Teknologi, serta Pemerintah Daerah dalam merancang skema insentif, regulasi, dan platform intermediasi digital.
3. **Manfaat Praktis bagi Perguruan Tinggi dan Mahasiswa:** Memberikan gambaran model kolaborasi industri yang dapat diadopsi ke dalam program Merdeka Belajar Kampus Merdeka (MBKM), magang bersertifikat, dan perkuliahan berbasis proyek (*Project-Based Learning*).
4. **Manfaat Praktis bagi Pelaku UMKM:** Menjadi dasar advokasi agar pelaku UMKM memperoleh akses pendampingan digitalisasi yang terstruktur, terjangkau, dan didukung penuh oleh program bantuan pemerintah.

### 1.5 Batasan Masalah
Agar pembahasan tetap terarah dan fokus pada substansi kajian, maka batasan masalah ditetapkan sebagai berikut:
1. Fokus analisis kebijakan publik dibatasi pada kerangka kebijakan pemerintah Republik Indonesia (level nasional) dan Pemerintah Provinsi Jawa Timur serta Pemerintah Kota Surabaya (level daerah) pada periode tahun 2024 hingga 2026.
2. Objek studi kasus inovasi sistem informasi difokuskan pada platform web SkillBridge yang aktif pada tautan `https://skillbridge-tau-sand.vercel.app/`, mencakup interaksi fungsional akun UMKM (`sakha.imtinan@gmail.com`) dan akun Mahasiswa (`sakhasecond2@gmail.com`).
3. Aspek inovasi yang dianalisis dititikberatkan pada arsitektur sistem informasi, penerapan AI Talent Matchmaking (Google Gemini), alur kolaborasi workspace, serta implikasi keterlibatan multi-aktor dalam kerangka Quadruple Helix.

---

# BAB II: TINJAUAN PUSTAKA

### 2.1 Konsep dan Teori Ekosistem Inovasi (NIS dan RIS)
Konsep Sistem Inovasi Nasional (*National Innovation Systems* - NIS) pertama kali dikembangkan oleh para ekonom evolusioner seperti Christopher Freeman (1987), Bengt-Åke Lundvall (1992), dan Richard Nelson (1993). NIS didefinisikan sebagai jaringan institusi di sektor publik dan privat yang aktivitas dan interaksinya memicu, mengimpor, memodifikasi, dan mendifusikan teknologi baru di dalam batas-batas suatu negara. Teori ini menegaskan bahwa inovasi bukanlah peristiwa yang berdiri sendiri (*isolated linear process*), melainkan hasil dari proses pembelajaran interaktif yang kompleks antara perusahaan, lembaga riset, universitas, lembaga pembiayaan, dan aparatur pemerintah.

Dalam perkembangannya, Philip Cooke (2001) memperluas kerangka NIS ke tingkat wilayah melalui konsep Sistem Inovasi Daerah (*Regional Innovation Systems* - RIS). RIS menekankan bahwa konsentrasi geografis, kedekatan sosial-budaya, keunikan potensi lokal, dan desentralisasi kebijakan pemerintah daerah memiliki pengaruh yang sangat menentukan dalam memicu kluster inovasi (*innovation clusters*). Paul Trott (2017) dalam karyanya *Innovation Management and New Product Development* menggarisbawahi bahwa efektivitas sistem inovasi nasional maupun daerah sangat ditentukan oleh kapabilitas negara (*state capacity*) dalam merumuskan kebijakan iptek yang adaptif dan menyelaraskan transfer pengetahuan antar-organisasi.

### 2.2 Tipologi Kebijakan dan Peran Pemerintah dalam Inovasi
Menurut Roy Rothwell dan Walter Zegveld (1981) yang disempurnakan oleh Jakob Edler dan Jan Fagerberg (2017), instrumen kebijakan publik untuk inovasi dapat diklasifikasikan ke dalam sisi penawaran (*supply-side*), sisi permintaan (*demand-side*), dan instrumen lingkungan pendukung (*environmental/systemic instruments*). Mariana Mazzucato (2013) dalam *The Entrepreneurial State* mematahkan mitos bahwa peran negara hanya terbatas pada mengatasi kegagalan pasar. Sebaliknya, pemerintah dapat bertindak sebagai pengambil risiko awal (*early risk-taker*), pencipta pasar (*market creator*), dan investor visioner yang meletakkan fondasi terobosan teknologi mutakhir.

Dalam konteks ekosistem inovasi digital kontemporer, peran pemerintah dapat dikristalisasikan ke dalam 5 tipologi utama:

<p align="center"><b>Tabel 2.1 Tipologi Peran Pemerintah dalam Ekosistem Inovasi (Rothwell & Zegveld, 1981; Edler & Fagerberg, 2017)</b></p>

| No | Tipologi Peran | Fokus dan Definisi Intervensi | Instrumen Kebijakan Riil |
| :---: | :--- | :--- | :--- |
| 1 | **Regulator (Rule-Maker)** | Menetapkan regulasi hukum, standar keamanan, hak cipta, dan perlindungan privasi yang memberikan kepastian usaha. | UU Perlindungan Data Pribadi (PDP), standarisasi kontrak kerja digital, regulasi hak kekayaan intelektual (HKI). |
| 2 | **Fasilitator / Broker** | Menjadi jembatan kolaborasi lintas institusi, memfasilitasi temu-bisnis, dan menyelaraskan kurikulum pendidikan dengan industri. | Program Kampus Merdeka (MBKM), platform kurasi UMKM daerah, forum temu bisnis akademisi-industri. |
| 3 | **Katalisator (Stimulator)** | Memicu terciptanya inovasi baru melalui kompetisi, penghargaan, program inkubasi, dan sertifikasi talenta muda. | Digital Entrepreneurship Academy, program startup inkubator nasional, hackathon inovasi teknologi daerah. |
| 4 | **Investor & Funder** | Menyediakan suntikan modal langsung, hibah riset, skema matching fund, dan insentif pemotongan pajak (*tax deduction*). | Skema Kedaireka Matching Fund, subsidi kompensasi/stipend digitalisasi UMKM, Super Tax Deduction vokasi. |
| 5 | **Operator & Infrastruktur** | Membangun dan mengelola infrastruktur publik digital, jaringan telekomunikasi berkecepatan tinggi, dan pusat data. | Palapa Ring, Pusat Data Nasional (PDN), jaringan internet pedesaan, portal open data komoditas lokal. |

### 2.3 Teori Triple Helix Menuju Quadruple Helix
Henry Etzkowitz dan Loet Leydesdorff (2000) memperkenalkan Model Triple Helix yang mendalilkan bahwa inovasi berbasis pengetahuan (*knowledge-based economy*) dihasilkan dari interaksi spiral dinamis antara tiga pilar: Perguruan Tinggi (penghasil ilmu pengetahuan dan talenta), Industri (penerjemah nilai komersial), dan Pemerintah (regulator dan penjamin stabilitas). Namun, seiring dengan penetrasi internet dan demokratisasi teknologi informasi, model Triple Helix dinilai belum mencerminkan partisipasi aktif masyarakat pengguna.

Elias Carayannis dan David Campbell (2009) lantas menyempurnakannya menjadi Model Quadruple Helix dengan memasukkan pilar keempat, yaitu *Civil Society* (masyarakat, pengguna akhir, dan komunitas talenta muda/mahasiswa). Dalam model ini, mahasiswa bukan sekadar objek pasif dalam kurikulum kampus, melainkan aktor inovator aktif yang mampu meng-ko-kreasikan nilai (*value co-creation*) bersama pelaku usaha. Hubungan keempat entitas ini divisualisasikan pada Gambar 2.1 dan perbandingannya dirangkum pada Tabel 2.2.

<p align="center">
  <img src="../template_assets/diagrams/diagram_2_1_quadruple_helix.png" alt="Kerangka Model Quadruple Helix dalam Ekosistem Inovasi Digital" width="600" /><br>
  <b>Gambar 2.1 Kerangka Model Quadruple Helix dalam Ekosistem Inovasi Digital</b>
</p>

<p align="center"><b>Tabel 2.2 Perbandingan Karakteristik Model Triple Helix dan Quadruple Helix</b></p>

| Dimensi | Model Triple Helix (Tradisional) | Model Quadruple Helix (Modern) |
| :--- | :--- | :--- |
| **Aktor Terlibat** | 3 Aktor: Pemerintah, Perguruan Tinggi, dan Korporasi/Industri besar. | 4 Aktor: Pemerintah, Kampus, Industri/UMKM, dan Civil Society (Mahasiswa/Masyarakat). |
| **Orientasi Inovasi** | Top-Down, transfer teknologi linier dari laboratorium kampus ke korporasi. | Bottom-Up & Interaktif, inovasi sosial berbasis kebutuhan riil pengguna akar rumput. |
| **Posisi Mahasiswa** | Objek pembelajaran pasif yang disiapkan memenuhi lowongan kerja industri. | Subjek inovator aktif, ko-kreator solusi digital, dan penggerak ekonomi mikro. |
| **Peran Pemerintah** | Fasilitator administratif dan regulator formal antara kampus dan pabrik. | Orkestrator ekosistem digital terbuka, pengayom talenta muda, dan katalisator inklusif. |
| **Relevansi Sektor** | Lebih condong ke sektor manufaktur dan industri teknologi padat modal. | Sangat relevan untuk pemberdayaan UMKM, ekonomi digital, dan platform kolaborasi. |

### 2.4 Kesenjangan Keterampilan Digital dan Transformasi UMKM
Kesenjangan digital (*digital divide*) pada sektor UMKM di negara berkembang bukan lagi semata-mata masalah akses fisik terhadap perangkat keras (*first-level digital divide*), melainkan telah bergeser ke ranah kesenjangan kapabilitas penggunaan dan penciptaan nilai tambah (*second-level digital divide*) (van Deursen & van Dijk, 2019). Teori *Absorptive Capacity* dari Wesley Cohen dan Daniel Levinthal (1990) menyatakan bahwa kemampuan suatu organisasi untuk mengenali nilai informasi baru, mengasimilasinya, dan menerapkannya untuk tujuan komersial sangat ditentukan oleh pengetahuan dasar yang telah dimiliki sebelumnya. Pelaku usaha mikro dengan latar belakang pendidikan terbatas memiliki *absorptive capacity* yang rendah terhadap tren rekayasa perangkat lunak modern, arsitektur cloud, maupun analisis data pelanggan.

Akibatnya, penyediaan aplikasi digital generik di pasar sering kali gagal diadopsi secara berkelanjutan. UMKM membutuhkan pendampingan teknis intensif yang dipersonalisasi sesuai skala usahanya. Kolaborasi langsung dengan mahasiswa sistem informasi yang memiliki pemahaman teoritis mutakhir menjadi jembatan paling rasional untuk mendongkrak kapasitas serap teknologi UMKM tanpa membebani keuangan mereka.

### 2.5 Inovasi Terbuka dan Peran AI dalam Platform Sistem Informasi
Paradigma Inovasi Terbuka (*Open Innovation*) yang dicetuskan oleh Henry Chesbrough (2003) menekankan bahwa organisasi yang cerdas tidak boleh hanya mengandalkan riset internal mereka sendiri, melainkan harus memanfaatkan jalur pengetahuan eksternal untuk mempercepat inovasi. Dalam lanskap sistem informasi modern, platform digital dua sisi bertindak sebagai perantara inovasi terbuka (*open innovation intermediaries*).

Integrasi *Large Language Models* (LLM) seperti Google Gemini dan algoritma *recommendation engine* merevolusi efisiensi platform kolaboratif. Bahasa keluhan bisnis UMKM yang sering kali ambigu (misalnya *"usaha saya sepi pembeli dan pencatatan kas sering selisih"*) dapat diproses melalui Natural Language Processing (NLP) menjadi rumusan masalah digital terstruktur (misalnya modul POS pembukuan kas dan optimasi Google Business Profile). Selanjutnya, model pencocokan cerdas menghitung keselarasan semantik antara kebutuhan tersebut dengan atribut keahlian mahasiswa, sehingga mengurangi friksi transaksi dan kegagalan kolaborasi (*transaction cost reduction*).

---

# BAB III: METODOLOGI ANALISIS DAN PROFIL OBJEK STUDI

### 3.1 Pendekatan dan Metodologi Analisis
Laporan akademis ini disusun menggunakan pendekatan deskriptif kualitatif analitis yang diperkuat dengan teknik triangulasi data, meliputi: (1) studi kebijakan dokumen publik terkait regulasi inovasi dan UMKM di tingkat nasional dan daerah; (2) observasi empiris dan pengujian antarmuka sistem (*system walkthrough*) pada lingkungan produksi platform SkillBridge; serta (3) analisis komparatif berbasis kerangka manajemen inovasi sistem informasi.

Observasi sistem dilakukan secara interaktif menggunakan Chrome DevTools Model Context Protocol (MCP) terhadap aplikasi web SkillBridge yang di-deploy secara publik pada `https://skillbridge-tau-sand.vercel.app/`. Dua peran pengguna aktif diuji secara mendalam:
- **Akun Mitra UMKM (`sakha.imtinan@gmail.com`)**: Digunakan untuk menguji alur pembuatan proyek digitalisasi, pengujian fitur perumusan brief berbantuan Gemini AI, manajemen pelamar, pencarian mahasiswa melalui Talent Search, serta peninjauan hasil kerja pada ruang kerja (*review workspace*).
- **Akun Talenta Mahasiswa (`sakhasecond2@gmail.com`)**: Digunakan untuk menguji navigasi katalog marketplace proyek industri, analisis kecocokan profil pelamar via AI Matchmaker, interaksi ruang kerja kolaborasi (*workspace*), penyerahan tautan deliverable, dan akumulasi rekam jejak portofolio.

### 3.2 Profil Platform Inovasi Sistem Informasi: SkillBridge
Platform SkillBridge adalah sistem informasi kolaborasi berbasis web yang dirancang khusus untuk memotong rantai birokrasi dan memediasi kerja sama antara mahasiswa perguruan tinggi dengan pelaku usaha mikro di Indonesia. Visi SkillBridge adalah *"Menciptakan ekosistem kolaboratif di mana institusi pendidikan tinggi dan pelaku usaha lokal tumbuh bersama, mendorong inovasi, dan menggerakkan dampak ekonomi berkelanjutan di seluruh penjuru negeri."* Misinya adalah mempercepat digitalisasi UMKM sekaligus mengasah portofolio profesional mahasiswa melalui proyek berskala industri nyata.

Secara teknis, platform ini dibangun menggunakan arsitektur Decoupled Client-BaaS-AI yang efisien dan modular:
1. **Frontend Tier:** Memanfaatkan standar web murni (Semantic HTML5, Modern CSS Variables, dan Vanilla JavaScript ES6+) yang ringan, ramah aksesibilitas W3C, dan bebas dari beban kompilasi bundler yang kompleks.
2. **Backend-as-a-Service (BaaS) Tier:** Didukung oleh platform Supabase dengan basis data relasional PostgreSQL 15+, dilengkapi dengan 12 tabel ternormalisasi (3NF), integritas referensial Foreign Key, Row-Level Security (RLS) untuk isolasi data pengguna, dan engine Supabase Realtime (CDC WebSocket) untuk fitur pesan instan sub-300ms.
3. **AI Microservice Tier:** Ditenagai oleh Google Gemini 3.8 Flash SDK melalui REST API Python (FastAPI/Uvicorn) yang menjalankan algoritma evaluasi keselarasan profil mahasiswa terhadap kebutuhan proyek UMKM secara otomatis.

### 3.3 Kerangka Analisis Interaksi Quadruple Helix pada SkillBridge
Platform SkillBridge mengoperasionalkan empat simpul heliks inovasi ke dalam sebuah alur kerja digital yang terpadu dan saling menguatkan. Diagram alur interaksi multi-aktor ini digambarkan secara skematis pada Gambar 3.1:

<p align="center">
  <img src="../template_assets/diagrams/diagram_3_1_interaction_flow.png" alt="Model Alur Interaksi Multi-Aktor SkillBridge dalam Ekosistem Inovasi" width="600" /><br>
  <b>Gambar 3.1 Model Alur Interaksi Multi-Aktor SkillBridge dalam Ekosistem Inovasi</b>
</p>

Matriks keterlibatan dan kontribusi masing-masing tingkatan pemerintah dalam mendukung alur ekosistem inovasi ini dipetakan pada Tabel 3.1:

<p align="center"><b>Tabel 3.1 Matriks Peran Pemerintah Indonesia (Nasional & Daerah) dalam Ekosistem Inovasi Digital</b></p>

| Entitas Pemerintah | Fokus Kebijakan Inovasi | Bentuk Dukungan terhadap Ekosistem Kampus-UMKM |
| :--- | :--- | :--- |
| **Kementerian Koperasi dan UKM RI** | Akselerasi Digitalisasi UMKM Nasional | Penyediaan basis data profil UMKM, program subsidi sertifikasi usaha, dan fasilitasi pameran produk mikro. |
| **Kemenkomdigi RI** | Transformasi Digital & Literasi TIK | Penggelaran infrastruktur Palapa Ring, beasiswa Digital Talent Scholarship (DTS), dan regulasi keamanan siber. |
| **Kemendikbudristek / Dikti** | Link and Match Pendidikan Tinggi | Regulasi Merdeka Belajar Kampus Merdeka (MBKM), hak konversi 20 SKS magang/studi independen, dan hibah Matching Fund. |
| **Pemerintah Provinsi Jawa Timur** | Pertumbuhan Ekonomi Daerah Inklusif | Program Millennial Job Center (MJC), fasilitas Rumah Kurasi, dan program kredit usaha mikro berbunga murah. |
| **Pemerintah Kota Surabaya** | Surabaya Smart City & Startup Hub | Klinik Bisnis UMKM di sentra kelurahan, penyediaan co-working space Koridor gratis, dan integrasi Surabaya Single Window (SSW). |

---

# BAB IV: PEMBAHASAN DAN HASIL ANALISIS

### 4.1 Pemetaan Kebijakan Inovasi Pemerintah Indonesia dan Daerah
Dalam lanskap pembangunan nasional, pemerintah Indonesia telah menetapkan transformasi digital sebagai agenda prioritas sebagaimana tertuang dalam Rencana Pembangunan Jangka Menengah Nasional (RPJMN) 2020-2024 dan Peta Jalan Indonesia Digital 2024-2045. Di tingkat pusat, inisiatif Kementerian Koperasi dan UKM berfokus pada target ambisius mendigitalkan 30 juta UMKM, sementara Kementerian Komunikasi dan Digital (Kemenkomdigi) gencar meningkatkan literasi digital dasar hingga menengah.

Namun, telaah kebijakan menunjukkan adanya fenomena *"policy silo"* (kebijakan yang terkotak-kotak antar-kementerian). Kementerian Koperasi fokus pada pembinaan pelaku usaha, Kementerian Komdigi fokus pada infrastruktur kabel optik dan pelatihan digital generik, sedangkan Kemendikbudristek fokus pada reformasi kurikulum pendidikan tinggi. Sinergi operasional yang mempertemukan mahasiswa sebagai penyedia solusi langsung bagi UMKM masih sangat minim diakomodasi dalam kebijakan terintegrasi.

Di tingkat daerah, Pemerintah Provinsi Jawa Timur telah menunjukkan kepeloporan melalui program Millennial Job Center (MJC) yang dirancang untuk memberikan penugasan proyek profesional lokal kepada generasi muda. Kota Surabaya sebagai episentrum ekonomi Jawa Timur juga menyediakan fasilitas inkubasi publik dan ruang kerja bersama (Koridor Coworking Space) yang dapat diakses cuma-cuma oleh pegiat inovasi digital. Kendati demikian, program-program daerah ini sering terkendala pada ketiadaan platform manajemen proyek digital yang terotomatisasi, transparan, dan terukur. Di sinilah platform inovasi mandiri seperti SkillBridge memiliki nilai tawar strategis yang luar biasa untuk diadopsi sebagai platform enabler publik.

### 4.2 Evaluasi Empiris Fungsionalitas Platform SkillBridge
Melalui serangkaian pengujian langsung sistem web SkillBridge menggunakan Chrome DevTools MCP, diperoleh hasil evaluasi mendalam terhadap fitur-fitur utama platform yang merepresentasikan interaksi dunia usaha dan akademisi:

#### 4.2.1 Landing Page dan Proposisi Nilai
Halaman beranda (*landing page*) SkillBridge (Gambar 4.1) secara lugas memproklamirkan proposisi nilainya: *"Bridge Your Skills, Empower Local Businesses - A collaborative platform where academic rigor meets entrepreneurial agility."* Antarmuka web menyajikan penjelasan komprehensif mengenai misi mempertemukan mahasiswa pencari portofolio riil dengan UMKM yang membutuhkan layanan teknologi profesional, dilengkapi pusat bantuan (FAQ) interaktif dan direktori proyek terbuka.

<p align="center">
  <img src="../SkillBridge-Rework/UI_Long_Images/01_landing_page.png" alt="Halaman Beranda SkillBridge" width="600" /><br>
  <b>Gambar 4.1 Halaman Beranda (Landing Page) SkillBridge: Jembatan Kolaborasi Akademisi dan UMKM</b>
</p>

#### 4.2.2 Modul UMKM: Penyusunan Brief Berbantuan Gemini AI
Setelah masuk menggunakan akun UMKM (Khaei - `sakha.imtinan@gmail.com`), dashboard menyajikan ringkasan performa kolaborasi secara real-time (Gambar 4.2), mencakup jumlah proyek aktif, total pelamar, status rekrutmen, dan riwayat penyelesaian pekerjaan. Fitur paling inovatif pada modul UMKM adalah formulir pembuatan proyek (*Create Project* - Gambar 4.3). Menyadari bahwa pelaku usaha mikro sering mengalami hambatan literasi teknis dalam merumuskan kebutuhan sistem, platform menyematkan tombol integrasi kecerdasan buatan: **"✨ Bantu Buat Brief dengan AI"** berbasis Google Gemini.

<p align="center">
  <img src="../SkillBridge-Rework/UI_Long_Images/10_umkm_dashboard.png" alt="Dashboard Interaktif Mitra UMKM" width="600" /><br>
  <b>Gambar 4.2 Dashboard Interaktif Mitra UMKM pada Platform SkillBridge</b>
</p>

Fitur AI ini membimbing UMKM menerjemahkan kendala bisnis informal (seperti *"tampilan website lambat dan sulit digunakan di HP"*) menjadi spesifikasi teknis profesional (UI/UX Redesign, Mobile Responsiveness, Optimasi Aset Gambar), estimasi anggaran kompensasi (stipend Rp 1.000.000 - Rp 5.000.000), batas waktu pengerjaan yang realistis, serta penandaan keahlian wajib (misalnya Figma, HTML/CSS, Tailwind). Inovasi ini secara radikal memangkas asimetri informasi pada fase awal perumusan proyek.

<p align="center">
  <img src="../SkillBridge-Rework/UI_Long_Images/12_umkm_create_project.png" alt="Formulir Publikasi Kebutuhan Proyek Digitalisasi UMKM" width="600" /><br>
  <b>Gambar 4.3 Formulir Publikasi Kebutuhan Proyek Digitalisasi UMKM Berbantuan Gemini AI</b>
</p>

#### 4.2.3 Talent Search & Rekomendasi Kecocokan Berbasis AI
Pada halaman Talent Search (Gambar 4.4), UMKM tidak hanya dapat mencari talenta mahasiswa secara manual berdasarkan universitas dan program studi (seperti mahasiswa Sistem Informasi Universitas Airlangga), tetapi juga dapat mengaktifkan fitur cerdas **"Run AI Matching"**. Algoritma AI menganalisis deskripsi kebutuhan proyek terhadap basis data keahlian dan riwayat portofolio mahasiswa, menghasilkan persentase kecocokan (*suitability score*) objektif serta argumen rekomendasi mengapa mahasiswa tersebut layak diundang berkolaborasi.

<p align="center">
  <img src="../SkillBridge-Rework/UI_Long_Images/14_umkm_talent_search.png" alt="Fitur Talent Search dan AI Matchmaking" width="600" /><br>
  <b>Gambar 4.4 Fitur Talent Search & Rekomendasi Kecocokan Kandidat Berbasis AI Matchmaking</b>
</p>

#### 4.2.4 Modul Mahasiswa: Marketplace dan Analisis Keselarasan Profil
Beralih ke akun Mahasiswa (Sakha - `sakhasecond2@gmail.com`), antarmuka menyajikan dashboard mahasiswa lengkap dengan pelacakan komprehensif atas aktivitas kolaborasi (Gambar 4.6), akumulasi skor portofolio, serta grafik riwayat aktivitas mingguan. Mahasiswa dapat menjelajahi katalog pasar proyek industri (*Marketplace*) yang dapat difilter berdasarkan rumpun keahlian seperti Web Development, Mobile App, UI/UX Design, dan Digital Marketing.

Sebelum mengajukan lamaran, mahasiswa dapat memanfaatkan fitur **"✨ SkillBridge AI Matchmaker"** pada halaman detail proyek untuk mengevaluasi sejauh mana profil dan keahlian yang dimilikinya selaras dengan ekspektasi UMKM. Fitur ini menyajikan analisis kekuatan dan area pengembangan secara instan, sehingga melatih mahasiswa untuk bersikap realistis dan adaptif terhadap standar industri.

#### 4.2.5 Collaboration Workspace dan Evaluasi Deliverables
Ketika lamaran disetujui oleh mitra UMKM, sistem secara otomatis menginisialisasi *Collaboration Workspace* khusus (Gambar 4.5). Di ruang kerja terintegrasi ini, mahasiswa dan pemilik UMKM dapat berkomunikasi langsung melalui chat real-time, menyepakati rincian target deliverable, serta mengunggah tautan bukti hasil pekerjaan berskala industri (seperti tautan repositori GitHub, berkas desain Figma, dokumen teknis, atau website aktif). Setelah deliverable diperiksa dan disetujui oleh UMKM, proyek resmi dinyatakan selesai (*Completed*), dan sistem mencatat pencapaian tersebut ke dalam portofolio terverifikasi mahasiswa.

<p align="center">
  <img src="../SkillBridge-Rework/UI_Long_Images/08_student_workspace.png" alt="Ruang Kerja Kolaboratif Mahasiswa dan UMKM" width="600" /><br>
  <b>Gambar 4.5 Ruang Kerja Kolaboratif (Collaboration Workspace) Mahasiswa & UMKM dengan Manajemen Deliverables</b>
</p>

<p align="center">
  <img src="../SkillBridge-Rework/UI_Long_Images/06_student_dashboard.png" alt="Dashboard Mahasiswa dan Portofolio" width="600" /><br>
  <b>Gambar 4.6 Dashboard Mahasiswa dengan Pelacakan Aktivitas Kolaborasi dan Portofolio Terverifikasi</b>
</p>

### 4.3 Analisis Peran Pemerintah dalam Mendukung Platform SkillBridge
Berdasarkan hasil pengujian empiris fungsionalitas SkillBridge, keberlanjutan dan perluasan dampak inovasi platform ini sangat bergantung pada intervensi kebijakan pemerintah. Pemetaan peran pemerintah terhadap fitur-fitur teknis SkillBridge disajikan pada Tabel 4.1:

<p align="center"><b>Tabel 4.1 Pemetaan Fitur Platform SkillBridge terhadap Dimensi Dukungan Kebijakan Pemerintah</b></p>

| Dimensi Peran | Komponen Fitur SkillBridge | Intervensi Kebijakan Pemerintah yang Dibutuhkan |
| :--- | :--- | :--- |
| **Regulator** | Autentikasi akun, data profil, dan deliverables. | Standar kepatuhan UU No. 27/2022 (UU PDP), klausul kontrak kerja mikro digital, dan perlindungan Hak Cipta atas kode/desain mahasiswa. |
| **Fasilitator** | Integrasi profil mahasiswa dan sertifikasi portofolio. | Penyelarasan kebijakan konversi SKS MBKM Kemendikbudristek (1 proyek industri = 3-4 SKS mata kuliah praktik) dan sertifikat resmi kedinasan. |
| **Katalisator** | Penerbitan brief digitalisasi oleh UMKM lokal. | Gerakan sadar digital daerah, kompetisi digitalisasi toko rakyat, dan insentif pendaftaran legalitas NIB bagi UMKM peserta. |
| **Investor & Funder** | Skema anggaran kompensasi (stipend) pada proyek mikro. | Skema matching fund atau subsidi stipend dari APBD/APBN sehingga UMKM mikro tidak dibebani biaya kompensasi penuh, serta Super Tax Deduction. |
| **Infrastruktur** | Hosting cloud, database PostgreSQL, dan API microservice AI. | Penyediaan akses Pusat Data Nasional (PDN), kuota API model AI berdaulat nasional, dan perluasan jaringan broadband sentra UMKM. |

#### 4.3.1 Peran sebagai Regulator (Kepastian Hukum dan Tata Kelola)
Sebagai regulator, pemerintah memegang peran sentral dalam menciptakan kepastian hukum (*legal certainty*). Transaksi kolaborasi antara mahasiswa dan UMKM pada platform SkillBridge melibatkan pertukaran data rahasia bisnis dan data pribadi (NIK, email, data penjualan). Pemerintah berkewajiban menegakkan regulasi turunan UU Perlindungan Data Pribadi (UU PDP) serta menetapkan template Kontrak Kerja Mandiri Mikro (*Micro-Gig Employment Agreement*) digital berstandar nasional. Regulasi ini penting untuk melindungi hak cipta intelektual atas karya perangkat lunak mahasiswa sekaligus melindungi pelaku UMKM dari potensi kebocoran data operasional bisnis.

#### 4.3.2 Peran sebagai Fasilitator (Penyelarasan MBKM dan Pajak)
Pemerintah melalui Kementerian Pendidikan Tinggi, Sains, dan Teknologi dapat memfasilitasi legalitas konversi Satuan Kredit Semester (SKS) bagi mahasiswa yang menuntaskan proyek industri di SkillBridge. Apabila sebuah proyek pengerjaan sistem informasi web atau audit keamanan siber diakui resmi setara dengan 3 hingga 6 SKS mata kuliah pilihan, maka motivasi partisipasi mahasiswa akan melonjak secara eksponensial. Selain itu, pemerintah dapat menerapkan Peraturan Pemerintah (PP) No. 45/2019 tentang *Super Tax Deduction* hingga 200% bagi pelaku usaha yang membiayai dan memfasilitasi kegiatan vokasi atau proyek mahasiswa.

#### 4.3.3 Peran sebagai Katalisator dan Funder (Matching Fund & Subsidi Stipend)
Salah satu temuan krusial pada platform SkillBridge adalah adanya batas minimal kompensasi stipend proyek (Rp 500.000 hingga Rp 5.000.000). Bagi usaha mikro ultra-bawah di perkampungan, nominal Rp 1.000.000 masih dirasakan sebagai beban pengeluaran yang signifikan. Pemerintah dapat bertindak sebagai investor dengan meluncurkan skema Subsidi Stipend Digitalisasi UMKM (misalnya pemerintah menanggung 50% atau 70% dari nilai kompensasi proyek melalui dana APBD/APBN). Skema matching fund ini akan menciptakan ledakan penyerapan proyek dan mengeliminasi hambatan finansial bagi usaha mikro.

#### 4.3.4 Peran sebagai Penyedia Infrastruktur TIK dan Data
Pemerintah daerah (Dinas Kominfo Provinsi Jawa Timur dan Kota Surabaya) dapat menyediakan dukungan infrastruktur komputasi awan yang terpusat di Pusat Data Nasional (PDN) atau server pemerintah daerah untuk meng-host sistem backend dan basis data platform inovasi ini. Lebih jauh lagi, integrasi API antara basis data UMKM resmi pemerintah (misalnya data perizinan OSS dan database UMKM binaan dinas koperasi) dengan SkillBridge akan mempermudah verifikasi legalitas mitra bisnis dan mencegah terjadinya proyek fiktif.

### 4.4 Analisis Kesenjangan (Gap Analysis) Dukungan Pemerintah
Berdasarkan observasi kondisi lapangan saat ini (kondisi AS-IS), teridentifikasi sejumlah kesenjangan mendasar antara kebutuhan ideal ekosistem inovasi dengan realisasi dukungan pemerintah:

<p align="center"><b>Tabel 4.2 Analisis Kesenjangan (Gap Analysis) Dukungan Pemerintah AS-IS vs Rekomendasi TO-BE untuk Platform SkillBridge</b></p>

| Dimensi Kebijakan | Kondisi Saat Ini (AS-IS) | Kondisi Sasaran yang Diharapkan (TO-BE) | Prioritas Tindakan |
| :--- | :--- | :--- | :---: |
| **Kerangka Regulasi** | Belum ada regulasi baku terkait perlindungan kerja proyek industri mikro mahasiswa; hubungan kerja bersifat informal tanpa jaminan hukum formal. | Terbitnya Peraturan Menteri tentang Standar Kolaborasi Proyek Mandiri Mahasiswa dan UMKM serta perlindungan HKI digital. | Tinggi (Urgen) |
| **Pengakuan Akademik** | Konversi SKS proyek riil lepas bergantung pada diskresi prodi dan belum terintegrasi otomatis ke pangkalan data perguruan tinggi. | Standardisasi konversi otomatis portofolio terverifikasi SkillBridge ke dalam Surat Keterangan Pendamping Ijazah (SKPI) dan SKS nasional. | Tinggi |
| **Skema Pembiayaan** | Pendanaan stipend sepenuhnya dibebankan kepada UMKM secara mandiri; tidak ada insentif pembiayaan dari pemerintah daerah. | Peluncuran skema Dana Padanan (Matching Grant) dari APBD untuk menyubsidi 60% kompensasi proyek mikro. | Sangat Tinggi |
| **Integrasi Data** | Platform beroperasi secara terisolasi; data UMKM belum terverifikasi secara silang dengan Nomor Induk Berusaha (NIB) pemerintah. | Integrasi API terpadu dengan sistem Online Single Submission (OSS) Kementerian Investasi dan dinas koperasi daerah. | Sedang |
| **Infrastruktur AI** | Platform menggunakan model AI komersial global (Google Gemini) yang bergantung pada kuota API pengembang privat. | Penyediaan komputasi GPU awan nasional dan dukungan program LLM berbahasa Indonesia dari BRIN / Komdigi. | Sedang |

### 4.5 Rekomendasi Strategi Formulasi Kebijakan Penguatan Ekosistem
Untuk menjembatani kesenjangan tersebut dan memastikan ekosistem inovasi seperti SkillBridge dapat berkembang secara berkelanjutan, dirumuskan strategi kebijakan komprehensif dalam tiga horizon waktu:
1. **Strategi Jangka Pendek (0 - 12 Bulan): Konsolidasi Regulasi dan Pilot Project Daerah**
   - Pemerintah Kota Surabaya dan Pemerintah Provinsi Jawa Timur melakukan kerja sama percontohan (*pilot project*) dengan mengadopsi SkillBridge sebagai platform resmi penghubung UMKM binaan dinas dengan mahasiswa perguruan tinggi di Surabaya (seperti Universitas Airlangga, ITS, dan UPN Veteran Jatim).
   - Menerbitkan pedoman standar perlindungan hak kekayaan intelektual (HKI) dan template kontrak digital ramah UMKM yang disahkan oleh biro hukum pemerintah daerah.
2. **Strategi Jangka Menengah (1 - 3 Tahun): Institusionalisasi Insentif Finansial dan SKS Nasional**
   - Mengalokasikan dana hibah stimulan khusus (*Digital MSME Voucher Program*) melalui kerja sama Kemenkop UKM dan LPDP, di mana setiap UMKM terverifikasi mendapatkan subsidi voucher Rp 2.000.000 untuk mempekerjakan tim proyek mahasiswa di SkillBridge.
   - Kemendikbudristek melegitimasi integrasi dashboard SkillBridge ke dalam platform Kampus Merdeka Mandiri, sehingga rekam jejak penyelesaian proyek langsung tersinkronisasi dengan sistem Pangkalan Data Pendidikan Tinggi (PDDikti).
3. **Strategi Jangka Panjang (3 - 5 Tahun): Pembentukan Sovereign Digital Innovation Ecosystem**
   - Mengintegrasikan platform kolaborasi ini ke dalam Arsitektur Sistem Pemerintahan Berbasis Elektronik (SPBE) Nasional, menghubungkannya dengan identitas digital kependudukan (Digital ID) dan sistem perizinan berusaha nasional.
   - Menyediakan infrastruktur kecerdasan buatan nasional (*National AI Infrastructure*) melalui Badan Riset dan Inovasi Nasional (BRIN) untuk mendukung algoritma rekomendasi talenta yang berdaulat, aman, dan berdaya jangkau nusantara.

---

# BAB V: KESIMPULAN DAN SARAN

### 5.1 Kesimpulan
Berdasarkan keseluruhan analisis teoritis, telaah kebijakan, dan evaluasi empiris terhadap platform sistem informasi kolaborasi SkillBridge, dapat ditarik beberapa kesimpulan pokok sebagai berikut:
1. Peran pemerintah merupakan faktor penentu yang tidak tergantikan (*sine qua non*) dalam ekosistem inovasi nasional maupun daerah. Transformasi digital pada sektor UMKM tidak dapat terjadi secara otomatis hanya melalui mekanisme pasar bebas. Pemerintah harus hadir dalam lima spektrum peran terpadu: sebagai Regulator (menjamin kepastian hukum dan privasi data), Fasilitator (menghubungkan kampus dengan industri melalui pengakuan kurikulum MBKM), Katalisator (memicu permintaan inovasi di akar rumput), Investor/Funder (menyediakan subsidi kompensasi dan matching fund), serta Operator/Penyedia Infrastruktur (menjamin konektivitas internet dan komputasi awan yang merata).
2. Platform SkillBridge (`https://skillbridge-tau-sand.vercel.app/`) berhasil mendemonstrasikan implementasi operasional dari model inovasi Quadruple Helix yang menyinergikan Perguruan Tinggi, Pelaku Usaha UMKM, Komunitas Mahasiswa, dan Pemerintah. Berdasarkan pengujian langsung dengan akun UMKM dan akun Mahasiswa, platform terbukti efektif memangkas asimetri informasi melalui fitur formulir brief proyek berbantuan Gemini AI, algoritma AI Talent Matchmaking, katalog marketplace terkurasi, dan ruang kerja kolaborasi digital (*workspace*) yang transparan.
3. Kendati memiliki potensi inovasi yang sangat besar, implementasi platform ini masih menghadapi kesenjangan kebijakan struktural (*structural policy gap*), khususnya ketiadaan kerangka regulasi formal terkait proyek lepas mikro mahasiswa, belum tersinkronisasinya pengakuan konversi SKS nasional, serta beban pembiayaan stipend yang masih ditanggung mandiri oleh pelaku usaha mikro. Formulasi kebijakan terintegrasi lintas kementerian dan dukungan pemerintah daerah mutlak diperlukan guna mentransformasikan inovasi rintisan ini menjadi instrumen pemberdayaan ekonomi nasional yang masif.

### 5.2 Saran
Sebagai tindak lanjut dari temuan analisis, diajukan beberapa saran aplikatif bagi para pemangku kepentingan:
1. **Bagi Pemerintah Pusat (Kemenkop UKM, Kemenkomdigi, dan Kemendikbudristek):**
   Perlu segera dibentuk gugus tugas bersama (*joint inter-ministerial task force*) untuk menyusun regulasi terintegrasi mengenai magang mandiri dan proyek digital mikro UMKM. Program beasiswa dan subsidi pendanaan dari LPDP atau Kemenkop UKM hendaknya dialokasikan secara spesifik untuk menyubsidi kompensasi talenta mahasiswa yang membantu digitalisasi usaha mikro.
2. **Bagi Pemerintah Daerah (Pemerintah Provinsi Jawa Timur dan Kota Surabaya):**
   Dinas Koperasi dan Dinas Kominfo disarankan mengintegrasikan basis data UMKM binaan daerah ke dalam platform SkillBridge, menyediakan co-working space resmi sebagai pusat pendampingan fisik, serta mengalokasikan anggaran stimulus daerah untuk program kompetisi inovasi digital mikro.
3. **Bagi Institusi Perguruan Tinggi (Universitas Airlangga):**
   Program Studi Sistem Informasi dan Fakultas Sains dan Teknologi hendaknya secara proaktif melegalisasi proyek industri di SkillBridge sebagai bagian dari pemenuhan mata kuliah berbasis proyek (*Project-Based Learning*), Kuliah Kerja Nyata (KKN) Tematik Digital, atau skema konversi 20 SKS Merdeka Belajar Kampus Merdeka.
4. **Bagi Tim Pengembang Platform SkillBridge:**
   Disarankan untuk melengkapi platform dengan fitur verifikasi identitas resmi (integrasi NIB UMKM dan NIM mahasiswa terverifikasi PDDikti), menambahkan modul penandatanganan kontrak digital otomatis (*e-signature* berstandar Komdigi), serta menyediakan laporan kemajuan proyek otomatis yang dapat diunduh sebagai bukti akademik bagi dosen pembimbing.

---

# DAFTAR PUSTAKA

- Atmadja, F. S., Nida, R. R., & Riyantie, M. (2025). Digitalisasi UMKM dalam mendorong pertumbuhan ekonomi inklusif. *The Journal of Business and Management Research*, 8(1), 40-52. https://doi.org/10.55098/tjbmr.v8i1.103
- Badan Pusat Statistik. (2025). *Profil usaha mikro kecil 2024*. Badan Pusat Statistik Republik Indonesia. https://www.bps.go.id/
- Carayannis, E. G., & Campbell, D. F. (2009). 'Mode 3' and 'Quadruple Helix': toward a 21st century fractal innovation ecosystem. *International Journal of Technology Management*, 46(3/4), 201-234. https://doi.org/10.1504/IJTM.2009.023374
- Chesbrough, H. W. (2003). *Open innovation: The new imperative for creating and profiting from technology*. Harvard Business School Press.
- Cohen, W. M., & Levinthal, D. A. (1990). Absorptive capacity: A new perspective on learning and innovation. *Administrative Science Quarterly*, 35(1), 128-152. https://doi.org/10.2307/2393553
- Cooke, P. (2001). Regional innovation systems, clusters, and the knowledge economy. *Industrial and Corporate Change*, 10(4), 945-974. https://doi.org/10.1093/icc/10.4.945
- Edler, J., & Fagerberg, J. (2017). Innovation policy: What, why, and how. *Oxford Review of Economic Policy*, 33(1), 2-23. https://doi.org/10.1093/oxrep/grx001
- Etzkowitz, H., & Leydesdorff, L. (2000). The dynamics of innovation: From National Systems and 'Mode 2' to a Triple Helix of university-industry-government relations. *Research Policy*, 29(2), 109-123. https://doi.org/10.1016/S0048-7333(99)00055-4
- Freeman, C. (1987). *Technology policy and economic performance: Lessons from Japan*. Pinter Publishers.
- Hamdan, H., Nabila, E. A., Gunawan, R. A., Valentie, A. P., & Perez, C. (2025). Digitalization of financial literacy and social media as a sustainable economic strategy in food & beverages. *ADI Bisnis Digital Interdisiplin Jurnal*, 6(1), 99-107. https://doi.org/10.34306/abdi.v6i1.1229
- Katadata Insight Center. (2024). *Indeks digitalisasi UMKM Indonesia: Mengukur kesiapan transformasi ekonomi digital nasional*. Katadata.
- Kementerian Koperasi dan Usaha Kecil dan Menengah Republik Indonesia. (2021). *Perkembangan data usaha mikro, kecil, menengah, dan usaha besar*. Kemenkop UKM RI. https://kemenkopukm.go.id/
- Lundvall, B.-Å. (Ed.). (1992). *National systems of innovation: Towards a theory of innovation and interactive learning*. Pinter Publishers.
- Mazzucato, M. (2013). *The entrepreneurial state: Debunking public vs. private sector myths*. Anthem Press.
- Nelson, R. R. (Ed.). (1993). *National innovation systems: A comparative analysis*. Oxford University Press.
- Pemerintah Republik Indonesia. (2022). *Undang-Undang Republik Indonesia Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi*. Lembaran Negara Republik Indonesia.
- Rothwell, R., & Zegveld, W. (1981). *Industrial innovation and public policy: Preparing for the 1980s and the 1990s*. Frances Pinter.
- Trott, P. (2017). *Innovation management and new product development* (6th ed.). Pearson Education Limited.
- van Deursen, A. J., & van Dijk, J. A. (2019). The first-level digital divide shifts to differences in capacity. *New Media & Society*, 21(2), 354-375. https://doi.org/10.1177/1461444818797082

---

# LAMPIRAN

### Lampiran 1: Matriks Hasil Pengujian Fungsionalitas Platform SkillBridge via Chrome DevTools

<p align="center"><b>Tabel L.1 Matriks Hasil Pengujian Fungsionalitas Platform SkillBridge via Chrome DevTools</b></p>

| No | Modul / Fitur | Kredensial / Aktor | Skenario Uji | Hasil Pengamatan Langsung | Status |
| :---: | :--- | :--- | :--- | :--- | :---: |
| 1 | Autentikasi Akun UMKM | `sakha.imtinan@gmail.com` (UMKM) | Login dan redirect ke halaman dashboard UMKM. | Sistem memvalidasi token JWT Supabase dan mengarahkan ke dashboard dengan profil Khaei. | **Valid** |
| 2 | Perumusan Brief Proyek AI | Khaei (UMKM) | Klik tombol '✨ Bantu Buat Brief dengan AI' pada form pembuatan proyek. | AI Assistant (Gemini) aktif merumuskan judul, deskripsi tugas terstruktur, kategori, dan keahlian. | **Valid** |
| 3 | Penerbitan Kebutuhan Proyek | Khaei (UMKM) | Publikasi proyek baru 'Web security' dengan anggaran Rp 3.000.000. | Data tersimpan ke tabel projects di Supabase dan berstatus recruiting pada marketplace. | **Valid** |
| 4 | Talent Search & AI Matching | Khaei (UMKM) | Pilih proyek recruiting dan klik 'Run AI Matching'. | Sistem memanggil microservice AI untuk meranking kecocokan profil mahasiswa Sistem Informasi Unair. | **Valid** |
| 5 | Autentikasi Akun Mahasiswa | `sakhasecond2@gmail.com` (Student) | Login dan verifikasi tampilan dashboard mahasiswa. | Berhasil masuk ke dashboard, menampilkan profil Sakha (S1 SI Unair Semester 5). | **Valid** |
| 6 | Marketplace Proyek | Sakha (Mahasiswa) | Menjelajah katalog proyek aktif dan memfilter kategori. | Katalog menyajikan proyek 'Web security' dari UMKM Khaei dengan rincian durasi dan kompensasi. | **Valid** |
| 7 | AI Matchmaker Pelamar | Sakha (Mahasiswa) | Klik 'Analyze My Skill Match' pada detail proyek. | Model mengevaluasi keselarasan profil dan memberikan rekomendasi kesiapan sebelum melamar. | **Valid** |
| 8 | Collaboration Workspace | Sakha (Mahasiswa) & Khaei (UMKM) | Akses ruang kerja kolaborasi pada proyek UI/UX Designer. | Workspace menyajikan identitas mitra, status deliverable Final Design (GitHub), dan status kelulusan Completed. | **Valid** |

### Lampiran 2: Spesifikasi Teknis dan Skema Basis Data Relasional SkillBridge

<p align="center"><b>Tabel L.2 Skema Basis Data Relasional Utama SkillBridge pada Supabase (PostgreSQL 15+)</b></p>

| Nama Entitas / Tabel | Kunci Utama (PK) | Relasi Asing (FK) | Fungsi dan Deskripsi Data |
| :--- | :--- | :--- | :--- |
| `users` | id (UUID) | auth.users | Menyimpan data identitas pengguna inti, email, dan peran sistem (STUDENT, UMKM, ADMIN). |
| `student_profiles` | id (UUID) | users.id | Menyimpan atribut akademik mahasiswa (universitas, program studi, semester, skor portofolio, bio). |
| `umkm_profiles` | id (UUID) | users.id | Menyimpan profil bisnis mitra (nama usaha, kategori industri, skala bisnis, status verifikasi). |
| `projects` | id (UUID) | umkm_id (users.id) | Menyimpan publikasi kebutuhan proyek (judul, deskripsi, anggaran, batas waktu, status rekrutmen). |
| `project_applications` | id (UUID) | project_id, student_id | Tabel jembatan pelamaran mahasiswa ke proyek UMKM, dilengkapi pitch pengantar dan status seleksi. |
| `workspaces` | id (UUID) | project_id, student_id, umkm_id | Ruang kerja terisolasi yang menampung deliverable, tautan hasil kerja, dan progres target pekerjaan. |
| `messages` | id (UUID) | workspace_id, sender_id | Menyimpan riwayat obrolan pesan instan yang tersinkronisasi secara real-time via WebSocket CDC. |

### Lampiran 3: Log Sesi Akses dan Verifikasi Akun Pengujian
Pengujian fungsionalitas web dilakukan pada tanggal 22 November 2026 melalui peramban terotomatisasi Chrome DevTools. Seluruh endpoint antarmuka (*frontend*) berhasil merespon dengan status HTTP 200 OK tanpa kendala CORS atau kesalahan eksekusi JavaScript console. Bukti visual antarmuka dan snapshot DOM telah didokumentasikan secara lengkap pada repositori pengembangan aktif (`SkillBridge-Rework`).
