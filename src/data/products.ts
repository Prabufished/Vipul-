import { Product } from '../types';

export const FONTS = [
  { id: 'doutia', name: 'Doutia', family: '"Alex Brush", cursive', weight: 'normal', scale: 1.2 },
  { id: 'hustle', name: 'Hustle', family: '"Caveat", cursive', weight: 'bold', scale: 1.1 },
  { id: 'berlin', name: 'Berlin', family: '"Comfortaa", sans-serif', weight: 'bold', scale: 1.0 },
  { id: 'neon-type', name: 'Neon Type', family: '"Fira Code", monospace', weight: 'normal', scale: 0.95 },
  { id: 'signature', name: 'Signature', family: '"Herr Von Muellerhoff", cursive', weight: 'normal', scale: 1.35 },
  { id: 'retro', name: 'Retro 80s', family: '"Major Mono Display", monospace', weight: 'bold', scale: 0.9 },
  { id: 'cyberpunk', name: 'Cyberpunk', family: '"Orbitron", sans-serif', weight: 'bold', scale: 0.85 },
  { id: 'allegro', name: 'Allegro', family: '"Playfair Display", serif', weight: 'italic', scale: 1.0 },
  { id: 'classic', name: 'Classic San', family: '"Space Grotesk", sans-serif', weight: 'bold', scale: 1.0 },
];

export const COLORS = [
  { name: 'Cotton Pink', hex: '#ff3388', glow: '#ff0066', textClass: 'text-pink-500' },
  { name: 'Ember Red', hex: '#ff3333', glow: '#ff0000', textClass: 'text-red-500' },
  { name: 'Electric Ocean', hex: '#3366ff', glow: '#0033ff', textClass: 'text-blue-500' },
  { name: 'Glacier Blue', hex: '#33ccff', glow: '#00aaff', textClass: 'text-cyan-400' },
  { name: 'Aurora Green', hex: '#33ff55', glow: '#00ff22', textClass: 'text-green-500' },
  { name: 'Sun Core Yellow', hex: '#ffdd22', glow: '#ffcc00', textClass: 'text-yellow-400' },
  { name: 'Cosmic Purple', hex: '#bb33ff', glow: '#aa00ff', textClass: 'text-purple-500' },
  { name: 'Sunset Orange', hex: '#ff7722', glow: '#ff5500', textClass: 'text-orange-500' },
  { name: 'Warm Whisper', hex: '#ffe9d0', glow: '#ffd2a0', textClass: 'text-amber-100' },
  { name: 'Arctic Cool', hex: '#f0f5ff', glow: '#dbebff', textClass: 'text-slate-100' },
];

export const SIZES = [
  { code: 'S', label: 'Petite 20" (50cm)', basePrice: 189, width: '50cm', height: 'approx. 25cm' },
  { code: 'M', label: 'Medium 30" (75cm)', basePrice: 289, width: '75cm', height: 'approx. 38cm' },
  { code: 'L', label: 'Statement 40" (100cm)', basePrice: 399, width: '100cm', height: 'approx. 50cm' },
  { code: 'XL', label: 'Grand 50" (125cm)', basePrice: 529, width: '125cm', height: 'approx. 63cm' },
  { code: 'XXL', label: 'Gigantic 65" (165cm)', basePrice: 749, width: '165cm', height: 'approx. 80cm' },
];

export const BACKBOARD_TYPES = [
  { id: 'cut-shape', label: 'Acrylic Cut-To-Shape', desc: 'Contoured around the letters for a sleek invisible profile.', price: 0 },
  { id: 'whole-board', label: 'Full Acrylic Board', desc: 'Sits inside a rectangular acrylic plate for easy framing and mounting.', price: 35 },
  { id: 'acrylic-stand', label: 'Acrylic Counter Stand', desc: 'Includes an organic supportive stand for placing on tables, desks or bars.', price: 49 },
  { id: 'acrylic-box', label: 'Enclosed Showcase Acrylic Box', desc: 'Completely enclosed in a high-grade museum quality acrylic box.', price: 99 },
];

export const BACKBOARD_COLORS = [
  { id: 'clear', label: 'Ultra-Clear Transparency' },
  { id: 'black', label: 'Glossy Piano Black' },
  { id: 'silver-mirror', label: 'Mirrored Silver Chrome' },
  { id: 'gold-mirror', label: 'Mirrored Royal Gold' },
];

export const MOUNTINGS = [
  { id: 'wall-mount', label: 'Secure Wall Spacer Kit', desc: 'Elevates visual signature by holding custom sign 0.5" off your wall.', price: 0 },
  { id: 'chain', label: 'Chic Heavy-Duty Hanging Chain', desc: 'Silver chain loop for hanging from racks, ceilings, or doors.', price: 10 },
  { id: 'no-mount', label: 'None (Bar/Desk Placement)', desc: 'For signs placed flat against shelves or countertops.', price: 0 },
];

export const PRESET_PRODUCTS: Product[] = [
  // NEON SIGN GIFTS
  {
    id: 'palm-tree-best-seller',
    name: 'Palm Tree Neon Sign - Multicolor',
    category: 'neon-sign',
    basePrice: 324,
    salePrice: 249,
    rating: 4.8,
    reviewCount: 148,
    image: 'https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&q=80&w=600',
    description: 'Bring tropical beach lounge vibes directly into your bedroom or patio. This duotone neon sign features a warm golden stem with a glowing neon emerald palm canopy.',
    details: ['Duotone LED glowing cores', 'Includes 12V power adaptor and adapter', 'Pre-drilled acrylic backing backing board', 'Energy-efficient low heat output'],
    tags: ['Neon Sign Gifts', 'Best Seller', 'Tropical', 'Bedroom']
  },
  {
    id: 'slay-queen-best-seller',
    name: 'Slay Queen Neon Sign',
    category: 'neon-sign',
    basePrice: 215,
    salePrice: 166,
    rating: 4.8,
    reviewCount: 92,
    image: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80&w=600',
    description: 'A bold, glamorous statement display layout styled in glowing pink script cursive. Perfect for vanity setups, bedrooms, and beauty studios.',
    details: ['Authentic cursive typography styling', 'UV-resistant acrylic backing', 'Comes with a 12V wireless dimmer remote', 'Lifespan rated for 50,000+ continuous hours'],
    tags: ['Neon Sign Gifts', 'Bestseller', 'Quote']
  },
  {
    id: 'ind-jersey-best-seller',
    name: 'Personalized IND Jersey Basketball Neon Artwork',
    category: 'neon-sign',
    basePrice: 451,
    salePrice: 339,
    rating: 4.8,
    reviewCount: 115,
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600',
    description: 'Glow your name and lucky number! Premium replica basketball jersey LED outline. A masterpiece for stream rooms, game dungeons, and kids lockers.',
    details: ['Double neon outline design', 'Custom logo options included', 'MeanWell 12V micro adapter pack'],
    tags: ['Neon Sign Gifts', 'Gaming', 'Sports']
  },
  {
    id: 'lets-party-golf',
    name: "Let's Party Golf Neon Sign",
    category: 'neon-sign',
    basePrice: 355,
    salePrice: 273,
    rating: 4.8,
    reviewCount: 78,
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=600',
    description: 'Perfect golf lounge glow featuring a detailed putting tee and glowing green typography. Elegant for clubhouse recreation rooms or modern bars.',
    details: ['High-density LED tubes', 'Includes hanging chain & wall studs', 'Shatterproof silicone protection layer'],
    tags: ['Neon Sign Gifts', 'Golf', 'Bar Collection']
  },
  {
    id: 'be-a-badass',
    name: 'Be a Badass with a Good Ass Neon Sign',
    category: 'neon-sign',
    basePrice: 258,
    salePrice: 199,
    rating: 4.8,
    reviewCount: 124,
    image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=600',
    description: 'Fearless humor in a glowing neon quote. Emits high-contrast red energy. Perfect addition to home gym setups, dressing areas, and loft walls.',
    details: ['Heavy-duty wall spacer screws included', '10-foot long cord for easy standard wall plugin', 'Solid acrylic framing block'],
    tags: ['Neon Sign Gifts', 'Quote', 'Humor']
  },

  // COWBOY NEON SIGNS
  {
    id: 'howdy-sign',
    name: 'Howdy Neon Sign',
    category: 'neon-sign',
    basePrice: 267,
    salePrice: 206,
    rating: 4.8,
    reviewCount: 88,
    image: 'https://images.unsplash.com/photo-1520690214124-2405c5217036?auto=format&fit=crop&q=80&w=600',
    description: 'The iconic saloon greeting in double-lined electric blue. Brimming with high-octane classic country charm for entryways and cabin lounges.',
    details: ['Retro western double-line font styling', 'Japanese organic silicon tubing', 'Flame retardant materials'],
    tags: ['Cowboy Neon Sign', 'Western', 'Country']
  },
  {
    id: 'guitar-playing-cowboy',
    name: 'Guitar-Playing Cowboy Neon Sign',
    category: 'neon-sign',
    basePrice: 287,
    salePrice: 220,
    rating: 4.8,
    reviewCount: 65,
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=600',
    description: 'Intricate duotone neon artwork capture of a silhouette guitarist wearing a classic Stetson. Dynamic blue and honey gold illumination.',
    details: ['Dual transformer line architecture', 'Zero ambient buzz transformer', 'Highly transparent acrylic bounding'],
    tags: ['Cowboy Neon Sign', 'Western', 'Music']
  },
  {
    id: 'cowboy-silhouette',
    name: 'Cowboy Outline Silhouette Neon Sign',
    category: 'neon-sign',
    basePrice: 294,
    salePrice: 226,
    rating: 4.8,
    reviewCount: 94,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&q=80&w=600',
    description: 'Elegant minimalist portrait of a rugged cowboy, glowing with precision red border aesthetics on an invisible acrylic backing.',
    details: ['Sculpted cut-to-shape frame profiles', 'Dimmer remote with 5 brightness tiers', '50,000 hour rated glow life'],
    tags: ['Cowboy Neon Sign', 'Western', 'Minimalist']
  },
  {
    id: 'gunslinger-cowgirl',
    name: 'Gunslinger Cowgirl Neon Sign',
    category: 'neon-sign',
    basePrice: 325,
    salePrice: 250,
    rating: 4.8,
    reviewCount: 104,
    image: 'https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&q=80&w=600',
    description: 'Power and style in a multi-hue silhouette design. Bright yellow lasso outline with an immersive pink cowgirl profile.',
    details: ['Intricate custom neon hand soldering', 'Child-safe shockproof low voltage power', 'Includes 3-year guarantee list terms'],
    tags: ['Cowboy Neon Sign', 'Western', 'Pop Art']
  },
  {
    id: 'cowboy-guitar-hat',
    name: 'Cowboy Guitar & Hat Neon Sign',
    category: 'neon-sign',
    basePrice: 272,
    salePrice: 210,
    rating: 4.8,
    reviewCount: 111,
    image: 'https://images.unsplash.com/photo-1504509546545-e000b4a62425?auto=format&fit=crop&q=80&w=600',
    description: 'Country campfire vibes combined! Shows a classic acoustical guitar crowned with a glowing orange Stetson cowboy hat.',
    details: ['Bright duotone sunset styling', 'Rustproof chains set included', 'Heavy-duty MeanWell power units'],
    tags: ['Cowboy Neon Sign', 'Western', 'Music']
  },

  // GEN Z NEON SIGNS
  {
    id: 'apex-neon',
    name: 'ApeX Neon Artwork',
    category: 'neon-sign',
    basePrice: 349,
    salePrice: 269,
    rating: 4.8,
    reviewCount: 154,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    description: 'Fierce gorilla portrait styling featuring glowing crossed-out X eyes. High-contrast monochromatic gaming room aura.',
    details: ['Perfect background stream light', 'RGB Flow dynamic controller', 'Scratch proof clear backboard'],
    tags: ['Gen Z Neon Signs', 'Gaming', 'Graffiti']
  },
  {
    id: 'afro-baddie',
    name: 'Afro Baddie Neon Artwork',
    category: 'neon-sign',
    basePrice: 351,
    salePrice: 270,
    rating: 4.8,
    reviewCount: 132,
    image: 'https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&q=80&w=600',
    description: 'Stunning outline profile of a woman boasting a detailed glowing Afro hairstyle and fashionable neon glasses tints.',
    details: ['Super fluid LED mapping curves', 'Warm cozy wall space profile', 'Includes dimmer controller'],
    tags: ['Gen Z Neon Signs', 'Artistic', 'Fashion']
  },
  {
    id: 'after-party-emoji',
    name: 'After-Party Emoji Neon Sign',
    category: 'neon-sign',
    basePrice: 292,
    salePrice: 225,
    rating: 4.8,
    reviewCount: 87,
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&q=80&w=600',
    description: 'A humorously melting smiley face emoji. Styled with red and yellow duotone elements to match after-hours chill setups.',
    details: ['High contrast color pigments', 'Silent running solid-state glow', 'Indoor protection classification'],
    tags: ['Gen Z Neon Signs', 'Emoji', 'Party']
  },
  {
    id: 'bucket-hat-pop',
    name: 'Bucket Hat Pop Neon Artwork',
    category: 'neon-sign',
    basePrice: 349,
    salePrice: 269,
    rating: 4.8,
    reviewCount: 99,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=600',
    description: 'Urban bucket-hat clad figure portrait with vivid green borders and custom statement sunglasses glow.',
    details: ['Premium high intensity glowing elements', 'Pre-installed mounting hangers', '12V safe low temperature output'],
    tags: ['Gen Z Neon Signs', 'Urban', 'Streetwear']
  },
  {
    id: 'chic-diva',
    name: 'Chic Diva Neon Artwork',
    category: 'neon-sign',
    basePrice: 349,
    salePrice: 269,
    rating: 4.8,
    reviewCount: 106,
    image: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80&w=600',
    description: 'Retro-modern diva showing large luxury glasses borders and bubblegum pink hair highlights. Perfect boutique centerpiece.',
    details: ['LumiGlow premium custom neon strips', 'Toughened museum acrylic board', 'Includes wall screws and plug kit'],
    tags: ['Gen Z Neon Signs', 'Aesthetic', 'Diva']
  },

  // KIDS NEON SIGNS
  {
    id: 'rainbow-cloud-neon',
    name: 'Rainbow with Cloud Neon Sign',
    category: 'neon-sign',
    basePrice: 335,
    salePrice: 258,
    rating: 4.8,
    reviewCount: 142,
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=600',
    description: 'Multi-colored arches ending in soft fluffy cloud structures. Gentle night glow designed specifically for newborn nursery spaces.',
    details: ['Super safe 12V child protection layout', 'Zero risk glass or mercury elements', 'Cold to touch insulation barrier'],
    tags: ['Kids Neon Signs', 'Nursery', 'Rainbow', 'Bedroom']
  },
  {
    id: 'sleeping-monkey',
    name: 'Sleeping Monkey Artwork Neon Sign',
    category: 'neon-sign',
    basePrice: 662,
    salePrice: 509,
    rating: 4.8,
    reviewCount: 41,
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=600',
    description: 'Adorable yellow monkey snoring soundly on a curved banana slice. Gentle, dimmable, warm cuddle colors.',
    details: ['Super dimmable warm night light setting', 'Extra thick transparent safety shield', 'Includes 12V adapter and remote'],
    tags: ['Kids Neon Signs', 'Bedroom', 'Playroom']
  },
  {
    id: 'gorilla-headphones',
    name: 'Gorilla with Headphones Artwork Neon Sign',
    category: 'neon-sign',
    basePrice: 356,
    salePrice: 274,
    rating: 4.8,
    reviewCount: 83,
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600',
    description: 'Enthusiastic dj gorilla design with neon blue head outline and hot pink headphone wraps.',
    details: ['Duotone high luminescence wires', 'Zero sound execution transform unit', 'Complete wall hanging mounting kit'],
    tags: ['Kids Neon Signs', 'Cute', 'Music']
  },
  {
    id: 'queen-crown-sign',
    name: 'Queen Crown Neon Sign',
    category: 'neon-sign',
    basePrice: 333,
    salePrice: 256,
    rating: 4.8,
    reviewCount: 112,
    image: 'https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&q=80&w=600',
    description: "Elegant pink cursive lettering 'Queen' accompanied by a glowing golden crown. Perfect for daughters and sisters.",
    details: ['Glamour crown duotone detailing', 'Shatterproof silicone casing', 'Very lightweight design'],
    tags: ['Kids Neon Signs', 'Nursery', 'Princess']
  },
  {
    id: 'baby-duck-sign',
    name: 'Baby Duck Neon Sign',
    category: 'neon-sign',
    basePrice: 228,
    salePrice: 175,
    rating: 4.8,
    reviewCount: 95,
    image: 'https://images.unsplash.com/photo-1520690214124-2405c5217036?auto=format&fit=crop&q=80&w=600',
    description: 'A beautifully glowing yellow bathing duck shape. Brings playful light, pure laughter, and cozy vibes to children bath-times.',
    details: ['Water resistant protective seal', 'Extra-low voltage safety adapter', 'Vibrant light-dispersion silicone'],
    tags: ['Kids Neon Signs', 'Cute', 'Playroom']
  },

  // PRESERVED STANDARD LIGHTBOXES & KITS
  {
    id: 'cold-beer-lightbox',
    name: 'Retro "Cold Beer Served Here" Lightbox',
    category: 'lightbox',
    basePrice: 159,
    salePrice: 129,
    rating: 4.7,
    reviewCount: 61,
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=600',
    description: 'A museum-quality vintage look double-sided lightbox sign. Perfect addition to modern game rooms, draft cellars, garden pubs, and home kitchens.',
    details: ['Double-sided light emissions', 'Anodized brushed bronze aluminum casing', 'Scratch-resistant printed graphics layer', 'Weatherproofed dual indoor & outdoor ready'],
    tags: ['Bar Colection', 'Vintage', 'Double Sided']
  },
  {
    id: 'custom-logo-glow',
    name: 'Hexagon Gaming Setup Logo',
    category: 'neon-sign',
    basePrice: 299,
    rating: 4.9,
    reviewCount: 204,
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=600',
    description: 'Perfect for stream backgrounds and game rooms. A modern neon accent showing double neon borders and glowing controller symbols.',
    details: ['Dynamic multi-color custom shift mode', 'Heavy duty gaming room styling', 'Easy wall plugs and chain slots included'],
    tags: ['Gaming', 'RGB Flow', 'Modern']
  },
  {
    id: 'open-business-sign',
    name: 'Vertical Ultra-Thin Business "OPEN"',
    category: 'lightbox',
    basePrice: 119,
    salePrice: 95,
    rating: 4.8,
    reviewCount: 117,
    image: 'https://images.unsplash.com/photo-1572945281861-68b2ffd39e6a?auto=format&fit=crop&q=80&w=600',
    description: 'Grab customers attention from streets away. This high-density LED lightboard glows with absolute contrast in direct sunlight.',
    details: ['Advanced daylight-beating brightness LEDs', 'Solid acrylic framing block', 'Only 1.5 inches deep profile', '10-foot long cord for easy standard wall plugin'],
    tags: ['Business Essentials', 'Retail', 'Waterproof']
  },
  {
    id: 'acrylic-letter-kit',
    name: 'Brushed Gold Front-Lit Numbers Set',
    category: 'channel-letters',
    basePrice: 189,
    rating: 4.6,
    reviewCount: 38,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    description: 'Complete DIY address letters including custom backlighting studs. Crafted in authentic industrial CNC-cut brushed bronze acrylic.',
    details: ['Polished luxury finish on letter surface', 'IP67 dust and heavy water-resistance rating', 'Screw spacing template provided', 'Integrated premium warm-glow LEDs'],
    tags: ['Address Sign', 'Architecture', 'Premium Metal']
  }
];

export const MOCK_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Lorraine K.',
    rating: 5,
    text: 'Oh my goodness, the sign arrived so fast and was packaged incredibly well! The glow is absolutely gorgeous, and the cut-to-shape clear backing is completely invisible on my warm white wall. Customer service team actually messaged me on Whatsapp to confirm the layout! Outstanding experience.',
    date: '2026-05-18',
    verified: true,
  },
  {
    id: 'rev-2',
    author: 'Maximilian V.',
    rating: 5,
    text: 'Ordered a customized "Stay Wild" text sign for my home coffee bar. The colors are incredibly vibrant, and the remote control dimmer is a genius feature – helps dial down the brightness for late evening moody lighting. Solid 5/5, will definitely order more for my store next month.',
    date: '2026-05-12',
    verified: true,
  },
  {
    id: 'rev-3',
    author: 'Sarah M.',
    rating: 4,
    text: 'Really beautiful work. The custom letter builder was super helpful to pick fonts and understand sizes. The only tiny hitch was delivery took one extra day due to local customs, but the product quality more than compensated. Very neat soldering points inside the acrylic.',
    date: '2026-05-04',
    verified: true,
  },
  {
    id: 'rev-4',
    author: 'Monica S.',
    rating: 5,
    text: 'I ordered a double-sided lightbox sign for my retail bakery. It stands out perfectly under store lighting, and several customers have already complimented the neat golden text engraving! Absolute game changer for storefront visibility.',
    date: '2026-04-28',
    verified: true,
  }
];
