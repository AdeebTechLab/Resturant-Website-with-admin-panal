import { useEffect, useRef, useState } from 'react'
import {
  CATEGORIES, CATEGORY_LABELS, BADGE_STYLES, MENU, SPECIALS,
  CHEFS, REVIEWS
} from './data/menu'
import '../css/styles.css'

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'chefs', label: 'Chefs' },
  { id: 'reservations', label: 'Reservation' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' }
]

const SECTIONS = ['home', 'menu', 'chefs', 'specials', 'legacy', 'mission', 'about', 'reservations', 'reviews', 'contact']

const formatPrice = (n) => 'Rs. ' + n.toLocaleString('en-US')

function imgFallback(e, keyword) {
  const img = e.currentTarget
  if (!img.dataset.fbk) {
    img.dataset.fbk = '1'
    img.src = 'https://lorIncrease the size of all three small floating food image cards around the main burger image so that each food picture is fully visible and properly framed inside its card.emflickr.com/800/600/' + encodeURIComponent(keyword || 'food')
  }
}

/* Inline SVG icons (Lucide-style, no dependency) */
const Icon = {
  flame: (s = 18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>,
  clock: (s = 18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  star: (s = 18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  search: (s = 20) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  plus: (s = 20) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  minus: (s = 20) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  heart: (s = 18) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  play: (s = 16) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1"><polygon points="6 3 20 12 6 21 6 3"/></svg>,
  cart: (s = 20) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
  check: (s = 14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  x: (s = 18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
}

const burgerImg = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80'

const ADMIN_EMAIL = 'adeebtec@gmail.com'
const ADMIN_PASS = 'adeebtec'

/* ---------------- Navbar ---------------- */
function Navbar({ scrolled, activeSection, menuOpen, cartCount, onToggleMenu, onCartClick, onOrderNow, onAdminClick }) {
  return (
    <>
      <header className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
        <div className="container nav-container">
          <a href="#home" className="brand">
            <span className="brand-logo">{Icon.flame(22)}</span>
            <span className="brand-text">
              <span className="brand-name"> Food Hub</span>
              <span className="brand-tag">Fine Dining</span>
            </span>
          </a>

          <nav className="nav-menu" id="navMenu">
            {NAV_LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`}
                 className={`nav-link${activeSection === l.id ? ' active' : ''}`}>{l.label}</a>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="search-btn" aria-label="Search" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>
              {Icon.search()}
            </button>
            <button className="cart-btn" onClick={onCartClick} aria-label="Cart">
              {Icon.cart()}
              <span className={`cart-count${cartCount > 0 ? ' show' : ''}`}>{cartCount}</span>
            </button>
            <button className="btn btn-red btn-sm nav-reserve" onClick={onOrderNow}>
              Order Now
            </button>
            <button className="admin-btn" onClick={onAdminClick} aria-label="Admin panel">
              Admin
            </button>
            <button className={`hamburger${menuOpen ? ' open' : ''}`}
                    onClick={onToggleMenu} aria-label="Menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {NAV_LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`}
             className={`nav-link${activeSection === l.id ? ' active' : ''}`}
             onClick={onToggleMenu}>{l.label}</a>
        ))}
        <button className="btn btn-red btn-block" onClick={() => { onToggleMenu(); onOrderNow(); }}>
          Order Now
        </button>
      </div>
    </>
  )
}

/* ---------------- Hero ---------------- */
function Hero({ onExploreMenu, onWatchStory }) {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge" data-aos="fade-down">
            <span className="stars">{Icon.star(14)}</span>
            4.9 Rated &middot; 2,000+ Happy Customers
          </div>

          <h1 className="hero-title" data-aos="fade-up" data-aos-delay="120">
            Delicious<br />
            <span className="red">Fast Food</span><br />
            for Every<br />
            Moment
          </h1>

          <p className="hero-desc" data-aos="fade-up" data-aos-delay="260">
            Gourmet burgers, wood-fired pizza and fresh-made favourites —
            crafted with premium ingredients and served with a smile, every single day.
          </p>

          <div className="hero-ctas" data-aos="fade-up" data-aos-delay="380">
            <button className="btn btn-red" onClick={onExploreMenu}>
              {Icon.flame(16)} Explore Menu
            </button>
            <button className="play-btn" onClick={onWatchStory}>
              <span className="play-circle">{Icon.play()}</span>
              Watch Our Story
            </button>
          </div>

          <div className="hero-stats" data-aos="fade-up" data-aos-delay="500">
            <div className="stat"><strong>850+</strong><span>Happy Customers</span></div>
            <div className="stat"><strong>120+</strong><span>Menu Items</span></div>
            <div className="stat"><strong>15+</strong><span>Expert Chefs</span></div>
            <div className="stat"><strong>12yr</strong><span>Experience</span></div>
          </div>
        </div>

        <div className="hero-visual" data-aos="zoom-in" data-aos-delay="300">
          <div className="burger-wrap">
            <img src={burgerImg} alt="Gourmet burger"
                 onError={(e) => imgFallback(e, 'gourmet burger')} />
          </div>

          <div className="float-card fc-pic fc-deal">
            <img className="fc-img" src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80"
                 alt="Pizza" onError={(e) => imgFallback(e, 'pizza')} />
          </div>
          <div className="float-card fc-pic fc-time">
            <img className="fc-img" src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=300&q=80"
                 alt="Ice cream" onError={(e) => imgFallback(e, 'ice cream')} />
          </div>
          <div className="float-card fc-pic fc-rate">
            <img className="fc-img" src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=300&q=80"
                 alt="Pasta" onError={(e) => imgFallback(e, 'pasta')} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Category pills + Menu ---------------- */
function MenuSection({ category, onSelectCategory, onSelectItem, items, favorites, onToggleFav }) {
  const visible = items.filter((m) => category === 'all' || m.cat === category)

  return (
    <>
      <section className="category-bar" id="categories">
        <div className="container">
          <div className="category-row" role="tablist" aria-label="Food categories">
            {CATEGORIES.map((c, i) => (
              <button key={c.id}
                      className={`cat-btn${category === c.id ? ' active' : ''}`}
                      data-category={c.id}
                      role="tab"
                      aria-selected={category === c.id}
                      data-aos="fade-up"
                      data-aos-delay={i * 60}
                      onClick={() => onSelectCategory(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <div className="container">
          <div className="section-head" data-aos="fade-up">
            <span className="section-eyebrow">Fresh &amp; Delicious</span>
            <h2 className="section-title">Our <span className="red">Delicious</span> Menu</h2>
            <span className="title-underline"></span>
            <p className="section-lead">Handcrafted burgers, pizzas and more — made fresh to order.</p>
          </div>

          <div className="menu-grid">
            {visible.map((item, i) => (
              <article key={item.name} className="food-card" data-aos="fade-up" data-aos-delay={(i % 3) * 90}
                       onClick={() => onSelectItem(item)} role="button" tabIndex={0}
                       onKeyDown={(e) => { if (e.key === 'Enter') onSelectItem(item) }}>
                <div className="food-img">
                  <img src={item.img} alt={item.name} loading="lazy"
                       onError={(e) => imgFallback(e, item.fb)} />
                  {item.badge && (
                    <span className={`food-badge ${BADGE_STYLES[item.badge]}`}>{item.badge}</span>
                  )}
                  <button className={`fav-btn${favorites.has(item.name) ? ' active' : ''}`}
                          onClick={(e) => { e.stopPropagation(); onToggleFav(item.name) }}
                          aria-label={favorites.has(item.name) ? 'Remove from favorites' : 'Add to favorites'}>
                    {Icon.heart()}
                  </button>
                </div>
                <div className="food-body">
                  <span className="food-cat-label">{CATEGORY_LABELS[item.cat]}</span>
                  <div className="food-top">
                    <h3 className="food-name">{item.name}</h3>
                    <div className="food-prices">
                      <span className="food-price">{formatPrice(item.price)}</span>
                      {item.oldPrice && <span className="food-old">{formatPrice(item.oldPrice)}</span>}
                    </div>
                  </div>
                  <p className="food-desc">{item.desc}</p>
                  <div className="food-rating">
                    <span className="stars">{Icon.star(12)}{Icon.star(12)}{Icon.star(12)}{Icon.star(12)}{Icon.star(12)}</span>
                    <span className="score">{item.rating}</span>
                    <span>({item.reviews.toLocaleString()} reviews)</span>
                  </div>
                  <button className="add-cart-btn" onClick={() => onSelectItem(item)}
                          aria-label={`View ${item.name}`}>
                    {Icon.plus(20)}
                  </button>
                </div>
              </article>
            ))}
            {visible.length === 0 && (
              <div className="menu-empty">No dishes in this category yet — check back soon.</div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

/* ---------------- Chefs ---------------- */
function Chefs() {
  return (
    <section className="chefs-section" id="chefs">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-eyebrow">Our Team</span>
          <h2 className="section-title">Meet Our Expert <span className="red">Chefs</span></h2>
          <span className="title-underline"></span>
        </div>
      </div>
      <div className="chef-container">
        <div className="chef-grid">
          {CHEFS.map((c, i) => (
            <article key={c.name} className="chef-card" data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="chef-img">
                <img src={c.img} alt={c.name} loading="lazy"
                     onError={(e) => imgFallback(e, c.fb)} />
              </div>
              <div className="chef-info">
                <h3>{c.name}</h3>
                <div className="chef-role">{c.role}</div>
                <div className="chef-exp">{c.exp}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Signature specials ---------------- */
function Specials({ onAddToOrder }) {
  return (
    <section className="signature" id="specials">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-eyebrow">Limited Time</span>
          <h2 className="section-title">Chef's <span className="red">Specials</span></h2>
          <span className="title-underline"></span>
        </div>
        <div className="sig-grid">
          {SPECIALS.map((s, i) => (
            <article key={s.name} className="sig-card" data-aos="fade-up" data-aos-delay={i * 110}>
              <div className="sig-img">
                <img src={s.img} alt={s.name} loading="lazy"
                     onError={(e) => imgFallback(e, s.name.toLowerCase())} />
              </div>
              <div className="sig-body">
                <div className="sig-top">
                  <h3>{s.name}</h3>
                  <span className="sig-price">{formatPrice(s.price)}</span>
                </div>
                <p>{s.desc}</p>
                <button className="btn btn-red btn-sm" onClick={() => onAddToOrder(s.name, s.price)}>
                  Order Now
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Legacy ---------------- */
function Legacy() {
  return (
    <section className="legacy" id="legacy">
      <div className="container legacy-grid">
        <div className="legacy-media" data-aos="fade-right">
          <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80"
               alt="Chef preparing a dish in the Maison Olive kitchen" loading="lazy"
               onError={(e) => imgFallback(e, 'chef cooking restaurant kitchen')} />
        </div>
        <div className="legacy-body" data-aos="fade-left" data-aos-delay="150">
          <span className="section-eyebrow">Our Story</span>
          <h2 className="section-title">A kitchen built on <span className="red">passion</span></h2>
          <p className="lead">What began as a family table in 2012 is today one of the city's most celebrated dining spots.</p>
          <p className="body-text">
            Maison Olive was founded on a simple conviction — that great food needs no theatre.
            Our oven burns local oak each morning, our patties are smashed fresh to order, and our
            chefs source from growers they know by name.
          </p>
          <p className="body-text">
            The menu moves between classic Italian technique and the bold flavours of home,
            always finished with care and served with warmth.
          </p>
          <div className="legacy-stats">
            <div className="stat"><strong>14+</strong><span>Years</span></div>
            <div className="stat"><strong>120+</strong><span>Menu Items</span></div>
            <div className="stat"><strong>15+</strong><span>Expert Chefs</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Mission ---------------- */
function Mission() {
  return (
    <section className="mission" id="mission">
      <div className="container">
        <div className="mission-head section-head" data-aos="fade-up">
          <span className="section-eyebrow">What We Stand For</span>
          <h2 className="section-title">Three promises, <span className="red">kept daily</span></h2>
          <span className="title-underline"></span>
        </div>
        <div className="mission-grid">
          <div className="mission-item" data-aos="fade-up" data-aos-delay="100">
            <span className="m-num">01</span>
            <h3>Honest Ingredients</h3>
            <p>Seasonal produce, premium proteins and pantry staples chosen with intention.</p>
          </div>
          <div className="mission-item" data-aos="fade-up" data-aos-delay="200">
            <span className="m-num">02</span>
            <h3>Craft Over Shortcuts</h3>
            <p>Fresh dough daily, sauces made in-house, and every plate finished by hand.</p>
          </div>
          <div className="mission-item" data-aos="fade-up" data-aos-delay="300">
            <span className="m-num">03</span>
            <h3>Hospitality First</h3>
            <p>From the welcome to the last bite, every guest is treated like family.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- About ---------------- */
function About() {
  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <div className="about-media" data-aos="fade-right">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80"
               alt="Fine dining experience at Maison Olive" loading="lazy"
               onError={(e) => imgFallback(e, 'fine dining restaurant table')} />
          <div className="exp-badge" data-aos="zoom-in" data-aos-delay="300">
            <strong>4.9</strong>
            <span>Guest rating</span>
          </div>
        </div>
        <div className="about-body" data-aos="fade-left" data-aos-delay="150">
          <span className="section-eyebrow">The Experience</span>
          <h2 className="section-title">An evening worth <span className="red">remembering</span></h2>
          <p>
            Step inside and the noise of the city falls away. Warm lighting, comfortable seating
            and an open kitchen — the room is designed so the food stays the focus.
          </p>
          <p>
            Whether it's a quick lunch, a family dinner or a celebration, every visit
            is paced around you.
          </p>
          <ul className="about-list">
            <li>Fresh dough &amp; patties, made daily in-house</li>
            <li>Full halal-certified kitchen</li>
            <li>Private dining for up to 80 guests</li>
            <li>Valet parking &amp; wheelchair accessible</li>
          </ul>
          <a href="#reservations" className="btn btn-red">Reserve Your Table</a>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Reservation ---------------- */
function Reservation({ onNotify }) {
  const today = new Date().toISOString().split('T')[0]
  const [form, setForm] = useState({ fullName: '', phone: '', resDate: '', resTime: '', guests: '' })
  const [invalid, setInvalid] = useState({})
  const [note, setNote] = useState({ text: '', type: '' })

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setInvalid((v) => ({ ...v, [key]: false }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const checks = {
      fullName: form.fullName.trim() !== '',
      phone: /^[+0-9\s\-()]{7,16}$/.test(form.phone.trim()),
      resDate: form.resDate !== '',
      resTime: form.resTime !== '',
      guests: form.guests !== ''
    }
    setInvalid(checks)
    const ok = Object.values(checks).every(Boolean)
    if (!ok) {
      setNote({ text: 'Please fill in all fields correctly.', type: 'error' })
      return
    }
    setNote({
      text: `Thank you, ${form.fullName.trim().split(' ')[0]}! Your table for ${form.guests} on ${form.resDate} at ${form.resTime} has been requested. We will confirm shortly.`,
      type: 'success'
    })
    onNotify('Reservation request received')
    setForm({ fullName: '', phone: '', resDate: '', resTime: '', guests: '' })
  }

  const inputCls = (key) => (invalid[key] ? 'invalid' : '')

  return (
    <section className="reservation" id="reservations">
      <div className="container reservation-grid">
        <div className="reservation-info" data-aos="fade-right">
          <span className="section-eyebrow">Reservations</span>
          <h2 className="section-title">Book your <span className="red">table</span></h2>
          <p>Reserve your evening with us. For parties larger than 8 guests or private events, please call us directly.</p>
          <div className="res-contact">
            <div className="res-item"><strong>Phone</strong><span>+92 300 1234567</span></div>
            <div className="res-item"><strong>Email</strong><span>reservations@maisonolive.com</span></div>
            <div className="res-item"><strong>Address</strong><span>14 Main Boulevard, Gulberg III, Lahore</span></div>
          </div>
        </div>

        <form className="reservation-form" data-aos="fade-left" data-aos-delay="150"
              onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input type="text" id="fullName" value={form.fullName}
                     onChange={set('fullName')} placeholder="Your full name"
                     className={inputCls('fullName')} />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Contact Number</label>
              <input type="tel" id="phone" value={form.phone}
                     onChange={set('phone')} placeholder="03XX XXXXXXX"
                     className={inputCls('phone')} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="resDate">Reservation Date</label>
              <input type="date" id="resDate" value={form.resDate} min={today}
                     onChange={set('resDate')} className={inputCls('resDate')} />
            </div>
            <div className="form-group">
              <label htmlFor="resTime">Reservation Time</label>
              <input type="time" id="resTime" value={form.resTime}
                     onChange={set('resTime')} className={inputCls('resTime')} />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="guests">Number of Guests</label>
            <select id="guests" value={form.guests} onChange={set('guests')}
                    className={inputCls('guests')}>
              <option value="" disabled>Select guests</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn-red btn-block">Confirm Reservation</button>
          <p className={`form-note${note.type ? ' ' + note.type : ''}`}>{note.text}</p>
        </form>
      </div>
    </section>
  )
}

/* ---------------- Reviews carousel ---------------- */
function Reviews() {
  const [offset, setOffset] = useState(0)
  const [paused, setPaused] = useState(false)
  const [cardW, setCardW] = useState(300)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const GAP = 24

  // Determine visible count + card width
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      const v = w >= 1280 ? 4 : w >= 1024 ? 3 : w >= 640 ? 2 : 1
      if (viewportRef.current) {
        const vw = viewportRef.current.clientWidth
        setCardW(Math.floor((vw - (v - 1) * GAP) / v))
      }
      setOffset(0)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  // Auto-advance every 1s, pause on hover
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => {
      setOffset((o) => Math.min(o + 1, REVIEWS.length))
    }, 1000)
    return () => clearInterval(t)
  }, [paused])

  // Seamless loop: when offset reaches the duplicated start (=== REVIEWS.length),
  // the visible cards are identical to offset 0 — snap back without transition.
  useEffect(() => {
    if (offset !== REVIEWS.length) return
    const raf = requestAnimationFrame(() => {
      if (trackRef.current) trackRef.current.style.transition = 'none'
      setOffset(0)
      requestAnimationFrame(() => {
        if (trackRef.current) trackRef.current.style.transition = ''
      })
    })
    return () => cancelAnimationFrame(raf)
  }, [offset])

  const trackItems = [...REVIEWS, ...REVIEWS]

  return (
    <section className="reviews-section" id="reviews">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-eyebrow">Testimonials</span>
          <h2 className="section-title">What Our <span className="red">Customers Say</span></h2>
          <span className="title-underline"></span>
          <p className="section-lead">Real experiences from people who love our food.</p>
        </div>

        <div className="rating-panel" data-aos="fade-down" data-aos-delay="150">
          <div className="rating-left">
            <div className="rating-brand">
              <span className="rb-logo">M</span>
              <span><strong>Maison Olive</strong><span>Restaurant</span></span>
            </div>
            <div className="rating-score">
              <span className="big">4.8</span>
              <span className="of">/5</span>
              <span className="stars">{Icon.star(14)}{Icon.star(14)}{Icon.star(14)}{Icon.star(14)}{Icon.star(14)}</span>
            </div>
            <span className="rating-count">Based on 2,000+ customer reviews</span>
          </div>
          <a href="#contact" className="btn btn-red btn-sm">Review Us</a>
        </div>

        <div className="reviews-viewport" ref={viewportRef}
             onMouseEnter={() => setPaused(true)}
             onMouseLeave={() => setPaused(false)}>
          <div className="reviews-track"
               ref={trackRef}
               style={{ transform: `translateX(-${offset * (cardW + GAP)}px)` }}>
            {trackItems.map((r, i) => (
              <article key={i} className="review-card"
                       style={{ width: cardW, marginRight: i === trackItems.length - 1 ? 0 : GAP }}>
                <div className="review-top">
                  <div className="review-avatar">{r.initial}</div>
                  <div>
                    <div className="review-name">{r.name}
                      <span className="review-verified">{Icon.check(10)} Verified</span>
                    </div>
                  </div>
                </div>
                <div className="review-stars">
                  {'\u2605'.repeat(r.stars)}{'\u2606'.repeat(5 - r.stars)}
                </div>
                <p className="review-text">{r.text}</p>
                {r.readMore && <span className="review-more">Read more &rarr;</span>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Footer ---------------- */
function Footer({ onAdminClick }) {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-col footer-brand" data-aos="fade-up">
          <a href="#home" className="brand">
            <span className="brand-logo">{Icon.flame(20)}</span>
            <span className="brand-text">
              <span className="brand-name">Maison Olive</span>
              <span className="brand-tag">Fine Dining</span>
            </span>
          </a>
          <p>A premium dining destination serving handcrafted cuisine in an atmosphere of refined warmth since 2012.</p>
          <div className="socials">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="TikTok">TT</a>
            <a href="#" aria-label="X">X</a>
          </div>
        </div>

        <div className="footer-col" data-aos="fade-up" data-aos-delay="100">
          <h4>Explore</h4>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-col" data-aos="fade-up" data-aos-delay="200">
          <h4>Popular</h4>
          <ul>
            <li><a href="#menu">Burgers</a></li>
            <li><a href="#menu">Pizza</a></li>
            <li><a href="#menu">Chicken</a></li>
            <li><a href="#menu">Wraps</a></li>
            <li><a href="#menu">Desserts</a></li>
            <li><a href="#menu">Pasta</a></li>
          </ul>
        </div>

        <div className="footer-col" data-aos="fade-up" data-aos-delay="300">
          <h4>Visit Us</h4>
          <ul className="footer-contact">
            <li>14 Main Boulevard, Gulberg III, Lahore</li>
            <li>+92 300 1234567</li>
            <li>reservations@maisonolive.com</li>
          </ul>
          <ul className="footer-hours">
            <li><span>Mon – Thu</span><span>12:00 – 23:00</span></li>
            <li><span>Fri – Sat</span><span>12:00 – 01:00</span></li>
            <li><span>Sunday</span><span>12:00 – 22:00</span></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-row">
          <p>&copy; 2026 Maison Olive. All rights reserved.</p>
          <button className="footer-admin" onClick={onAdminClick}>Admin Panel</button>
        </div>
      </div>
    </footer>
  )
}

/* ---------------- Story modal ---------------- */
function StoryModal({ open, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className={`modal-overlay${open ? ' open' : ''}`} onClick={onClose}>
      <div className="modal-wrap">
        <button className="modal-close" onClick={onClose} aria-label="Close">{Icon.x()}</button>
        <div className="modal-box" onClick={(e) => e.stopPropagation()}>
          <div className="modal-img">
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80"
                 alt="Maison Olive kitchen" />
          </div>
          <div className="modal-body">
            <h3>Our Story</h3>
            <p>
              Founded in 2012, Maison Olive began as a small family kitchen with a single
              wood-fired oven. Today we serve handcrafted burgers, wood-fired pizza and
              fresh pasta — always made to order, always with warmth.
            </p>
            <a href="#about" className="btn btn-red btn-sm" onClick={onClose}>Read More</a>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Product modal ---------------- */
function ProductModal({ item, items, onClose, onSelectItem, onAdd }) {
  const variants = item.variants && item.variants.length
    ? item.variants
    : [{ label: null, price: item.price, oldPrice: item.oldPrice }]

  const [variantIdx, setVariantIdx] = useState(0)
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')
  const [extras, setExtras] = useState(new Set())

  const variant = variants[variantIdx]
  const unitPrice = variant.price
  const total = unitPrice * qty

  // Deterministic picks for "frequently bought together" and "others liked this"
  const others = items.filter((m) => m.name !== item.name)
  const itemIdx = items.findIndex((m) => m.name === item.name)
  const extrasPool = [...others.slice((itemIdx * 3) % others.length), ...others].slice(0, 4)
  const liked = [...others.slice((itemIdx * 5 + 2) % others.length), ...others]
    .filter((m, i, arr) => arr.findIndex((x) => x.name === m.name) === i)
    .slice(0, 4)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const toggleExtra = (name) => {
    setExtras((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name); else next.add(name)
      return next
    })
  }

  const handleAdd = () => {
    onAdd({
      name: item.name,
      variantLabel: variant.label,
      price: unitPrice,
      qty,
      note: note.trim(),
      extras: extrasPool.filter((e) => extras.has(e.name)).map((e) => ({ name: e.name, price: e.price }))
    })
    onClose()
  }

  return (
    <div className="modal-overlay open pm-overlay" onClick={onClose}>
      <div className="pm-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">{Icon.x()}</button>

        <div className="pm-scroll">
          <div className="pm-img">
            <img src={item.img} alt={item.name}
                 onError={(e) => imgFallback(e, item.fb)} />
            {item.badge && (
              <span className={`food-badge ${BADGE_STYLES[item.badge]}`}>{item.badge}</span>
            )}
          </div>

          <div className="pm-body">
            <span className="food-cat-label">{CATEGORY_LABELS[item.cat]}</span>
            <h3 className="pm-title">{item.name}</h3>
            <div className="food-rating">
              <span className="stars">{Icon.star(12)}{Icon.star(12)}{Icon.star(12)}{Icon.star(12)}{Icon.star(12)}</span>
              <span className="score">{item.rating}</span>
              <span>({item.reviews.toLocaleString()} reviews)</span>
            </div>
            <p className="pm-desc">{item.desc}</p>

            {item.variants && item.variants.length > 0 && (
              <div className="pm-section">
                <div className="pm-section-head">
                  <h4>Variation</h4>
                  <span className="pm-tag">Required &middot; Select 1</span>
                </div>
                <div className="pm-variants" role="radiogroup" aria-label="Size variation">
                  {variants.map((v, i) => (
                    <button key={v.label || i}
                            className={`pm-variant${variantIdx === i ? ' selected' : ''}`}
                            role="radio" aria-checked={variantIdx === i}
                            onClick={() => setVariantIdx(i)}>
                      <span className="pm-variant-name">{v.label}</span>
                      <span className="pm-variant-price">
                        <span className="food-price">{formatPrice(v.price)}</span>
                        {v.oldPrice && <span className="food-old">{formatPrice(v.oldPrice)}</span>}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pm-section">
              <div className="pm-section-head">
                <h4>Frequently bought together</h4>
                <span className="pm-tag optional">Optional</span>
              </div>
              <div className="pm-extras">
                {extrasPool.map((e) => (
                  <label key={e.name} className={`pm-extra${extras.has(e.name) ? ' checked' : ''}`}>
                    <input type="checkbox" checked={extras.has(e.name)}
                           onChange={() => toggleExtra(e.name)} />
                    <span className="pm-extra-name">{e.name}</span>
                    <span className="pm-extra-price">{formatPrice(e.price)}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pm-section">
              <div className="pm-section-head">
                <h4>Others around you liked this</h4>
              </div>
              <div className="pm-liked">
                {liked.map((m) => (
                  <button key={m.name} className="pm-liked-card"
                          onClick={() => onSelectItem(m)}>
                    <img src={m.img} alt={m.name} loading="lazy"
                         onError={(e) => imgFallback(e, m.fb)} />
                    <span className="pm-liked-name">{m.name}</span>
                    <span className="pm-liked-price">{formatPrice(m.variants ? m.variants[0].price : m.price)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pm-section">
              <div className="pm-section-head">
                <h4>Special instructions</h4>
              </div>
              <textarea className="pm-note" rows="3"
                        placeholder="Special requests are subject to the restaurant's approval. Tell us here!"
                        value={note} onChange={(e) => setNote(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="pm-footer">
          <div className="pm-qty">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">{Icon.minus(16)}</button>
            <span>{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">{Icon.plus(16)}</button>
          </div>
          <button className="btn btn-red pm-add" onClick={handleAdd}>
            Add to Cart &middot; {formatPrice(total)}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Cart drawer ---------------- */
function CartDrawer({ open, items, onClose, onQty, onRemove, onCheckout }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)
  const count = items.reduce((s, i) => s + i.qty, 0)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    if (open) {
      window.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <div className={`cart-overlay${open ? ' open' : ''}`} onClick={onClose}>
      <aside className={`cart-drawer${open ? ' open' : ''}`}
             onClick={(e) => e.stopPropagation()}>
        <div className="cart-head">
          <h3>Your Order</h3>
          <button className="modal-close cart-close" onClick={onClose} aria-label="Close">{Icon.x()}</button>
        </div>

        <div className="cart-list">
          {items.length === 0 && (
            <div className="cart-empty">
              <span className="cart-empty-icon">{Icon.cart(40)}</span>
              <p>Your cart is empty.</p>
              <span>Explore the menu and add something delicious.</span>
            </div>
          )}
          {items.map((i) => (
            <div key={i.key} className="cart-item">
              <div className="cart-item-info">
                <strong>{i.name}</strong>
                {i.variantLabel && <span className="cart-item-variant">{i.variantLabel}</span>}
                {i.extras && i.extras.length > 0 && (
                  <span className="cart-item-variant">+ {i.extras.map((x) => x.name).join(', ')}</span>
                )}
                {i.note && <span className="cart-item-note">"{i.note}"</span>}
                <span className="cart-item-price">{formatPrice(i.price * i.qty)}</span>
              </div>
              <div className="cart-item-controls">
                <div className="pm-qty cart-qty">
                  <button onClick={() => onQty(i.key, -1)} aria-label="Decrease">{Icon.minus(14)}</button>
                  <span>{i.qty}</span>
                  <button onClick={() => onQty(i.key, 1)} aria-label="Increase">{Icon.plus(14)}</button>
                </div>
                <button className="cart-remove" onClick={() => onRemove(i.key)} aria-label="Remove">{Icon.x(14)}</button>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="cart-foot">
            <div className="cart-total-row">
              <span>Total ({count} item{count > 1 ? 's' : ''})</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <button className="btn btn-red btn-block" onClick={onCheckout}>Place Order</button>
          </div>
        )}
      </aside>
    </div>
  )
}

/* ---------------- Admin panel ---------------- */
function AdminPanel({ open, onClose, authed, onLogin, onLogout, items, onChangeItem, onAddItem, onDeleteItem }) {
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({
    name: '', cat: 'burgers', price: '', oldPrice: '', desc: '', img: '',
    badge: '', rating: '4.5', reviews: '0'
  })

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    if (open) {
      window.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const login = (e) => {
    e.preventDefault()
    if (email.trim().toLowerCase() === ADMIN_EMAIL && pass === ADMIN_PASS) {
      onLogin()
      setError('')
      setPass('')
    } else {
      setError('Invalid email or password.')
    }
  }

  const setF = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const resetForm = () => setForm({ name: '', cat: 'burgers', price: '', oldPrice: '', desc: '', img: '', badge: '', rating: '4.5', reviews: '0' })

  const addItem = (e) => {
    e.preventDefault()
    if (!form.name.trim() || form.price === '') {
      setError('Name and price are required.')
      return
    }
    onAddItem({
      name: form.name.trim(),
      cat: form.cat,
      price: Number(form.price) || 0,
      oldPrice: form.oldPrice !== '' ? Number(form.oldPrice) : undefined,
      desc: form.desc.trim(),
      img: form.img.trim() || 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80',
      fb: form.name.toLowerCase(),
      badge: form.badge || null,
      rating: Number(form.rating) || 4.5,
      reviews: Number(form.reviews) || 0
    })
    resetForm()
    setError('')
    setShowAdd(false)
  }

  const num = (idx, field) => (e) =>
    onChangeItem(idx, field, e.target.value === '' ? undefined : Number(e.target.value))

  const CATS = CATEGORIES.filter((c) => c.id !== 'all')
  const BADGES = ['', 'Hot', 'New', 'Best Seller', "Chef's Pick"]

  return (
    <div className="modal-overlay open adm-overlay" onClick={onClose}>
      <div className="adm-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">{Icon.x()}</button>

        {!authed ? (
          <form className="adm-login" onSubmit={login}>
            <span className="adm-logo">{Icon.flame(30)}</span>
            <h3>Admin Login</h3>
            <p>Sign in to manage the menu, prices and orders.</p>
            <label>
              <span>Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                     placeholder="admin@example.com" required />
            </label>
            <label>
              <span>Password</span>
              <input type="password" value={pass} onChange={(e) => setPass(e.target.value)}
                     placeholder="••••••••" required />
            </label>
            {error && <p className="adm-error">{error}</p>}
            <button type="submit" className="btn btn-red btn-block">Sign In</button>
          </form>
        ) : (
          <div className="adm-dash">
            <div className="adm-head">
              <div>
                <h3>Admin Panel</h3>
                <span className="adm-sub">{items.length} menu items &middot; manage prices &amp; items</span>
              </div>
              <button className="btn btn-red btn-sm" onClick={onLogout}>Log out</button>
            </div>

            <button className="btn btn-red btn-sm adm-add-btn" onClick={() => setShowAdd((s) => !s)}>
              {showAdd ? 'Close form' : '+ Add New Food Item'}
            </button>

            {showAdd && (
              <form className="adm-add-form" onSubmit={addItem}>
                <div className="adm-grid">
                  <label>Name<input value={form.name} onChange={setF('name')} placeholder="Item name" required /></label>
                  <label>Category
                    <select value={form.cat} onChange={setF('cat')}>
                      {CATS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </select>
                  </label>
                  <label>Price (Rs)<input type="number" min="0" value={form.price} onChange={setF('price')} required /></label>
                  <label>Old Price (Rs)<input type="number" min="0" value={form.oldPrice} onChange={setF('oldPrice')} /></label>
                  <label>Rating<input type="number" min="0" max="5" step="0.1" value={form.rating} onChange={setF('rating')} /></label>
                  <label>Reviews<input type="number" min="0" value={form.reviews} onChange={setF('reviews')} /></label>
                  <label>Badge
                    <select value={form.badge} onChange={setF('badge')}>
                      {BADGES.map((b) => <option key={b} value={b}>{b || 'None'}</option>)}
                    </select>
                  </label>
                  <label className="adm-span2">Image URL<input value={form.img} onChange={setF('img')} placeholder="https://..." /></label>
                  <label className="adm-span2">Description<textarea rows="2" value={form.desc} onChange={setF('desc')} placeholder="Short description" /></label>
                </div>
                {error && <p className="adm-error">{error}</p>}
                <button type="submit" className="btn btn-red btn-sm">Add Item</button>
              </form>
            )}

            <div className="adm-list">
              {items.map((it, idx) => (
                <div key={idx} className="adm-item">
                  <div className="adm-item-top">
                    <img src={it.img} alt={it.name} onError={(e) => imgFallback(e, it.fb || it.name)} />
                    <div className="adm-item-id">
                      <strong>{it.name}</strong>
                      <span>{CATEGORY_LABELS[it.cat] || it.cat}</span>
                    </div>
                    <button className="adm-del" onClick={() => onDeleteItem(idx)} aria-label={`Delete ${it.name}`}>{Icon.x(14)}</button>
                  </div>
                  <div className="adm-grid adm-edit-grid">
                    <label>Name<input value={it.name} onChange={(e) => onChangeItem(idx, 'name', e.target.value)} /></label>
                    <label>Category
                      <select value={it.cat} onChange={(e) => onChangeItem(idx, 'cat', e.target.value)}>
                        {CATS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                      </select>
                    </label>
                    <label>Price<input type="number" min="0" value={it.price ?? ''} onChange={num(idx, 'price')} /></label>
                    <label>Old Price<input type="number" min="0" value={it.oldPrice ?? ''} onChange={num(idx, 'oldPrice')} /></label>
                    <label>Rating<input type="number" min="0" max="5" step="0.1" value={it.rating ?? ''} onChange={num(idx, 'rating')} /></label>
                    <label>Reviews<input type="number" min="0" value={it.reviews ?? ''} onChange={num(idx, 'reviews')} /></label>
                    <label>Badge
                      <select value={it.badge || ''} onChange={(e) => onChangeItem(idx, 'badge', e.target.value || null)}>
                        {BADGES.map((b) => <option key={b} value={b}>{b || 'None'}</option>)}
                      </select>
                    </label>
                    <label>Image URL<input value={it.img || ''} onChange={(e) => onChangeItem(idx, 'img', e.target.value)} /></label>
                    <label className="adm-span2">Description<textarea rows="2" value={it.desc || ''} onChange={(e) => onChangeItem(idx, 'desc', e.target.value)} /></label>
                    {it.variants && it.variants.length > 0 && (
                      <div className="adm-span2 adm-variants">
                        <span className="adm-variants-title">Pizza sizes (price / old price):</span>
                        {it.variants.map((v, vi) => (
                          <div key={vi} className="adm-variant-row">
                            <input value={v.label} placeholder="Size"
                                   onChange={(e) => onChangeItem(idx, 'variants', it.variants.map((x, xi) => xi === vi ? { ...x, label: e.target.value } : x))} />
                            <input type="number" min="0" value={v.price}
                                   onChange={(e) => onChangeItem(idx, 'variants', it.variants.map((x, xi) => xi === vi ? { ...x, price: Number(e.target.value) || 0 } : x))} />
                            <input type="number" min="0" value={v.oldPrice ?? ''}
                                   onChange={(e) => onChangeItem(idx, 'variants', it.variants.map((x, xi) => xi === vi ? { ...x, oldPrice: e.target.value === '' ? undefined : Number(e.target.value) } : x))} />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------------- App ---------------- */
export default function App() {
  const [category, setCategory] = useState('all')
  const [menuItems, setMenuItems] = useState(() => {
    try {
      const saved = localStorage.getItem('fh-menu')
      return saved ? JSON.parse(saved) : MENU
    } catch { return MENU }
  })
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [adminOpen, setAdminOpen] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [favorites, setFavorites] = useState(new Set())
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [toast, setToast] = useState({ text: '', show: false })
  const [storyOpen, setStoryOpen] = useState(false)
  const toastTimer = useRef(null)

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  useEffect(() => {
    localStorage.setItem('fh-menu', JSON.stringify(menuItems))
  }, [menuItems])

  const changeItem = (idx, field, value) =>
    setMenuItems((prev) => prev.map((m, i) => (i === idx ? { ...m, [field]: value } : m)))
  const deleteItem = (idx) => setMenuItems((prev) => prev.filter((_, i) => i !== idx))
  const addMenuItem = (item) => setMenuItems((prev) => [...prev, item])

  const showToast = (text) => {
    setToast({ text, show: true })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 2600)
  }

  const upsertLine = (line) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.key === line.key)
      if (idx === -1) return [...prev, line]
      const next = [...prev]
      next[idx] = { ...next[idx], qty: next[idx].qty + line.qty, note: line.note || next[idx].note }
      return next
    })
  }

  const addToOrder = (name, price) => {
    upsertLine({ key: `${name}|`, name, variantLabel: '', price, qty: 1, note: '', extras: [] })
    showToast(`${name} added to your order — ${formatPrice(price)}`)
  }

  const addFromModal = ({ name, variantLabel, price, qty, note, extras }) => {
    upsertLine({
      key: `${name}|${variantLabel || ''}|${note}`,
      name, variantLabel, price, qty, note, extras: extras || []
    })
    extras?.forEach((x) => upsertLine({ key: `${x.name}|`, name: x.name, variantLabel: '', price: x.price, qty: 1, note: '', extras: [] }))
    showToast(`${name} added to your order`)
  }

  const updateQty = (key, delta) => {
    setCart((prev) => prev
      .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
      .filter((i) => i.qty > 0))
  }

  const removeLine = (key) => setCart((prev) => prev.filter((i) => i.key !== key))

  const checkout = () => {
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
    showToast(`Order placed! Total ${formatPrice(total)}. Thank you!`)
    setCart([])
    setCartOpen(false)
  }

  const toggleFav = (name) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(name)) { next.delete(name); showToast('Removed from favorites') }
      else { next.add(name); showToast(`${name} added to favorites`) }
      return next
    })
  }

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  /* Navbar scroll state + scroll-spy */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      const pos = window.scrollY + window.innerHeight * 0.35
      let current = 'home'
      SECTIONS.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= pos) current = id
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  /* Close mobile menu on resize */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 960) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  /* AOS */
  useEffect(() => {
    if (window.AOS) {
      window.AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60,
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      })
    }
  }, [])

  useEffect(() => {
    if (window.AOS?.refresh) window.AOS.refresh()
  }, [category])

  /* Close story modal on route hash nav */
  useEffect(() => {
    const close = () => setStoryOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  return (
    <>
      <Navbar scrolled={scrolled}
               activeSection={activeSection}
               menuOpen={menuOpen}
               cartCount={cartCount}
               onToggleMenu={() => setMenuOpen((o) => !o)}
               onCartClick={() => setCartOpen(true)}
               onOrderNow={() => scrollTo('menu')}
               onAdminClick={() => setAdminOpen(true)} />

      <Hero onExploreMenu={() => scrollTo('menu')}
            onWatchStory={() => setStoryOpen(true)} />

      <MenuSection category={category}
                   onSelectCategory={setCategory}
                   onSelectItem={setSelectedItem}
                   items={menuItems}
                   favorites={favorites}
                   onToggleFav={toggleFav} />

      <Chefs />
      <Specials onAddToOrder={addToOrder} />
      <Legacy />
      <Mission />
      <About />
      <Reservation onNotify={showToast} />
      <Reviews />
      <Footer onAdminClick={() => setAdminOpen(true)} />

      <StoryModal open={storyOpen} onClose={() => setStoryOpen(false)} />
      {selectedItem && (
        <ProductModal key={selectedItem.name}
                       item={selectedItem}
                       items={menuItems}
                       onClose={() => setSelectedItem(null)}
                       onSelectItem={setSelectedItem}
                       onAdd={addFromModal} />
      )}
      <CartDrawer open={cartOpen}
                  items={cart}
                  onClose={() => setCartOpen(false)}
                  onQty={updateQty}
                  onRemove={removeLine}
                  onCheckout={checkout} />
      <AdminPanel open={adminOpen}
                  onClose={() => setAdminOpen(false)}
                  authed={isAdmin}
                  onLogin={() => setIsAdmin(true)}
                  onLogout={() => { setIsAdmin(false); setAdminOpen(false) }}
                  items={menuItems}
                  onChangeItem={changeItem}
                  onAddItem={addMenuItem}
                  onDeleteItem={deleteItem} />
      <div className={`toast${toast.show ? ' show' : ''}`}>{toast.text}</div>
    </>
  )
}
