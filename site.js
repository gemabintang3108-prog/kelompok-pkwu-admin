// ============================================================
// AKAR NUSANTARA — site.js
// Render konten dari Firebase ke halaman index.html
// ============================================================

(async function () {
  const k = await ambilKonten();

  // ---- Hero / judul ----
  document.getElementById("judul-tab").textContent = k.judulTab;
  document.title = k.judulTab;
  document.getElementById("judul-1").textContent = k.judul1;
  document.getElementById("judul-2").textContent = k.judul2;
  document.getElementById("slogan-hero").textContent = k.slogan;
  document.getElementById("meta-hero").textContent = k.meta;
  document.getElementById("logo-img").src = k.logoUrl;
  document.getElementById("logo-img").alt = "Logo Kelompok " + k.judul1 + " " + k.judul2;
  document.getElementById("judul-anggota-brand").textContent = k.judul1 + " " + k.judul2;
  document.getElementById("judul-footer").textContent = k.judul1 + " " + k.judul2;

  // ---- Infografis ----
  const linkInfo = document.getElementById("link-infografis");
  linkInfo.href = k.infografisLink || "#";

  // ---- Produk utama ----
  document.getElementById("produk-utama-foto").innerHTML = htmlFoto(
    k.produkUtama.fotoUrl,
    "Foto Produk Utama",
    SVG_KAMERA
  );
  document.getElementById("produk-utama-judul").textContent = k.produkUtama.judul;
  document.getElementById("produk-utama-p1").textContent = k.produkUtama.p1;
  document.getElementById("produk-utama-p2").textContent = k.produkUtama.p2;

  // ---- Daftar herbal (zig-zag) ----
  const herbalList = document.getElementById("herbal-list");
  herbalList.innerHTML = k.herbal
    .map(
      (h) => `
    <article class="herbal-item">
      <div class="herbal-item__media">
        <div class="placeholder-photo">${htmlFoto(h.fotoTanamanUrl, "Foto Tanaman " + h.nama, SVG_DAUN)}</div>
        <div class="placeholder-photo">${htmlFoto(h.fotoProdukUrl, "Foto Produk " + h.nama, SVG_KAMERA)}</div>
      </div>
      <div class="herbal-item__text">
        <span class="herbal-item__nomor">${h.nomor}</span>
        <h3>${h.nama}</h3>
        <p>${h.p1}</p>
        <p>${h.p2}</p>
        <span class="herbal-item__produk">${h.produkLabel}</span>
      </div>
    </article>`
    )
    .join("");

  // ---- Galeri dokumentasi (jumlah bebas) ----
  const galeri = document.getElementById("galeri-masonry");
  if (!k.dokumentasi || k.dokumentasi.length === 0) {
    galeri.innerHTML = `<p style="opacity:.6">Belum ada foto dokumentasi. Tambahkan lewat halaman admin.</p>`;
  } else {
    galeri.innerHTML = k.dokumentasi
      .map(
        (d, i) => `
      <div class="galeri-item">
        <div class="placeholder-photo">${htmlFoto(d.url, "Dokumentasi " + (i + 1), SVG_KAMERA)}</div>
      </div>`
      )
      .join("");
  }

  // ---- Anggota (kartu depan/belakang, link ke biodata) ----
  const anggotaGrid = document.getElementById("anggota-grid");
  anggotaGrid.innerHTML = k.anggota
    .map((a, i) => {
      const fotoStyle = a.foto
        ? ` style="background-image:linear-gradient(0deg, rgba(22,48,42,0.88), rgba(22,48,42,0.05) 55%), url('${a.foto}');background-size:cover;background-position:center;"`
        : "";
      const iconDepan = a.foto
        ? ""
        : `<span class="placeholder-icon"><svg viewBox="0 0 24 24"><path d="${SVG_ORANG}"/></svg></span>`;
      return `
      <a class="flip-card" href="biodata.html?id=${i}" target="_blank" rel="noopener">
        <div class="flip-card__inner">
          <div class="flip-card__front"${fotoStyle}>
            ${iconDepan}
            <h3>${a.nama}</h3>
            <span>${a.peran}</span>
          </div>
          <div class="flip-card__back">
            <p>${a.deskripsiSingkat}</p>
            <span class="lihat">Lihat Biodata →</span>
          </div>
        </div>
      </a>`;
    })
    .join("");

  // beri tahu script.js (ulasan) kalau konten sudah siap
  document.dispatchEvent(new Event("konten-siap"));
})();
