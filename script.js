// 1. OBJECT & ARRAY: Data Paket Jasa Fotografi
const daftarPaket = [
  {
    id: "PKT-01",
    nama: "Paket Wisuda Personal",
    kategori: "Wisuda",
    harga: 460000,
    durasi: "2 Jam Pemotretan",
    deskripsi: "Termasuk 30 file edit HD, 1 lokasi kampus/studio, dan semua file mentah.",
    gambar: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "PKT-02",
    nama: "Paket Pre-Wedding Outdoor",
    kategori: "Prewedding",
    harga: 1600000,
    durasi: "4 Jam Pemotretan",
    deskripsi: "2 konsep busana, 50 file edit tone sinematik, dan cetak 2 foto ukuran 16R.",
    gambar: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "PKT-03",
    nama: "Paket Wedding Akad & Resepsi",
    kategori: "Wedding",
    harga: 3600000,
    durasi: "8 Jam Liputan",
    deskripsi: "2 Fotografer utama, album kolase eksklusif, flashdisk seluruh file, & 100 edit.",
    gambar: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "PKT-04",
    nama: "Paket Foto Katalog Produk UMKM",
    kategori: "Produk",
    harga: 600000,
    durasi: "15 Produk",
    deskripsi: "Foto studio lighting profesional, background bersih, siap untuk e-commerce & IG.",
    gambar: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
  }
];

// FUNCTION: Format Rupiah
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// FUNCTION & LOOPING: Render Katalog ke Halaman index.html
function renderKatalog(kategoriFilter = "all") {
  const container = document.getElementById("katalog-paket");
  if (!container) return;

  container.innerHTML = "";

  // LOOPING & SELECTION
  daftarPaket.forEach((item) => {
    if (kategoriFilter === "all" || item.kategori === kategoriFilter) {
      const card = document.createElement("article");
      card.className = "card-paket";
      card.innerHTML = `
        <img src="${item.gambar}" alt="${item.nama}">
        <div class="card-body">
          <span class="badge-kategori">${item.kategori}</span>
          <h3>${item.nama}</h3>
          <p><small>Durasi/Kuota: ${item.durasi}</small></p>
          <p style="margin-top:6px; font-size:0.9rem; color:#475569;">${item.deskripsi}</p>
          <div class="harga-paket">${formatRupiah(item.harga)}</div>
          <a href="booking.html?paket=${item.id}" class="btn-primary btn-block" style="text-align:center;">Pilih Paket Ini</a>
        </div>
      `;
      container.appendChild(card);
    }
  });
}

// JQUERY: Fitur Filter Kategori Paket di Beranda & Pencarian di Riwayat
$(document).ready(function () {
  renderKatalog("all");

  // Event jQuery untuk tombol filter kategori
  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    const kategori = $(this).data("kategori");
    $("#katalog-paket").fadeOut(150, function () {
      renderKatalog(kategori);
      $(this).fadeIn(200);
    });
  });

  // Event jQuery untuk pencarian riwayat pesanan secara real-time
  $("#cari-pesanan").on("keyup", function () {
    const keyword = $(this).val().toLowerCase();
    $("#daftar-pesanan tr").filter(function () {
      $(this).toggle($(this).text().toLowerCase().indexOf(keyword) > -1);
    });
  });
});

// HALAMAN BOOKING: Isi Dropdown, Hitung Estimasi & Validasi Form
const formBooking = document.getElementById("form-booking");
if (formBooking) {
  const selectPaket = document.getElementById("paket");
  const inputJamTambahan = document.getElementById("tambahan-jam");
  const checkAlbum = document.getElementById("cetak-album");
  const labelTotal = document.getElementById("total-harga");

  // Isi pilihan paket ke dropdown menggunakan Looping
  daftarPaket.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = `${p.nama} - ${formatRupiah(p.harga)}`;
    selectPaket.appendChild(opt);
  });

  // Cek jika user klik tombol "Pilih Paket Ini" dari halaman beranda
  const urlParams = new URLSearchParams(window.location.search);
  const paketTerpilih = urlParams.get("paket");
  if (paketTerpilih) {
    selectPaket.value = paketTerpilih;
  }

  // FUNCTION: Hitung Total Biaya Otomatis
  function hitungTotalBiaya() {
    const paketObj = daftarPaket.find((p) => p.id === selectPaket.value);
    let total = paketObj ? paketObj.harga : 0;

    const jamExtra = parseInt(inputJamTambahan.value) || 0;
    if (jamExtra > 0) {
      total += jamExtra * 250000;
    }

    if (checkAlbum.checked) {
      total += 350000;
    }

    labelTotal.textContent = formatRupiah(total);
    return total;
  }

  // EventListener untuk perhitungan dinamis
  selectPaket.addEventListener("change", hitungTotalBiaya);
  inputJamTambahan.addEventListener("input", hitungTotalBiaya);
  checkAlbum.addEventListener("change", hitungTotalBiaya);
  hitungTotalBiaya();

  // EventListener Submit & Validasi Form
  formBooking.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;

    const nama = document.getElementById("nama").value.trim();
    const wa = document.getElementById("whatsapp").value.trim();
    const paketId = selectPaket.value;
    const tanggal = document.getElementById("tanggal").value;
    const jam = document.getElementById("jam").value;
    const lokasi = document.getElementById("lokasi").value.trim();

    // Reset pesan error
    document.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));

    // SELECTION: Validasi setiap input wajib
    if (nama.length < 3) {
      document.getElementById("err-nama").textContent = "Nama minimal 3 karakter.";
      isValid = false;
    }
    if (!/^[0-9]{10,14}$/.test(wa)) {
      document.getElementById("err-wa").textContent = "Nomor WhatsApp harus 10-14 digit angka.";
      isValid = false;
    }
    if (!paketId) {
      document.getElementById("err-paket").textContent = "Silakan pilih paket fotografi.";
      isValid = false;
    }
    if (!tanggal) {
      document.getElementById("err-tanggal").textContent = "Tanggal pemotretan wajib diisi.";
      isValid = false;
    }
    if (!jam) {
      document.getElementById("err-jam").textContent = "Jam pemotretan wajib diisi.";
      isValid = false;
    }
    if (lokasi === "") {
      document.getElementById("err-lokasi").textContent = "Lokasi pemotretan wajib diisi.";
      isValid = false;
    }

    if (!isValid) return;

    // Simpan data pesanan ke LocalStorage
    const paketDipilih = daftarPaket.find((p) => p.id === paketId);
    const pesananBaru = {
      idPesanan: "ORD-" + Date.now(),
      nama: nama,
      whatsapp: wa,
      namaPaket: paketDipilih.nama,
      tanggal: tanggal,
      jam: jam,
      lokasi: lokasi,
      totalBiaya: hitungTotalBiaya(),
      status: "Menunggu Konfirmasi"
    };

    const dataLama = JSON.parse(localStorage.getItem("pesananFotografi")) || [];
    dataLama.push(pesananBaru);
    localStorage.setItem("pesananFotografi", JSON.stringify(dataLama));

    alert("Pemesanan berhasil disimpan! Anda akan diarahkan ke halaman Riwayat Pesanan.");
    window.location.href = "riwayat.html";
  });
}

// HALAMAN RIWAYAT: Tampilkan Data, Ubah Status, & Hapus Pesanan
const tbodyPesanan = document.getElementById("daftar-pesanan");
function renderRiwayatPesanan() {
  if (!tbodyPesanan) return;

  const dataPesanan = JSON.parse(localStorage.getItem("pesananFotografi")) || [];
  tbodyPesanan.innerHTML = "";

  if (dataPesanan.length === 0) {
    tbodyPesanan.innerHTML = `<tr><td colspan="7" style="text-align:center;">Belum ada data pemesanan. Silakan buat pesanan terlebih dahulu.</td></tr>`;
    return;
  }

  dataPesanan.forEach((item, index) => {
    const kelasStatus = item.status === "Terkonfirmasi" ? "status-selesai" : "status-menunggu";
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td><strong>${item.nama}</strong><br><small>${item.whatsapp}</small></td>
      <td>${item.namaPaket}</td>
      <td>${item.tanggal} (${item.jam})<br><small>${item.lokasi}</small></td>
      <td><strong>${formatRupiah(item.totalBiaya)}</strong></td>
      <td><span class="status-badge ${kelasStatus}">${item.status}</span></td>
      <td>
        <button class="btn-aksi btn-konfirmasi" onclick="konfirmasiPesanan(${index})">Konfirmasi</button>
        <button class="btn-aksi btn-hapus" onclick="hapusPesanan(${index})">Hapus</button>
      </td>
    `;
    tbodyPesanan.appendChild(tr);
  });
}

function konfirmasiPesanan(index) {
  const dataPesanan = JSON.parse(localStorage.getItem("pesananFotografi")) || [];
  dataPesanan[index].status = "Terkonfirmasi";
  localStorage.setItem("pesananFotografi", JSON.stringify(dataPesanan));
  renderRiwayatPesanan();
}

function hapusPesanan(index) {
  if (confirm("Yakin ingin menghapus data pesanan ini?")) {
    const dataPesanan = JSON.parse(localStorage.getItem("pesananFotografi")) || [];
    dataPesanan.splice(index, 1);
    localStorage.setItem("pesananFotografi", JSON.stringify(dataPesanan));
    renderRiwayatPesanan();
  }
}

renderRiwayatPesanan();