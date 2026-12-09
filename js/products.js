/**
 * DMZ — Centralized Product & Editorial Data Store
 * All product cards, category pages, search results, quick view,
 * product details, cart, and checkout read from this single source.
 */

window.DMZ_DATA = (() => {
  function getBasePath() {
    return (document.body && document.body.dataset && document.body.dataset.base) || '.';
  }

  function assetUrl(relPath) {
    if (!relPath) return '';
    if (relPath.startsWith('http://') || relPath.startsWith('https://') || relPath.startsWith('data:')) {
      return relPath;
    }
    const base = getBasePath();
    return `${base}/${relPath.replace(/^\//, '')}`;
  }

  function pageUrl(relPage) {
    const base = getBasePath();
    if (base === '.') {
      return relPage;
    }
    // We are inside /pages/
    if (relPage === 'index.html') return '../index.html';
    if (relPage.startsWith('pages/')) return relPage.replace(/^pages\//, '');
    return `../${relPage}`;
  }

  const FALLBACK_SVG =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="720" viewBox="0 0 600 720">
        <rect width="600" height="720" fill="#F5F3F0"/>
        <text x="50%" y="50%" text-anchor="middle" fill="#8C857E" font-family="Georgia,serif" font-size="28" letter-spacing="8">DMZ</text>
      </svg>`
    );

  const CATEGORIES = [
    { id: 'outerwear', name: 'Outerwear', image: 'assets/products/prod-trench-coat.jpg' },
    { id: 'knitwear', name: 'Knitwear', image: 'assets/products/prod-orange-sweater.jpg' },
    { id: 'tops', name: 'Tops', image: 'assets/products/cat-tops.jpg' },
    { id: 'bottoms', name: 'Bottoms', image: 'assets/products/cat-bottoms.jpg' },
    { id: 'dresses', name: 'Dresses', image: 'assets/products/cat-dresses.jpg' },
    { id: 'bags', name: 'Bags', image: 'assets/products/prod-handbag.jpg' },
    { id: 'footwear', name: 'Footwear', image: 'assets/products/prod-ankle-boots.jpg' },
    { id: 'accessories', name: 'Accessories', image: 'assets/products/prod-wool-beret.jpg' }
  ];

  const PRODUCTS = [
    // --- SECTION 6: OUR AUTUMN FAVOURITES ---
    {
      id: 'rib-knit-sweater',
      name: 'Rib Knit Sweater',
      category: 'knitwear',
      price: 45.00,
      salePrice: null,
      section: 'favourites',
      badges: ['BESTSELLER'],
      rating: 4.9,
      reviewsCount: 142,
      stock: 18,
      popularity: 99,
      isNew: false,
      description: 'Chunky Italian-spun merino blend sweater in rich autumn burnt orange. Relaxed drop-shoulder silhouette with wide ribbed cuffs and collar for effortless seasonal layering.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Burnt Orange', hex: '#D94E22', image: 'assets/products/prod-orange-sweater.jpg' },
        { name: 'Ivory Cream', hex: '#EDE7DE', image: 'assets/products/fresh-knit-jumper.jpg' },
        { name: 'Onyx Black', hex: '#1C1D20', image: 'assets/products/cat-tops.jpg' }
      ],
      images: [
        'assets/products/prod-orange-sweater.jpg',
        'assets/products/fresh-knit-jumper.jpg',
        'assets/images/banner-knitwear.jpg'
      ],
      reviews: [
        { author: 'Elena V.', rating: 5, date: 'Oct 2026', text: 'The knit is substantial, incredibly soft, and the burnt orange shade is glowing in autumn light.' },
        { author: 'Maya K.', rating: 5, date: 'Oct 2026', text: 'Pairs effortlessly with tailored trousers and trench coats. True to size.' }
      ]
    },
    {
      id: 'classic-trench-coat',
      name: 'Classic Trench Coat',
      category: 'outerwear',
      price: 159.00,
      salePrice: null,
      section: 'favourites',
      badges: ['BESTSELLER'],
      rating: 4.9,
      reviewsCount: 98,
      stock: 11,
      popularity: 96,
      isNew: false,
      description: 'Double-breasted cropped trench coat crafted from water-repellent organic cotton gabardine in warm camel beige. Finished with horn-effect buttons and a structured storm flap.',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Warm Camel', hex: '#C6A684', image: 'assets/products/prod-trench-coat.jpg' },
        { name: 'Terracotta', hex: '#B44B27', image: 'assets/products/fresh-wool-coat.jpg' },
        { name: 'Oatmeal', hex: '#DFD6CA', image: 'assets/images/banner-outerwear.jpg' }
      ],
      images: [
        'assets/products/prod-trench-coat.jpg',
        'assets/images/banner-outerwear.jpg',
        'assets/products/fresh-wool-coat.jpg'
      ],
      reviews: [
        { author: 'Claire D.', rating: 5, date: 'Nov 2026', text: 'Impeccable tailoring. Looks double the price and layers cleanly over chunky knits.' }
      ]
    },
    {
      id: 'wool-beret',
      name: 'Wool Beret',
      category: 'accessories',
      price: 29.00,
      salePrice: null,
      section: 'favourites',
      badges: ['NEW'],
      rating: 4.8,
      reviewsCount: 64,
      stock: 26,
      popularity: 91,
      isNew: true,
      description: 'Softly felted 100% pure Australian wool French beret. Holds a sculptural drape while keeping warmth through crisp autumn mornings.',
      sizes: ['One Size'],
      colors: [
        { name: 'Autumn Orange', hex: '#D94E22', image: 'assets/products/prod-wool-beret.jpg' },
        { name: 'Noir Black', hex: '#18181A', image: 'assets/products/cat-accessories.jpg' },
        { name: 'Warm Sand', hex: '#C8AE98', image: 'assets/products/prod-cashmere-scarf.jpg' }
      ],
      images: [
        'assets/products/prod-wool-beret.jpg',
        'assets/images/look-main.jpg',
        'assets/products/cat-accessories.jpg'
      ],
      reviews: [
        { author: 'Sophie L.', rating: 5, date: 'Oct 2026', text: 'Adds an instant Parisian editorial finish to every autumn coat.' }
      ]
    },
    {
      id: 'leather-gloves',
      name: 'Leather Gloves',
      category: 'accessories',
      price: 34.00,
      salePrice: 24.00,
      section: 'favourites',
      badges: ['SALE'],
      rating: 4.7,
      reviewsCount: 53,
      stock: 15,
      popularity: 85,
      isNew: false,
      description: 'Supple lambskin leather dress gloves lined in brushed cashmere-blend jersey. Features subtle tonal stitching and a polished gold wrist snap.',
      sizes: ['S', 'M', 'L'],
      colors: [
        { name: 'Onyx Black', hex: '#19191B', image: 'assets/products/prod-leather-gloves.jpg' },
        { name: 'Burnt Rust', hex: '#B84623', image: 'assets/products/prod-cashmere-scarf.jpg' },
        { name: 'Warm Camel', hex: '#B58D67', image: 'assets/products/prod-handbag.jpg' }
      ],
      images: [
        'assets/products/prod-leather-gloves.jpg',
        'assets/products/cat-accessories.jpg'
      ],
      reviews: [
        { author: 'Hannah R.', rating: 5, date: 'Nov 2026', text: 'Buttery soft leather and warm lining without feeling bulky.' }
      ]
    },
    {
      id: 'structured-handbag',
      name: 'Structured Handbag',
      category: 'bags',
      price: 69.00,
      salePrice: null,
      section: 'favourites',
      badges: ['BESTSELLER'],
      rating: 4.9,
      reviewsCount: 118,
      stock: 9,
      popularity: 95,
      isNew: false,
      description: 'Architectural top-handle bag crafted from smooth full-grain vegan leather with brushed brass turn-lock hardware and a detachable crossbody strap.',
      sizes: ['One Size'],
      colors: [
        { name: 'Midnight Black', hex: '#151515', image: 'assets/products/prod-handbag.jpg' },
        { name: 'Espresso', hex: '#4B3227', image: 'assets/products/prod-ankle-boots.jpg' },
        { name: 'Sandstone', hex: '#C8AE98', image: 'assets/products/prod-trench-coat.jpg' }
      ],
      images: [
        'assets/products/prod-handbag.jpg',
        'assets/images/social-3.jpg'
      ],
      reviews: [
        { author: 'Nadia M.', rating: 5, date: 'Oct 2026', text: 'Holds its clean shape beautifully and fits my phone, wallet, sunglasses, and lipstick.' }
      ]
    },
    {
      id: 'ankle-boots',
      name: 'Ankle Boots',
      category: 'footwear',
      price: 119.00,
      salePrice: 89.00,
      section: 'favourites',
      badges: ['SALE'],
      rating: 4.8,
      reviewsCount: 87,
      stock: 14,
      popularity: 93,
      isNew: false,
      description: 'Sleek square-toe ankle boots set on a walkable 70mm architectural block heel. Crafted in glossy calfskin finish with memory-foam cushioned insoles.',
      sizes: ['36', '37', '38', '39', '40', '41'],
      colors: [
        { name: 'Gloss Black', hex: '#141414', image: 'assets/products/prod-ankle-boots.jpg' },
        { name: 'Espresso', hex: '#4C3328', image: 'assets/products/prod-handbag.jpg' },
        { name: 'Warm Ivory', hex: '#E8DFD5', image: 'assets/products/fresh-cardigan.jpg' }
      ],
      images: [
        'assets/products/prod-ankle-boots.jpg',
        'assets/images/social-4.jpg'
      ],
      reviews: [
        { author: 'Victoria T.', rating: 5, date: 'Nov 2026', text: 'Comfortable straight out of the box and elevates every pair of wide-leg trousers.' }
      ]
    },

    // --- SECTION 7: FRESH PIECES FOR BRIGHTER DAYS ---
    {
      id: 'oversized-red-blazer',
      name: 'Oversized Red Blazer',
      category: 'outerwear',
      price: 129.00,
      salePrice: null,
      section: 'fresh',
      badges: ['NEW'],
      rating: 4.9,
      reviewsCount: 41,
      stock: 12,
      popularity: 92,
      isNew: true,
      description: 'Relaxed single-breasted tailored blazer in deep autumn crimson-rust. Features padded shoulders, satin twill lining, and sharp notch lapels.',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Crimson Rust', hex: '#A93622', image: 'assets/products/fresh-red-blazer.jpg' },
        { name: 'Noir Black', hex: '#1A1B1E', image: 'assets/products/cat-bottoms.jpg' }
      ],
      images: [
        'assets/products/fresh-red-blazer.jpg',
        'assets/products/fresh-wool-coat.jpg'
      ],
      reviews: [
        { author: 'Amelia G.', rating: 5, date: 'Nov 2026', text: 'Statement tailoring without feeling stiff. The red-rust color is stunning.' }
      ]
    },
    {
      id: 'soft-knit-jumper',
      name: 'Soft Knit Jumper',
      category: 'knitwear',
      price: 58.00,
      salePrice: null,
      section: 'fresh',
      badges: ['NEW'],
      rating: 4.8,
      reviewsCount: 59,
      stock: 22,
      popularity: 90,
      isNew: true,
      description: 'Cozy ribbed turtleneck jumper spun from brushed alpaca and cotton yarn in luminous ivory cream. Designed for warm, breathable drape.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Ivory Cream', hex: '#ECE6DC', image: 'assets/products/fresh-knit-jumper.jpg' },
        { name: 'Burnt Orange', hex: '#D94E22', image: 'assets/products/prod-orange-sweater.jpg' }
      ],
      images: [
        'assets/products/fresh-knit-jumper.jpg',
        'assets/products/cat-tops.jpg'
      ],
      reviews: [
        { author: 'Isabel C.', rating: 5, date: 'Oct 2026', text: 'Zero itchiness and the neckline sits gracefully without slouching.' }
      ]
    },
    {
      id: 'wool-blend-coat',
      name: 'Wool Blend Coat',
      category: 'outerwear',
      price: 189.00,
      salePrice: null,
      section: 'fresh',
      badges: ['NEW'],
      rating: 5.0,
      reviewsCount: 37,
      stock: 7,
      popularity: 94,
      isNew: true,
      description: 'Longline double-faced wool-blend overcoat in rich burnt terracotta. Tailored with deep welt pockets and a self-tie waist belt.',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Terracotta', hex: '#B84722', image: 'assets/products/fresh-wool-coat.jpg' },
        { name: 'Camel Beige', hex: '#C6A684', image: 'assets/products/prod-trench-coat.jpg' },
        { name: 'Oatmeal', hex: '#E3DAD0', image: 'assets/images/banner-outerwear.jpg' }
      ],
      images: [
        'assets/products/fresh-wool-coat.jpg',
        'assets/products/prod-trench-coat.jpg'
      ],
      reviews: [
        { author: 'Lauren P.', rating: 5, date: 'Nov 2026', text: 'My favorite coat this season. Warm, lightweight, and effortlessly dramatic.' }
      ]
    },
    {
      id: 'wide-leg-trousers',
      name: 'Wide Leg Trousers',
      category: 'bottoms',
      price: 79.00,
      salePrice: null,
      section: 'fresh',
      badges: ['NEW'],
      rating: 4.8,
      reviewsCount: 47,
      stock: 19,
      popularity: 88,
      isNew: true,
      description: 'High-waisted pleated wide-leg trousers cut from fluid tailored twill. Elongates the leg line with crisp front creases and side pockets.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Burnt Sienna', hex: '#C44E28', image: 'assets/products/fresh-wide-trousers.jpg' },
        { name: 'Noir Black', hex: '#171719', image: 'assets/products/cat-bottoms.jpg' },
        { name: 'Warm Sand', hex: '#C8AE98', image: 'assets/products/prod-trench-coat.jpg' }
      ],
      images: [
        'assets/products/fresh-wide-trousers.jpg',
        'assets/products/cat-bottoms.jpg'
      ],
      reviews: [
        { author: 'Zoe N.', rating: 5, date: 'Oct 2026', text: 'The drape and waist fit are perfection. Zero gaping at the back.' }
      ]
    },
    {
      id: 'printed-midi-dress',
      name: 'Printed Midi Dress',
      category: 'dresses',
      price: 95.00,
      salePrice: null,
      section: 'fresh',
      badges: ['NEW'],
      rating: 4.9,
      reviewsCount: 62,
      stock: 13,
      popularity: 89,
      isNew: true,
      description: 'Romantic autumn botanical printed midi dress with blouson sleeves, cinched smocked waist, and flowing A-line skirt in rust and espresso tones.',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Rust Botanical', hex: '#8F3E28', image: 'assets/products/fresh-midi-dress.jpg' },
        { name: 'Deep Burgundy', hex: '#63262B', image: 'assets/products/cat-dresses.jpg' }
      ],
      images: [
        'assets/products/fresh-midi-dress.jpg',
        'assets/products/cat-dresses.jpg'
      ],
      reviews: [
        { author: 'Camille B.', rating: 5, date: 'Nov 2026', text: 'Wore this with the DMZ black ankle boots and got endless compliments.' }
      ]
    },
    {
      id: 'soft-knit-cardigan',
      name: 'Soft Knit Cardigan',
      category: 'tops',
      price: 68.00,
      salePrice: null,
      section: 'fresh',
      badges: ['NEW'],
      rating: 4.8,
      reviewsCount: 74,
      stock: 16,
      popularity: 87,
      isNew: true,
      description: 'Relaxed open-front knit cardigan in feather-soft cream wool blend. Ideal for transitional layering over crisp shirts or silk camisoles.',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Warm Cream', hex: '#EAE2D6', image: 'assets/products/fresh-cardigan.jpg' },
        { name: 'Ivory Collar', hex: '#F3EFEA', image: 'assets/products/cat-tops.jpg' },
        { name: 'Mocha', hex: '#6F584A', image: 'assets/products/prod-trench-coat.jpg' }
      ],
      images: [
        'assets/products/fresh-cardigan.jpg',
        'assets/products/cat-tops.jpg'
      ],
      reviews: [
        { author: 'Grace H.', rating: 5, date: 'Oct 2026', text: 'Incredibly cozy without overheating indoors.' }
      ]
    },

    // --- ADDITIONAL CURATED CATALOG PIECES ---
    {
      id: 'ribbed-collar-top',
      name: 'Ribbed Collar Cardigan Top',
      category: 'tops',
      price: 54.00,
      salePrice: null,
      section: 'catalog',
      badges: ['BESTSELLER'],
      rating: 4.7,
      reviewsCount: 38,
      stock: 20,
      popularity: 84,
      isNew: false,
      description: 'Fine-ribbed polo collar knit top with mother-of-pearl buttons. Cleanly tailored to tuck seamlessly into high-rise bottoms.',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Ivory', hex: '#EFECE6', image: 'assets/products/cat-tops.jpg' },
        { name: 'Warm Cream', hex: '#E3D7C8', image: 'assets/products/fresh-knit-jumper.jpg' }
      ],
      images: ['assets/products/cat-tops.jpg', 'assets/products/fresh-knit-jumper.jpg'],
      reviews: []
    },
    {
      id: 'pleated-tailored-trousers',
      name: 'Noir Pleated Trousers',
      category: 'bottoms',
      price: 88.00,
      salePrice: null,
      section: 'catalog',
      badges: ['BESTSELLER'],
      rating: 4.9,
      reviewsCount: 81,
      stock: 17,
      popularity: 90,
      isNew: false,
      description: 'Timeless black double-pleat tailored trousers in structured stretch suiting. A foundational capsule piece for day-to-evening dressing.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Onyx Black', hex: '#141416', image: 'assets/products/cat-bottoms.jpg' },
        { name: 'Burnt Sienna', hex: '#C44E28', image: 'assets/products/fresh-wide-trousers.jpg' }
      ],
      images: ['assets/products/cat-bottoms.jpg', 'assets/products/fresh-wide-trousers.jpg'],
      reviews: []
    },
    {
      id: 'autumn-wrap-dress',
      name: 'Autumn Wrap Midi Dress',
      category: 'dresses',
      price: 112.00,
      salePrice: 84.00,
      section: 'catalog',
      badges: ['SALE'],
      rating: 4.8,
      reviewsCount: 44,
      stock: 8,
      popularity: 86,
      isNew: false,
      description: 'Fluid draped wrap dress in warm terracotta and espresso floral jacquard with subtle flutter cuffs and tie waist.',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [
        { name: 'Terracotta Print', hex: '#9E3E29', image: 'assets/products/cat-dresses.jpg' },
        { name: 'Rust Botanical', hex: '#7A3526', image: 'assets/products/fresh-midi-dress.jpg' }
      ],
      images: ['assets/products/cat-dresses.jpg', 'assets/products/fresh-midi-dress.jpg'],
      reviews: []
    },
    {
      id: 'brushed-cashmere-scarf',
      name: 'Brushed Cashmere Scarf',
      category: 'accessories',
      price: 48.00,
      salePrice: null,
      section: 'catalog',
      badges: ['NEW'],
      rating: 4.9,
      reviewsCount: 52,
      stock: 25,
      popularity: 88,
      isNew: true,
      description: 'Generously proportioned autumn scarf woven from 100% brushed cashmere with hand-twisted fringe in warm rust and camel tones.',
      sizes: ['One Size'],
      colors: [
        { name: 'Rust & Camel', hex: '#C25A31', image: 'assets/products/prod-cashmere-scarf.jpg' },
        { name: 'Tortoise Edit', hex: '#5A3A28', image: 'assets/products/cat-accessories.jpg' }
      ],
      images: ['assets/products/prod-cashmere-scarf.jpg', 'assets/products/cat-accessories.jpg'],
      reviews: []
    }
  ];

  const PRODUCT_MEDIA = {
    'rib-knit-sweater': 'assets/products/prod-orange-sweater.jpg',
    'classic-trench-coat': 'assets/products/prod-trench-coat.jpg',
    'wool-beret': 'assets/products/prod-wool-beret.jpg',
    'leather-gloves': 'assets/products/prod-leather-gloves.jpg',
    'structured-handbag': 'assets/products/prod-handbag.jpg',
    'ankle-boots': 'assets/products/prod-ankle-boots.jpg',
    'oversized-red-blazer': 'assets/products/fresh-red-blazer.jpg',
    'soft-knit-jumper': 'assets/products/fresh-knit-jumper.jpg',
    'wool-blend-coat': 'assets/products/fresh-wool-coat.jpg',
    'wide-leg-trousers': 'assets/products/fresh-wide-trousers.jpg',
    'printed-midi-dress': 'assets/products/fresh-midi-dress.jpg',
    'soft-knit-cardigan': 'assets/products/fresh-cardigan.jpg',
    'ribbed-collar-top': 'assets/products/cat-tops.jpg',
    'pleated-tailored-trousers': 'assets/products/cat-bottoms.jpg',
    'autumn-wrap-dress': 'assets/products/cat-dresses.jpg',
    'brushed-cashmere-scarf': 'assets/products/prod-cashmere-scarf.jpg'
  };

  Object.keys(PRODUCT_MEDIA).forEach((id) => {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    const primary = PRODUCT_MEDIA[id];
    const detail = primary.replace('assets/products/', 'assets/products/detail-');
    product.images = [primary, detail];
    product.colors.forEach((color) => {
      color.image = primary;
    });
  });

  const HERO_SLIDES = [
    {
      eyebrow: 'AUTUMN COLLECTION 2026',
      titleLine1: 'A Season',
      titleLine2: 'Styled <span class="text-accent">For You</span>',
      subtitle: 'Soft layers, bold color, and timeless pieces for cooler days.',
      ctaText: 'SHOP NEW SEASON',
      ctaHref: 'pages/shop.html?badge=NEW',
      scriptText: 'Autumn<br>Looks<br>Brighter<br>Here.',
      image: 'assets/images/hero-autumn.jpg',
      alt: 'Model in burnt orange knit sweater and wool beret'
    },
    {
      eyebrow: 'TAILORED OUTERWEAR EDIT',
      titleLine1: 'Modern',
      titleLine2: 'Autumn <span class="text-accent">Layers</span>',
      subtitle: 'Architectural trench coats and double-faced wool silhouettes built to endure.',
      ctaText: 'EXPLORE OUTERWEAR',
      ctaHref: 'pages/shop.html?category=outerwear',
      scriptText: 'Crafted<br>For Crisp<br>Mornings.',
      image: 'assets/images/hero-coat.jpg',
      alt: 'Editorial model wearing camel trench coat on autumn street'
    },
    {
      eyebrow: 'ARTISAN KNITWEAR CAPSULE',
      titleLine1: 'Tactile',
      titleLine2: 'Warmth <span class="text-accent">Refined</span>',
      subtitle: 'Fine merino, brushed cashmere, and luminous ivory knits for quiet luxury.',
      ctaText: 'SHOP KNITWEAR',
      ctaHref: 'pages/shop.html?category=knitwear',
      scriptText: 'Soft<br>Textures,<br>Bold Days.',
      image: 'assets/images/hero-knit.jpg',
      alt: 'Woman wearing warm knit sweater in golden autumn light'
    }
  ];

  const COMPLETE_LOOK = {
    modelImage: 'assets/images/look-main.jpg',
    caption: 'The Autumn Edit — Look 04',
    productIds: [
      'wool-beret',
      'soft-knit-jumper',
      'pleated-tailored-trousers',
      'structured-handbag',
      'ankle-boots'
    ]
  };

  const REVIEWS = [
    {
      quote: '“The Rib Knit Sweater and Classic Trench feel like true atelier pieces. Every seam, button, and fabric weight feels intentional.”',
      author: 'Camille Laurent',
      item: 'Verified Buyer — Classic Trench Coat',
      rating: 5
    },
    {
      quote: '“Finally an autumn collection with warmth and vibrancy without losing restraint. The burnt orange beret instantly lifts my capsule wardrobe.”',
      author: 'Elena Vance',
      item: 'Verified Buyer — Wool Beret & Knitwear',
      rating: 5
    },
    {
      quote: '“Fast delivery, zero plastic packaging, and the Wide Leg Trousers drape like custom tailoring. DMZ has become my first stop every season.”',
      author: 'Sienna Brooks',
      item: 'Verified Buyer — Wide Leg Trousers',
      rating: 5
    }
  ];

  const SOCIAL_GALLERY = [
    { image: 'assets/images/social-1.jpg', handle: '@elena.style', productId: 'classic-trench-coat', caption: 'Morning espresso in the Classic Trench Coat' },
    { image: 'assets/images/social-2.jpg', handle: '@dmz.atelier', productId: 'rib-knit-sweater', caption: 'Chunky burnt orange knit textures' },
    { image: 'assets/images/social-3.jpg', handle: '@claire.paris', productId: 'structured-handbag', caption: 'Architectural leather tote details' },
    { image: 'assets/images/social-4.jpg', handle: '@maya.edit', productId: 'ankle-boots', caption: 'Evening silhouettes & glossy block heels' },
    { image: 'assets/images/social-5.jpg', handle: '@sophie.m', productId: 'wool-beret', caption: 'Golden hour beret & tortoiseshell frames' },
    { image: 'assets/images/social-6.jpg', handle: '@dmz.journal', productId: 'soft-knit-cardigan', caption: 'Cream neutral layers for cooler mornings' }
  ];

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
  }

  function formatPrice(amount) {
    return `$${Number(amount).toFixed(2)}`;
  }

  function effectivePrice(product) {
    return product.salePrice !== null && product.salePrice !== undefined ? product.salePrice : product.price;
  }

  return {
    CATEGORIES,
    PRODUCTS,
    HERO_SLIDES,
    COMPLETE_LOOK,
    REVIEWS,
    SOCIAL_GALLERY,
    FALLBACK_SVG,
    assetUrl,
    pageUrl,
    getProductById,
    formatPrice,
    effectivePrice
  };
})();
