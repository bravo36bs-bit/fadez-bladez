(function () {
  'use strict';

  var BASE_TITLE = 'FADEZ & BLADEZ BARBERSHOP | Riverwood';
  var PAGES = {
    'home': 'Home',
    'prices': 'Prices',
    'items': 'Items',
    'fragrances': 'Fragrances',
    'fragrances-men': "Men's Fragrances",
    'fragrances-women': "Women's Fragrances",
    'contact': 'Contact'
  };

  /* ===== المنتجات (Items): عدّل الاسم والسعر هنا فقط =====
     الكاردات وجدول Shop Essentials يتولدون من نفس البيانات.
     listName اختياري: اسم مختلف بجدول Shop Essentials. */
  var PRODUCTS = [
    { icon: 'local_florist', title: 'Conditioner', aspect: 'aspect-square',
      caption: 'Professional conditioners in three premium formulations',
      items: [
        { img: 'images/13166.webp', alt: 'Conditioner Gold', name: 'Conditioner Gold', price: 25 },
        { img: 'images/13164.webp', alt: 'Conditioner Keratin', name: 'Conditioner Keratin', price: 25 },
        { img: 'images/13165.webp', alt: 'Conditioner Spray', name: 'Conditioner Spray', price: 25 }
      ] },
    { icon: 'air', title: 'Aftershave & Cologne', aspect: 'aspect-[3/4]',
      caption: 'Refreshing colognes and aftershaves for premium finishing',
      items: [
        { img: 'images/13182.webp', alt: 'Aftershave Purple', name: 'Aftershave Tattoo Purple', price: 20 },
        { img: 'images/13180.webp', alt: 'Cologne Gold', name: 'Cologne Tattoo Gold', price: 20 }
      ] },
    { icon: 'shower', title: 'Hair Shampoo', aspect: 'aspect-[4/5]',
      caption: 'Professional hair shampoos for color enhancement',
      items: [
        { img: 'images/13171.webp', alt: 'Black Hair Shampoo', name: 'Dexe Black Hair Shampoo', price: 35 },
        { img: 'images/13181.webp', alt: 'Brown Hair Shampoo', name: 'Dexe Brown Hair Shampoo', price: 35 }
      ] },
    { icon: 'water_drop', title: 'Anti-Dandruff Shampoo', aspect: 'aspect-[3/4]',
      caption: 'Scalp cleanser for dandruff control and prevention',
      items: [
        { img: 'images/13178.webp', alt: 'Anti-Dandruff Shampoo', name: 'Pro Rapid Tattoo Anti-Dandruff', price: 35 }
      ] },
    { icon: 'style', title: 'Styling Wax', aspect: 'aspect-square',
      caption: 'Premium styling products for every finish and hold',
      items: [
        { img: 'images/13161.webp', alt: 'Styling Wax Matt', name: 'Styling Wax Matt', price: 20 },
        { img: 'images/13179.webp', alt: 'Filthy Muk Matt', name: 'Filthy Muk Styling Paste Matt', price: 35 },
        { img: 'images/13246.webp', alt: 'Red One Red Aqua Hair Wax', name: 'Red One Red Aqua Hair Wax', price: 20 }
      ] },
    { icon: 'waves', title: 'Curl Cream', aspect: 'aspect-[3/4]',
      caption: 'Leave-in conditioner for curl definition and smoothing',
      items: [
        { img: 'images/13183.webp', alt: 'Curl Cream', name: 'Pro Rapid Tattoo Curl Cream', price: 25 }
      ] },
    { icon: 'surfing', title: 'Sea Salt Spray', aspect: 'aspect-[3/4]',
      caption: 'Hair texturizing spray for beachy volume and hold',
      items: [
        { img: 'images/13184.webp', alt: 'Sea Salt Spray', name: 'Pro Rapid Tattoo Sea Salt Spray', price: 25 }
      ] },
    { icon: 'cloud', title: 'Hair Texture Powder', aspect: 'aspect-square',
      caption: 'Matte finish powder for instant volume and texture',
      items: [
        { img: 'images/13163.webp', alt: 'Hair Texture Powder', name: 'Pro Rapid Tattoo Snowflakes Powder',
          listName: 'Hair Texture Powder Snowflakes', price: 25 }
      ] },
    { icon: 'face_6', title: 'Beard Care Set', aspect: 'aspect-square',
      caption: 'Premium complete beard grooming and maintenance set',
      items: [
        { img: 'images/13185.webp', alt: 'Beard Care Set', name: 'RIVARO Beard Care Set Amber',
          listName: 'RIVARO Beard Care Set', price: 50 }
      ] }
  ];

  /* ===== العطور: عدّل الاسم والسعر والصورة هنا فقط ===== */
  var FRAGRANCES = {
    men: [
      { name: 'Too Damn Good', price: '60', img: 'images/men-too-damn-good.jpg' },
      { name: 'Cracka', price: '50', img: 'images/men-cracka.jpg' },
      { name: 'The Rock Intensely', price: '50', img: 'images/men-the-rock-intensely.jpg' },
      { name: 'Enforcer', price: '50', img: 'images/men-enforcer.jpg' },
      { name: 'Kingsman', price: '60', img: 'images/men-kingsman.jpg' },
      { name: 'High Roller', price: '50', img: 'images/men-high-roller.jpg' },
      { name: 'New York', price: '50', img: 'images/men-new-york.jpg' },
      { name: 'Chroma', price: '50', img: 'images/men-chroma.jpg' },
      { name: 'Madness Extreme', price: '100', img: 'images/men-madness-extreme.jpg' },
      { name: 'Inferno', price: '50', img: 'images/men-inferno.jpg' },
      { name: 'Stylish', price: '50', img: 'images/men-stylish.jpg' },
      { name: 'Agha', price: '50', img: 'images/men-agha.jpg' },
      { name: 'Crave', price: '50', img: 'images/men-crave.jpg' },
      { name: 'Vibration', price: '60', img: 'images/men-vibration.jpg' },
      { name: 'Red Eclipse', price: '50', img: 'images/men-red-eclipse.jpg' },
      { name: 'Mysterious', price: '50', img: 'images/men-mysterious.jpg' },
      { name: 'Power', price: '50', img: 'images/men-power-2.jpg' },
      { name: 'Hectic', price: '60', img: 'images/men-hectic.jpg' },
      { name: 'Powerful Lady', price: '50', img: 'images/men-powerful-lady.jpg' },
      { name: 'Mafia Boss', price: '60', img: 'images/men-mafia-boss.jpg' }
    ],
    women: [
      { name: 'Rumor Has It', price: '50', img: 'images/women-rumor-has-it.jpg' },
      { name: 'Lavish Life', price: '50', img: 'images/women-lavish-life.jpg' },
      { name: 'Walk In Rome', price: '50', img: 'images/women-walk-in-rome.jpg' },
      { name: 'Red Eclipse', price: '50', img: 'images/women-red-eclipse.jpg' },
      { name: 'Boujee', price: '50', img: 'images/women-boujee.jpg' }
    ]
  };

  /* ---------- أدوات بناء العناصر (textContent فقط، بدون innerHTML) ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (text !== undefined) { n.textContent = text; }
    return n;
  }

  function icon(name, cls) {
    var s = el('span', 'material-symbols-outlined ' + cls, name);
    s.setAttribute('aria-hidden', 'true');
    return s;
  }

  function formatPrice(p) {
    return p ? '$' + p + ' AUD' : '--';
  }

  function buildCard(o) {
    var card = el('div', (o.extraClass ? o.extraClass + ' ' : '') +
      'bg-brand-card rounded-2xl gold-glow border border-brand-gold/20 overflow-hidden flex flex-col');
    var media = el('div', o.aspect + ' w-full bg-white flex items-center justify-center overflow-hidden');
    if (o.img) {
      var img = el('img', 'w-full h-full object-cover');
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');
      img.alt = o.alt || o.name;
      img.src = o.img;
      media.appendChild(img);
    } else {
      media.appendChild(icon('water_drop', 'text-5xl text-brand-gold/30'));
    }
    var body = el('div', 'p-4 text-center');
    body.appendChild(el('h4', 'font-heading font-bold text-white text-sm mb-1', o.name));
    body.appendChild(el('p', 'text-brand-gold font-bold text-xs', formatPrice(o.price)));
    card.appendChild(media);
    card.appendChild(body);
    return card;
  }

  function buildRow(name, price, isLast) {
    var li = el('li', 'flex justify-between items-center' + (isLast ? '' : ' border-b border-white/5 pb-2'));
    li.appendChild(el('span', 'text-gray-300 font-medium', name));
    li.appendChild(el('span', 'font-heading font-bold text-brand-gold text-base', formatPrice(price)));
    return li;
  }

  function fillRows(listId, items, nameOf) {
    var ul = document.getElementById(listId);
    if (!ul) { return; }
    items.forEach(function (it, i) {
      ul.appendChild(buildRow(nameOf(it, i), it.price, i === items.length - 1));
    });
  }

  /* ---------- صفحة Items ---------- */
  function renderProducts() {
    var list = document.getElementById('productList');
    if (!list) { return; }
    var all = [];
    PRODUCTS.forEach(function (cat) {
      var section = el('div', 'mb-12');
      var head = el('div', 'flex items-center gap-3 mb-6 border-b border-brand-gold/20 pb-4');
      head.appendChild(icon(cat.icon, 'text-brand-gold text-2xl'));
      head.appendChild(el('h3', 'font-heading text-xl font-bold uppercase text-white', cat.title));
      var grid = el('div', 'prod-grid');
      cat.items.forEach(function (it) {
        all.push(it);
        grid.appendChild(buildCard({
          extraClass: 'prod-card', aspect: cat.aspect,
          img: it.img, alt: it.alt, name: it.name, price: it.price
        }));
      });
      section.appendChild(head);
      section.appendChild(grid);
      section.appendChild(el('p', 'text-xs text-brand-muted text-center mt-6', cat.caption));
      list.appendChild(section);
    });
    var half = Math.ceil(all.length / 2);
    var nameOf = function (it) { return it.listName || it.name; };
    fillRows('essentialsLeft', all.slice(0, half), nameOf);
    fillRows('essentialsRight', all.slice(half), nameOf);
  }

  /* ---------- صفحات العطور ---------- */
  function renderFragrances(items, gridId, listId, label) {
    var grid = document.getElementById(gridId);
    if (!grid) { return; }
    items.forEach(function (it, i) {
      var name = it.name || (label + ' ' + (i + 1));
      grid.appendChild(buildCard({ aspect: 'aspect-[3/4]', img: it.img, name: name, price: it.price }));
    });
    fillRows(listId, items, function (it, i) { return it.name || (label + ' ' + (i + 1)); });
  }

  /* ---------- القائمة الجانبية ---------- */
  var sidebar = document.getElementById('sidebar');
  var overlay = document.getElementById('sidebarOverlay');
  var menuBtn = document.getElementById('menuBtn');

  function setSidebar(open) {
    sidebar.classList.toggle('active', open);
    overlay.classList.toggle('active', open);
    sidebar.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) {
      var first = sidebar.querySelector('button');
      if (first) { first.focus(); }
    }
  }

  /* ---------- التنقل بين الصفحات (مع رابط لكل صفحة) ---------- */
  function currentHash() {
    return decodeURIComponent(location.hash.slice(1)) || 'home';
  }

  function render(name) {
    if (!PAGES[name]) { name = 'home'; }
    document.querySelectorAll('.page').forEach(function (p) {
      p.classList.toggle('active', p.id === name + '-page');
    });
    var parent = name.indexOf('fragrances') === 0 ? 'fragrances' : name;
    document.querySelectorAll('nav [data-page], #sidebar [data-page]').forEach(function (b) {
      if (b.getAttribute('data-page') === parent) {
        b.setAttribute('aria-current', 'page');
      } else {
        b.removeAttribute('aria-current');
      }
    });
    document.title = name === 'home' ? BASE_TITLE : PAGES[name] + ' | FADEZ & BLADEZ';
    window.scrollTo(0, 0);
  }

  function showPage(name) {
    if (!PAGES[name]) { name = 'home'; }
    if (currentHash() !== name) {
      location.hash = name;   // يضيف سجل بالمتصفح ويشغّل hashchange
      return;
    }
    render(name);
  }

  function route() { render(currentHash()); }

  /* ---------- الأحداث (بدل onclick داخل HTML) ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-page], [data-action]');
    if (!t) { return; }
    var page = t.getAttribute('data-page');
    var action = t.getAttribute('data-action');
    if (page) {
      e.preventDefault();
      showPage(page);
      if (t.closest('#sidebar')) { setSidebar(false); }
    } else if (action === 'toggle-sidebar') {
      setSidebar(!sidebar.classList.contains('active'));
    } else if (action === 'close-sidebar') {
      setSidebar(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebar.classList.contains('active')) {
      setSidebar(false);
      menuBtn.focus();
    }
  });

  window.addEventListener('hashchange', route);

  var wide = window.matchMedia ? window.matchMedia('(min-width: 768px)') : null;
  var onWide = function (e) { if (e.matches) { setSidebar(false); } };
  if (wide && wide.addEventListener) { wide.addEventListener('change', onWide); }

  /* ---------- التشغيل ---------- */
  renderProducts();
  renderFragrances(FRAGRANCES.men, 'menGrid', 'menList', 'Fragrance');
  renderFragrances(FRAGRANCES.women, 'womenGrid', 'womenList', 'Fragrance');
  route();
})();
