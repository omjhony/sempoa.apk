# 🧮 Latihan Sempoa (sempoa.apk)

Aplikasi Android untuk **latihan hitung mental pola sempoa** (anzan / mental arithmetic). Soal dibuat otomatis lewat simulasi manik sempoa, diberi waktu, dinilai, lalu dicatat sebagai riwayat dan grafik perkembangan. Berjalan **offline** sepenuhnya, kecuali saat mengecek pembaruan.

> Versi saat ini: **2.14** · Package: `id.sempoa.latihan` · Bahasa antarmuka: Indonesia

---

## Daftar isi

1. [Unduh dan pasang](#1-unduh-dan-pasang)
2. [Cara memakai](#2-cara-memakai)
3. [Fitur](#3-fitur)
4. [Tingkat kesulitan](#4-tingkat-kesulitan)
5. [Kode paket](#5-kode-paket-soal-yang-sama-untuk-banyak-peserta)
6. [Riwayat, grafik, dan cadangan data](#6-riwayat-grafik-dan-cadangan-data)
7. [Pembaruan (OTA)](#7-pembaruan-ota)
8. [Cara soal disusun](#8-cara-soal-disusun)
9. [Untuk pengembang](#9-untuk-pengembang)
10. [Pertanyaan umum](#10-pertanyaan-umum)

---

## 1. Unduh dan pasang

1. Buka halaman **[Releases](../../releases/tag/terbaru)** repo ini.
2. Unduh file **`sempoa.apk`** dari rilis bernama **"Sempoa (terbaru)"**.
3. Buka file di HP Android. Jika diminta, izinkan **Pasang dari sumber tidak dikenal** untuk browser/pengelola file yang dipakai.
4. Ketuk **Pasang**, lalu buka aplikasi **Sempoa**.

Catatan:
- APK adalah build **debug** yang ditandatangani kunci debug, bukan dari Play Store. Android atau Play Protect mungkin menampilkan peringatan; ini normal untuk aplikasi di luar toko.
- Syarat: Android dengan WebView modern (praktis semua HP Android yang masih menerima pembaruan).
- Setiap commit ke cabang `main` membangun ulang APK dan menggantikan rilis `terbaru`, jadi tautan unduh selalu menunjuk ke versi terkini.

## 2. Cara memakai

Satu **paket** terdiri dari beberapa **sesi**. Tiap sesi berisi **80 soal** dengan batas waktu **3 menit** (target tempo kompetisi ≈ 2,25 detik/soal).

1. Di tab **Latihan**, pilih **Jumlah sesi**: 3, 4, atau 5.
2. Pilih **Mode kesulitan** (lihat [bagian 4](#4-tingkat-kesulitan)). Jika memilih *Pilih Level*, tentukan level 1–5.
3. Perhatikan **kode paket** di layar (mis. `3B-K7Q2-9XMA`). Ketuk **Acak ulang** untuk paket lain.
4. Ketuk **Start**. Hitung mundur muncul, lalu angka-angka ditampilkan berurutan.
5. Jumlahkan/kurangkan angka secara mental, ketik hasil akhir, lalu ketuk **KIRIM ➤**.
6. Lanjut sampai 80 soal habis atau waktu 3 menit berakhir. Halaman hasil menampilkan benar/salah, akurasi, tempo, dan analisis per kategori pola.
7. Ulangi untuk sesi berikutnya sampai paket selesai.

Layar **tetap menyala** selama aplikasi terbuka, sehingga tidak mati di tengah sesi.

## 3. Fitur

| Menu (tab bawah) | Fungsi |
|---|---|
| **Latihan** | Memilih jumlah sesi, mode, kode paket, lalu memulai latihan. |
| **Perbaiki** | Membaca riwayat Anda lalu menyusun latihan otomatis untuk rumus yang paling lemah dan paling lambat. Perlu minimal 2 sesi riwayat. |
| **Grafik** | Tren kemampuan (naik/turun/stabil), tiga grafik perkembangan (jumlah benar, akurasi, tempo), dan performa per kategori. |
| **Riwayat** | Daftar sesi terbaru, tabel rumus paling lemah/lambat, dan **cadangan data**. |
| **Update** | Mengecek dan memasang pembaruan aplikasi dari GitHub. |
| **Tema** | Berganti tema tampilan: Hitam, Terang, Gelap. |

Fitur lain:
- **Analisis paket** (tombol *Analisis*): kurva kesulitan, komposisi langkah hitung, peta cakupan rumus, sebaran digit, uji mutu, **kunci jawaban** yang bisa disalin, dan penjelasan metodologi.
- **Latihan Fokus**: drill berkelompok. Rumus terlemah muncul 3–4 soal berturut-turut, ditambah soal lambat/salah yang diulang.
- **Animasi pencapaian** di halaman hasil: piala animasi, penanda rekor baru, lebih cepat dari sebelumnya, dan rumus lemah yang membaik.

## 4. Tingkat kesulitan

| Level | Nama |
|---|---|
| 1 | Dasar |
| 2 | Foundation |
| 3 | Menengah |
| 4 | Lanjut |
| 5 | Kompetisi |

| Mode | Perilaku |
|---|---|
| **Mudah → Sulit** (bertahap) | Sesi 1 pemanasan (Dasar), tingkat naik tiap sesi sampai sesi terakhir level Kompetisi. |
| **Campur** | Setiap sesi memuat kelima level (16 soal per level) dalam urutan acak, melatih kesiapan berpindah pola. |
| **Sulit** | Seluruh sesi level Lanjut–Kompetisi: dominan 4 angka, dua digit, teman campuran, dan pinjam puluhan. |
| **Pilih Level** | Seluruh sesi memakai satu level pilihan Anda, urutan bergelombang dari ringan ke berat. |
| **Latihan Fokus** | Dibuat dari menu **Perbaiki**; menyasar rumus yang paling lemah di riwayat Anda. |

Jenis langkah hitung yang dilatih:
- **Langsung**: dikerjakan langsung di tiang.
- **Teman Kecil**: lewat 5 (mis. `+4 = +5 −1`).
- **Teman Besar**: lewat 10 (mis. `+9 = +10 −1`).
- **Teman Campuran**: lewat 10 lalu 5.
- **Pinjam puluhan**: pengurangan yang meminjam dari tiang di sebelahnya.

## 5. Kode paket: soal yang sama untuk banyak peserta

Seluruh paket dihasilkan dari **satu kode** (format `[jumlah sesi][mode]-XXXX-XXXX`). Kode yang sama **selalu** menghasilkan soal yang sama persis.

- Guru/orang tua dapat membagikan kode lewat chat agar semua murid berlatih dengan soal identik.
- Tempel kode di kolom **Pakai kode**, lalu **Terapkan**.
- Huruf kode mengikuti alfabet tanpa karakter yang mudah tertukar (tanpa I, L, O, U).
- Karakter mode: `B` bertahap, `C` campur, `S` sulit, `1`–`5` level tertentu, `F` fokus.

## 6. Riwayat, grafik, dan cadangan data

- Setiap sesi yang selesai **otomatis tersimpan** di penyimpanan lokal HP (maksimal 300 sesi terakhir).
- Data **hanya ada di HP ini**, tidak dikirim ke server mana pun.
- **Mencopot pemasangan aplikasi atau menghapus data aplikasi akan menghapus riwayat.** Buat cadangan lebih dulu:
  1. Buka **Riwayat** → **Salin cadangan**.
  2. Kirim teksnya ke WhatsApp/catatan sebagai penyimpanan.
  3. Di HP baru atau setelah pasang ulang: **Riwayat** → tempel teks → **Pulihkan**.
- **Hapus riwayat** meminta ketukan konfirmasi kedua sebelum benar-benar menghapus.

## 7. Pembaruan (OTA)

Aplikasi dapat memperbarui tampilan dan logikanya **tanpa memasang APK baru**:

1. Buka tab **Update** → **Cek sekarang** (butuh internet).
2. Jika ada versi lebih baru di cabang `main`, halaman diunduh lalu ketuk **Muat ulang sekarang**.
3. Jika versi baru bermasalah, ketuk **Kembali ke versi bawaan**.

Soal dan riwayat tidak terhapus saat pembaruan. Pembaruan OTA hanya mengganti halaman aplikasi (`www/index.html`); perubahan pada bagian native Android tetap membutuhkan APK baru.

## 8. Cara soal disusun

1. **Simulasi manik**: tiap angka dihitung pada model sempoa (1 manik atas bernilai 5, 4 manik bawah per tiang), lalu setiap langkah diklasifikasi.
2. **Blueprint per level**: kuota minimal rumus per soal, porsi 4 angka, dua digit, teman campuran, dan pinjam puluhan.
3. **Calon soal bersaing**: tiap slot dibuat 16 calon, dipilih yang paling menambah keragaman rumus, digit, dan jawaban.
4. **Verifikasi independen**: soal disimulasi ulang. Total berjalan tidak boleh negatif, kunci harus cocok, dan tidak ada angka yang saling meniadakan.
5. **Urutan**: tidak ada dua soal berurutan dengan jawaban atau pola sama.

> Level di atas Foundation adalah ekstrapolasi dari pola contoh, bukan salinan soal lomba resmi.

## 9. Untuk pengembang

**Struktur repo**

```
www/index.html                 # seluruh aplikasi (HTML + CSS + JS dalam satu file)
www/fonts/                     # font lokal (Mulish, Patrick Hand), tanpa CDN
capacitor.config.json          # appId id.sempoa.latihan, webDir www
package.json                   # dependensi Capacitor 6
.github/workflows/apk.yml      # CI: build APK dan rilis otomatis
```

**Teknologi**: JavaScript murni di dalam [Capacitor 6](https://capacitorjs.com/) WebView. Tanpa framework dan tanpa langkah build untuk web.

**Pengembangan lokal**

```bash
# cukup buka www/index.html di browser untuk uji cepat
npx serve www            # atau server statis apa pun
```

**Build APK sendiri** (JDK 17, Node 20, Android SDK)

```bash
npm install
npx cap add android && npx cap sync android
# CI menyisipkan FLAG_KEEP_SCREEN_ON ke MainActivity.java (lihat apk.yml)
cd android && chmod +x gradlew && ./gradlew assembleDebug
# hasil: android/app/build/outputs/apk/debug/app-debug.apk
```

**CI/CD** (`.github/workflows/apk.yml`): push ke `main` atau *Run workflow* manual akan membangun APK, mengunggahnya sebagai artifact `sempoa-apk`, lalu membuat ulang rilis `terbaru` berisi `sempoa.apk`.

**Merilis pembaruan**: naikkan `BUILD` dan `VER` di `www/index.html` (`const BUILD=…,VER='…'`), commit ke `main`. Aplikasi lama membandingkan `BUILD` dengan versi di GitHub; jika lebih kecil, pembaruan ditawarkan. Lupa menaikkan `BUILD` berarti pembaruan tidak terdeteksi.

**Tanda tangan APK**: jika secret `KEYSTORE_BASE64` (isi file `.jks` dalam base64), `KEYSTORE_PASSWORD`, dan `KEY_ALIAS` ada di *Settings → Secrets and variables → Actions*, CI membangun APK rilis dan menandatanganinya dengan keystore Anda. Tanpa secret, CI memakai APK debug. Buat keystore sekali saja dan simpan cadangannya di tempat aman; jika hilang, pengguna tidak bisa memperbarui APK.

```bash
keytool -genkeypair -v -keystore release.jks -alias sempoa -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 release.jks   # tempel hasilnya ke secret KEYSTORE_BASE64
```

> Beralih dari kunci debug ke kunci rilis mengubah tanda tangan, sehingga Android menolak memasang di atas versi lama. Pengguna harus **mencadangkan riwayat**, mencopot aplikasi, lalu memasang APK baru.

**Catatan keamanan**: pembaruan OTA mengambil `index.html` dari repo ini, jadi kontrol atas cabang `main` setara kontrol atas aplikasi. Aktifkan 2FA pada akun GitHub dan *branch protection* pada `main`.

## 10. Pertanyaan umum

**Apakah perlu internet?** Tidak, kecuali untuk tombol *Cek sekarang* di menu Update.

**Apakah ada iklan atau pelacakan?** Tidak ada. Semua data tersimpan lokal.

**Riwayat hilang setelah pasang ulang?** Ya, kecuali sudah dicadangkan lewat menu Riwayat.

**Bisa berlatih dengan soal yang sama seperti teman?** Ya, pakai kode paket yang sama.

**Menu Perbaiki kosong?** Selesaikan minimal 2 sesi agar ada data yang bisa dianalisis.

**Apakah tersedia untuk iPhone?** Tidak ada build iOS. Tampilannya bergaya iOS, tetapi paket yang dibangun hanya Android.
