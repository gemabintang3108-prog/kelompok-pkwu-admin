// ============================================================
// AKAR NUSANTARA — content-data.js
// Konfigurasi Firebase + data default + fungsi bantu ambil/simpan konten
// Dipakai bareng oleh index.html, biodata.html, dan admin.html
// ============================================================

// >>> WAJIB DIISI — lihat README-ADMIN.md cara dapetinnya <<<
const firebaseConfig = {
  apiKey: "ISI_API_KEY_KAMU",
  authDomain: "ISI_PROJECT_ID.firebaseapp.com",
  projectId: "ISI_PROJECT_ID",
  storageBucket: "ISI_PROJECT_ID.appspot.com",
  messagingSenderId: "ISI_SENDER_ID",
  appId: "ISI_APP_ID",
};

// PIN buat masuk /admin.html — WAJIB DIGANTI, jangan dibiarin default!
const ADMIN_PIN = "gantiPINini123";

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const storage = firebase.storage();

// ------------------------------------------------------------
// Konten default (dipakai kalau Firestore belum diisi apa-apa,
// jadi tampilan awal tetap sama persis kayak sebelum ada admin)
// ------------------------------------------------------------
const KONTEN_DEFAULT = {
  judul1: "AKAR",
  judul2: "Nusantara",
  judulTab: "Akar Nusantara — Warisan Alam, Racikan Masa Kini",
  slogan: '"Warisan Alam, Racikan Masa Kini"',
  meta: "Tugas Kelompok · Prakarya dan Kewirausahaan (PKWU)",
  logoUrl:
    "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?w=200&h=200&fit=crop",
  infografisLink: "#",

  produkUtama: {
    fotoUrl: "",
    judul: "Perpaduan Tradisi dan Inovasi",
    p1: "Produk kami menggabungkan resep jamu tradisional dengan kemasan dan penyajian modern — mulai dari serbuk instan, minyak oles, hingga sabun herbal.",
    p2: "Setiap bahan dipilih dari petani lokal dan diolah dengan tetap menjaga khasiat alaminya, sehingga cocok untuk konsumen muda yang peduli kesehatan namun tetap ingin tampilan praktis.",
  },

  herbal: [
    {
      nomor: "Herbal 01",
      nama: "Kencur",
      fotoTanamanUrl: "",
      fotoProdukUrl: "",
      p1: "Rimpang beraroma khas ini dikenal turun-temurun sebagai penambah stamina dan pereda pegal. Teksturnya renyah dengan rasa sedikit pedas-manis.",
      p2: "Kami mengolahnya menjadi minuman Beras Kencur instan — perpaduan beras sangrai dan kencur segar yang tinggal diseduh air hangat.",
      produkLabel: "Produk: Beras Kencur Instan",
    },
    {
      nomor: "Herbal 02",
      nama: "Temulawak",
      fotoTanamanUrl: "",
      fotoProdukUrl: "",
      p1: "Kerabat dekat kunyit ini berwarna kuning-jingga cerah dan dipercaya baik untuk menjaga daya tahan tubuh serta kesehatan pencernaan.",
      p2: "Kami menyulapnya menjadi Jamu Temulawak siap minum dengan tambahan madu asli, dikemas botol praktis tanpa mengurangi rasa otentiknya.",
      produkLabel: "Produk: Jamu Temulawak Madu",
    },
    {
      nomor: "Herbal 03",
      nama: "Kemiri",
      fotoTanamanUrl: "",
      fotoProdukUrl: "",
      p1: "Biji kemiri kaya minyak alami yang sejak dulu dipakai untuk merawat rambut agar tumbuh lebih lebat dan berkilau.",
      p2: "Kami memerasnya secara tradisional menjadi Minyak Kemiri murni, dikemas dalam botol roll-on agar mudah dipakai sehari-hari.",
      produkLabel: "Produk: Minyak Kemiri Roll-On",
    },
    {
      nomor: "Herbal 04",
      nama: "Lengkuas",
      fotoTanamanUrl: "",
      fotoProdukUrl: "",
      p1: "Rimpang beraroma tajam ini terkenal sebagai bumbu dapur, namun juga punya sifat menghangatkan tubuh dan meredakan otot kaku.",
      p2: "Kami mengolahnya menjadi Balsem Lengkuas — balsem oles alami untuk menghangatkan badan setelah beraktivitas seharian.",
      produkLabel: "Produk: Balsem Lengkuas Hangat",
    },
  ],

  // array bebas panjangnya, isi: { url: "..." }
  dokumentasi: [],

  anggota: [
    {
      foto: "",
      nama: "Nama Anggota 1",
      peran: "Ketua Kelompok",
      deskripsiSingkat:
        "Bertanggung jawab mengoordinasikan tim, menyusun proposal usaha, dan riset bahan baku herbal.",
      kelas: "XI-4",
      ttl: "Jakarta, 1 Januari 2009",
      peranDetail: "Ketua Kelompok — koordinasi tim & penyusunan proposal usaha",
      hobi: "Membaca, fotografi, dan berkebun",
      kontak: "anggota1@email.com",
      medsos: "@anggota1.ig",
      tentang:
        "Tertarik pada dunia kewirausahaan sejak SMP, terutama yang berkaitan dengan produk berbahan alami. Melalui proyek PKWU ini, saya ingin belajar mengelola tim sekaligus memahami proses produksi jamu tradisional dari hulu ke hilir.",
      moto: "Alam menyediakan, tugas kita meraciknya menjadi karya.",
    },
    {
      foto: "",
      nama: "Nama Anggota 2",
      peran: "Produksi",
      deskripsiSingkat:
        "Mengurus proses pengolahan tanaman herbal menjadi produk jadi, mulai dari racikan hingga pengemasan.",
      kelas: "",
      ttl: "",
      peranDetail: "",
      hobi: "",
      kontak: "",
      medsos: "",
      tentang: "",
      moto: "",
    },
    {
      foto: "",
      nama: "Nama Anggota 3",
      peran: "Pemasaran",
      deskripsiSingkat:
        "Menyusun strategi promosi, mengelola media sosial, dan merancang tampilan kemasan produk.",
      kelas: "",
      ttl: "",
      peranDetail: "",
      hobi: "",
      kontak: "",
      medsos: "",
      tentang: "",
      moto: "",
    },
    {
      foto: "",
      nama: "Nama Anggota 4",
      peran: "Keuangan",
      deskripsiSingkat:
        "Mencatat modal, harga jual, dan laporan keuangan sederhana selama proyek berjalan.",
      kelas: "",
      ttl: "",
      peranDetail: "",
      hobi: "",
      kontak: "",
      medsos: "",
      tentang: "",
      moto: "",
    },
  ],
};

// deep-merge sederhana biar field yang belum pernah disimpan tetap kefallback ke default
function gabungDenganDefault(data) {
  const hasil = JSON.parse(JSON.stringify(KONTEN_DEFAULT));
  if (!data) return hasil;
  for (const key in data) {
    if (Array.isArray(data[key])) {
      hasil[key] = data[key];
    } else if (typeof data[key] === "object" && data[key] !== null) {
      hasil[key] = Object.assign({}, hasil[key], data[key]);
    } else if (data[key] !== undefined) {
      hasil[key] = data[key];
    }
  }
  return hasil;
}

async function ambilKonten() {
  try {
    const doc = await db.collection("site").doc("content").get();
    if (doc.exists) return gabungDenganDefault(doc.data());
    return gabungDenganDefault(null);
  } catch (e) {
    console.warn("Gagal ambil konten dari Firebase, pakai konten default.", e);
    return gabungDenganDefault(null);
  }
}

async function simpanKonten(dataBaru) {
  await db.collection("site").doc("content").set(dataBaru, { merge: true });
}

// upload 1 file ke Firebase Storage, balikin download URL-nya
async function uploadFoto(file, folder) {
  const namaBersih = file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_");
  const path = `${folder}/${Date.now()}-${namaBersih}`;
  const ref = storage.ref().child(path);
  const snap = await ref.put(file);
  return await snap.ref.getDownloadURL();
}

// HTML placeholder foto kalau url kosong, atau <img> kalau ada
function htmlFoto(url, label, svgPath) {
  if (url) {
    return `<img src="${url}" alt="${label}" loading="lazy">`;
  }
  return `<div class="placeholder-photo__isi"><svg viewBox="0 0 24 24"><path d="${svgPath}"/></svg><span>${label}</span></div>`;
}

const SVG_DAUN =
  "M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66l1.61-4.1C7.9 17.98 8.5 18 9 18c9.29 0 15-8 15-15c-2.5 2.5-3 3-7 5z";
const SVG_KAMERA =
  "M4 5h3.2L9 3h6l1.8 2H20a1 1 0 011 1v13a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zm8 3a5 5 0 100 10 5 5 0 000-10z";
const SVG_ORANG =
  "M12 12c2.7 0 8 1.34 8 4v2H4v-2c0-2.66 5.3-4 8-4zm0-2a4 4 0 110-8 4 4 0 010 8z";
