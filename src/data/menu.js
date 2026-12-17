export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'chicken', label: 'Chicken' },
  { id: 'wraps', label: 'Wraps' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'pasta', label: 'Pasta' }
]

export const CATEGORY_LABELS = {
  burgers: 'Burgers',
  pizza: 'Pizza',
  chicken: 'Chicken',
  wraps: 'Wraps',
  desserts: 'Desserts',
  pasta: 'Pasta'
}

export const BADGE_STYLES = {
  'Hot': 'badge-hot',
  'New': 'badge-new',
  'Best Seller': 'badge-best',
  "Chef's Pick": 'badge-chef'
}

export const MENU = [
  { name: 'Classic Smash Burger', cat: 'burgers', price: 850, oldPrice: 1000,
    rating: 4.8, reviews: 1240, badge: 'Best Seller',
    desc: 'Double smashed beef patty, melted cheddar, house sauce and toasted brioche bun.',
    img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80', fb: 'smash burger' },
  { name: 'Margherita Royale', cat: 'pizza', price: 708, oldPrice: 885,
    rating: 4.7, reviews: 980, badge: 'Chef\'s Pick',
    desc: 'San Marzano tomato, fior di latte, fresh basil and wood-fired crust.',
    variants: [
      { label: '7 Inches', price: 708, oldPrice: 885 },
      { label: '9 Inches', price: 1199.20, oldPrice: 1499 },
      { label: '12 Inches', price: 1679.20, oldPrice: 2090 }
    ],
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80', fb: 'margherita pizza' },
  { name: 'Nashville Hot Chicken', cat: 'chicken', price: 950, oldPrice: 1150,
    rating: 4.9, reviews: 1560, badge: 'Hot',
    desc: 'Cayenne-crusted fried chicken, pickles and cooling ranch slaw.',
    img: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80', fb: 'fried chicken' },
  { name: 'Loaded Chicken Wrap', cat: 'wraps', price: 600, oldPrice: 700,
    rating: 4.6, reviews: 720, badge: null,
    desc: 'Grilled chicken, cheese sauce, lettuce and garlic aioli in a toasted wrap.',
    img: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80', fb: 'chicken wrap' },
  { name: 'Chocolate Lava Cake', cat: 'desserts', price: 550, oldPrice: 650,
    rating: 4.8, reviews: 640, badge: 'New',
    desc: 'Warm molten chocolate centre with vanilla bean ice cream.',
    img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80', fb: 'chocolate dessert' },
  { name: 'Creamy Alfredo Pasta', cat: 'pasta', price: 1050, oldPrice: 1250,
    rating: 4.7, reviews: 890, badge: null,
    desc: 'Silky parmesan cream sauce tossed through fresh fettuccine.',
    img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80', fb: 'alfredo pasta' },
  { name: 'Double Cheese Burger', cat: 'burgers', price: 950, oldPrice: 1100,
    rating: 4.6, reviews: 870, badge: null,
    desc: 'Double beef patty, double cheddar, caramelised onions and secret sauce.',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80', fb: 'cheese burger' },
  { name: 'BBQ Chicken Pizza', cat: 'pizza', price: 758, oldPrice: 948,
    rating: 4.8, reviews: 1100, badge: 'Best Seller',
    desc: 'Grilled chicken, smoky BBQ glaze, red onion and mozzarella.',
    variants: [
      { label: '7 Inches', price: 758, oldPrice: 948 },
      { label: '9 Inches', price: 1249.20, oldPrice: 1560 },
      { label: '12 Inches', price: 1749.20, oldPrice: 2180 }
    ],
    img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80', fb: 'bbq chicken pizza' },
  { name: 'Crispy Chicken Sandwich', cat: 'chicken', price: 780, oldPrice: 900,
    rating: 4.5, reviews: 540, badge: null,
    desc: 'Buttermilk-crispy chicken thigh, coleslaw and chipotle mayo.',
    img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80', fb: 'chicken sandwich' },
  { name: 'Spicy Pepperoni Pizza', cat: 'pizza', price: 728, oldPrice: 910,
    rating: 4.7, reviews: 760, badge: 'Hot',
    desc: 'Double pepperoni, chilli honey and mozzarella on a blistered crust.',
    variants: [
      { label: '7 Inches', price: 728, oldPrice: 910 },
      { label: '9 Inches', price: 1219.20, oldPrice: 1520 },
      { label: '12 Inches', price: 1709.20, oldPrice: 2135 }
    ],
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80', fb: 'pepperoni pizza' },
  { name: 'Beef Shawarma Wrap', cat: 'wraps', price: 750, oldPrice: 850,
    rating: 4.6, reviews: 430, badge: 'New',
    desc: 'Slow-roasted beef, garlic sauce, pickles and warm saj bread.',
    img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80', fb: 'shawarma wrap' },
  { name: 'New York Cheesecake', cat: 'desserts', price: 600, oldPrice: 700,
    rating: 4.9, reviews: 510, badge: "Chef's Pick",
    desc: 'Classic baked cheesecake with berry coulis and biscuit base.',
    img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80', fb: 'cheesecake dessert' },
  { name: 'Spaghetti Carbonara', cat: 'pasta', price: 950, oldPrice: 1100,
    rating: 4.7, reviews: 680, badge: null,
    desc: 'Guanciale, egg yolk and pecorino — the Roman classic, done properly.',
    img: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80', fb: 'carbonara pasta' },
  { name: 'Grilled Chicken Bowl', cat: 'chicken', price: 800, oldPrice: 950,
    rating: 4.5, reviews: 390, badge: null,
    desc: 'Chargrilled chicken, quinoa, roasted vegetables and tahini dressing.',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80', fb: 'grilled chicken salad bowl' }
]

export const SPECIALS = [
  { name: 'Truffle Burger', price: 1450, oldPrice: 1700,
    desc: 'Wagyu patty, truffle mayo, aged cheddar and caramelised shallots.',
    img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80', fb: 'gourmet burger' },
  { name: 'Seafood Pizza', price: 1600, oldPrice: 1850,
    desc: 'Jumbo prawns, calamari, cherry tomatoes and lemon-infused cream base.',
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80', fb: 'seafood pizza' },
  { name: 'Molten Chocolate Cake', price: 650, oldPrice: 750,
    desc: 'Warm chocolate sponge with a flowing centre, served with gelato.',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80', fb: 'chocolate cake' }
]

export const CHEFS = [
  { name: 'Alice Mortal', role: 'Head Chef', exp: '12 years experience',
    img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80', fb: 'female chef portrait' },
  { name: 'Michael Corn', role: 'Grill Master', exp: '8 years experience',
    img: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=600&q=80', fb: 'male chef portrait' },
  { name: 'Faz Chowdel', role: 'Pastry Chef', exp: '10 years experience',
    img: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=600&q=80', fb: 'pastry chef portrait' },
  { name: 'William Latnum', role: 'Pizza Artisan', exp: '9 years experience',
    img: 'https://images.unsplash.com/photo-1595273670169-bac2c3adc55e?auto=format&fit=crop&w=600&q=80', fb: 'pizza chef portrait' }
]

export const REVIEWS = [
  { name: 'Alex Parker', initial: 'A', stars: 5,
    text: 'The smash burger here is unreal — juicy patty, perfect sauce ratio, and the bun is always fresh. Best burger in town, hands down.',
    readMore: true },
  { name: 'Sarah Mitchell', initial: 'S', stars: 5,
    text: 'Ordered the BBQ chicken pizza for delivery and it arrived hot in 20 minutes. Crust was crispy, toppings generous. Highly recommend!',
    readMore: true },
  { name: 'James Wilson', initial: 'J', stars: 4,
    text: 'Great atmosphere and friendly staff. The chicken sandwich was delicious, though I wish the fries were a bit crispier.',
    readMore: false },
  { name: 'Emma Johnson', initial: 'E', stars: 5,
    text: 'The chocolate lava cake is pure perfection — warm, gooey, and not too sweet. We come here every Friday for dessert.',
    readMore: false },
  { name: 'Daniel Smith', initial: 'D', stars: 5,
    text: 'Fresh ingredients you can taste. The margherita pizza tastes like it came straight from Naples. Portions are generous too.',
    readMore: true },
  { name: 'Olivia Brown', initial: 'O', stars: 4,
    text: 'Nice spot for a quick lunch. The loaded chicken wrap is filling and tasty. Service was quick even during the lunch rush.',
    readMore: false },
  { name: 'Michael Davis', initial: 'M', stars: 5,
    text: 'The Nashville hot chicken lives up to the hype. Spicy but balanced, and the ranch slaw cuts through it perfectly.',
    readMore: true },
  { name: 'Sophia Williams', initial: 'S', stars: 5,
    text: 'Beautiful restaurant with great vibes. The alfredo pasta was creamy and rich, and the staff remembered our usual order.',
    readMore: false }
]
