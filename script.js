const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

toggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Tutup navigasi' : 'Buka navigasi');
  toggle.textContent = isOpen ? '×' : '☰';
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
    if (toggle) { toggle.textContent = '☰'; toggle.setAttribute('aria-label', 'Buka navigasi'); }
  });
});

const products = [
  {name:'Rosé Daydream',detail:'Pink roses · Baby’s breath',price:285000,category:'Mawar',tag:'FAVORIT',image:'photo-1520763185298-1b434c919102',alt:'Buket mawar merah muda'},
  {name:'Sunny Side',detail:'Sunflower · Seasonal blooms',price:220000,category:'Bunga Matahari',image:'photo-1508610048659-a06b669e3321',alt:'Buket bunga matahari'},
  {name:'Pastel Poetry',detail:'Mixed pastel · Eucalyptus',price:310000,category:'Buket',tag:'BARU',image:'photo-1525310072745-f49212b5ac6d',alt:'Rangkaian bunga pastel'},
  {name:'Blush Romance',detail:'Garden roses · Pink spray',price:350000,category:'Mawar',image:'photo-1490750967868-88aa4486c946',alt:'Rangkaian mawar romantis'},
  {name:'Golden Hour',detail:'Sunflower · Daisy',price:245000,category:'Bunga Matahari',image:'photo-1470252649378-9c29740c9fa8',alt:'Bunga bernuansa hangat'},
  {name:'Lily Whisper',detail:'White lily · Eucalyptus',price:295000,category:'Lili',image:'photo-1494972308805-463bc619d34e',alt:'Bunga lili putih'},
  {name:'Cotton Blossom',detail:'Carnation · Soft pink rose',price:275000,category:'Buket',image:'photo-1508610048659-a06b669e3321',alt:'Buket bunga lembut'},
  {name:'Velvet Rose',detail:'Red roses · Classic wrap',price:385000,category:'Mawar',image:'photo-1518895949257-7621c3c786d7',alt:'Mawar merah klasik'},
  {name:'Pure Serenity',detail:'White lily · Baby’s breath',price:325000,category:'Lili',image:'photo-1523438885200-e635ba2c371e',alt:'Lili putih elegan'},
  {name:'Sunday Bloom',detail:'Seasonal mix · Pastel wrap',price:260000,category:'Buket',tag:'TERLARIS',image:'photo-1494627681218-3a7f8c4a5f5c',alt:'Buket bunga campuran'}
];

const grid = document.querySelector('#product-grid');
const filterButtons = [...document.querySelectorAll('.filter-button')];
const countLabel = document.querySelector('.collection-count');
const pageNumbers = document.querySelector('#page-numbers');
const prevButton = document.querySelector('#prev-page');
const nextButton = document.querySelector('#next-page');
const pageSize = 4;
let activeFilter = 'Semua';
let currentPage = 1;

const rupiah = value => new Intl.NumberFormat('id-ID', {
  style: 'currency', currency: 'IDR', maximumFractionDigits: 0
}).format(value);

function renderProducts() {
  const filtered = activeFilter === 'Semua'
    ? products
    : products.filter(product => product.category === activeFilter);
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  currentPage = Math.min(currentPage, pageCount);
  const start = (currentPage - 1) * pageSize;
  const visible = filtered.slice(start, start + pageSize);

  grid.innerHTML = visible.map(product => `
    <article class="product-card">
      <a class="product-photo" href="#kontak" aria-label="Pesan ${product.name}">
        <img src="https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=900&q=85" alt="${product.alt}" loading="lazy" />
        ${product.tag ? `<span class="product-tag ${product.tag === 'BARU' ? 'soft' : ''}">${product.tag}</span>` : ''}
        <span class="quick-view">↗</span>
      </a>
      <div class="product-info">
        <div><h3>${product.name}</h3><p>${product.detail}</p><span class="product-category">${product.category}</span></div>
        <div class="product-purchase"><strong>${rupiah(product.price)}</strong><a class="order-button" href="https://wa.me/?text=${encodeURIComponent(`Hai, saya mau pesan item ${product.name}`)}" target="_blank" rel="noopener noreferrer" aria-label="Pesan ${product.name} melalui WhatsApp">Pesan via WhatsApp <span>↗</span></a></div>
      </div>
    </article>
  `).join('');

  const first = filtered.length ? start + 1 : 0;
  const last = Math.min(start + pageSize, filtered.length);
  countLabel.textContent = `Menampilkan ${first}–${last} dari ${filtered.length} produk`;
  pageNumbers.innerHTML = Array.from({length: pageCount}, (_, index) => {
    const page = index + 1;
    return `<button class="page-number ${page === currentPage ? 'active' : ''}" data-page="${page}" aria-label="Halaman ${page}" aria-current="${page === currentPage ? 'page' : 'false'}">${page}</button>`;
  }).join('');
  prevButton.disabled = currentPage === 1;
  nextButton.disabled = currentPage === pageCount;
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    currentPage = 1;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    renderProducts();
  });
});

pageNumbers.addEventListener('click', event => {
  const button = event.target.closest('[data-page]');
  if (!button) return;
  currentPage = Number(button.dataset.page);
  renderProducts();
});
prevButton.addEventListener('click', () => {
  if (currentPage > 1) { currentPage--; renderProducts(); }
});
nextButton.addEventListener('click', () => {
  const count = activeFilter === 'Semua' ? products.length : products.filter(p => p.category === activeFilter).length;
  if (currentPage < Math.ceil(count / pageSize)) { currentPage++; renderProducts(); }
});

renderProducts();
