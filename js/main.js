/* ============================================================
   Maison Olive — Main JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Menu data ---------- */
  var MENU = [
    // Pizza
    { name: 'Margherita Classica', cat: 'pizza', catLabel: 'Pizza', price: 850,
      desc: 'San Marzano tomato, fior di latte, fresh basil and cold-pressed olive oil on a wood-fired base.',
      img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80', fb: 'pizza' },
    { name: 'Pepperoni Suprema', cat: 'pizza', catLabel: 'Pizza', price: 1250,
      desc: 'Double pepperoni, mozzarella and oregano — baked until bubbling in our wood-fired oven.',
      img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80', fb: 'pizza' },
    { name: 'BBQ Chicken Pizza', cat: 'pizza', catLabel: 'Pizza', price: 1450,
      desc: 'Grilled chicken, caramelised onion, smoked cheddar and house BBQ glaze.',
      img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80', fb: 'pizza' },
    { name: 'Quattro Formaggi', cat: 'pizza', catLabel: 'Pizza', price: 1350,
      desc: 'Mozzarella, gorgonzola, parmesan and smoked scamorza with a drizzle of truffle honey.',
      img: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=800&q=80', fb: 'pizza' },

    // Pasta
    { name: 'Spaghetti Carbonara', cat: 'pasta', catLabel: 'Pasta', price: 950,
      desc: 'Guanciale, egg yolk, pecorino romano and cracked black pepper — never cream, always silk.',
      img: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80', fb: 'pasta' },
    { name: 'Penne all\u2019Arrabbiata', cat: 'pasta', catLabel: 'Pasta', price: 850,
      desc: 'Penne tossed in a fiery tomato-basil sauce with garlic, chilli and fresh parsley.',
      img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80', fb: 'pasta' },
    { name: 'Fettuccine Alfredo', cat: 'pasta', catLabel: 'Pasta', price: 1050,
      desc: 'Silky parmesan cream sauce folded through hand-cut fettuccine with cracked pepper.',
      img: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80', fb: 'pasta' },
    { name: 'Pesto Genovese', cat: 'pasta', catLabel: 'Pasta', price: 1100,
      desc: 'Troffie pasta with basil pesto, green beans, potato and shaved parmesan.',
      img: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=800&q=80', fb: 'pasta' },

    // Burger
    { name: 'Classic Beef Burger', cat: 'burger', catLabel: 'Burger', price: 750,
      desc: '150g grilled beef patty, cheddar, lettuce, tomato and our secret house sauce in a brioche bun.',
      img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80', fb: 'burger' },
    { name: 'Double Smash Burger', cat: 'burger', catLabel: 'Burger', price: 1100,
      desc: 'Two smashed Angus patties, double cheddar, caramelised onions and truffle mayo.',
      img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80', fb: 'burger' },
    { name: 'Crispy Chicken Burger', cat: 'burger', catLabel: 'Burger', price: 850,
      desc: 'Buttermilk-crusted chicken thigh, coleslaw, pickles and chipotle ranch.',
      img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80', fb: 'burger' },

    // Shawarma
    { name: 'Chicken Shawarma Wrap', cat: 'shawarma', catLabel: 'Shawarma', price: 450,
      desc: 'Marinated chicken, garlic sauce, pickled turnips and fresh herbs wrapped in warm saj bread.',
      img: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80', fb: 'shawarma' },
    { name: 'Beef Shawarma Plate', cat: 'shawarma', catLabel: 'Shawarma', price: 950,
      desc: 'Slow-roasted beef shawarma served with saffron rice, hummus and warm pita.',
      img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80', fb: 'shawarma' },

    // Fries
    { name: 'Peri-Peri Fries', cat: 'fries', catLabel: 'Fries', price: 350,
      desc: 'Hand-cut fries tossed in peri-peri spice with a side of creamy garlic dip.',
      img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80', fb: 'fries' },
    { name: 'Cheese Loaded Fries', cat: 'fries', catLabel: 'Fries', price: 550,
      desc: 'Crispy fries loaded with mozzarella, cheddar, bacon bits and chives.',
      img: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=800&q=80', fb: 'fries' },

    // Fish
    { name: 'Grilled Salmon', cat: 'fish', catLabel: 'Fish', price: 1850,
      desc: 'Atlantic salmon fillet, charred lemon, herb butter and seasonal vegetables.',
      img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80', fb: 'fish' },
    { name: 'Fish & Chips', cat: 'fish', catLabel: 'Fish', price: 1250,
      desc: 'Beer-battered fish fillet with chunky chips, mushy peas and tartare sauce.',
      img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80', fb: 'fish' },

    // Nuggets
    { name: 'Chicken Nuggets (6 pc)', cat: 'nuggets', catLabel: 'Nuggets', price: 650,
      desc: 'Juicy breaded chicken nuggets served with golden fries and your choice of dip.',
      img: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80', fb: 'nuggets' },
    { name: 'Spicy Nuggets Bucket', cat: 'nuggets', catLabel: 'Nuggets', price: 950,
      desc: 'Ten extra-crispy nuggets glazed in sriracha honey with ranch drizzle.',
      img: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=800&q=80', fb: 'nuggets' }
  ];

  var CATEGORY_LABELS = {
    pizza: 'Pizza', pasta: 'Pasta', burger: 'Burger', shawarma: 'Shawarma',
    fries: 'Fries', fish: 'Fish', nuggets: 'Nuggets'
  };

  /* ---------- DOM refs ---------- */
  var grid = document.getElementById('menuGrid');
  var catButtons = Array.prototype.slice.call(document.querySelectorAll('.cat-btn'));
  var cartCountEl = document.getElementById('cartCount');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  var cartQty = 0;
  var currentCategory = 'all';
  var aosReady = false;

  /* ---------- Helpers ---------- */
  function formatPrice(n) {
    return 'Rs. ' + n.toLocaleString('en-US');
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  /* Image fallback: swap broken image for a keyword-matched placeholder */
  function handleImgError(img) {
    var fb = img.getAttribute('data-fallback');
    if (fb && !img.dataset.fbk) {
      img.dataset.fbk = '1';
      img.src = 'https://loremflickr.com/800/600/' + encodeURIComponent(fb);
    }
  }
  document.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') handleImgError(e.target);
  }, true);

  function cardTemplate(item) {
    return '' +
      '<article class="food-card" data-cat="' + item.cat + '">' +
        '<div class="food-img">' +
          '<img src="' + item.img + '" data-fallback="' + item.fb + '" alt="' + item.name + '" loading="lazy" />' +
          '<span class="food-cat-tag">' + CATEGORY_LABELS[item.cat] + '</span>' +
        '</div>' +
        '<div class="food-body">' +
          '<div class="food-top">' +
            '<h3 class="food-name">' + item.name + '</h3>' +
            '<span class="food-price">' + formatPrice(item.price) + '</span>' +
          '</div>' +
          '<p class="food-desc">' + item.desc + '</p>' +
          '<button class="add-btn" data-name="' + item.name + '" data-price="' + item.price + '">Add to Order</button>' +
        '</div>' +
      '</article>';
  }

  /* ---------- Render menu ---------- */
  function renderMenu() {
    grid.innerHTML = MENU.map(cardTemplate).join('');
    refreshAos();
  }

  function refreshAos() {
    if (window.AOS && typeof window.AOS.refresh === 'function') {
      window.AOS.refresh();
    }
  }

  /* ---------- Filtering ---------- */
  function applyFilter(cat) {
    currentCategory = cat;
    var cards = grid.querySelectorAll('.food-card');
    var visible = [];

    cards.forEach(function (card) {
      var match = cat === 'all' || card.dataset.cat === cat;
      if (match) {
        card.classList.remove('hiding');
        visible.push(card);
      } else {
        card.classList.add('hiding');
      }
    });

    // Hide cards that match nothing / show empty state
    var hasVisible = visible.length > 0;
    var empty = grid.querySelector('.menu-empty');
    if (!hasVisible) {
      if (!empty) {
        var div = document.createElement('div');
        div.className = 'menu-empty';
        div.textContent = 'No dishes in this category yet — check back soon.';
        grid.appendChild(div);
      }
    } else if (empty) {
      empty.remove();
    }

    // Re-trigger entrance animation on newly visible cards
    visible.forEach(function (card, i) {
      card.style.animationDelay = (i * 40) + 'ms';
    });
    refreshAos();
  }

  catButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      catButtons.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      applyFilter(btn.dataset.category);
    });
  });

  /* Footer category shortcuts */
  document.querySelectorAll('[data-cat]').forEach(function (link) {
    link.addEventListener('click', function () {
      var cat = link.dataset.cat;
      var target = catButtons.find(function (b) { return b.dataset.category === cat; });
      if (target) target.click();
    });
  });

  /* ---------- Cart / order ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.add-to-cart, .add-btn');
    if (!btn) return;
    cartQty += 1;
    cartCountEl.textContent = cartQty;
    cartCountEl.classList.add('show');
    var name = btn.dataset.name || 'Item';
    showToast(name + ' added to your order \u2014 Rs. ' +
      (parseInt(btn.dataset.price, 10) || 0).toLocaleString('en-US'));
  });

  document.getElementById('cartBtn').addEventListener('click', function () {
    showToast(cartQty === 0
      ? 'Your order is empty — explore the menu.'
      : 'You have ' + cartQty + ' item' + (cartQty > 1 ? 's' : '') + ' in your order.');
  });

  /* ---------- Navbar scroll ---------- */
  var navbar = document.getElementById('navbar');
  var onScroll = function () {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Active nav link on scroll */
  var sections = ['home', 'about', 'menu', 'reservations', 'gallery', 'contact'];
  var navLinks = document.querySelectorAll('.nav-link');
  var spy = function () {
    var pos = window.scrollY + 140;
    var current = 'home';
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.offsetTop <= pos) current = id;
    });
    navLinks.forEach(function (l) {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  };
  window.addEventListener('scroll', spy, { passive: true });
  spy();

  /* ---------- Mobile menu ---------- */
  var hamburger = document.getElementById('hamburger');
  var navMenu = document.getElementById('navMenu');
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });
  navMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      hamburger.classList.remove('open');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ---------- Reservation form ---------- */
  var form = document.getElementById('reservationForm');
  var formNote = document.getElementById('formNote');
  var dateInput = document.getElementById('resDate');

  // Minimum date = today
  var today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    formNote.className = 'form-note';
    formNote.textContent = '';

    var fields = {
      fullName: document.getElementById('fullName'),
      phone: document.getElementById('phone'),
      resDate: document.getElementById('resDate'),
      resTime: document.getElementById('resTime'),
      guests: document.getElementById('guests')
    };

    var valid = true;
    Object.keys(fields).forEach(function (key) {
      var f = fields[key];
      var ok = f.value.trim() !== '';
      if (key === 'phone' && ok) {
        ok = /^[+0-9\s\-()]{7,16}$/.test(f.value.trim());
      }
      f.classList.toggle('invalid', !ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      formNote.classList.add('error');
      formNote.textContent = 'Please fill in all fields correctly.';
      return;
    }

    formNote.classList.add('success');
    formNote.textContent = 'Thank you, ' + fields.fullName.value.trim().split(' ')[0] +
      '! Your table for ' + fields.guests.value +
      ' on ' + fields.resDate.value + ' at ' + fields.resTime.value +
      ' has been requested. We will confirm shortly.';
    showToast('Reservation request received');
    form.reset();
  });

  // Clear invalid state on input
  form.querySelectorAll('input, select').forEach(function (f) {
    f.addEventListener('input', function () { f.classList.remove('invalid'); });
  });

  /* ---------- Init ---------- */
  renderMenu();

  if (window.AOS) {
    window.AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
    aosReady = true;
  }
})();
