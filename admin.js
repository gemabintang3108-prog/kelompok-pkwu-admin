// ============================================================
// AKAR NUSANTARA — admin.js
// ============================================================

let state = null; // seluruh konten situs, dimuat dari Firebase
const pendingFiles = {}; // key -> File, foto yang dipilih tapi belum diupload

// ------------------------------------------------------------
// Gerbang PIN
// ------------------------------------------------------------
const gerbang = document.getElementById("gerbang-pin");
const appEl = document.getElementById("admin-app");
const inputPin = document.getElementById("input-pin");
const btnMasuk = document.getElementById("btn-masuk");
const pinError = document.getElementById("pin-error");

function cobaMasuk() {
  if (inputPin.value === ADMIN_PIN) {
    sessionStorage.setItem("adminOk", "1");
    gerbang.hidden = true;
    appEl.hidden = false;
    mulaiAdmin();
  } else {
    pinError.hidden = false;
    inputPin.value = "";
    inputPin.focus();
  }
}
btnMasuk.addEventListener("click", cobaMasuk);
inputPin.addEventListener("keydown", (e) => {
  if (e.key === "Enter") cobaMasuk();
});

if (sessionStorage.getItem("adminOk") === "1") {
  gerbang.hidden = true;
  appEl.hidden = false;
  mulaiAdmin();
} else {
  inputPin.focus();
}

// ------------------------------------------------------------
// Status pesan
// ------------------------------------------------------------
const statusGlobal = document.getElementById("status-global");
function tampilkanStatus(pesan, isError) {
  statusGlobal.textContent = pesan;
  statusGlobal.hidden = false;
  statusGlobal.classList.toggle("error", !!isError);
  clearTimeout(tampilkanStatus._t);
  tampilkanStatus._t = setTimeout(() => (statusGlobal.hidden = true), 4000);
}

// ------------------------------------------------------------
// Helper: bikin field upload foto + preview
// key dipakai untuk nyimpen File yang dipilih di pendingFiles
// urlAwal dipakai buat preview kalau belum ganti foto
// ------------------------------------------------------------
function pasangUploadFoto(previewEl, inputFileEl, key, urlAwal) {
  previewEl.innerHTML = urlAwal
    ? `<img src="${urlAwal}">`
    : `<svg viewBox="0 0 24 24"><path d="${SVG_KAMERA}"/></svg>`;

  inputFileEl.addEventListener("change", () => {
    const file = inputFileEl.files[0];
    if (!file) return;
    pendingFiles[key] = file;
    const urlSementara = URL.createObjectURL(file);
    previewEl.innerHTML = `<img src="${urlSementara}">`;
  });
}

async function ambilUrlFoto(key, urlLama) {
  if (pendingFiles[key]) {
    const url = await uploadFoto(pendingFiles[key], "foto");
    delete pendingFiles[key];
    return url;
  }
  return urlLama;
}

// ------------------------------------------------------------
// Mulai admin: ambil data, isi semua form
// ------------------------------------------------------------
async function mulaiAdmin() {
  tampilkanStatus("Memuat konten...");
  state = await ambilKonten();
  document.getElementById("topbar-judul").textContent = state.judul1 + " " + state.judul2;

  isiFormIdentitas();
  isiFormProdukUtama();
  renderFormHerbal();
  renderDokumentasi();
  renderFormAnggota();
  renderUlasanAdmin();

  statusGlobal.hidden = true;
}

// ------------------------------------------------------------
// IDENTITAS
// ------------------------------------------------------------
function isiFormIdentitas() {
  document.getElementById("f-judul1").value = state.judul1;
  document.getElementById("f-judul2").value = state.judul2;
  document.getElementById("f-judulTab").value = state.judulTab;
  document.getElementById("f-slogan").value = state.slogan;
  document.getElementById("f-meta").value = state.meta;
  document.getElementById("f-infografis").value = state.infografisLink;

  pasangUploadFoto(
    document.getElementById("prev-logo"),
    document.getElementById("file-logo"),
    "logo",
    state.logoUrl
  );
}

document.getElementById("simpan-identitas").addEventListener("click", async (e) => {
  const btn = e.target;
  btn.disabled = true;
  btn.textContent = "Menyimpan...";
  try {
    state.judul1 = document.getElementById("f-judul1").value.trim();
    state.judul2 = document.getElementById("f-judul2").value.trim();
    state.judulTab = document.getElementById("f-judulTab").value.trim();
    state.slogan = document.getElementById("f-slogan").value.trim();
    state.meta = document.getElementById("f-meta").value.trim();
    state.infografisLink = document.getElementById("f-infografis").value.trim();
    state.logoUrl = await ambilUrlFoto("logo", state.logoUrl);

    await simpanKonten({
      judul1: state.judul1,
      judul2: state.judul2,
      judulTab: state.judulTab,
      slogan: state.slogan,
      meta: state.meta,
      infografisLink: state.infografisLink,
      logoUrl: state.logoUrl,
    });
    document.getElementById("topbar-judul").textContent = state.judul1 + " " + state.judul2;
    tampilkanStatus("Identitas situs tersimpan ✓");
  } catch (err) {
    console.error(err);
    tampilkanStatus("Gagal menyimpan: " + err.message, true);
  } finally {
    btn.disabled = false;
    btn.textContent = "Simpan Identitas Situs";
  }
});

// ------------------------------------------------------------
// PRODUK UTAMA
// ------------------------------------------------------------
function isiFormProdukUtama() {
  document.getElementById("f-pu-judul").value = state.produkUtama.judul;
  document.getElementById("f-pu-p1").value = state.produkUtama.p1;
  document.getElementById("f-pu-p2").value = state.produkUtama.p2;
  pasangUploadFoto(
    document.getElementById("prev-pu-foto"),
    document.getElementById("file-pu-foto"),
    "pu-foto",
    state.produkUtama.fotoUrl
  );
}

document.getElementById("simpan-produk-utama").addEventListener("click", async (e) => {
  const btn = e.target;
  btn.disabled = true;
  btn.textContent = "Menyimpan...";
  try {
    state.produkUtama.judul = document.getElementById("f-pu-judul").value.trim();
    state.produkUtama.p1 = document.getElementById("f-pu-p1").value.trim();
    state.produkUtama.p2 = document.getElementById("f-pu-p2").value.trim();
    state.produkUtama.fotoUrl = await ambilUrlFoto("pu-foto", state.produkUtama.fotoUrl);

    await simpanKonten({ produkUtama: state.produkUtama });
    tampilkanStatus("Produk utama tersimpan ✓");
  } catch (err) {
    console.error(err);
    tampilkanStatus("Gagal menyimpan: " + err.message, true);
  } finally {
    btn.disabled = false;
    btn.textContent = "Simpan Produk Utama";
  }
});

// ------------------------------------------------------------
// HERBAL (4 item)
// ------------------------------------------------------------
function renderFormHerbal() {
  const wrap = document.getElementById("herbal-form-list");
  wrap.innerHTML = state.herbal
    .map(
      (h, i) => `
    <div class="admin-fieldset">
      <div class="admin-fieldset__judul">${h.nomor} — ${h.nama || "Belum ada nama"}</div>
      <div class="admin-foto-row">
        <div class="admin-foto-field">
          <span class="admin-foto-label">Foto Tanaman</span>
          <div id="prev-herbal-${i}-tanaman" class="admin-foto-preview"></div>
          <input type="file" id="file-herbal-${i}-tanaman" accept="image/*">
        </div>
        <div class="admin-foto-field">
          <span class="admin-foto-label">Foto Produk Jadi</span>
          <div id="prev-herbal-${i}-produk" class="admin-foto-preview"></div>
          <input type="file" id="file-herbal-${i}-produk" accept="image/*">
        </div>
      </div>
      <label>Label Urutan (mis. Herbal 01)
        <input type="text" id="f-herbal-${i}-nomor" value="${escapeAttr(h.nomor)}">
      </label>
      <label>Nama Tanaman
        <input type="text" id="f-herbal-${i}-nama" value="${escapeAttr(h.nama)}">
      </label>
      <label>Paragraf 1
        <textarea id="f-herbal-${i}-p1" rows="2">${h.p1}</textarea>
      </label>
      <label>Paragraf 2
        <textarea id="f-herbal-${i}-p2" rows="2">${h.p2}</textarea>
      </label>
      <label>Label Produk (mis. Produk: Beras Kencur Instan)
        <input type="text" id="f-herbal-${i}-label" value="${escapeAttr(h.produkLabel)}">
      </label>
      <button class="btn btn--primary" data-simpan-herbal="${i}">Simpan ${h.nama || "Herbal " + (i + 1)}</button>
    </div>`
    )
    .join("");

  state.herbal.forEach((h, i) => {
    pasangUploadFoto(
      document.getElementById(`prev-herbal-${i}-tanaman`),
      document.getElementById(`file-herbal-${i}-tanaman`),
      `herbal-${i}-tanaman`,
      h.fotoTanamanUrl
    );
    pasangUploadFoto(
      document.getElementById(`prev-herbal-${i}-produk`),
      document.getElementById(`file-herbal-${i}-produk`),
      `herbal-${i}-produk`,
      h.fotoProdukUrl
    );
  });

  wrap.querySelectorAll("[data-simpan-herbal]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const i = Number(btn.dataset.simpanHerbal);
      btn.disabled = true;
      const teksAsli = btn.textContent;
      btn.textContent = "Menyimpan...";
      try {
        const h = state.herbal[i];
        h.nomor = document.getElementById(`f-herbal-${i}-nomor`).value.trim();
        h.nama = document.getElementById(`f-herbal-${i}-nama`).value.trim();
        h.p1 = document.getElementById(`f-herbal-${i}-p1`).value.trim();
        h.p2 = document.getElementById(`f-herbal-${i}-p2`).value.trim();
        h.produkLabel = document.getElementById(`f-herbal-${i}-label`).value.trim();
        h.fotoTanamanUrl = await ambilUrlFoto(`herbal-${i}-tanaman`, h.fotoTanamanUrl);
        h.fotoProdukUrl = await ambilUrlFoto(`herbal-${i}-produk`, h.fotoProdukUrl);

        await simpanKonten({ herbal: state.herbal });
        tampilkanStatus(h.nama + " tersimpan ✓");
        renderFormHerbal();
      } catch (err) {
        console.error(err);
        tampilkanStatus("Gagal menyimpan: " + err.message, true);
        btn.textContent = teksAsli;
      } finally {
        btn.disabled = false;
      }
    });
  });
}

// ------------------------------------------------------------
// DOKUMENTASI (jumlah bebas)
// ------------------------------------------------------------
function renderDokumentasi() {
  const grid = document.getElementById("dok-list");
  if (!state.dokumentasi.length) {
    grid.innerHTML = `<p class="admin-hint">Belum ada foto dokumentasi.</p>`;
  } else {
    grid.innerHTML = state.dokumentasi
      .map(
        (d, i) => `
      <div class="admin-dok-item">
        <img src="${d.url}">
        <button data-hapus-dok="${i}">Hapus</button>
      </div>`
      )
      .join("");
  }

  grid.querySelectorAll("[data-hapus-dok]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!confirm("Hapus foto dokumentasi ini?")) return;
      const i = Number(btn.dataset.hapusDok);
      state.dokumentasi.splice(i, 1);
      try {
        await simpanKonten({ dokumentasi: state.dokumentasi });
        tampilkanStatus("Foto dihapus ✓");
        renderDokumentasi();
      } catch (err) {
        console.error(err);
        tampilkanStatus("Gagal menghapus: " + err.message, true);
      }
    });
  });
}

document.getElementById("file-dok-tambah").addEventListener("change", async (e) => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  const statusEl = document.getElementById("dok-status");

  for (let idx = 0; idx < files.length; idx++) {
    statusEl.textContent = `Mengupload foto ${idx + 1} dari ${files.length}...`;
    try {
      const url = await uploadFoto(files[idx], "dokumentasi");
      state.dokumentasi.push({ url });
      await simpanKonten({ dokumentasi: state.dokumentasi });
      renderDokumentasi();
    } catch (err) {
      console.error(err);
      tampilkanStatus("Gagal upload salah satu foto: " + err.message, true);
    }
  }
  statusEl.textContent = "";
  e.target.value = "";
  tampilkanStatus("Foto dokumentasi ditambahkan ✓");
});

// ------------------------------------------------------------
// ANGGOTA (4 item)
// ------------------------------------------------------------
function renderFormAnggota() {
  const wrap = document.getElementById("anggota-form-list");
  wrap.innerHTML = state.anggota
    .map(
      (a, i) => `
    <div class="admin-fieldset">
      <div class="admin-fieldset__judul">Anggota ${i + 1} — ${a.nama || ""}</div>
      <div class="admin-foto-field">
        <span class="admin-foto-label">Foto Anggota</span>
        <div id="prev-anggota-${i}" class="admin-foto-preview"></div>
        <input type="file" id="file-anggota-${i}" accept="image/*">
      </div>
      <div class="admin-grid-2">
        <label>Nama
          <input type="text" id="f-anggota-${i}-nama" value="${escapeAttr(a.nama)}">
        </label>
        <label>Peran (di kartu)
          <input type="text" id="f-anggota-${i}-peran" value="${escapeAttr(a.peran)}">
        </label>
      </div>
      <label>Deskripsi Singkat (belakang kartu)
        <textarea id="f-anggota-${i}-deskripsi" rows="2">${a.deskripsiSingkat}</textarea>
      </label>
      <div class="admin-grid-2">
        <label>Kelas
          <input type="text" id="f-anggota-${i}-kelas" value="${escapeAttr(a.kelas)}">
        </label>
        <label>Tempat, Tanggal Lahir
          <input type="text" id="f-anggota-${i}-ttl" value="${escapeAttr(a.ttl)}">
        </label>
      </div>
      <label>Peran di Kelompok (detail, buat biodata)
        <input type="text" id="f-anggota-${i}-peranDetail" value="${escapeAttr(a.peranDetail)}">
      </label>
      <div class="admin-grid-2">
        <label>Hobi
          <input type="text" id="f-anggota-${i}-hobi" value="${escapeAttr(a.hobi)}">
        </label>
        <label>Kontak
          <input type="text" id="f-anggota-${i}-kontak" value="${escapeAttr(a.kontak)}">
        </label>
      </div>
      <label>Media Sosial
        <input type="text" id="f-anggota-${i}-medsos" value="${escapeAttr(a.medsos)}">
      </label>
      <label>Tentang Saya
        <textarea id="f-anggota-${i}-tentang" rows="3">${a.tentang}</textarea>
      </label>
      <label>Moto
        <input type="text" id="f-anggota-${i}-moto" value="${escapeAttr(a.moto)}">
      </label>
      <button class="btn btn--primary" data-simpan-anggota="${i}">Simpan Anggota ${i + 1}</button>
    </div>`
    )
    .join("");

  state.anggota.forEach((a, i) => {
    pasangUploadFoto(
      document.getElementById(`prev-anggota-${i}`),
      document.getElementById(`file-anggota-${i}`),
      `anggota-${i}`,
      a.foto
    );
  });

  wrap.querySelectorAll("[data-simpan-anggota]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const i = Number(btn.dataset.simpanAnggota);
      btn.disabled = true;
      const teksAsli = btn.textContent;
      btn.textContent = "Menyimpan...";
      try {
        const a = state.anggota[i];
        a.nama = document.getElementById(`f-anggota-${i}-nama`).value.trim();
        a.peran = document.getElementById(`f-anggota-${i}-peran`).value.trim();
        a.deskripsiSingkat = document.getElementById(`f-anggota-${i}-deskripsi`).value.trim();
        a.kelas = document.getElementById(`f-anggota-${i}-kelas`).value.trim();
        a.ttl = document.getElementById(`f-anggota-${i}-ttl`).value.trim();
        a.peranDetail = document.getElementById(`f-anggota-${i}-peranDetail`).value.trim();
        a.hobi = document.getElementById(`f-anggota-${i}-hobi`).value.trim();
        a.kontak = document.getElementById(`f-anggota-${i}-kontak`).value.trim();
        a.medsos = document.getElementById(`f-anggota-${i}-medsos`).value.trim();
        a.tentang = document.getElementById(`f-anggota-${i}-tentang`).value.trim();
        a.moto = document.getElementById(`f-anggota-${i}-moto`).value.trim();
        a.foto = await ambilUrlFoto(`anggota-${i}`, a.foto);

        await simpanKonten({ anggota: state.anggota });
        tampilkanStatus(a.nama + " tersimpan ✓");
        renderFormAnggota();
      } catch (err) {
        console.error(err);
        tampilkanStatus("Gagal menyimpan: " + err.message, true);
        btn.textContent = teksAsli;
      } finally {
        btn.disabled = false;
      }
    });
  });
}

// ------------------------------------------------------------
// ULASAN (lihat & hapus)
// ------------------------------------------------------------
function renderUlasanAdmin() {
  const wrap = document.getElementById("ulasan-admin-list");
  db.collection("ulasan")
    .orderBy("tanggal", "desc")
    .onSnapshot((snap) => {
      if (snap.empty) {
        wrap.innerHTML = `<p class="admin-hint">Belum ada ulasan.</p>`;
        return;
      }
      wrap.innerHTML = snap.docs
        .map((doc) => {
          const d = doc.data();
          return `<div class="ulasan-admin-item">
            <span>★${d.rating} — <strong>${escapeAttr(d.nama)}</strong>: ${escapeAttr(d.komentar)}</span>
            <button data-hapus-ulasan="${doc.id}">Hapus</button>
          </div>`;
        })
        .join("");

      wrap.querySelectorAll("[data-hapus-ulasan]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          if (!confirm("Hapus ulasan ini?")) return;
          await db.collection("ulasan").doc(btn.dataset.hapusUlasan).delete();
        });
      });
    });
}

// ------------------------------------------------------------
function escapeAttr(str) {
  return String(str || "").replace(/"/g, "&quot;");
}
