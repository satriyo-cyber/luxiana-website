/* ==========================================
   LUXIANA — script.js  (Fixed)
   ========================================== */

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('luxiana_cart') || '[]');
let currentSection = 'home';
let filteredProducts = [];
let currentPage = 1;
const PER_PAGE = 8;
let activeCategory = 'Semua';
let searchQuery = '';
let checkoutStep = 1;
let currentUser = JSON.parse(localStorage.getItem('luxiana_user') || 'null');
let selectedKurir = null;
let orders = JSON.parse(localStorage.getItem('luxiana_orders') || '[]');

// ===== PAGE CONTENTS =====
const pageContents = {
  tentang: {
    title: 'Tentang Kami',
    content: `
      <div style="text-align:center;margin-bottom:3rem;">
        <div style="font-family:'Cormorant Garamond',serif;font-size:3rem;font-weight:600;color:var(--primary);letter-spacing:0.15em;margin-bottom:0.5rem;">LUXIANA</div>
        <p style="color:var(--text3);font-size:0.9rem;letter-spacing:0.2em;text-transform:uppercase;">Fashion Estetik Online</p>
      </div>
      <p style="font-size:1rem;line-height:1.8;color:var(--text2);margin-bottom:1.5rem;">
        LUXIANA lahir dari kecintaan mendalam terhadap dunia fashion dan keindahan. Kami percaya bahwa pakaian bukan sekadar kain — ia adalah ekspresi jiwa, cerita yang diceritakan tanpa kata-kata.
      </p>
      <p style="font-size:1rem;line-height:1.8;color:var(--text2);margin-bottom:1.5rem;">
        Didirikan pada 2022, LUXIANA telah melayani lebih dari 15.000 pelanggan setia di seluruh Indonesia dengan koleksi yang dikurasi dengan teliti.
      </p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;margin-top:3rem;text-align:center;">
        <div style="padding:1.5rem;background:var(--bg2);border-radius:16px;border:1px solid var(--border);">
          <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:700;color:var(--primary)">2022</div>
          <div style="font-size:0.8rem;color:var(--text3);margin-top:4px">Tahun Berdiri</div>
        </div>
        <div style="padding:1.5rem;background:var(--bg2);border-radius:16px;border:1px solid var(--border);">
          <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:700;color:var(--primary)">15K+</div>
          <div style="font-size:0.8rem;color:var(--text3);margin-top:4px">Pelanggan</div>
        </div>
        <div style="padding:1.5rem;background:var(--bg2);border-radius:16px;border:1px solid var(--border);">
          <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:700;color:var(--primary)">200+</div>
          <div style="font-size:0.8rem;color:var(--text3);margin-top:4px">Koleksi</div>
        </div>
      </div>`
  },
  kontak: {
    title: 'Hubungi Kami',
    content: `
      <p style="color:var(--text2);line-height:1.7;margin-bottom:2rem;">Kami siap membantu Anda. Tim kami merespons dalam 1x24 jam.</p>
      <div style="display:flex;align-items:center;gap:1.25rem;padding:1.2rem;background:var(--bg2);border-radius:14px;margin-bottom:0.75rem;border:1px solid var(--border);">
        <div style="width:44px;height:44px;background:rgba(201,169,110,0.12);border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--primary);font-size:1.2rem;flex-shrink:0;"><i class="fas fa-envelope"></i></div>
        <div><div style="font-size:0.75rem;color:var(--text3);text-transform:uppercase;letter-spacing:0.1em;">Email</div><div style="font-weight:500;color:var(--text);margin-top:2px">hello@luxiana.id</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:1.25rem;padding:1.2rem;background:var(--bg2);border-radius:14px;margin-bottom:0.75rem;border:1px solid var(--border);">
        <div style="width:44px;height:44px;background:rgba(201,169,110,0.12);border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--primary);font-size:1.2rem;flex-shrink:0;"><i class="fab fa-whatsapp"></i></div>
        <div><div style="font-size:0.75rem;color:var(--text3);text-transform:uppercase;letter-spacing:0.1em;">WhatsApp</div><div style="font-weight:500;color:var(--text);margin-top:2px">+62 812-3456-7890</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:1.25rem;padding:1.2rem;background:var(--bg2);border-radius:14px;margin-bottom:1.5rem;border:1px solid var(--border);">
        <div style="width:44px;height:44px;background:rgba(201,169,110,0.12);border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--primary);font-size:1.2rem;flex-shrink:0;"><i class="fab fa-instagram"></i></div>
        <div><div style="font-size:0.75rem;color:var(--text3);text-transform:uppercase;letter-spacing:0.1em;">Instagram</div><div style="font-weight:500;color:var(--text);margin-top:2px">@luxiana.id</div></div>
      </div>
      <div style="padding:1.5rem;background:rgba(201,169,110,0.06);border:1px solid var(--primary);border-radius:14px;">
        <p style="font-size:0.88rem;color:var(--text2);">⏰ <strong>Jam Operasional:</strong> Senin – Sabtu, 09.00 – 21.00 WIB</p>
      </div>`
  },
  layanan: {
    title: 'Layanan Kami',
    content: `
      <p style="color:var(--text2);line-height:1.7;margin-bottom:2rem;">Kami berkomitmen memberikan pengalaman belanja terbaik dari awal hingga akhir.</p>
      <div style="display:flex;gap:1rem;padding:1.5rem;background:var(--bg2);border-radius:14px;margin-bottom:0.75rem;border:1px solid var(--border);">
        <div style="font-size:1.5rem;flex-shrink:0;">🚚</div><div><strong style="color:var(--text);display:block;margin-bottom:0.3rem;">Pengiriman Cepat</strong><p style="font-size:0.88rem;color:var(--text2);line-height:1.6;">JNE, J&T, SiCepat, dan POS Indonesia ke seluruh Indonesia. Estimasi 1-5 hari kerja.</p></div>
      </div>
      <div style="display:flex;gap:1rem;padding:1.5rem;background:var(--bg2);border-radius:14px;margin-bottom:0.75rem;border:1px solid var(--border);">
        <div style="font-size:1.5rem;flex-shrink:0;">✅</div><div><strong style="color:var(--text);display:block;margin-bottom:0.3rem;">Garansi Keaslian</strong><p style="font-size:0.88rem;color:var(--text2);line-height:1.6;">Semua produk 100% original. Tidak sesuai? Kami refund penuh tanpa pertanyaan.</p></div>
      </div>
      <div style="display:flex;gap:1rem;padding:1.5rem;background:var(--bg2);border-radius:14px;margin-bottom:0.75rem;border:1px solid var(--border);">
        <div style="font-size:1.5rem;flex-shrink:0;">↩️</div><div><strong style="color:var(--text);display:block;margin-bottom:0.3rem;">Retur 7 Hari</strong><p style="font-size:0.88rem;color:var(--text2);line-height:1.6;">Kembalikan dalam 7 hari setelah diterima jika tidak sesuai ekspektasi.</p></div>
      </div>
      <div style="display:flex;gap:1rem;padding:1.5rem;background:var(--bg2);border-radius:14px;border:1px solid var(--border);">
        <div style="font-size:1.5rem;flex-shrink:0;">🌟</div><div><strong style="color:var(--text);display:block;margin-bottom:0.3rem;">Personal Styling</strong><p style="font-size:0.88rem;color:var(--text2);line-height:1.6;">Butuh saran mix & match? Tim stylist kami siap via WhatsApp.</p></div>
      </div>`
  },
  bantuan: {
    title: 'FAQ & Bantuan',
    content: `
      <p style="color:var(--text2);margin-bottom:2rem;">Temukan jawaban pertanyaan yang paling sering ditanyakan.</p>
      <details style="border:1px solid var(--border);border-radius:12px;margin-bottom:0.75rem;overflow:hidden;"><summary style="padding:1.1rem 1.25rem;cursor:pointer;font-weight:600;color:var(--text);list-style:none;background:var(--bg2);">Bagaimana cara memesan produk?</summary><div style="padding:1.1rem 1.25rem;font-size:0.9rem;color:var(--text2);line-height:1.65;background:var(--surface);">Pilih produk → klik "Beli di Website" → isi data di Checkout → konfirmasi. Nomor pesanan dikirim ke email Anda.</div></details>
      <details style="border:1px solid var(--border);border-radius:12px;margin-bottom:0.75rem;overflow:hidden;"><summary style="padding:1.1rem 1.25rem;cursor:pointer;font-weight:600;color:var(--text);list-style:none;background:var(--bg2);">Berapa lama pengiriman?</summary><div style="padding:1.1rem 1.25rem;font-size:0.9rem;color:var(--text2);line-height:1.65;background:var(--surface);">J&T & SiCepat: 1-2 hari | JNE: 2-3 hari | POS Indonesia: 3-5 hari kerja.</div></details>
      <details style="border:1px solid var(--border);border-radius:12px;margin-bottom:0.75rem;overflow:hidden;"><summary style="padding:1.1rem 1.25rem;cursor:pointer;font-weight:600;color:var(--text);list-style:none;background:var(--bg2);">Apakah bisa retur barang?</summary><div style="padding:1.1rem 1.25rem;font-size:0.9rem;color:var(--text2);line-height:1.65;background:var(--surface);">Ya, dalam 7 hari setelah diterima, kondisi sempurna dan belum dipakai.</div></details>
      <details style="border:1px solid var(--border);border-radius:12px;overflow:hidden;"><summary style="padding:1.1rem 1.25rem;cursor:pointer;font-weight:600;color:var(--text);list-style:none;background:var(--bg2);">Metode pembayaran apa saja?</summary><div style="padding:1.1rem 1.25rem;font-size:0.9rem;color:var(--text2);line-height:1.65;background:var(--surface);">Transfer bank, e-wallet (GoPay, OVO, Dana), kartu kredit/debit, dan COD untuk area tertentu.</div></details>`
  },
  privasi: {
    title: 'Kebijakan Privasi',
    content: `
      <p style="font-size:0.8rem;color:var(--text3);margin-bottom:1.5rem;">Terakhir diperbarui: 1 Januari 2025</p>
      <p style="color:var(--text2);line-height:1.75;margin-bottom:1.5rem;">LUXIANA berkomitmen melindungi privasi Anda.</p>
      <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:var(--text);margin:1.5rem 0 0.5rem;">Informasi yang Dikumpulkan</h3>
      <p style="color:var(--text2);font-size:0.9rem;line-height:1.7;">Nama, email, nomor telepon, alamat pengiriman, dan informasi transaksi saat pembelian.</p>
      <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:var(--text);margin:1.5rem 0 0.5rem;">Keamanan Data</h3>
      <p style="color:var(--text2);font-size:0.9rem;line-height:1.7;">Enkripsi SSL melindungi data selama transmisi. Disimpan di server aman dengan akses terbatas.</p>
      <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:var(--text);margin:1.5rem 0 0.5rem;">Hak Anda</h3>
      <p style="color:var(--text2);font-size:0.9rem;line-height:1.7;">Anda berhak mengakses, memperbarui, atau menghapus data kapan saja dengan menghubungi kami.</p>`
  },
  cookie: {
    title: 'Kebijakan Cookie',
    content: `
      <p style="font-size:0.8rem;color:var(--text3);margin-bottom:1.5rem;">Terakhir diperbarui: 1 Januari 2025</p>
      <p style="color:var(--text2);line-height:1.75;margin-bottom:1.5rem;">LUXIANA menggunakan cookie untuk meningkatkan pengalaman belanja Anda.</p>
      <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:var(--text);margin:1.5rem 0 0.5rem;">Apa itu Cookie?</h3>
      <p style="color:var(--text2);font-size:0.9rem;line-height:1.7;">File teks kecil di perangkat Anda yang membantu kami mengingat preferensi belanja Anda.</p>
      <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:var(--text);margin:1.5rem 0 0.5rem;">Penyimpanan Lokal</h3>
      <p style="color:var(--text2);font-size:0.9rem;line-height:1.7;">Kami memakai localStorage untuk keranjang belanja dan preferensi tema di perangkat Anda.</p>`
  }
};

// ===== NAVIGATE — exposed to window so inline onclick works =====
window.navigate = function(section, data) {
  if (section === 'page' && pageContents[data]) {
    const pc = pageContents[data];
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('sec-page').classList.add('active');
    document.getElementById('page-content').innerHTML = `
      <button onclick="navigate('home')" style="background:none;border:none;color:var(--text3);cursor:pointer;font-size:0.85rem;font-family:'DM Sans',sans-serif;display:inline-flex;align-items:center;gap:0.5rem;margin-bottom:2rem;">
        <i class="fas fa-arrow-left"></i> Beranda
      </button>
      <div style="margin-bottom:0.75rem;font-size:0.7rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--primary)">Informasi</div>
      <h1 style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;font-weight:400;color:var(--text);margin-bottom:2rem;">${pc.title}</h1>
      ${pc.content}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.querySelector('.nav-links')?.classList.remove('open');
    return;
  }

  currentSection = section;
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('sec-' + section);
  if (el) el.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.querySelectorAll('.nav-links a[data-section]').forEach(a =>
    a.classList.toggle('active', a.dataset.section === section)
  );
  document.querySelector('.nav-links')?.classList.remove('open');

  if (section === 'home')     renderFeatured();
  if (section === 'products') renderProducts();
  if (section === 'detail')   showDetail(data);
  if (section === 'cart')     renderCart();
  if (section === 'checkout') initCheckout();
};

// ===== THEME =====
window.toggleTheme = function() {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('luxiana_theme', next);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.innerHTML = next === 'dark' ? '<i class="fas fa-sun"></i><span>Light</span>' : '<i class="fas fa-moon"></i><span>Dark</span>';
};

function initTheme() {
  const saved = localStorage.getItem('luxiana_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.innerHTML = saved === 'dark' ? '<i class="fas fa-sun"></i><span>Light</span>' : '<i class="fas fa-moon"></i><span>Dark</span>';
}

// ===== HAMBURGER =====
window.toggleMenu = function() {
  document.querySelector('.nav-links')?.classList.toggle('open');
};

// ===== CURSOR STARS =====
function initCursorStars() {
  const container = document.getElementById('cursor-stars');
  const glow = document.querySelector('.cursor-glow');
  const chars = ['✦','✧','⋆','✺','✴','❋','✿','⭐','💫','✨','★','☆'];
  let last = 0;
  document.addEventListener('mousemove', e => {
    if (glow) { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }
    const now = Date.now();
    if (now - last < 80) return;
    last = now;
    const s = document.createElement('div');
    s.className = 'star';
    s.textContent = chars[Math.floor(Math.random() * chars.length)];
    s.style.left = (e.clientX + (Math.random() - 0.5) * 30) + 'px';
    s.style.top  = (e.clientY + (Math.random() - 0.5) * 30) + 'px';
    s.style.color = `hsl(${35 + Math.random()*30},70%,${60 + Math.random()*25}%)`;
    s.style.fontSize = (10 + Math.random() * 10) + 'px';
    container.appendChild(s);
    setTimeout(() => s.remove(), 900);
  });
}

// ===== SEARCH =====
window.onSearch = function(val) {
  searchQuery = val;
  const ni = document.getElementById('nav-search');
  const si = document.getElementById('search-input');
  if (ni && ni.value !== val) ni.value = val;
  if (si && si.value !== val) si.value = val;
  renderProducts();
};

// ===== FILTER CATEGORY =====
window.filterCategory = function(cat) {
  activeCategory = cat;
  currentPage = 1;
  document.querySelectorAll('.cat-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.cat === cat)
  );
  renderProducts();
};

// ===== PRODUCTS =====
function applyFilters() {
  filteredProducts = products.filter(p => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || p.nama.toLowerCase().includes(q) ||
      p.kategori.toLowerCase().includes(q) ||
      (p.deskripsi && p.deskripsi.toLowerCase().includes(q));
    const matchCat = activeCategory === 'Semua' || p.kategori === activeCategory;
    return matchSearch && matchCat;
  });
}

function renderProducts() {
  applyFilters();
  const grid = document.getElementById('products-grid');
  const countEl = document.getElementById('products-count');
  if (!grid) return;
  const total = filteredProducts.length;
  const totalPages = Math.ceil(total / PER_PAGE);
  const slice = filteredProducts.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);
  if (countEl) countEl.textContent = `${total} produk ditemukan`;
  if (!slice.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:4rem 2rem;">
      <div style="font-size:3rem;margin-bottom:1rem">🔍</div>
      <p style="color:var(--text3)">Tidak ada produk ditemukan.</p>
      <button class="btn-ghost" style="margin-top:1rem" onclick="filterCategory('Semua');onSearch('')">Reset Filter</button>
    </div>`;
    const pg = document.getElementById('pagination');
    if (pg) pg.innerHTML = '';
    return;
  }
  grid.innerHTML = slice.map(cardHTML).join('');
  renderPagination(totalPages);
}

function cardHTML(p) {
  return `<div class="product-card" onclick="navigate('detail',${p.id})">
    <div class="card-img">
      <img src="${p.cover}" alt="${p.nama}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80'">
      <span class="card-badge">${p.kategori}</span>
      <div class="card-actions">
        <button class="card-action-btn" onclick="event.stopPropagation();addToCart(${p.id})" title="Tambah ke keranjang"><i class="fas fa-shopping-bag"></i></button>
        <button class="card-action-btn" onclick="event.stopPropagation();navigate('detail',${p.id})" title="Detail"><i class="fas fa-eye"></i></button>
      </div>
    </div>
    <div class="card-body">
      <div class="card-cat">${p.kategori}</div>
      <div class="card-name">${p.nama}</div>
      <div class="card-footer">
        <div class="card-price">${formatRp(p.harga)}</div>
        <button class="card-add-btn" onclick="event.stopPropagation();addToCart(${p.id})"><i class="fas fa-plus"></i></button>
      </div>
    </div>
  </div>`;
}

function renderPagination(totalPages) {
  const pg = document.getElementById('pagination');
  if (!pg || totalPages <= 1) { if (pg) pg.innerHTML = ''; return; }
  let html = '';
  if (currentPage > 1) html += `<button class="page-btn" onclick="goPage(${currentPage-1})"><i class="fas fa-chevron-left"></i></button>`;
  for (let i = 1; i <= totalPages; i++) html += `<button class="page-btn${i===currentPage?' active':''}" onclick="goPage(${i})">${i}</button>`;
  if (currentPage < totalPages) html += `<button class="page-btn" onclick="goPage(${currentPage+1})"><i class="fas fa-chevron-right"></i></button>`;
  pg.innerHTML = html;
}

window.goPage = function(n) {
  currentPage = n;
  renderProducts();
  window.scrollTo({ top: document.getElementById('sec-products')?.offsetTop - 80 || 0, behavior: 'smooth' });
};

function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  if (grid) grid.innerHTML = products.slice(0, 6).map(cardHTML).join('');
}

// ===== DETAIL =====
window.showDetail = function(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const el = document.getElementById('sec-detail');
  if (!el) return;
  el.innerHTML = `<div class="detail-wrap">
    <div class="detail-img-wrap">
      <button class="detail-back" onclick="navigate('products')"><i class="fas fa-arrow-left"></i> Kembali ke Produk</button>
      <img class="detail-img-main" src="${p.cover}" alt="${p.nama}" onerror="this.src='https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80'">
    </div>
    <div class="detail-info">
      <div class="detail-cat">${p.kategori}</div>
      <h1 class="detail-title">${p.nama}</h1>
      <div class="detail-price">${formatRp(p.harga)}</div>
      <div class="detail-divider"></div>
      <p class="detail-desc">${p.deskripsi}</p>
      <div class="detail-btns">
        <button class="btn-shopee" onclick="window.open('${p.shopee}','_blank')"><i class="fas fa-store"></i> Beli di Shopee</button>
        <button class="btn-add-cart" onclick="addToCart(${p.id})"><i class="fas fa-shopping-bag"></i> Beli di Website</button>
      </div>
      <div class="detail-divider"></div>
      <div style="display:flex;gap:2rem;font-size:0.82rem;color:var(--text3);flex-wrap:wrap;">
        <div><i class="fas fa-truck" style="color:var(--primary);margin-right:6px"></i>Pengiriman seluruh Indonesia</div>
        <div><i class="fas fa-shield-alt" style="color:var(--primary);margin-right:6px"></i>Garansi original</div>
        <div><i class="fas fa-undo" style="color:var(--primary);margin-right:6px"></i>Retur 7 hari</div>
      </div>
    </div>
  </div>`;
};

// ===== CART =====
window.addToCart = function(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(i => i.id === id);
  if (ex) ex.qty++;
  else cart.push({ id: p.id, nama: p.nama, harga: p.harga, cover: p.cover, kategori: p.kategori, qty: 1 });
  saveCart();
  updateCartBadge();
  showToast('success', `${p.nama} ditambahkan ke keranjang! 🛍️`);
};

window.removeFromCart = function(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart(); updateCartBadge(); renderCart();
};

window.updateQty = function(id, delta) {
  const item = cart.find(i => i.id === id);
  if (item) { item.qty = Math.max(1, item.qty + delta); saveCart(); renderCart(); }
};

function saveCart() { localStorage.setItem('luxiana_cart', JSON.stringify(cart)); }

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  const total = cart.reduce((s, i) => s + i.qty, 0);
  if (badge) { badge.textContent = total; badge.style.display = total ? 'flex' : 'none'; }
}

function cartTotal() { return cart.reduce((s, i) => s + i.harga * i.qty, 0); }

function renderCart() {
  const wrap = document.getElementById('cart-content');
  if (!wrap) return;
  if (!cart.length) {
    wrap.innerHTML = `<div class="cart-empty">
      <div class="cart-empty-icon">🛍️</div>
      <h3>Keranjang Kosong</h3>
      <p>Belum ada item di keranjang Anda</p>
      <button class="btn-primary" onclick="navigate('products')"><i class="fas fa-shopping-bag"></i> Mulai Belanja</button>
    </div>`;
    return;
  }
  const ship = selectedKurir ? {JNE:25000,'J&T':20000,SiCepat:22000,'POS Indonesia':18000}[selectedKurir] : 0;
  wrap.innerHTML = `<div class="cart-layout">
    <div><div class="cart-items">${cart.map(item => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.cover}" alt="${item.nama}" onerror="this.src='https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80'">
        <div class="cart-item-info">
          <div class="cart-item-cat">${item.kategori}</div>
          <div class="cart-item-name">${item.nama}</div>
          <div class="cart-item-price">${formatRp(item.harga)}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="updateQty(${item.id},-1)"><i class="fas fa-minus"></i></button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id},1)"><i class="fas fa-plus"></i></button>
            <button class="cart-item-del" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>`).join('')}</div></div>
    <div class="cart-summary">
      <h3>Ringkasan</h3>
      <div class="summary-row"><span>Subtotal</span><span>${formatRp(cartTotal())}</span></div>
      <div class="summary-row"><span>Pengiriman</span><span>${ship ? formatRp(ship) : 'Pilih kurir dulu'}</span></div>
      <div class="summary-row total"><span>Total</span><span class="val">${formatRp(cartTotal()+ship)}</span></div>
      <button class="btn-primary" style="width:100%;margin-top:1.25rem;justify-content:center;" onclick="navigate('checkout')"><i class="fas fa-lock"></i> Lanjut Checkout</button>
      <button class="btn-ghost" style="width:100%;margin-top:0.75rem;justify-content:center;" onclick="navigate('products')"><i class="fas fa-arrow-left"></i> Lanjut Belanja</button>
    </div>
  </div>`;
}

// ===== CHECKOUT =====
function initCheckout() {
  if (!cart.length) { showToast('error','Keranjang kosong! Tambahkan produk dulu.'); setTimeout(()=>navigate('products'),1500); return; }
  checkoutStep = 1;
  syncCheckoutUI();
  if (currentUser) setTimeout(()=>{ const la=document.getElementById('login-area'); if(la) renderUserPanel(la); },50);
}

function syncCheckoutUI() {
  document.querySelectorAll('.ck-step').forEach((el,i)=>{
    el.classList.toggle('active', i+1===checkoutStep);
    el.classList.toggle('done', i+1<checkoutStep);
  });
  document.querySelectorAll('.ck-panel').forEach((el,i)=> el.classList.toggle('active', i+1===checkoutStep));
  if (checkoutStep===4) renderOrderSummary();
}

window.nextStep = function() {
  if (checkoutStep===1 && !currentUser) { showToast('error','Silakan login dengan Google terlebih dahulu'); return; }
  if (checkoutStep===2) {
    for (const f of ['ck-nama','ck-hp','ck-email','ck-alamat','ck-kota','ck-provinsi','ck-pos']) {
      if (!document.getElementById(f)?.value.trim()) { showToast('error','Lengkapi semua data pengiriman'); return; }
    }
  }
  if (checkoutStep===3 && !selectedKurir) { showToast('error','Pilih kurir pengiriman terlebih dahulu'); return; }
  if (checkoutStep < 5) { checkoutStep++; syncCheckoutUI(); if (checkoutStep===5) placeOrder(); }
};

window.prevStep = function() {
  if (checkoutStep > 1) { checkoutStep--; syncCheckoutUI(); }
};

window.selectKurir = function(kurir) {
  selectedKurir = kurir;
  document.querySelectorAll('.kurir-card').forEach(k => k.classList.remove('selected'));
  document.querySelector(`.kurir-card[data-kurir="${kurir}"]`)?.classList.add('selected');
};

function renderOrderSummary() {
  const el = document.getElementById('order-summary-items');
  if (!el) return;
  const ship = {JNE:25000,'J&T':20000,SiCepat:22000,'POS Indonesia':18000}[selectedKurir]||0;
  el.innerHTML = `<div class="order-items">${cart.map(i=>`
    <div class="order-item">
      <img class="order-item-img" src="${i.cover}" alt="${i.nama}" onerror="this.src='https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80'">
      <div><div class="order-item-name">${i.nama}</div><div class="order-item-qty">x${i.qty}</div></div>
      <div class="order-item-price">${formatRp(i.harga*i.qty)}</div>
    </div>`).join('')}</div>
    <div class="summary-row"><span>Subtotal</span><span>${formatRp(cartTotal())}</span></div>
    <div class="summary-row"><span>Kurir (${selectedKurir})</span><span>${formatRp(ship)}</span></div>
    <div class="summary-row total"><span>Total Pembayaran</span><span class="val">${formatRp(cartTotal()+ship)}</span></div>`;
}

function placeOrder() {
  const ship = {JNE:25000,'J&T':20000,SiCepat:22000,'POS Indonesia':18000}[selectedKurir]||0;
  const orderNum = 'LX'+Date.now().toString().slice(-8).toUpperCase();
  const buyer = {
    nama:     document.getElementById('ck-nama')?.value||currentUser?.name||'',
    hp:       document.getElementById('ck-hp')?.value||'',
    email:    document.getElementById('ck-email')?.value||currentUser?.email||'',
    alamat:   document.getElementById('ck-alamat')?.value||'',
    kota:     document.getElementById('ck-kota')?.value||'',
    provinsi: document.getElementById('ck-provinsi')?.value||'',
    pos:      document.getElementById('ck-pos')?.value||'',
  };
  orders.push({ id:orderNum, date:new Date().toISOString(), items:[...cart], buyer, kurir:selectedKurir,
    subtotal:cartTotal(), shipping:ship, total:cartTotal()+ship,
    timeline:[
      {status:'Pesanan Dikonfirmasi',time:new Date().toLocaleString('id-ID')},
      {status:'Sedang Dikemas',time:'Menunggu...'},
      {status:'Dikirim',time:'Menunggu...'},
      {status:'Tiba di Tujuan',time:'Menunggu...'},
    ]
  });
  localStorage.setItem('luxiana_orders', JSON.stringify(orders));
  const p5 = document.getElementById('ck-panel-5');
  if (p5) p5.innerHTML = `<div class="success-wrap">
    <div class="success-icon"><i class="fas fa-check"></i></div>
    <h2>Pembelian Berhasil! 🎉</h2>
    <p>Terima kasih, <strong>${buyer.nama||'Pelanggan'}</strong>!</p>
    <p>Pesanan Anda sedang diproses.</p>
    <div class="order-number">${orderNum}</div>
    <p style="font-size:0.82rem;color:var(--text3);margin-bottom:2rem">Simpan nomor pesanan untuk melacak pengiriman</p>
    <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
      <button class="btn-primary" onclick="navigate('track')"><i class="fas fa-map-marker-alt"></i> Lacak Pesanan</button>
      <button class="btn-ghost" onclick="navigate('home')"><i class="fas fa-home"></i> Kembali ke Beranda</button>
    </div>
  </div>`;
  cart=[]; saveCart(); updateCartBadge(); selectedKurir=null;
}

// ===== GEOLOCATION =====
window.useGeoLocation = function() {
  if (!navigator.geolocation) { showToast('error','Browser tidak mendukung geolokasi'); return; }
  showToast('info','Mendapatkan lokasi Anda...');
  navigator.geolocation.getCurrentPosition(async pos => {
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json&accept-language=id`);
      const d = await r.json(); const a = d.address||{};
      const set=(id,v)=>{const el=document.getElementById(id);if(el)el.value=v||'';};
      set('ck-alamat',d.display_name); set('ck-kota',a.city||a.town||a.county);
      set('ck-provinsi',a.state); set('ck-pos',a.postcode);
      showToast('success','Lokasi berhasil diisi otomatis!');
    } catch { showToast('error','Gagal mendapatkan alamat. Isi manual.'); }
  }, ()=>showToast('error','Akses lokasi ditolak oleh browser.'));
};

// ===== GOOGLE LOGIN =====
window.googleLogin = function() {
  showToast('info','Menghubungkan ke Google...');
  setTimeout(()=>{
    currentUser = { name:'Pengguna Luxiana', email:'pengguna@gmail.com' };
    localStorage.setItem('luxiana_user', JSON.stringify(currentUser));
    const la = document.getElementById('login-area');
    if (la) renderUserPanel(la);
    showToast('success',`Selamat datang, ${currentUser.name}! ✨`);
  }, 1200);
};

window.logout = function() {
  currentUser=null; localStorage.removeItem('luxiana_user');
  const la=document.getElementById('login-area');
  if(la) la.innerHTML=googleBtnHTML();
  showToast('info','Berhasil keluar');
};

function renderUserPanel(container) {
  if (!container||!currentUser) return;
  container.innerHTML=`<div class="user-logged">
    <div class="user-avatar">${currentUser.name[0].toUpperCase()}</div>
    <div><div class="user-name">${currentUser.name}</div><div class="user-email">${currentUser.email}</div></div>
    <button style="background:none;border:none;color:var(--text3);cursor:pointer;margin-left:auto;font-size:0.8rem;font-family:'DM Sans',sans-serif;" onclick="logout()">Keluar</button>
  </div>
  <p style="font-size:0.85rem;color:var(--primary);margin-top:1rem;text-align:center;">✅ Login berhasil. Lanjutkan ke langkah berikutnya.</p>`;
}

function googleBtnHTML() {
  return `<div class="google-login-wrap">
    <div style="text-align:center"><p style="font-size:0.9rem;color:var(--text2);margin-bottom:0.5rem">Masuk untuk melanjutkan pembelian</p><p style="font-size:0.78rem;color:var(--text3)">Data Anda aman dan terenkripsi 🔒</p></div>
    <button class="google-btn" onclick="googleLogin()">
      <svg style="width:20px;height:20px;" viewBox="0 0 48 48">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
      </svg>
      Masuk dengan Google
    </button>
  </div>`;
}

// ===== TRACK ORDER =====
window.trackOrder = function() {
  const num=document.getElementById('track-num')?.value.trim().toUpperCase();
  const contact=document.getElementById('track-contact')?.value.trim();
  if(!num||!contact){showToast('error','Isi nomor pesanan dan kontak');return;}
  const order=orders.find(o=>o.id===num&&(o.buyer.email===contact||o.buyer.hp===contact));
  const result=document.getElementById('track-result');
  if(!result)return;
  result.style.display='block';
  if(!order){
    result.innerHTML=`<div style="text-align:center;padding:2rem;"><div style="font-size:2.5rem;margin-bottom:1rem">❌</div><p style="color:var(--text2)">Pesanan tidak ditemukan.</p><p style="font-size:0.82rem;color:var(--text3);margin-top:0.5rem">Periksa nomor pesanan dan email/HP Anda.</p></div>`;
    return;
  }
  result.innerHTML=`<div style="margin-bottom:1.25rem;">
    <div style="font-size:0.7rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--primary);margin-bottom:0.3rem;">Nomor Pesanan</div>
    <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;font-weight:600;color:var(--text)">${order.id}</div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-bottom:1.5rem;font-size:0.85rem;">
    <div><span style="color:var(--text3)">Pembeli:</span> <strong>${order.buyer.nama}</strong></div>
    <div><span style="color:var(--text3)">Kurir:</span> <strong>${order.kurir}</strong></div>
    <div><span style="color:var(--text3)">Total:</span> <strong style="color:var(--primary)">${formatRp(order.total)}</strong></div>
    <div><span style="color:var(--text3)">Item:</span> <strong>${order.items.length} produk</strong></div>
  </div>
  <div style="font-size:0.78rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--text3);margin-bottom:1rem;">Status Pengiriman</div>
  <div class="track-timeline">${order.timeline.map((ev,i)=>`
    <div class="track-event">
      <div class="track-dot${i===0?' active':''}"></div>
      <div><div class="track-event-title">${ev.status}</div><div class="track-event-time">${ev.time}</div></div>
    </div>`).join('')}</div>`;
};

// ===== TOAST =====
window.showToast = function(type, msg) {
  const icons={success:'fa-check-circle',error:'fa-times-circle',info:'fa-info-circle'};
  const container=document.getElementById('toast-container');
  if(!container)return;
  const t=document.createElement('div');
  t.className=`toast ${type}`;
  t.innerHTML=`<i class="fas ${icons[type]||'fa-info-circle'} toast-icon"></i><span>${msg}</span>`;
  container.appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transform='translateX(60px)';t.style.transition='0.3s ease';setTimeout(()=>t.remove(),300);},3500);
};

// ===== HELPERS =====
function formatRp(n) { return 'Rp '+n.toLocaleString('id-ID'); }

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initCursorStars();
  filteredProducts = [...products];
  renderFeatured();
  renderProducts();
  updateCartBadge();
  setTimeout(()=>{
    const ls=document.getElementById('loading-screen');
    if(ls){ls.style.opacity='0';ls.style.transition='opacity 0.5s ease';setTimeout(()=>ls.remove(),500);}
  },1200);
  if (currentUser) {
    const la=document.getElementById('login-area');
    if(la) renderUserPanel(la);
  }
});
