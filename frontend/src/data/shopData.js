// Shop Catalog: Designer Wardrobes, Designer Home Appliances, and Custom Home Pieces
// Uses simple, everyday descriptions and verified local studio imagery

export const SHOP_CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'wardrobes', label: 'Designer Wardrobes' },
  { id: 'appliances', label: 'Designer Home Appliances' },
  { id: 'furniture', label: 'Furniture & Lighting' }
];

export const INITIAL_SHOP_PRODUCTS = [
  {
    id: 'shop-1',
    name: 'Fluted Glass & Wood Wardrobe',
    category: 'wardrobes',
    categoryLabel: 'Designer Wardrobe',
    price: 145000,
    priceText: '₹1,45,000',
    tag: 'Best Seller',
    image: '/images/allay_gal3.jpg',
    shortDesc: 'Tall tinted glass doors with warm inside lights and smooth soft-close drawers.',
    fullDesc:
      'Made to fit your bedroom wall perfectly. Features aluminum-framed tinted glass doors, built-in warm LED sensor lights that turn on when you open the door, and solid wood drawers for clothes and accessories.',
    specs: [
      { label: 'Size', value: '8 ft × 7 ft (Custom size available)' },
      { label: 'Material', value: 'Tinted Glass, Teak Wood & Matte Black Frame' },
      { label: 'Lighting', value: 'Built-in automatic warm sensor lights' },
      { label: 'Installation', value: 'Free delivery & fitting included' }
    ],
    featuredOnHome: true
  },
  {
    id: 'shop-2',
    name: 'Built-In Quiet Kitchen Chimney',
    category: 'appliances',
    categoryLabel: 'Designer Home Appliance',
    price: 48500,
    priceText: '₹48,500',
    tag: 'Low Noise',
    image: '/images/montique_gal2.jpg',
    shortDesc: 'Sleek matte-black glass chimney with auto-clean and strong smoke suction.',
    fullDesc:
      'Designed for open kitchens where looks and silence matter. Removes cooking smoke quickly with whisper-quiet motor technology and cleans itself with one touch.',
    specs: [
      { label: 'Width', value: '90 cm (Fits 3 to 5 burner stoves)' },
      { label: 'Suction Power', value: '1500 m³/hr strong suction' },
      { label: 'Noise Level', value: '48 dB ultra-quiet motor' },
      { label: 'Warranty', value: '2 years full + 10 years on motor' }
    ],
    featuredOnHome: true
  },
  {
    id: 'shop-3',
    name: 'Sliding Oak & Mirror Wardrobe',
    category: 'wardrobes',
    categoryLabel: 'Designer Wardrobe',
    price: 125000,
    priceText: '₹1,25,000',
    tag: 'Space Saver',
    image: '/images/service_millwork.jpg',
    shortDesc: 'Smooth sliding oak doors with full-length mirror and smart hanger space.',
    fullDesc:
      'Great for modern bedrooms where space matters. The sliding doors glide smoothly without taking extra floor space, and inside you get adjustable shelves, saree/suit hangers, and a hidden locker drawer.',
    specs: [
      { label: 'Size', value: '7 ft × 7 ft (Made to order)' },
      { label: 'Finish', value: 'Natural Oak Wood & Soft Brass Handle' },
      { label: 'Tracks', value: 'German soft-close sliding track' },
      { label: 'Installation', value: 'Free home measurement & setup' }
    ],
    featuredOnHome: true
  },
  {
    id: 'shop-4',
    name: 'Built-In Oven & Coffee Tower',
    category: 'appliances',
    categoryLabel: 'Designer Home Appliance',
    price: 135000,
    priceText: '₹1,35,000',
    tag: 'Chef Choice',
    image: '/images/azure_gal1.jpg',
    shortDesc: 'Matte black built-in convection oven and espresso unit for modern kitchens.',
    fullDesc:
      'Gives your kitchen a clean, seamless look with zero messy wires. Includes a 72L multi-function baking & grilling oven plus a built-in coffee unit with touch display.',
    specs: [
      { label: 'Finish', value: 'Matte Black Glass & Brushed Steel' },
      { label: 'Oven Size', value: '72 Litres with 12 cooking modes' },
      { label: 'Controls', value: 'Simple touch screen + child lock' },
      { label: 'Warranty', value: '3 years on-site service' }
    ],
    featuredOnHome: true
  },
  {
    id: 'shop-5',
    name: 'Walk-In Dressing Room System',
    category: 'wardrobes',
    categoryLabel: 'Designer Wardrobe',
    price: 210000,
    priceText: '₹2,10,000',
    tag: 'Custom Built',
    image: '/images/montique_gal1.jpg',
    shortDesc: 'Complete open walk-in closet with island drawer unit, mirror, and shoe rack.',
    fullDesc:
      'Turn any dressing area or spare room into an organized boutique closet. Includes pull-out trouser racks, velvet-lined watch & jewelry trays, and dedicated handbag shelves.',
    specs: [
      { label: 'Layout', value: 'L-Shape or U-Shape (Custom fit)' },
      { label: 'Material', value: 'Warm Walnut Finish & Leather Trays' },
      { label: 'Lighting', value: 'Warm 3000K recessed shelf lights' },
      { label: 'Delivery', value: '3 – 4 weeks custom build' }
    ],
    featuredOnHome: false
  },
  {
    id: 'shop-6',
    name: 'Silent Wood-Blade Ceiling Fan',
    category: 'appliances',
    categoryLabel: 'Designer Home Appliance',
    price: 18900,
    priceText: '₹18,900',
    tag: 'Energy Saver',
    image: '/images/allay_cover.jpg',
    shortDesc: 'Quiet BLDC ceiling fan with natural teak-finish blades and warm LED light.',
    fullDesc:
      'Blends naturally with wood ceilings and modern rooms while using 60% less electricity. Comes with a sleek remote to control fan speed and dim the warm center light.',
    specs: [
      { label: 'Sweep Size', value: '52 Inches (1320 mm)' },
      { label: 'Motor', value: 'Quiet BLDC energy-saving motor' },
      { label: 'Light', value: '3-tone dimmable LED (Warm / Natural / Cool)' },
      { label: 'Warranty', value: '5 years motor warranty' }
    ],
    featuredOnHome: false
  },
  {
    id: 'shop-7',
    name: 'Glass-Front Beverage & Wine Cooler',
    category: 'appliances',
    categoryLabel: 'Designer Home Appliance',
    price: 64000,
    priceText: '₹64,000',
    tag: 'New Arrival',
    image: '/images/allay_gal2.jpg',
    shortDesc: 'Under-counter or freestanding cooler with wooden racks and soft amber glow.',
    fullDesc:
      'Built to slide neatly under your dining bar or kitchen counter. Keeps drinks, juices, and bottles chilled quietly with UV-protected double glass.',
    specs: [
      { label: 'Capacity', value: '140 Litres / 46 Bottles' },
      { label: 'Cooling', value: 'Dual temperature zone (5°C – 18°C)' },
      { label: 'Door', value: 'UV-tinted anti-fog double glass' },
      { label: 'Warranty', value: '2 years + 5 years compressor' }
    ],
    featuredOnHome: false
  },
  {
    id: 'shop-8',
    name: 'Stone & Solid Wood Dining Set',
    category: 'furniture',
    categoryLabel: 'Furniture & Lighting',
    price: 95000,
    priceText: '₹95,000',
    tag: 'Handcrafted',
    image: '/images/office_gal1.jpg',
    shortDesc: 'Six-seater dining table with scratch-proof marble top and cushioned chairs.',
    fullDesc:
      'Crafted in our workshop for everyday family dinners and weekend hosting. Stain-resistant honed stone top paired with solid oak legs and comfortable linen chairs.',
    specs: [
      { label: 'Seating', value: '6 Seater (8 Seater also available)' },
      { label: 'Tabletop', value: 'Stain-resistant Italian stone finish' },
      { label: 'Chairs', value: 'Solid wood frame with washable fabric' },
      { label: 'Delivery', value: 'Delivered & assembled in 14 days' }
    ],
    featuredOnHome: false
  }
];

export const INITIAL_HERO_SLIDES = [
  {
    id: 'hero-1',
    eyebrow: 'Introducing',
    title: 'Designer Wardrobes',
    subtitle: 'Built to fit your room. Smooth, silent, made to last.',
    primaryText: 'Explore Shop',
    primaryLink: '/shop',
    secondaryText: 'Book Free Visit',
    secondaryLink: '/contact',
    image: '/images/allay_gal3.jpg',
    alt: 'Custom fluted glass and wood designer wardrobe'
  },
  {
    id: 'hero-2',
    eyebrow: 'Kitchen & Living',
    title: 'Quiet Home Appliances',
    subtitle: 'Built-in chimneys, ovens, and smart fans for calm kitchens.',
    primaryText: 'Shop Appliances',
    primaryLink: '/shop',
    secondaryText: 'Talk to Us',
    secondaryLink: '/contact',
    image: '/images/montique_gal2.jpg',
    alt: 'Modern designer kitchen island and built-in appliances'
  },
  {
    id: 'hero-3',
    eyebrow: 'Featured Home',
    title: 'The House of Allay',
    subtitle: '6,800 sq. ft. modern home in HSR Layout, Bengaluru.',
    primaryText: 'See Project',
    primaryLink: '/portfolio/the-house-of-allay',
    secondaryText: 'All Projects',
    secondaryLink: '/portfolio',
    image: '/images/hero_villa.jpg',
    alt: 'The House of Allay modern living room'
  },
  {
    id: 'hero-4',
    eyebrow: 'Country Home',
    title: 'Farm Bijou',
    subtitle: 'Natural stone and warm wood retreat in Hyderabad.',
    primaryText: 'See Project',
    primaryLink: '/portfolio/farm-bijou',
    secondaryText: 'Book Free Visit',
    secondaryLink: '/contact',
    image: '/images/bijou_cover.jpg',
    alt: 'Farm Bijou contemporary country home'
  }
];
