# PRD — Karma Bumi
## The Eco-Confession Engine

---

## 1. Product Overview

**Karma Bumi** adalah aplikasi gamifikasi bertema lingkungan yang mengajak pengguna mengakui kebiasaan atau tindakan yang berdampak buruk terhadap lingkungan melalui sistem:

**Confession → Karma → Redemption → Quest → Tree Progression**

Pengguna tidak hanya mendapatkan skor, tetapi diarahkan untuk melakukan tindakan positif melalui sistem **Redeem & Quest**. Setiap quest yang berhasil diselesaikan akan berkontribusi terhadap pertumbuhan pohon virtual pengguna.

### Core Concept

> **Akui dosamu → Tebus karmamu → Lakukan aksimu → Tumbuhkan bumimu.**

---

## 2. Product Goals

Karma Bumi dirancang untuk:

1. Membuat pengguna lebih sadar terhadap kebiasaan buruk terhadap lingkungan.
2. Mengubah aktivitas refleksi lingkungan menjadi pengalaman yang interaktif dan menyenangkan.
3. Memberikan konsekuensi gamifikasi melalui Karma Score.
4. Mendorong pengguna melakukan aksi positif melalui sistem Quest.
5. Memberikan motivasi berkelanjutan melalui Tree Progress dan Achievement.
6. Menciptakan pengalaman sosial melalui Confession Wall.

---

## 3. Target Experience

Pengalaman yang ingin dibangun:

- Playful
- Interactive
- Eco-conscious
- Non-judgmental
- Gamified
- Visually engaging
- Easy to understand

Karma Bumi tidak dibuat sebagai aplikasi yang menghakimi pengguna.

Konsep **"We Don't Judge"** menjadi salah satu identitas utama produk.

---

## 4. Core Gameplay Loop

```text
Confession
    ↓
Karma Added
    ↓
Redeem
    ↓
Spin
    ↓
Quest
    ↓
Complete Quest
    ↓
Tree Progress
    ↓
Tree Achievement
```

### Confession
User mengakui tindakan atau kebiasaan buruk terhadap lingkungan.

### Karma
Confession memberikan tambahan nilai pada timbangan Karma.

### Redeem
User menebus dosa yang telah dikumpulkan.

### Spin
User melakukan spin untuk menentukan Quest.

### Quest
User mendapatkan aksi positif yang harus dilakukan.

### Tree Progress
Quest yang berhasil diselesaikan meningkatkan progress pohon.

### Achievement
Pohon yang telah selesai akan disimpan sebagai achievement.

---

# 5. Page Structure

Karma Bumi terdiri dari:

1. Landing Page
2. Login / Register
3. Home Page
4. Redeem Page
5. Tree Page
6. Profile Page

---

# 6. Landing Page

Landing Page berfungsi sebagai halaman pengenalan konsep Karma Bumi sebelum user masuk ke aplikasi.

## 6.1 Navbar — Before Login

Navbar sebelum user melakukan login.

Elemen utama:

- Karma Bumi Logo
- Navigation
- Login
- Register / CTA

## 6.2 Hero Section

Hero menjadi pengenalan utama terhadap Karma Bumi.

Tujuan:

- Menjelaskan konsep secara singkat.
- Menarik perhatian pengguna.
- Mengarahkan pengguna untuk mencoba Karma Bumi.

## 6.3 Parallax Text Section

Section menggunakan efek **parallax text** untuk memberikan transisi visual yang lebih dinamis ketika user melakukan scrolling.

Fokus:

- Storytelling
- Environmental messaging
- Visual movement

## 6.4 Scroll Expand Section

Section menggunakan mekanisme **scroll-driven expansion**.

Elemen visual akan berkembang atau berubah berdasarkan posisi scroll pengguna.

Tujuan:

- Memberikan pengalaman eksploratif.
- Membuat transisi antar-section lebih engaging.
- Memperkuat storytelling visual.

## 6.5 We Don't Judge Section

Section yang memperkenalkan filosofi:

> **We Don't Judge.**

User tidak dibuat merasa bersalah secara negatif ketika melakukan confession.

Tujuan:

- Membuat confession terasa aman.
- Memberikan pendekatan humor/playful.
- Menjelaskan bahwa sistem membantu user mengenali kebiasaan buruknya.

## 6.6 KarmaActionWheel Section

Menampilkan konsep hubungan antara:

**Karma → Action → Impact**

Section memperkenalkan mekanisme utama gamifikasi Karma Bumi melalui visual wheel atau interaction yang merepresentasikan aksi pengguna.

## 6.7 Tutor Section

Section tutorial yang menjelaskan bagaimana Karma Bumi bekerja.

Contoh tahapan:

```text
1. Confess
2. Redeem
3. Spin
4. Complete Quest
5. Grow Your Tree
```

## 6.8 CTA Section

CTA menjadi penghubung dari Landing Page menuju aplikasi.

```text
CTA
 ↓
Login / Register
 ↓
Home
```

## 6.9 Footer

Footer berisi informasi umum Karma Bumi dan navigasi tambahan.

---

# 7. Login / Register

Halaman Login dan Register **sudah memiliki basecode**.

Requirements:

- Mempertahankan base functionality yang sudah ada.
- Tidak melakukan redesign besar jika tidak diperlukan.
- Setelah authentication berhasil → user diarahkan ke **Home Page**.

---

# 8. Home Page

Home merupakan halaman utama setelah user berhasil login.

Tujuan utama Home:

- Melakukan confession.
- Melihat perkembangan Karma.
- Melihat confession pengguna lain.
- Menjadi pusat aktivitas utama user.

## 8.1 Navbar — After Login

Navbar setelah user login sudah tersedia.

Untuk **desktop**, dilakukan modifikasi:

### User Dropdown

Menu `Settings` dan `Logout` dipindahkan ke dropdown pada nama/profile user.

Struktur:

```text
User
 ↓
Profile
Settings
Logout
```

### Requirements

- Hanya melakukan perubahan pada desktop navbar.
- Layout/functionality mobile yang sudah ada tetap dipertahankan.
- Tidak melakukan redesign total navbar.

---

# 9. Karma Scale / Confession Section

Bagian utama Home menggunakan sistem timbangan Karma.

Elemen:

- Karma Scale / Timbangan
- Category selector
- Confession input
- Karma progress
- Mascot / visual feedback jika tersedia

## 9.1 Category Selection

User **wajib memilih kategori dosa terlebih dahulu** sebelum dapat mengisi confession.

Contoh kategori:

- Waste
- Energy
- Water
- Transportation
- Consumption
- Pollution
- Other

Kategori dapat dikembangkan sesuai kebutuhan implementasi.

## 9.2 Confession Input

Setelah memilih kategori, user dapat memasukkan confession.

Confession kemudian diproses oleh sistem untuk menentukan tambahan Karma.

## 9.3 Karma Added Popup / Modal

Setelah confession berhasil ditambahkan, sistem menampilkan popup/modal.

Modal memberikan informasi bahwa:

- Confession berhasil ditambahkan.
- Karma bertambah.
- Timbangan otomatis mengalami peningkatan.
- User dapat memilih tindakan selanjutnya.

Terdapat dua pilihan:

```text
[ Redeem Sekarang ]

[ Nanti Saja ]
```

## 9.4 Redeem Sekarang

Jika user memilih **Redeem Sekarang**, user langsung diarahkan ke proses redemption.

```text
Confession
 ↓
Karma Added
 ↓
Redeem
```

## 9.5 Nanti Saja

Jika user memilih **Nanti Saja**, user kembali dapat melakukan confession.

```text
Popup
 ↓
Nanti Saja
 ↓
Home
 ↓
Pilih Kategori
 ↓
Isi Confession
 ↓
Popup
```

Proses dapat terus dilakukan selama timbangan belum mencapai batas maksimum.

## 9.6 Maximum Karma

Ketika timbangan mencapai **100%**, user tidak dapat menambahkan dosa/confession baru sebelum melakukan redemption.

```text
Karma 100%
 ↓
Redeem Required
 ↓
User harus melakukan Redeem
```

Dengan demikian, sistem mencegah user terus mengisi confession tanpa melakukan aksi penebusan.

---

# 10. Home Parallax / Interactive Section

Home memiliki section visual tambahan berupa:

- Parallax
- Cursor interaction
- Animated environment
- Floating elements
- Mascot interaction

Section ini bertujuan memberikan pengalaman visual yang lebih hidup setelah user berinteraksi dengan Karma Scale.

---

# 11. Confession Wall

Confession Wall dipindahkan dan menjadi bagian dari **Home Page**.

Confession Wall berfungsi sebagai area sosial tempat user dapat melihat confession dari pengguna lain.

Features:

- Anonymous confession
- Animated confession cards/cloud
- Reaction
- Comment
- Interactive elements
- Notification/feedback

Confession Wall tetap menggunakan pendekatan non-judgmental dan playful.

---

# 12. Home Footer

Footer menjadi bagian terakhir Home Page.

---

# 13. Redeem Page

Redeem Page merupakan halaman untuk melakukan proses penebusan dosa dan mendapatkan Quest.

## 13.1 Text + Hero Section

Hero menjelaskan konsep redemption.

Fokus:

- Karma yang telah dikumpulkan.
- Konsep menebus dosa.
- Hubungan antara redemption dan environmental action.

---

# 14. List Dosa Section

Menampilkan daftar dosa/confession yang dimiliki user dan dapat digunakan dalam proses redemption.

User dapat:

- Melihat daftar dosa.
- Memilih dosa.
- Melakukan redemption terhadap dosa tertentu.

---

# 15. Redeem Gameplay Section

Layout menggunakan **two-column grid**.

```text
┌───────────────────────┬─────────────────────────┐
│                       │                         │
│       SPIN GRID       │       QUEST CARD        │
│                       │                         │
│       [ SPIN ]        │   Quest Information    │
│                       │   Progress / Action     │
│                       │                         │
└───────────────────────┴─────────────────────────┘
```

### Left Grid — Spin

Berisi:

- Spin mechanism
- Spin button
- Animation
- Hasil spin

### Right Grid — Quest

Berisi:

- Quest terpilih
- Quest information
- Requirement
- Progress
- Completion state

---

# 16. Tree Page

Tree Page berfungsi sebagai sistem **progression dan achievement**.

User dapat melihat perkembangan pohon berdasarkan jumlah Quest yang telah diselesaikan.

## 16.1 Text + Hero Section

Hero menjelaskan hubungan antara aksi positif user dan pertumbuhan pohon.

---

# 17. Tree Progression

Setiap Quest yang berhasil diselesaikan akan meningkatkan:

> **Tree Progress +1**

Setiap **5 redemption/quest completion** akan menyebabkan pertumbuhan daun pada pohon.

Contoh progression:

```text
5
 ↓
Leaf Growth

10
 ↓
More Leaves

15
 ↓
More Growth

20
 ↓
Tree Complete
```

## 17.1 Tree Completion

Ketika pohon mencapai kondisi penuh:

```text
Tree Complete
 ↓
Masuk Achievement
 ↓
New Tree
```

Pohon berikutnya menggunakan **gaya visual yang berbeda**.

Dengan demikian, user dapat mengumpulkan berbagai jenis pohon.

---

# 18. Achievement List

Tree yang telah selesai akan masuk ke dalam Achievement List.

Contoh:

```text
Ancient Forest
20/20
Completed

Evergreen
20/20
Completed

Tropical Tree
20/20
Completed
```

Konsep:

> **Current Tree = pohon yang sedang dikembangkan**

> **Achievement = koleksi pohon yang sudah selesai**

---

# 19. Tree Footer

Footer menjadi bagian terakhir Tree Page.

---

# 20. Profile Page

Profile Page mempertahankan struktur yang sudah tersedia.

Halaman ini digunakan untuk:

- Melihat informasi profile.
- Mengelola account.
- Mengakses settings.

---

# 21. Settings

Settings ditambahkan ke Profile Page.

Contoh pengaturan:

- Account
- Appearance
- Password
- Notification
- Privacy
- Pengaturan lainnya

---

# 22. Home Flow

Flow utama Home:

```text
HOME
 ↓
Pilih Kategori
 ↓
Isi Confession
 ↓
Popup / Modal
 ↓
Informasi bahwa dosa berhasil ditambahkan
dan otomatis menambah progress pada timbangan
 ↓
┌──────────────────────┐
│  Redeem Sekarang     │
│  Nanti Saja          │
└──────────────────────┘
```

Jika memilih **Nanti Saja**:

```text
Nanti Saja
 ↓
Kembali ke Home
 ↓
Pilih Kategori
 ↓
Isi Confession
 ↓
Popup
```

Flow tersebut dapat diulangi sampai timbangan mencapai 100%.

Ketika mencapai 100%:

```text
Timbangan 100%
 ↓
REDEEM
 ↓
Pilih Dosa
 ↓
SPIN
 ↓
Quest Terpilih
 ↓
Quest Modal
 ↓
Complete Quest
 ↓
Tree Progress +1
```

---

# 23. Redeem Flow

Redeem juga dapat dilakukan langsung dari Home/Navbar tanpa harus melakukan confession terlebih dahulu.

```text
HOME
 ↓
REDEEM
 ↓
Pilih Dosa
 ↓
SPIN
 ↓
Quest Terpilih
 ↓
Quest Modal
 ↓
Complete Quest
 ↓
Tree Progress +1
```

---

# 24. Tree Progress Flow

Setiap Quest yang berhasil diselesaikan:

```text
Complete Quest
 ↓
Tree Progress +1
 ↓
Cek jumlah redemption
 ↓
Setiap 5 redemption
 ↓
Tree mendapatkan pertumbuhan daun
 ↓
Tree mencapai batas maksimal
 ↓
Tree Completed
 ↓
Masuk Achievement
 ↓
New Tree
 ↓
Progress dimulai kembali
```

---

# 25. Visual & Design Direction

## Overall Style

Karma Bumi menggunakan visual:

**Dark Eco-Tech + Organic Gamification**

Karakter visual:

- Modern
- Playful
- Premium
- Organic
- Interactive
- Environmental
- Tidak terlalu cyberpunk

### Primary Visual Direction

Aksen hijau:

```text
#1DFF8C
#00C961
#0DBF68
```

Digunakan bersama dark background dan neutral surfaces.

Warna hijau digunakan sebagai **accent dan feedback**, bukan memenuhi seluruh layar.

---

# 26. Mascot System

Mascot Karma Bumi menjadi bagian dari identitas visual dan feedback system.

Mascot dapat berubah berdasarkan perkembangan Karma user.

Contoh:

```text
0–20%
Clean / Healthy

30–60%
Beginning Stain

65–100%
Heavy Karma
```

Mascot dapat memiliki berbagai reaction berdasarkan interaction user seperti:

- User mulai mengetik confession.
- Confession berhasil.
- Karma bertambah.
- User melakukan redeem.
- Spin.
- Quest complete.
- Tree growth.

Mascot dapat menggunakan:

- Direction sprites
- Reaction sprites
- Cursor interaction
- State-based animation

---

# 27. Gamification System

Core gamification terdiri dari:

### Karma
Menunjukkan akumulasi dosa user.

### Redeem
Mekanisme untuk menebus dosa.

### Spin
Menentukan Quest.

### Quest
Aksi positif yang harus dilakukan user.

### Tree
Visualisasi progress redemption.

### Achievement
Koleksi Tree yang telah selesai.

---

# 28. Technical Scope

Karma Bumi menggunakan pendekatan **frontend/static application**.

Stack:

- React 19
- TypeScript
- Vite
- Tailwind CSS

Data dan state dapat menggunakan:

- LocalStorage
- Mock data
- Client-side state

Project **tidak bergantung pada backend/database/API eksternal** untuk core functionality saat ini.

Authentication yang sudah tersedia dapat tetap menggunakan base implementation yang sudah ada.

---

# 29. Core Product Principle

Karma Bumi harus selalu mempertahankan prinsip:

> **Confession should feel fun, not shameful.**

Sistem tidak boleh membuat user merasa diserang atau dihakimi.

User melakukan confession → mendapatkan Karma → melakukan redemption → menyelesaikan aksi positif → melihat dampaknya melalui pertumbuhan Tree.

Dengan begitu, Karma Bumi bukan hanya sekadar **"menghitung dosa"**, tetapi mengubah kebiasaan buruk menjadi **aksi positif yang divisualisasikan dan dikembangkan melalui gamifikasi**.
