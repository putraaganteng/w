// Data yang akan ditampilkan otomatis
const data = [
  { type: "text", content: "Selamat datang di Terminal Web 🚀" },
  { type: "text", content: "Semua konten ini dikontrol dari server.js" },
  { type: "image", content: "https://picsum.photos/400/200" },
  { type: "text", content: "Anda bisa menambahkan teks, gambar, dll." },
  { type: "text", content: "Halaman ini responsif di semua perangkat." }
];

// Fungsi untuk menampilkan data dengan efek "terminal"
function renderTerminal(items) {
  const terminal = document.getElementById("terminal");
  let delay = 0;

  items.forEach(item => {
    setTimeout(() => {
      if (item.type === "text") {
        const p = document.createElement("p");
        p.textContent = "> " + item.content;
        terminal.appendChild(p);
      } else if (item.type === "image") {
        const img = document.createElement("img");
        img.src = item.content;
        terminal.appendChild(img);
      }
      terminal.scrollTop = terminal.scrollHeight; // auto scroll
    }, delay);
    delay += 1500; // jeda antar output
  });
}

// Jalankan
renderTerminal(data);
