# PRD — Karma Bumi

## 1. Ringkasan Produk

Karma Bumi adalah pengalaman web interaktif yang membantu pengguna memahami dampak lingkungan dari kebiasaan sehari-hari melalui metafora timbangan karma.

Pengguna diajak untuk:

1. Mengakui kebiasaan yang berdampak buruk bagi lingkungan.
2. Menimbang dampak tersebut melalui interactive karma scale.
3. Melihat penilaian atau tingkat environmental karma.
4. Menyeimbangkan dampak dengan tindakan positif.
5. Memilih misi penebusan yang dapat dilakukan di dunia nyata.

Produk menggunakan gaya visual dark eco-tech dengan aksen hijau, animasi ringan, ilustrasi timbangan, dan bahasa yang sedikit provokatif tetapi tidak menghakimi.

## 2. Masalah

Informasi tentang dampak lingkungan sering disampaikan sebagai ceramah, angka, atau daftar larangan. Format tersebut mudah diabaikan dan tidak selalu membuat pengguna merasa terlibat.

Karma Bumi mencoba mengubah edukasi lingkungan menjadi pengalaman personal dan interaktif. Pengguna tidak hanya membaca dampak, tetapi memasukkan kebiasaannya, melihat bobotnya, lalu mendapat langkah konkret untuk memperbaikinya.

## 3. Tujuan Produk

### Tujuan utama

Membuat pengguna memahami bahwa kebiasaan sehari-hari memiliki konsekuensi lingkungan dan mendorong mereka mengambil setidaknya satu tindakan perbaikan.

### Tujuan MVP

- Pengguna memahami konsep Karma Bumi dalam beberapa detik pertama.
- Pengguna dapat memasukkan atau memilih kebiasaan lingkungan.
- Pengguna dapat menyeret kebiasaan ke sisi timbangan yang sesuai.
- Sistem menampilkan total karma dan status keseimbangan.
- Pengguna dapat melihat penjelasan singkat untuk setiap kebiasaan.
- Pengguna dapat memilih misi redeem setelah melihat hasil penimbangan.
- Pengalaman tetap dapat digunakan di desktop dan mobile.

### Bukan tujuan MVP

- Autentikasi pengguna.
- Sinkronisasi akun lintas perangkat.
- Kalkulasi emisi yang bersifat ilmiah atau tersertifikasi.
- Integrasi pembayaran.
- Upload bukti ke server.
- Komunitas real-time.
- Dashboard historis pengguna.

## 4. Target Pengguna

### Primary user

Pengguna internet usia 16–35 tahun yang peduli pada isu lingkungan, tetapi lebih tertarik pada pengalaman visual dan interaktif daripada materi edukasi panjang.

### Secondary user

- Pelajar atau mahasiswa yang membutuhkan cara ringan untuk mempelajari dampak kebiasaan.
- Komunitas lingkungan yang membutuhkan media kampanye.
- Brand atau organisasi yang ingin membuat aktivasi environmental awareness.

### Kebutuhan pengguna

- Memahami dampak tanpa membaca penjelasan panjang.
- Mendapat feedback yang langsung dan mudah dipahami.
- Tidak merasa dipermalukan karena kebiasaan buruk.
- Mendapat tindakan perbaikan yang jelas dan realistis.
- Bisa menggunakan pengalaman tanpa harus membuat akun.

## 5. Positioning dan Prinsip Pengalaman

Karma Bumi bukan kalkulator emisi formal. Produk ini adalah interactive awareness experience yang menggunakan karma sebagai bahasa visual dan emosional.

Prinsip pengalaman:

- **Playful accountability:** pengguna diajak bercermin tanpa dipermalukan.
- **Immediate feedback:** setiap pilihan langsung memengaruhi timbangan atau skor.
- **Concrete redemption:** hasil akhir selalu diarahkan ke tindakan nyata.
- **Anonymous by default:** tidak membutuhkan data pribadi untuk mencoba.
- **Short but memorable:** satu sesi idealnya selesai dalam 2–5 menit.

## 6. User Journey

### Journey utama

1. Pengguna membuka halaman dan melihat headline tentang beratnya environmental karma.
2. Pengguna melihat timbangan dengan kartu kebiasaan di kedua sisi.
3. Pengguna memilih kartu kebiasaan seperti mandi lama, AC seharian, sampah makanan, atau penggunaan plastik.
4. Pengguna menyeret kartu ke sisi `SIN` atau `EARTH DEED`.
5. Timbangan bergerak mengikuti total karma dari kedua sisi.
6. Pengguna dapat mengklik orb atau kartu untuk melihat detail dampak.
7. HUD menampilkan status seperti `IN BALANCE`, `SINS OUTWEIGH`, atau `FULLY REDEEMED`.
8. Pengguna melanjutkan ke bagian penjelasan dan tutorial.
9. Pengguna memilih satu misi redeem.
10. Pengguna mendapat call to action untuk memulai tindakan nyata.

### Journey alternatif

- Pengguna membaca bagian `ABOUT` tanpa berinteraksi dengan timbangan.
- Pengguna membuka menu navigasi mobile dan melompat ke section tertentu.
- Pengguna memilih orb yang sudah diletakkan di plate untuk membaca detail.
- Pengguna melakukan reset dan mencoba kombinasi kebiasaan lain.

## 7. Struktur Halaman

### 7.1 Navigation

Isi:

- Logo Karma Bumi dengan ikon timbangan.
- Link ke Cara Kerja.
- Link ke Komunitas atau section sosial di masa depan.
- Link ke Tentang.
- CTA `Mulai Mengaku`.
- Menu collapse untuk mobile.

Kebutuhan teknis:

- Semua anchor harus menuju section yang benar.
- Logo harus kembali ke bagian paling atas.
- Menu mobile harus dapat dibuka dan ditutup dengan keyboard.
- Navigasi harus memiliki focus state yang jelas.

### 7.2 Hero

Isi:

- Eyebrow: `ENVIRONMENTAL KARMA ENGINE — V.01`.
- Headline: `HOW HEAVY IS YOUR ENVIRONMENTAL KARMA?`.
- Penjelasan singkat mengenai kebiasaan dan dampaknya.
- CTA utama untuk mulai mengaku.
- CTA sekunder untuk melihat cara kerja.
- Interactive karma scale sebagai visual utama.

Success signal:

Pengguna memahami bahwa halaman ini adalah pengalaman interaktif untuk mengevaluasi kebiasaan lingkungan, bukan artikel biasa.

### 7.3 Interactive Karma Scale

Komponen utama harus menyediakan:

- Dua sisi: `SIN` dan `EARTH DEED`.
- Kartu kebiasaan yang dapat di-drag.
- Plate yang menerima kartu.
- Animasi tilt berdasarkan perbedaan nilai.
- Orb yang muncul setelah kartu diletakkan.
- Palette tray untuk orb yang dipindahkan dari plate.
- Modal detail ketika orb diklik.
- HUD untuk total poin dan verdict.
- Tombol reset.

Contoh data awal:

| Kategori | Item | Karma |
|---|---|---:|
| Sin | 40 min shower | 15 |
| Sin | AC on 24h | 30 |
| Sin | Food waste | 20 |
| Sin | Plastic bag | 8 |
| Sin | Long drive | 25 |
| Earth deed | Plant a tree | 18 |
| Earth deed | Bike to work | 12 |
| Earth deed | Solar panel | 30 |
| Earth deed | No meat day | 10 |

Aturan:

- Setiap kartu hanya dapat ditempatkan satu kali sampai reset.
- Poin sisi `SIN` menambah beban negatif.
- Poin sisi `EARTH DEED` menambah penyeimbang.
- Tilt dibatasi agar visual tetap terbaca.
- Pengguna dapat melihat detail item sebelum atau sesudah meletakkannya.
- Drag harus memiliki fallback klik atau keyboard untuk perangkat tanpa pointer.

### 7.4 About / Scroll Fill

Bagian ini menjelaskan ide Karma Bumi secara singkat menggunakan animasi teks yang terisi mengikuti scroll.

Copy harus konsisten dengan produk Karma Bumi dan tidak menggunakan copy sisa produk lain seperti CashMind.

### 7.5 Forest Parallax

Bagian ini memperkuat asosiasi dengan alam melalui scene hutan berlapis.

Kebutuhan:

- Layer jauh bergerak lebih lambat daripada layer dekat.
- Scene tidak menghalangi teks utama.
- Asset harus aman saat production build.
- Animasi dihentikan atau dikurangi ketika `prefers-reduced-motion` aktif.
- Gambar dekoratif harus memiliki alt kosong atau alt deskriptif sesuai konteks.

### 7.6 How It Works

Tutorial terdiri dari empat tahap:

1. `CONFESS` — akui kebiasaan.
2. `WEIGH` — lihat bobot dampaknya.
3. `JUDGE` — baca tingkat environmental karma.
4. `REDEEM` — pilih tindakan penebusan.

Kebutuhan:

- Pengguna dapat berpindah tahap secara manual.
- Tahap berjalan otomatis dengan progress indicator.
- Pengguna dapat memahami tahap aktif tanpa bergantung pada warna saja.
- Animasi tidak boleh mengganggu pembacaan konten.

### 7.7 Final CTA

Final section mengajak pengguna memulai perjalanan karmanya.

Isi:

- Headline yang mengikat kembali tema pengakuan dan penebusan.
- CTA utama.
- Social proof hanya boleh digunakan jika angkanya benar-benar didukung sumber atau data aktual.
- Tombol bantuan harus memiliki fungsi yang jelas atau dihapus dari MVP.

## 8. Functional Requirements

### FR-01 — Page loading

Halaman harus dapat dimuat melalui Vite development server dan production build tanpa error TypeScript.

### FR-02 — Navigation

Semua link navigasi dan CTA harus mengarah ke section yang tersedia.

### FR-03 — Scale interaction

Pengguna dapat memindahkan kartu ke plate menggunakan mouse dan touch.

### FR-04 — Score calculation

Sistem menghitung total poin untuk `SIN` dan `EARTH DEED` secara real-time.

### FR-05 — Tilt feedback

Sudut timbangan berubah berdasarkan selisih total poin kedua sisi.

### FR-06 — Detail item

Pengguna dapat membuka modal berisi nama, nilai karma, dan detail dampak item.

### FR-07 — Reset

Pengguna dapat mengembalikan timbangan ke kondisi awal tanpa reload halaman.

### FR-08 — Tutorial

Pengguna dapat memilih tahap tutorial dan melihat visual serta deskripsi yang sesuai.

### FR-09 — Responsive layout

Konten utama harus tetap terbaca pada lebar mobile, tablet, dan desktop.

### FR-10 — Reduced motion

Animasi dekoratif dan interaktif harus dikurangi ketika sistem pengguna meminta reduced motion.

## 9. Non-Functional Requirements

### Performance

- Tidak ada animation loop yang terus aktif ketika tidak diperlukan.
- Update posisi dan tilt menggunakan `requestAnimationFrame` secara terkontrol.
- Asset gambar dan font tidak dimuat berulang kali.
- Interaksi utama tetap responsif pada perangkat mobile kelas menengah.

### Accessibility

- Semua button memiliki accessible name.
- Semua kontrol dapat digunakan dengan keyboard.
- Focus state terlihat jelas.
- Kontras teks memenuhi standar WCAG AA untuk teks utama.
- Informasi penting tidak disampaikan melalui warna saja.
- Modal dapat ditutup dengan tombol Escape dan mengatur focus dengan benar.

### Reliability

- Production build harus berhasil.
- Asset harus tersedia setelah `vite build`.
- Tidak ada anchor yang menunjuk ke ID yang tidak ada.
- Tidak ada error runtime ketika pengguna melakukan reset atau drag cepat.

### Browser support

Target utama:

- Chrome dan Edge versi terbaru.
- Safari versi terbaru.
- Firefox versi terbaru.
- Mobile Chrome dan Safari.

## 10. Data dan Model Karma

Versi MVP menggunakan data statis di frontend.

Setiap item memiliki:

```ts
interface KarmaItem {
  id: string;
  label: string;
  karma: number;
  detail: string;
  category: "sin" | "earth";
}
```

Catatan penting:

- Nilai karma adalah skor pengalaman, bukan klaim pengukuran emisi presisi.
- Copy dampak harus ditinjau ulang agar angka tidak menyesatkan.
- Setiap klaim faktual sebaiknya memiliki sumber internal untuk proses editorial.

## 11. Success Metrics

### MVP metrics

- Persentase pengguna yang menekan CTA utama.
- Persentase pengguna yang menaruh minimal satu kartu ke timbangan.
- Rata-rata jumlah kartu yang digunakan per sesi.
- Persentase pengguna yang mencapai bagian redeem.
- Persentase pengguna yang memilih satu misi redeem.
- Completion rate pada mobile dan desktop.
- Error rate ketika drag, reset, dan modal digunakan.

### Target awal yang dapat diuji

- Minimal 60% pengguna hero melihat atau mencoba timbangan.
- Minimal 40% pengguna memasukkan setidaknya satu item.
- Minimal 25% pengguna mencapai bagian redeem.
- Tidak ada error build atau error runtime pada alur utama.

Angka tersebut adalah hipotesis awal dan harus disesuaikan setelah analytics tersedia.

## 12. Scope Prioritas

### P0 — Wajib sebelum demo atau deploy

- Perbaiki seluruh error TypeScript di `BalanceScaleHero`.
- Pastikan `npm run build` berhasil.
- Pastikan semua anchor navigation bekerja.
- Pastikan asset forest bekerja setelah production build.
- Ubah copy `CashMind` menjadi copy Karma Bumi.
- Pastikan drag/drop tidak crash pada mouse, touch, dan reset.

### P1 — Wajib untuk MVP yang layak dipakai

- Tambahkan keyboard fallback untuk item interaktif.
- Tambahkan modal accessibility dan Escape handling.
- Tambahkan `prefers-reduced-motion`.
- Rapikan CSS yang tidak digunakan dan satukan sumber token global.
- Tambahkan analytics event dasar.
- Tambahkan validasi responsive pada viewport mobile.

### P2 — Pengembangan berikutnya

- Penyimpanan hasil sesi secara lokal.
- Shareable karma result.
- Misi redeem yang dipersonalisasi.
- Community leaderboard atau aggregate impact.
- Akun pengguna dan histori.
- Backend untuk menyimpan proof atau progres.

## 13. Acceptance Criteria

Produk dianggap siap untuk MVP jika:

- `npm run build` selesai tanpa error.
- `npm run lint` tidak menghasilkan warning baru yang berkaitan dengan perubahan.
- Hero menampilkan headline, CTA, dan timbangan dengan benar.
- Pengguna dapat memilih atau menyeret kartu ke kedua plate.
- Nilai karma dan tilt berubah sesuai item yang dipilih.
- Modal detail dapat dibuka dan ditutup.
- Reset menghapus seluruh item dan mengembalikan nilai ke kondisi awal.
- Navigasi desktop dan mobile menuju section yang benar.
- Layout tidak overflow secara horizontal pada viewport mobile.
- Forest asset tampil pada development dan production build.
- Reduced motion tetap menyisakan konten dan fungsi utama.
- Tidak ada copy `CashMind` yang tersisa di pengalaman Karma Bumi.

## 14. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Drag interaction sulit di mobile | Pengguna tidak menyelesaikan journey | Sediakan tap/select fallback dan tombol aksi alternatif |
| Terlalu banyak animasi | Performa buruk | Batasi RAF, pause saat offscreen, dukung reduced motion |
| Klaim dampak lingkungan tidak akurat | Hilangnya kepercayaan | Review sumber dan gunakan framing sebagai skor pengalaman |
| Tone terasa menghakimi | Pengguna menolak produk | Gunakan humor ringan dan selalu berikan tindakan redeem |
| Asset gagal di production | Section visual rusak | Gunakan import asset Vite dan uji `vite preview` |
| Navigation tidak terhubung | Journey terputus | Tambahkan ID section dan smoke test anchor |

## 15. Open Questions

- Apakah Karma Bumi ditujukan sebagai campaign microsite, produk edukasi, atau aplikasi jangka panjang?
- Apakah istilah `karma` akan dipertahankan untuk semua audiens dan pasar?
- Apakah pengguna perlu login untuk menyimpan misi redeem?
- Dari mana sumber angka dampak setiap item?
- Apakah komunitas akan benar-benar tersedia pada MVP atau hanya placeholder navigasi?
- Apakah social proof `24.182 pendosa` merupakan data nyata atau hanya placeholder visual?
- Apakah pengguna dapat menambahkan kebiasaan custom?
- Apakah hasil akhir perlu dapat dibagikan ke media sosial?
