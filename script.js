const API_URL = "https://script.google.com/macros/s/AKfycbxCWPnKUHgPnkua-6rzjjq9_PUD6FyhWQbrNkx0ZhZ2Vx2dZG5yXpwdAHbEPQ5VoDyO/exec";
const NO_WA = "6281234567890";
let allData = [];
let katAktif = 'Semua';
const filterEl = document.getElementById('filter');
const gridEl = document.getElementById('grid');
async function load() {
  try {
    const res = await fetch(API_URL);
    allData = await res.json();
    buatTombolKategori();
    render();
  } catch (err) {
    gridEl.innerHTML = '<p style="text-align:center">Gagal load katalog. Cek URL Apps Script.</p>';
  }
}
function buatTombolKategori() {
  const kats = [...new Set(allData.map(p => p.kategori).filter(Boolean))];
  filterEl.innerHTML = `<button class="active" data-kat="Semua">Semua</button>` + kats.map(k => `<button data-kat="${k}">${k}</button>`).join('');
  filterEl.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      katAktif = btn.dataset.kat;
      filterEl.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render();
    });
  });
}
function render() {
  const data = katAktif === 'Semua' ? allData : allData.filter(p => p.kategori === katAktif);
  if (data.length === 0) { gridEl.innerHTML = '<p style="text-align:center">Belum ada produk di kategori ini</p>'; return; }
  gridEl.innerHTML = data.map(p => {
    const hargaFormat = Number(p.harga).toLocaleString('id-ID');
    const pesan = encodeURIComponent(`Halo kak, saya mau order:\n\n*${p.nama}*\nHarga: Rp ${hargaFormat}\nUkuran: ${p.ukuran}\n\nMasih ready kak?`);
    const habis = Number(p.stok) <= 0;
    return `<div class="card"><img src="${p.gambar}" onerror="this.src='https://via.placeholder.com/300'" alt="${p.nama}"><div class="info"><b>${p.nama}</b><br><span class="ukuran">Ukuran: ${p.ukuran} | Stok: ${p.stok}</span><br><span class="harga">Rp ${hargaFormat}</span><a class="wa ${habis ? 'habis' : ''}" href="https://wa.me/${NO_WA}?text=${pesan}" target="_blank">${habis ? 'STOK HABIS' : 'Order via WA'}</a></div></div>`;
  }).join('');
}
load();
