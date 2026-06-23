// ── SITE CONFIG ──
// Edit this object only. No other files need changing.

const CONFIG = {

  name: "Wed Shine",
  tagline: "Visual Storyteller · Bangalore",
  heroHeadline: ["Capturing", "Bangalore's", "Soul"],  // index 1 becomes italic
  heroBio: "Documentary & portrait photographer based in Namma Bengaluru. I find beauty in the quiet moments and the vibrant chaos alike.",

  heroImage: "IMG/img11.jpeg",
  aboutImage: "",  // leave empty to hide the about image column

  stats: [
    { num: "4+",   label: "Years Experience" },
    { num: "400+", label: "Projects Done" },
    { num: "200+", label: "Happy Clients" },
  ],

  // category values drive the filter buttons automatically
  images: [
    { src: "IMG/img1.jpeg",  alt: "Portrait in golden light", caption: "Golden Hour Portrait",  category: "portrait"   },
    { src: "IMG/img2.jpeg",  alt: "Bridal detail shot",       caption: "Bridal Elegance",        category: "wedding"    },
    { src: "IMG/img3.jpeg",  alt: "Commercial landscape",     caption: "Coorg Mist",             category: "commercial" },
    { src: "IMG/img4.jpeg",  alt: "Wedding ceremony",         caption: "Sacred Vows",            category: "wedding"    },
    { src: "IMG/img5.jpeg",  alt: "Street portrait",          caption: "Cubbon Park Morning",    category: "portrait"   },
    { src: "IMG/img6.jpeg",  alt: "Misty hills",              caption: "Chikmagalur Trails",     category: "commercial" },
    { src: "IMG/img7.jpeg",  alt: "Portrait study",           caption: "Natural Light Study",    category: "portrait"   },
    { src: "IMG/img33.jpeg", alt: "Wedding couple",           caption: "The First Look",         category: "wedding"    },
    { src: "IMG/img9.jpeg",  alt: "Commercial shoot",         caption: "Hampi Silhouettes",      category: "commercial" },
    { src: "IMG/img10.jpeg", alt: "Commercial shoot",         caption: "Hampi Silhouettes",      category: "commercial" },
    { src: "IMG/img15.jpeg", alt: "Commercial shoot",         caption: "Hampi Silhouettes",      category: "commercial" },
    { src: "IMG/img16.jpeg", alt: "Commercial shoot",         caption: "Hampi Silhouettes",      category: "commercial" },
    { src: "IMG/img17.jpeg", alt: "Commercial shoot",         caption: "Hampi Silhouettes",      category: "commercial" },
    { src: "IMG/img18.jpeg", alt: "Commercial shoot",         caption: "Hampi Silhouettes",      category: "Outdoor" },
  ],

  services: [
    {
      icon: "💍",
      name: "Wedding & Sangeet",
      desc: "Complete wedding day coverage with a journalistic eye. Candid moments, cinematic portraits, all-day presence.",
    },
    {
      icon: "🧍🏽‍♀️",
      name: "Portraits & Headshots",
      desc: "Personal branding, LinkedIn profiles, actor portfolios — images that communicate who you are at a glance.",
    },
  ],

  testimonials: [
    {
      text: "Shinu has an incredible eye for light and emotion. Our wedding album is something we'll cherish for a lifetime. Every photo tells a story.",
      name: "Ananya & Karthik",
      role: "Wedding Clients, Koramangala",
    },
    {
      text: "She completely transformed our brand visuals. Professional, creative, and incredibly easy to work with. The images doubled our inquiry rate.",
      name: "Meghna Sharma",
      role: "Founder, Studio Bloom",
    },
    {
      text: "My LinkedIn headshots got me three callbacks within a week. Shinu made me feel so comfortable during the shoot. Highly recommended!",
      name: "Rajesh Venkataraman",
      role: "Senior Consultant, Bengaluru",
    },
  ],
};


// ─────────────────────────────────────────────
//  RENDER — nothing below needs editing
// ─────────────────────────────────────────────

// Cache DOM refs used more than once
const $ = id => document.getElementById(id);

// Static text
$('nav-logo').textContent    = CONFIG.name;
$('footer-logo').textContent = CONFIG.name;
$('hero-tag').textContent    = CONFIG.tagline;
$('hero-sub').textContent    = CONFIG.heroBio;
$('hero-bg').style.backgroundImage = `url('${CONFIG.heroImage}')`;

// Hero headline — word at index 1 becomes italic
$('hero-title').innerHTML = CONFIG.heroHeadline
  .map((w, i) => i === 1 ? `<em>${w}</em>` : w)
  .join('<br>');

// About image — hide column if no image configured
if (CONFIG.aboutImage) {
  $('about-img').src = CONFIG.aboutImage;
} else {
  $('about-img-wrap').classList.add('hidden');
}

// Build HTML strings via fragment helper to avoid repeated reflows
function buildHTML(items, tpl) {
  const frag = document.createDocumentFragment();
  const tmp  = document.createElement('div');
  items.forEach(item => {
    tmp.innerHTML = tpl(item);
    frag.appendChild(tmp.firstElementChild);
  });
  return frag;
}

$('about-stats').appendChild(buildHTML(CONFIG.stats, s => `
  <div class="stat">
    <div class="stat-num">${s.num}</div>
    <div class="stat-label">${s.label}</div>
  </div>`));

$('services-grid').appendChild(buildHTML(CONFIG.services, s => `
  <div class="service-card">
    <div class="service-icon">${s.icon}</div>
    <div class="service-name">${s.name}</div>
    <p class="service-desc">${s.desc}</p>
  </div>`));

$('testimonial-grid').appendChild(buildHTML(CONFIG.testimonials, t => `
  <div class="testimonial">
    <span class="quote-mark">"</span>
    <p>${t.text}</p>
    <div class="client-name">${t.name}</div>
    <div class="client-role">${t.role}</div>
  </div>`));


// ── PORTFOLIO ──

let filteredImages = CONFIG.images;
let currentIndex   = 0;

// Filter buttons — derived from unique categories in CONFIG.images
const filterBar   = $('filter-bar');
const allCats     = ['all', ...new Set(CONFIG.images.map(img => img.category))];

allCats.forEach(cat => {
  const btn = document.createElement('button');
  btn.type      = 'button';
  btn.className = 'filter-btn' + (cat === 'all' ? ' active' : '');
  btn.textContent  = cat.charAt(0).toUpperCase() + cat.slice(1);
  btn.dataset.cat  = cat;
  filterBar.appendChild(btn);
});

function renderGrid(cat) {
  filteredImages = cat === 'all'
    ? CONFIG.images
    : CONFIG.images.filter(img => img.category === cat);

  const grid = $('masonry-grid');
  const frag = document.createDocumentFragment();

  filteredImages.forEach((img, idx) => {
    const item = document.createElement('div');
    item.className = 'masonry-item';
    item.innerHTML = `
      <img src="${img.src}" alt="${img.alt}" loading="lazy">
      <div class="overlay"><span class="overlay-text">${img.caption}</span></div>`;
    item.addEventListener('click', () => openLightbox(idx));
    frag.appendChild(item);
  });

  grid.innerHTML = '';
  grid.appendChild(frag);
}

filterBar.addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  filterBar.querySelector('.active').classList.remove('active');
  btn.classList.add('active');
  renderGrid(btn.dataset.cat);
});

renderGrid('all');


// ── LIGHTBOX ──

const lightbox = $('lightbox');
const lbImg    = $('lb-img');

function openLightbox(idx) {
  currentIndex = idx;
  lbImg.src    = filteredImages[idx].src;
  lbImg.alt    = filteredImages[idx].alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function shiftLightbox(dir) {
  currentIndex = (currentIndex + dir + filteredImages.length) % filteredImages.length;
  lbImg.src    = filteredImages[currentIndex].src;
  lbImg.alt    = filteredImages[currentIndex].alt;
}

$('lb-close').addEventListener('click', closeLightbox);
$('lb-prev').addEventListener('click', () => shiftLightbox(-1));
$('lb-next').addEventListener('click', () => shiftLightbox(1));

// Close on backdrop click (not on image click)
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  shiftLightbox(-1);
  if (e.key === 'ArrowRight') shiftLightbox(1);
});


// ── CONTACT FORM ──

$('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  const btn  = form.querySelector('.submit-btn');
  const data = Object.fromEntries(new FormData(form));

  // Basic client-side guard
  if (!data.name.trim() || !data.email.trim()) return;

  btn.disabled    = true;
  btn.textContent = 'Sending…';

  // TODO: replace with your actual form endpoint (Netlify Forms, Formspree, etc.)
  // For now, simulate and reset
  setTimeout(() => {
    form.reset();
    btn.disabled    = false;
    btn.textContent = 'Send Enquiry';
    alert('Thank you! I ll be in touch soon.');
  }, 1000);
});


// ── HERO ──

const heroBg = $('hero-bg');

// Zoom-in on load: CSS starts at scale(1.08), transition to scale(1) after first frame
requestAnimationFrame(() => {
  heroBg.style.transform = 'scale(1) translateY(0px)';
});

// Parallax — keep scale(1) so it doesn't fight the zoom transition
window.addEventListener('scroll', () => {
  heroBg.style.transform = `scale(1) translateY(${window.scrollY * 0.25}px)`;
}, { passive: true });