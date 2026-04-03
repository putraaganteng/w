// Data konten terminal
const data = [
  { type: "text", content: "Selamat datang di Terminal Web 🚀" },
  { type: "text", content: "Halaman ini dikontrol sepenuhnya dari server.js" },
  { type: "image", content: "https://picsum.photos/600/300" },
  { type: "text", content: "Anda bisa menambahkan teks, gambar, atau elemen lain dengan mudah." },
  { type: "text", content: "Terminal ini responsif dan tampil keren di semua perangkat." },
  { type: "image", content: "https://picsum.photos/500/250" },
  { type: "text", content: "Coba edit file server.js untuk mengubah konten yang muncul." }
];

// Fungsi untuk menampilkan data dengan efek terminal
function renderTerminal(items) {
  const terminal = document.getElementById("terminal");
  let delay = 0;

  items.forEach(item => {
    setTimeout(() => {
      if (item.type === "text") {
        const p = document.createElement("div");
        p.className = "line";
        p.textContent = "> " + item.content;
        terminal.appendChild(p);
      } else if (item.type === "image") {
        const img = document.createElement("img");
        img.src = item.content;
        terminal.appendChild(img);
      }
      terminal.scrollTop = terminal.scrollHeight; // auto scroll ke bawah
    }, delay);
    delay += 1500; // jeda antar output
  });
}

// Jalankan otomatis saat halaman selesai load
window.onload = () => {
  renderTerminal(data);
};
