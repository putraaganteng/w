// File ini berfungsi sebagai "server input"
// Anda bisa mengubah konten halaman dari sini

// Data yang ingin dimasukkan ke halaman
const data = {
  title: "Selamat Datang di Halaman Keren",
  text: "Halaman ini dibuat dengan HTML + JS terpisah. Semua konten bisa diatur dari file server.js.",
  image: "https://picsum.photos/600/400" // contoh gambar random
};

// Fungsi untuk memasukkan data ke halaman
function renderPage(content) {
  document.getElementById("page-title").textContent = content.title;
  document.getElementById("page-text").textContent = content.text;
  document.getElementById("page-image").src = content.image;
}

// Jalankan fungsi render
renderPage(data);
