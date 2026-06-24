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
    { src: "IMG/img2.jpeg",  caption: "",category: "Bride" },
    { src: "IMG/img3.jpeg",  caption: "",category: "Group" },
    { src: "IMG/img1.jpeg",  caption: "",category: "Couple" },
    { src: "IMG/img4.jpeg",  caption: "",category: "Bride" },
    { src: "IMG/img5.jpeg",  caption: "",category: "Bride" },
    { src: "IMG/img6.jpeg",  caption: "",category: "Bride" },
    { src: "IMG/img7.jpeg",  caption: "",category: "Group" },
    { src: "IMG/img9.jpeg",  caption: "",category: "Group" },
    { src: "IMG/img10.jpeg", caption: "",category: "Group" },
    { src: "IMG/img11.jpeg", caption: "",category: "Group" },
    // { src: "IMG/img12.jpeg", caption: "",category: "" },
    { src: "IMG/img13.jpeg", caption: "",category: "Couple" },
    { src: "IMG/img14.jpeg", caption: "",category: "" },
    { src: "IMG/img15.jpeg", caption: "",category: "Bride" },
    { src: "IMG/img16.jpeg", caption: "",category: "" },
    { src: "IMG/img17.jpeg", caption: "",category: "" },
    { src: "IMG/img18.jpeg", caption: "",category: "" },
    { src: "IMG/img19.jpeg", caption: "",category: "Bride" },
    { src: "IMG/img20.jpeg", caption: "",category: "Couple" },
    { src: "IMG/img21.jpeg", caption: "",category: "Candid" },
    { src: "IMG/img22.jpeg", caption: "",category: "" },
    { src: "IMG/img23.jpeg", caption: "",category: "" },
    // { src: "IMG/img24.jpeg", caption: "",category: "" },
    { src: "IMG/img25.jpeg", caption: "",category: "Bride" },
    { src: "IMG/img26.jpeg", caption: "",category: "Bride" },
    { src: "IMG/img27.jpeg", caption: "",category: "Candid" },
    { src: "IMG/img28.jpeg", caption: "",category: "Group" },
    { src: "IMG/img29.jpeg", caption: "",category: "Candid" },
    { src: "IMG/img30.jpeg", caption: "",category: "Bride" },
    { src: "IMG/img31.jpeg", caption: "",category: "Bride" },
    { src: "IMG/img32.jpeg", caption: "",category: "Group" },
    { src: "IMG/img33.jpeg", caption: "",category: "Candid" },
    { src: "IMG/img34.jpeg", caption: "",category: "Bride" },
    { src: "IMG/img35.jpeg", caption: "",category: "Bride" },
    { src: "IMG/img36.jpeg", caption: "",category: "" },
    { src: "IMG/img37.jpeg", caption: "",category: "" },
    { src: "IMG/img38.jpeg", caption: "",category: "Bride" },
    { src: "IMG/img39.jpeg", caption: "",category: "Couple" },
    { src: "IMG/img40.jpeg", caption: "",category: "Bride" },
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
      text: "Shinu has an incredible eye for light and emotion. Our wedding album is something we'll cherish for a lifetime. Every photo tells a story. So lucky to have you dear.",
      name: "Safna & Shajahan",
      role: "Wedding Clients, Koramangala",
    },
    {
      text: "Wedshine was introdued to me by my bestfriend, im a shy person but its very easy to be around her and i have got a lot of amazing photos , thank you so so much ♥",
      name: "Rehna fathima",
      role: "Wedding Client, Kozhikode ",
    },
    {
      text: "She completely transformed our brand visuals. Professional, creative, and incredibly easy to work with. Our jewllery identity had a new shine 😜",
      name: "Prashant Prabhakaran",
      role: "Jewelery owner, Kochi",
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
const allCats     = ['all', ...new Set(CONFIG.images.map(img => img.category).filter(Boolean))];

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