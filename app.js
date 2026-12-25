let satuanSebelumnya = "kg";

// 1. Cek Status Operasional Otomatis & Inisialisasi Info Pembayaran
window.addEventListener("DOMContentLoaded", function () {
  const jam = new Date().getHours();
  const teksStatus = document.getElementById("teks-status");
  const badge = document.getElementById("status-badge");

  if (jam >= 7 && jam < 24) {
    teksStatus.textContent = "Buka Sekarang • 07.00 – 24.00 WIB";
  } else {
    teksStatus.textContent = "Tutup • Buka Kembali 07.00 WIB";
    badge.style.backgroundColor = "#fef2f2";
    badge.style.color = "#b91c1c";
    badge.style.borderColor = "#fecaca";
    badge.querySelector(".status-dot").style.backgroundColor = "#ef4444";
  }

  updatePembayaran();
});

// 2. Sesuaikan Label & Satuan saat Paket Berubah (kg vs pcs)
function onPaketChange() {
  const selectPaket = document.getElementById("paket");
  const optionAktif = selectPaket.options[selectPaket.selectedIndex];
  const satuan = optionAktif.dataset.satuan || "kg";
  const inputBerat = document.getElementById("berat");
  const labelJumlah = document.getElementById("label-jumlah");
  const labelRingkasan = document.getElementById("ringkasan-label-jumlah");

  if (satuan !== satuanSebelumnya) {
    if (satuan === "pcs") {
      inputBerat.min = 1;
      inputBerat.max = 10;
      inputBerat.value = 1;
      labelJumlah.textContent = "Jumlah Bedcover / Selimut";
      labelRingkasan.textContent = "Jumlah";
    } else {
      inputBerat.min = 1;
      inputBerat.max = 20;
      inputBerat.value = 3;
      labelJumlah.textContent = "Perkiraan Berat Cucian";
      labelRingkasan.textContent = "Berat";
    }
    satuanSebelumnya = satuan;
  }

  updateEstimasi();
}

// 3. Update Ringkasan & Estimasi Harga secara Real-Time
function updateEstimasi() {
  const selectPaket = document.getElementById("paket");
  const optionAktif = selectPaket.options[selectPaket.selectedIndex];
  const hargaSatuan = parseInt(selectPaket.value);
  const satuan = optionAktif.dataset.satuan || "kg";
  const namaPaket = optionAktif.text.split(" (")[0];
  const jumlah = parseInt(document.getElementById("berat").value);
  const parfum = document.querySelector('input[name="parfum"]:checked').value;
  const antiNoda = document.getElementById("antiNoda");
  const biayaTambahan = antiNoda.checked ? parseInt(antiNoda.value) : 0;

  const total = hargaSatuan * jumlah + biayaTambahan;

  document.getElementById("nilai-berat").textContent = jumlah;
  document.getElementById("satuan-jumlah").textContent = satuan;
  document.getElementById("ringkasan-paket").textContent = namaPaket;
  document.getElementById("ringkasan-berat").textContent = jumlah + " " + satuan;
  document.getElementById("ringkasan-parfum").textContent = parfum;
  document.getElementById("ringkasan-tambahan").textContent = antiNoda.checked
    ? "Pembersih Noda (+Rp 5.000)"
    : "Tidak ada";
  document.getElementById("estimasi-harga").textContent = "Rp " + total.toLocaleString("id-ID");
}

// 4. Update Info Metode Pembayaran secara Dinamis
function updatePembayaran() {
  const metode = document.querySelector('input[name="pembayaran"]:checked').value;
  const infoBox = document.getElementById("info-pembayaran");

  document.getElementById("ringkasan-pembayaran").textContent = metode;

  if (metode === "Tunai") {
    infoBox.innerHTML =
      '<div class="d-flex align-items-center gap-2">' +
      '<i class="bi bi-info-circle text-primary"></i>' +
      '<span>Pembayaran dilakukan langsung ke kurir saat penjemputan atau pengantaran cucian.</span>' +
      '</div>';
  } else if (metode === "QRIS") {
    infoBox.innerHTML =
      '<div class="d-flex align-items-start gap-2">' +
      '<i class="bi bi-qr-code fs-4 text-primary"></i>' +
      '<div><strong>Mendukung semua e-wallet &amp; m-banking</strong><br>' +
      'Scan kode QRIS di bawah setelah cucian ditimbang dan total final dikonfirmasi.</div>' +
      '</div>' +
      '<img src="qris.png" alt="Kode QRIS ShopeePay" class="img-fluid d-block mx-auto mt-2" style="max-width: 260px;">';
  } else {
    infoBox.innerHTML =
      '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2">' +
      '<div><strong>Bank BCA (Contoh): 123-456-7890</strong><br>a.n. FreshClean Laundry</div>' +
      '<button type="button" id="btn-salin" class="btn btn-sm btn-outline-primary rounded-pill px-3" onclick="salinRekening()">' +
      '<i class="bi bi-copy me-1"></i>Salin</button>' +
      '</div>';
  }
}

// 5. Salin Nomor Rekening (mendukung browser dengan maupun tanpa HTTPS/Live Server)
function salinRekening() {
  const noRek = "1234567890";
  const tombol = document.getElementById("btn-salin");

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(noRek)
      .then(() => tampilkanFeedbackSalin(tombol))
      .catch(() => salinFallback(noRek, tombol));
  } else {
    salinFallback(noRek, tombol);
  }
}

function salinFallback(teks, tombol) {
  const inputTemp = document.createElement("textarea");
  inputTemp.value = teks;
  inputTemp.style.position = "fixed";
  inputTemp.style.opacity = "0";
  document.body.appendChild(inputTemp);
  inputTemp.select();
  document.execCommand("copy");
  document.body.removeChild(inputTemp);
  tampilkanFeedbackSalin(tombol);
}

function tampilkanFeedbackSalin(tombol) {
  tombol.innerHTML = '<i class="bi bi-check2 me-1"></i>Tersalin';
  tombol.classList.replace("btn-outline-primary", "btn-success");
  setTimeout(() => {
    tombol.innerHTML = '<i class="bi bi-copy me-1"></i>Salin';
    tombol.classList.replace("btn-success", "btn-outline-primary");
  }, 1800);
}

// 6. Helper Escape HTML agar Input Aman Ditampilkan
function escapeHtml(teks) {
  return teks
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Validasi: cek apakah data wajib sudah terisi
const fieldWajib = ["nama", "telepon", "tanggal", "alamat"];

function cekKolom(id) {
  const input = document.getElementById(id);
  const kosong = input.value.trim() === "";
  input.classList.toggle("is-invalid", kosong);
  return !kosong;
}

function validasiForm() {
  const kolomKosong = fieldWajib.filter((id) => !cekKolom(id));
  if (kolomKosong.length > 0) {
    document.getElementById(kolomKosong[0]).focus();
    return false;
  }
  return true;
}

// Hilangkan tanda error begitu kolom diisi
fieldWajib.forEach((id) => {
  document.getElementById(id).addEventListener("input", function () {
    if (this.classList.contains("is-invalid")) cekKolom(id);
  });
});

// 7. Proses Form Pemesanan
function prosesPesanan(event) {
  event.preventDefault();

  if (!validasiForm()) {
    document.getElementById("hasil-pesanan").classList.add("d-none");
    return false;
  }

  const nama = escapeHtml(document.getElementById("nama").value.trim());
  const telepon = escapeHtml(document.getElementById("telepon").value.trim());
  const tanggal = document.getElementById("tanggal").value;
  const parfum = escapeHtml(document.querySelector('input[name="parfum"]:checked').value);
  const pembayaran = document.querySelector('input[name="pembayaran"]:checked').value;
  const estimasi = document.getElementById("estimasi-harga").textContent;
  const jumlah = document.getElementById("ringkasan-berat").textContent;

  let catatanBayar = "Siapkan pembayaran tunai saat kurir tiba.";
  if (pembayaran === "QRIS") {
    catatanBayar = "Silakan scan kode QRIS di form setelah total final dikonfirmasi.";
  } else if (pembayaran === "Transfer Bank") {
    catatanBayar = "Silakan transfer ke BCA 123-456-7890 setelah total final dikonfirmasi.";
  }

  const kotakHasil = document.getElementById("hasil-pesanan");
  kotakHasil.classList.remove("d-none");
  kotakHasil.innerHTML =
    "<strong>Pesanan Diterima!</strong><br>" +
    "Terima kasih <b>" + nama + "</b>. Kurir kami akan menghubungi WA <b>" + telepon +
    "</b> pada tanggal <b>" + tanggal + "</b>.<br>" +
    "Jumlah: <b>" + jumlah + "</b> &bull; Parfum: <b>" + parfum + "</b><br>" +
    "Pembayaran: <b>" + pembayaran + "</b> &bull; Estimasi: <b>" + estimasi + "</b><br>" +
    "<span class='text-muted'>" + catatanBayar + "</span>";

  return false;
}

// 8. Reset Form & Ringkasan
function resetPesanan() {
  fieldWajib.forEach((id) => document.getElementById(id).classList.remove("is-invalid"));
  document.getElementById("hasil-pesanan").classList.add("d-none");
  setTimeout(function () {
    onPaketChange();
    updatePembayaran();
  }, 10);
}

// 9. Tombol Kembali ke Atas saat Di-scroll
window.onscroll = function () {
  const btnTop = document.getElementById("btn-top");
  if (document.body.scrollTop > 250 || document.documentElement.scrollTop > 250) {
    btnTop.style.display = "block";
  } else {
    btnTop.style.display = "none";
  }
};

function keAtas() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 10. Nomor WhatsApp hanya bisa diisi angka
document.getElementById("telepon").addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "");
});