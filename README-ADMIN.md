# Cara Setup Admin Panel — Akar Nusantara

Web ini sekarang butuh **Firebase** (gratis) biar foto/teks yang diubah lewat
`/admin.html` bisa tersimpan dan kelihatan sama semua orang yang buka web ini
(bukan cuma di HP/laptop kamu doang). Ikutin langkah ini sekali aja di awal.

## 1. Bikin project Firebase

1. Buka https://console.firebase.google.com
2. Klik **Add project** → kasih nama bebas (mis. `akar-nusantara`) → lanjut sampai selesai.
3. Di dashboard project, klik ikon **`</>`** (Web) buat daftarin web app → kasih nama → **Register app**.
4. Firebase bakal nampilin kode `firebaseConfig` kayak gini:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "akar-nusantara-xxxx.firebaseapp.com",
  projectId: "akar-nusantara-xxxx",
  storageBucket: "akar-nusantara-xxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

**Copy semua isi ini**, terus buka file `content-data.js`, ganti bagian
`firebaseConfig` paling atas dengan punya kamu.

## 2. Aktifin Firestore Database

1. Di sidebar kiri Firebase Console → **Build → Firestore Database** → **Create database**.
2. Pilih **Start in test mode** (biar cepat) → pilih lokasi server (bebas, `asia-southeast2 (Jakarta)` juga ada) → Enable.

## 3. Aktifin Storage (buat nyimpen foto)

1. Sidebar kiri → **Build → Storage** → **Get started** → next-next sampai selesai (pilih lokasi sama kayak Firestore).

## 4. Atur Security Rules (biar bisa dibaca semua orang, ditulis dari admin)

**Firestore Rules** (tab *Rules* di halaman Firestore Database), ganti jadi:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

**Storage Rules** (tab *Rules* di halaman Storage), ganti jadi:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

> ⚠️ **Penting soal keamanan:** rules di atas artinya siapapun yang tau alamat
> Firebase project kamu (kelihatan di kode halaman web) *secara teknis* bisa
> nulis data langsung tanpa lewat `/admin.html`. Buat tugas sekolah ini
> risikonya kecil banget (gak ada yang bakal iseng nyari-nyari), tapi kalau
> mau lebih aman, PIN di `admin.html` udah lumayan nyaring orang random, dan
> ke depannya bisa upgrade pakai Firebase Authentication kalau perlu.

## 5. Ganti PIN Admin

Di `content-data.js`, cari baris:

```js
const ADMIN_PIN = "gantiPINini123";
```

Ganti `"gantiPINini123"` jadi PIN rahasia kamu sendiri. Ini yang dipakai buat
masuk ke `/admin.html`.

## 6. Upload semua file ke hosting kamu

Upload **semua file** (index.html, biodata.html, admin.html, admin.css,
admin.js, content-data.js, site.js, script.js, style.css) ke tempat yang sama
persis, jangan ada yang ketinggalan.

## 7. Cara pakai

- Buka `namadomainkamu.com/admin.html` → masukin PIN → mulai edit:
  - **Identitas Situs**: nama brand, judul tab, slogan, link infografis, logo.
  - **Produk Utama**: foto + teks Sub 1.
  - **Herbal**: 4 tanaman, masing-masing foto tanaman + foto produk + teksnya.
  - **Dokumentasi**: upload foto sebanyak apapun, bisa dihapus juga. Jumlah
    yang tampil di web utama otomatis ngikutin.
  - **Anggota**: foto, kartu depan/belakang, sampai biodata lengkap (klik
    "Lihat Biodata" di web utama buat lihat hasilnya).
  - **Ulasan**: bisa lihat & hapus ulasan yang masuk dari pengunjung.
- Setiap section punya tombol **Simpan** sendiri-sendiri — klik itu abis edit
  section itu biar kesimpen.
- Ulasan yang dikirim pengunjung sekarang tersimpan di Firebase, jadi
  kelihatan sama SEMUA orang yang buka web, bukan cuma di browser mereka aja.

## Kalau ada error "Firebase: Error (auth/..." atau foto gak muncul

Biasanya karena `firebaseConfig` di `content-data.js` belum diganti / salah
copy, atau Firestore/Storage belum di-enable. Cek lagi langkah 1–3.
