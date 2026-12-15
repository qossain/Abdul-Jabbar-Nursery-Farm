export type Category = {
  slug: string;
  title: string;
  coverImage: string;
  images: string[];
  description: string;
  basePrice: number;
};

export type Plant = {
  slug: string;
  name: string;
  category: string;
  image: string;
  price?: number;
  maxPrice?: number;
  hideExampleActivity?: boolean;
  estimatedPrice?: boolean;
  originalImage?: string;
  additionalImages?: string[];
  matureReference?: { image: string; credit: string; sourceUrl: string; licenseUrl: string; licenseLabel: string };
  photoVariants?: { image: string; detail: string; price?: number }[];
  detail?: string;
  sizes?: { detail: string; price: number }[];
  example?: boolean;
};

const numberedImages = (prefix: string, count: number, digits = 2) =>
  Array.from({ length: count }, (_, index) => `${prefix}${String(index + 1).padStart(digits, '0')}.webp`);
const namedImages = (prefix: string, ...names: string[]) =>
  names.map((name, index) => `${prefix}${String(index + 1).padStart(2, '0')}-${name}.webp`);
const localImages = (...files: string[]) => files.map((file) => `/plant-images/${file}`);

export const heroPhoto = '/hero-legacy-desktop.webp';
export const heroPhotoMobile = '/hero-rooftop-mobile.webp';

export const categories: Category[] = [
  {
    slug: 'indoor', title: 'Indoor plants', basePrice: 1200,
    images: localImages(...numberedImages('indoor-', 10, 3), ...namedImages('ornamental-', 'bird-of-paradise', 'cordyline', 'dracaena-marginata', 'coleus', 'caladium', 'fern'), 'ornamental-10-red-anthurium.webp'),
    coverImage: '', description: 'Explore indoor plants for rooms, offices and sheltered spaces. Ask our Pattoki nursery about suitable plants and current availability.',
  },
  {
    slug: 'outdoor', title: 'Outdoor plants', basePrice: 1600,
    images: localImages(
      ...namedImages('outdoor-', 'bougainvillea', 'hibiscus-shrub', 'jasmine-shrub', 'gardenia-shrub', 'oleander-shrub', 'ixora-flowering-shrub', 'lantana-plant', 'ficus-benjamina', 'duranta-golden-shrub', 'croton-shrub'),
      ...namedImages('trees-', 'neem-tree', 'amaltas-golden-shower-tree', 'jacaranda-tree', 'gulmohar-flamboyant-tree', 'banyan-sapling', 'moringa-tree', 'ficus-tree', 'jamun-tree', 'peepal-tree', 'bottlebrush-tree'),
    ),
    coverImage: '', description: 'Browse outdoor plants for gardens, courtyards and open spaces, including shrubs and ornamental greenery.',
  },
  {
    slug: 'fruit', title: 'Fruit plants', basePrice: 1800,
    images: localImages(...namedImages('fruit-', 'mango-sapling', 'guava-sapling', 'lemon-tree', 'orange-tree', 'pomegranate-tree', 'fig-tree', 'olive-tree', 'dragon-fruit-cactus', 'blueberry-bush', 'pineapple-plant')),
    coverImage: '', description: 'Explore fruit plants and young trees for home gardens and orchards. Contact the nursery about varieties, sizes and prices.',
  },
  {
    slug: 'bonsai', title: 'Bonsai', basePrice: 4500,
    images: localImages(...namedImages('bonsai-', 'ficus-bonsai', 'juniper-bonsai', 'bougainvillea-bonsai', 'chinese-elm-bonsai', 'jade-bonsai', 'olive-bonsai', 'pomegranate-bonsai', 'ficus-banyan-bonsai', 'azalea-bonsai', 'carmona-bonsai')),
    coverImage: '', description: 'Discover bonsai and shaped miniature trees for terraces, courtyards and indoor spaces. Contact us to confirm availability.',
  },
  {
    slug: 'cactus', title: 'Cactus plants', basePrice: 700,
    images: localImages(...namedImages('succulents-', 'aloe-vera', 'echeveria-rosette-succulent', 'haworthia-succulent', 'jade-plant', 'prickly-pear-cactus', 'golden-barrel-cactus', 'columnar-cactus', 'agave', 'burro-tail-succulent', 'sedum-succulent')),
    coverImage: '', description: 'Browse cactus plants and succulents for bright windows, patios and rock gardens. Ask the nursery about available varieties.',
  },
  {
    slug: 'flowering', title: 'Flowering plants', basePrice: 900,
    images: localImages(...namedImages('flowering-', 'red-rose', 'pink-rose', 'marigold', 'petunia', 'geranium', 'chrysanthemum', 'bougainvillea', 'plumeria', 'hibiscus', 'zinnia'), 'ornamental-07-ornamental-grass.webp', 'ornamental-08-canna-lily.webp', 'ornamental-09-tropical-heliconia.webp'),
    coverImage: '', description: 'Explore flowering plants for pots, garden borders and landscaping. Ask our nursery about seasonal selection and availability.',
  },
  {
    slug: 'palms', title: 'Palms', basePrice: 2200,
    images: localImages(...namedImages('palms-', 'areca-palm', 'date-palm', 'foxtail-palm', 'bottle-palm', 'fan-palm', 'lady-palm', 'sago-palm', 'parlour-palm', 'majesty-palm', 'coconut-palm-sapling')),
    coverImage: '', description: 'Browse palms for entrances, terraces and larger gardens, including the nursery’s Royal, Sylvester and Alexandra palms.',
  },
  {
    slug: 'trees', title: 'Trees', basePrice: 200,
    images: localImages('nursery-terminalia.webp'),
    coverImage: '', description: 'Explore trees for gardens, avenues and landscape projects, including Terminalia, Jamun and Pink Tabebuia.',
  },
  {
    slug: 'topiary', title: 'Topiary art', basePrice: 0,
    images: localImages('topiary-enhanced-swan-pair.webp'),
    coverImage: '', description: 'Discover shaped plants and living sculptures, from Buxus cones and spirals to animal topiary for gardens and landscape projects.',
  },
  {
    slug: 'shrubs', title: 'Shrubs and hedges', basePrice: 0,
    images: localImages('outdoor-09-duranta-golden-shrub.webp'),
    coverImage: '', description: 'Explore shrubs and hedging plants for garden borders, screens and outdoor spaces. Contact the nursery to check availability.',
  },
];

categories.forEach((category) => {
  category.coverImage = category.slug === 'indoor' ? '/plant-images/indoor-white-red-anthurium.webp' : category.images[category.slug === 'outdoor' ? 7 : category.slug === 'cactus' ? 5 : 0];
});

const names: Record<string, string[]> = {
  indoor: [
    'Monstera Deliciosa', 'Monstera Adansonii', 'Philodendron Brasil', 'Heartleaf Philodendron', 'Golden Pothos',
    'Marble Queen Pothos', 'Snake Plant Laurentii', 'ZZ Plant', 'Peace Lily', 'Rubber Plant Burgundy',
    'Fiddle Leaf Fig', 'Areca Palm', 'Parlor Palm', 'Calathea Orbifolia', 'Calathea Medallion',
    'Aglaonema Red', 'Chinese Evergreen Silver Bay', 'Dracaena Marginata', 'Dracaena Fragrans', 'Lucky Bamboo',
    'Boston Fern', 'Bird of Paradise', 'Alocasia Polly', 'Syngonium Pink', 'Spider Plant',
    'Aloe Vera', 'English Ivy', 'Red Anthurium', 'Dieffenbachia', 'Hoya Carnosa',
  ],
  outdoor: [
    'Bougainvillea', 'Ficus Nitida', 'Ficus Benjamina', 'Murraya', 'Duranta Gold',
    'Ixora', 'Hibiscus', 'Plumeria', 'Croton', 'Thuja',
    'Cypress', 'Juniper', 'Ashoka Tree', 'Neem Tree', 'Sukh Chain Tree',
    'Amaltas', 'Gul Mohar', 'Bottlebrush Tree', 'Poinciana', 'Oleander',
    'Lantana', 'Jasmine', 'Star Jasmine', 'Schefflera', 'Agave',
    'Yucca', 'Clumping Bamboo', 'Podocarpus', 'Pittosporum', 'Gardenia',
  ],
  fruit: [
    'Anwar Ratol Mango', 'Chaunsa Mango', 'Sindhri Mango', 'Dusehri Mango', 'Langra Mango',
    'Sufaid Chaunsa Mango', 'Azeem Chaunsa Mango', 'Neelam Mango', 'Malda Mango', 'Fajri Mango',
    'Gola Guava', 'Allahabadi Surkha Guava', 'Sada Bahar Guava', 'Kinnow Mandarin', 'Mosambi Sweet Lime',
    'Kaghzi Lime', 'Malta Orange', 'Grapefruit', 'Falsa', 'Jamun',
    'Indian Jujube Ber', 'Loquat', 'Bhagwa Pomegranate', 'Black Mission Fig', 'Dwarf Cavendish Banana',
    'Red Lady Papaya', 'Dragon Fruit', 'Blueberry', 'Pineapple', 'Strawberry',
  ],
  bonsai: [
    'Ficus Retusa Bonsai', 'Ficus Microcarpa Bonsai', 'Ficus Ginseng Bonsai', 'Ficus Benjamina Bonsai', 'Banyan Bonsai',
    'Chinese Elm Bonsai', 'Japanese Juniper Bonsai', 'Chinese Juniper Bonsai', 'Bougainvillea Bonsai', 'Jade Bonsai',
    'Fukien Tea Bonsai', 'Pomegranate Bonsai', 'Olive Bonsai', 'Tamarind Bonsai', 'Dwarf Jade Bonsai',
    'Dwarf Umbrella Bonsai', 'Carmona Bonsai', 'Serissa Bonsai', 'Boxwood Bonsai', 'Privet Bonsai',
    'Japanese Maple Bonsai', 'Azalea Bonsai', 'Chinese Pine Bonsai', 'Cypress Bonsai', 'Brush Cherry Bonsai',
    'Pemphis Bonsai', 'Adenium Bonsai', 'Mulberry Bonsai', 'Trident Maple Bonsai', 'Black Pine Bonsai',
  ],
  cactus: [
    'Golden Barrel Cactus', 'Ladyfinger Cactus', 'Old Lady Cactus', 'Bunny Ears Cactus', 'Prickly Pear Cactus',
    'Peruvian Apple Cactus', 'Spiral Cereus Cactus', 'Easter Lily Cactus', 'Moon Cactus', 'Bishop Cap Cactus',
    'Monk Hood Cactus', 'Devil Tongue Cactus', 'Melon Cactus', 'Rebutia Cactus', 'Balloon Cactus',
    'Mexican Fence Post Cactus', 'Dragon Fruit Cactus', 'Old Man Cactus', 'Silver Torch Cactus', 'Night Blooming Cereus',
    'Mistletoe Cactus', 'Holiday Cactus', 'Blue Torch Cactus', 'Peanut Cactus', 'Feather Cactus',
    'Star Cactus', 'Paper Spine Cactus', 'Browningia Candelaris', 'Mexican Organ Pipe Cactus', 'Harrisia Cactus',
  ],
  flowering: [
    'Red Rose', 'Pink Rose', 'White Rose', 'Yellow Rose', 'Desi Rose',
    'Double Delight Rose', 'Iceberg Rose', 'Marigold', 'Petunia', 'Geranium',
    'Chrysanthemum', 'Bougainvillea', 'Plumeria', 'Hibiscus', 'Zinnia',
    'Dahlia', 'Gardenia', 'Jasmine', 'Mogra', 'Tuberose',
    'Canna Lily', 'Day Lily', 'Gladiolus', 'Carnation', 'Cosmos',
    'Vinca', 'Pentas', 'Portulaca', 'Pansy', 'Morning Glory',
  ],
  palms: [
    'Areca Palm', 'Royal Palm', 'Foxtail Palm', 'Bottle Palm', 'Bismarck Palm',
    'Date Palm', 'Canary Island Date Palm', 'Pygmy Date Palm', 'Chinese Fan Palm', 'Washingtonia Palm',
    'Mexican Fan Palm', 'Lady Palm', 'Bamboo Palm', 'Kentia Palm', 'Majesty Palm',
    'Raphis Palm', 'Fishtail Palm', 'Sabal Palm', 'Queen Palm', 'Pindo Palm',
    'Triangle Palm', 'Christmas Palm', 'Coconut Palm', 'Traveller Palm', 'Paurotis Palm',
    'Alexandra Palm', 'Carpentaria Palm', 'Spindle Palm', 'Licuala Palm', 'Ravenala Palm',
  ],
};

// Client-supplied prices and AI-edited reference photos; confirm availability before launch.
const topiaryPlants: Plant[] = ([
  ['Teddy Bear Topiary Large', 'bear', 60000, []],
  ['Swan Topiary Pair', 'swan-pair', 3000, ['swan-pair-b']],
  ['Football Topiary', 'football-15', 2500, []],
  ['Buxus Surahi', 'surahi-4ft', 4000, []],
  ['Small Elephant Topiary', 'elephant-small', 35000, []],
  ['Buxus Cone 8 feet', 'cone', 10000, []],
  ['Buxus Spiral 6 feet', 'spiral', 9000, []],
  ['Giraffe Topiary Medium', 'giraffe', 90000, []],
  ['Elephant Topiary', 'elephant-large', undefined, []],
] as [string, string, number | undefined, string[]][]).map(([name, photo, price, extra]) => ({
  name, slug: `topiary-${photo}`, category: 'topiary', price,
  image: `/plant-images/topiary-enhanced-${photo}.webp`, originalImage: `/plant-images/topiary-original-${photo}.webp`,
  detail: photo === 'spiral' ? '15 inch pot, 6 feet tall' : photo === 'surahi-4ft' ? '15 inch pot, 4 feet tall' : photo === 'cone' ? '24 inch pot, 8 feet tall' : undefined,
  additionalImages: extra.flatMap((item) => [`/plant-images/topiary-enhanced-${item}.webp`, `/plant-images/topiary-original-${item}.webp`]),
  ...(photo === 'surahi-4ft' ? { photoVariants: [
    { image: '/plant-images/topiary-enhanced-surahi-4ft.webp', detail: '15 inch pot, 4 feet tall', price: 4000 },
    { image: '/plant-images/topiary-original-surahi-4ft.webp', detail: '15 inch pot, 4 feet tall', price: 4000 },
    { image: '/plant-images/topiary-enhanced-surahi-24-b.webp', detail: '24 inch pot', price: 10000 },
    { image: '/plant-images/topiary-original-surahi-24-b.webp', detail: '24 inch pot', price: 10000 },
    { image: '/plant-images/topiary-enhanced-surahi-24-art.webp', detail: '24 inch pot, 6 feet tall', price: 12000 },
    { image: '/plant-images/topiary-original-surahi-24-art.webp', detail: '24 inch pot, 6 feet tall', price: 12000 },
    { image: '/plant-images/topiary-enhanced-surahi-24-a.webp', detail: 'Size to be confirmed' },
    { image: '/plant-images/topiary-original-surahi-24-a.webp', detail: 'Size to be confirmed' },
  ] } : photo === 'football-15' ? { photoVariants: [
    { image: '/plant-images/topiary-enhanced-football-15.webp', detail: '15 inch pot', price: 2500 },
    { image: '/plant-images/topiary-original-football-15.webp', detail: '15 inch pot', price: 2500 },
    { image: '/plant-images/topiary-enhanced-football-24-art.webp', detail: '24 inch size' },
    { image: '/plant-images/topiary-original-football-24-art.webp', detail: '24 inch size' },
  ] } : {}),
  hideExampleActivity: true,
}));

const nurseryPalms: Plant[] = ([
  ['Royal Palm', 'royal-palm', 15000],
  ['Copernicia Alba Palm', 'copernicia-alba-palm', 40000],
  ['Sylvester Palm', 'sylvester-palm', 60000],
  ['Kangi Palm', 'kangi-palm', 5000],
  ['Ponytail Palm', 'ponytail-palm', 5000],
  ['Alexandra Palm', 'alexandra-palm', 5000],
] as [string, string, number][]).map(([name, slug, price]) => ({
  name, slug: `palms-${slug}`, category: 'palms',
  image: `/plant-images/nursery-${slug}.webp`, price, hideExampleActivity: true,
}));

// Species for the sixth tree remains unconfirmed; images are AI edited from client photos.
const nurseryTrees: Plant[] = ([
  ['Terminalia', 'terminalia'],
  ['China Doll', 'china-doll'],
  ['Jamun Fruit Tree', 'jamun'],
  ['Amstel King Ficus', 'amstel-king-ficus'],
  ['Pink Tabebuia', 'pink-tabebuia'],
  ['Nursery Tree', 'tree-six'],
] as [string, string][]).map(([name, slug]) => ({
  name, slug: `trees-${slug}`, category: 'trees', image: `/plant-images/nursery-${slug === 'terminalia' ? 'clean-terminalia' : slug}.webp`,
  ...(slug !== 'tree-six' ? { originalImage: `/plant-images/nursery-original-${slug}.webp` } : {}),
  price: 200, maxPrice: 5000, hideExampleActivity: true,
}));

// Estimated from comparable Pakistani nursery listings, not confirmed nursery prices.
const clientPlants: Plant[] = ([
  ['Grafted Kinnow', 'fruit-kinnow-mandarin', 'kinnow', 1500],
  ['Grafted Citrus Varieties', 'fruit-grafted-citrus', 'citrus', 1500],
  ['Pineapple', 'fruit-pineapple', 'pineapple', 1200],
  ['Grafted China Lemon', 'fruit-china-lemon', 'china-lemon', 1500],
  ['Grafted Loquat', 'fruit-loquat', 'loquat', 1100],
  ['Avocado', 'fruit-avocado', 'avocado', 1200],
  ['Jackfruit', 'fruit-jackfruit', 'jackfruit', 1500],
  ['Sensation Jumbo Mango', 'fruit-sensation-jumbo-mango', 'sensation-jumbo-mango', 950],
  ['Florida King Peach', 'fruit-florida-king-peach', 'florida-king-peach', 950],
  ['Grafted Badami Plum', 'fruit-badami-plum', 'badami-plum', 950],
  ['Apricot and Plum', 'fruit-apricot-plum', 'apricot-plum', 950],
  ['Grafted Anna Apple', 'fruit-anna-apple', 'anna-apple', 950],
  ['Japanese Persimmon', 'fruit-persimmon', 'persimmon', 950],
  ['Black and White Fig', 'fruit-fig', 'fig', 950],
  ['Green Rose Apple', 'fruit-green-rose-apple', 'green-rose-apple', 7999],
  ['Gola and Surahi Lychee', 'fruit-lychee', 'lychee', 1200],
  ['Persian Lemon', 'fruit-persian-lemon', 'persian-lemon', 1500],
  ['Early Grand Peach', 'fruit-early-grand-peach', 'early-grand-peach', 950],
  ['Gul e Nishtar', 'trees-gul-e-nishtar', 'gul-e-nishtar', 350],
  ['Pine Tree', 'trees-pine', 'pine', 3570],
] as [string, string, string, number][]).map(([name, slug, photo, price]) => ({
  name, slug, category: slug.startsWith('trees-') ? 'trees' : 'fruit',
  image: `/plant-images/client-enhanced-${photo}.webp`,
  originalImage: `/plant-images/client-original-${photo}.webp`,
  price, estimatedPrice: true, hideExampleActivity: true,
}));

// Client supplied indoor photos and prices; availability should be confirmed with the nursery.
const nurseryIndoor: Plant[] = ([
  ['Lucky Bamboo Tower', 'tower', 5000], ['Red Anthurium', 'red-anthurium', 8500],
  ['Variegated Lucky Bamboo', 'variegated', 9000], ['Lucky Bamboo Cage', 'cage', 9000],
  ['Peace Lily', 'peace-lily', 7500], ['Lucky Bamboo Surahi', 'surahi', 8500],
  ['Pink Anthurium', 'pink-anthurium', 8500], ['Money Tree', 'money-tree', 7000],
  ['Pink Aglaonema', 'aglaonema', 3000], ['Calathea Ornata', 'calathea', 4000],
] as [string, string, number][]).map(([name, photo, price]) => ({
  name, slug: `indoor-nursery-${photo}`, category: 'indoor', price,
  image: `/plant-images/indoor-white-${photo}.webp`,
  originalImage: `/plant-images/indoor-original-${photo}.webp`,
  detail: 'Thai imported', hideExampleActivity: true,
}));

// Grown plant photographs are species references, not images of nursery stock.
const matureReferences = {
  dracaena: { image: '/plant-images/indoor-grown-dracaena.webp', credit: 'Aldrina A Manashe', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dracaena_Marginata.jpg', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', licenseLabel: 'CC0' },
  cordyline: { image: '/plant-images/indoor-grown-cordyline.webp', credit: 'Afimaame', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cordyline_fruticosa.jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', licenseLabel: 'CC BY SA 4.0' },
  syngonium: { image: '/plant-images/indoor-grown-syngonium.webp', credit: 'Digigalos', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Syngonium_podophyllum_01.jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', licenseLabel: 'CC BY SA 3.0' },
};
const newlySuppliedIndoor: Plant[] = ([
  ['Chocolate Queen', 'chocolate-queen', 1000, 'cordyline'],
  ['Syngonium', 'syngonium', 700, 'syngonium'],
  ['Dracaena Marginata', 'dracaena-marginata', 850, 'dracaena'],
  ['Dracaena Marginata Colorama', 'dracaena-colorama', 850, 'dracaena'],
  ['Dracaena Marginata Ray of Sunshine', 'dracaena-ray-of-sunshine', 950, 'dracaena'],
  ['Hawaiian Ti Leaf Plant', 'hawaiian-ti', 850, 'cordyline'],
] as [string, string, number, keyof typeof matureReferences][]).map(([name, photo, price, reference]) => ({
  name, slug: `indoor-nursery-${photo}`, category: 'indoor', price,
  image: `/plant-images/indoor-white-${photo}.webp`, originalImage: `/plant-images/indoor-original-${photo}.webp`,
  matureReference: matureReferences[reference], hideExampleActivity: true,
}));

const additionalIndoor: Plant[] = [
  { name: 'Dwarf Snake Plant', slug: 'indoor-nursery-snake-dwarf', category: 'indoor', price: 1050, estimatedPrice: true, image: '/plant-images/indoor-white-snake-dwarf.webp', originalImage: '/plant-images/indoor-original-snake-dwarf.webp', matureReference: { image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Snake_plant_-Dracaena_trifasciata.jpg/960px-Snake_plant_-Dracaena_trifasciata.jpg', credit: 'Santhosh Notagar99', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Snake_plant_-Dracaena_trifasciata.jpg', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', licenseLabel: 'CC0' }, hideExampleActivity: true },
  { name: 'Araucaria Plant', slug: 'indoor-nursery-araucaria', category: 'indoor', price: 1200, image: '/plant-images/indoor-white-araucaria.webp', originalImage: '/plant-images/indoor-original-araucaria.webp', matureReference: { image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Araucaria_heterophylla_in_Villa_Carrara.jpg/960px-Araucaria_heterophylla_in_Villa_Carrara.jpg', credit: 'Piffe63', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Araucaria_heterophylla_in_Villa_Carrara.jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', licenseLabel: 'CC BY SA 3.0' }, hideExampleActivity: true },
  { name: 'Dracaena Massangeana', slug: 'indoor-nursery-corn-plant', category: 'indoor', price: 1000, image: '/plant-images/indoor-white-corn-plant.webp', originalImage: '/plant-images/indoor-original-corn-plant.webp', matureReference: { image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Dracaena_fragrans_massangeana.jpg/960px-Dracaena_fragrans_massangeana.jpg', credit: 'Jkrup4', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dracaena_fragrans_massangeana.jpg', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/', licenseLabel: 'Public domain' }, hideExampleActivity: true },
];

// Nursery photographs supplied in December; prices and precise cultivars need confirmation.
const decemberIndoor: Plant[] = ([
  ['Bird of Paradise', 'bird-of-paradise', []],
  ['Variegated Shell Ginger', 'variegated-foliage', []],
  ['Dragon Dracaena', 'dragon-dracaena', []],
  ['China Palm', 'china-palm', []],
  ['Lady Palm', 'lady-palm', []],
  ['Fiddle Leaf Fig', 'fiddle-2', ['fiddle-1', 'fiddle-3', 'fiddle-reference-1', 'fiddle-reference-2']],
  ['Snake Plant', 'snake-tall', []],
  ['Pink and Green Aglaonema', 'aglaonema-pink-green', []],
  ['Red Aglaonema', 'aglaonema-red', ['aglaonema-red-group']],
  ['Speckled Aglaonema', 'aglaonema-speckled', []],
  ['Variegated Pink Aglaonema', 'aglaonema-pink-new', []],
  ['Money Plant', 'money-plant', ['money-plant-alt']],
] as [string, string, string[]][]).map(([name, photo, gallery]) => ({
  name, slug: `indoor-nursery-${photo}`, category: 'indoor',
  image: `/plant-images/dec2026-${photo}.webp`,
  additionalImages: gallery.map((item) => `/plant-images/dec2026-${item}.webp`),
  hideExampleActivity: true,
}));

for (const plant of additionalIndoor) {
  if (plant.slug === 'indoor-nursery-snake-dwarf') { plant.additionalImages = ['/plant-images/dec2026-snake-dwarf-new.webp']; plant.price = 1500; plant.estimatedPrice = false; }
  if (plant.slug === 'indoor-nursery-corn-plant') { plant.additionalImages = ['/plant-images/dec2026-corn-new.webp']; plant.price = 1300; }
}

for (const plant of decemberIndoor) {
  const prices: Record<string, number> = { 'bird-of-paradise': 1200, 'variegated-foliage': 1200, 'dragon-dracaena': 1000, 'lady-palm': 700, 'fiddle-2': 1200, 'snake-tall': 800 };
  const key = plant.slug.replace('indoor-nursery-', '');
  if (prices[key]) plant.price = prices[key];
  const marketEstimates: Record<string, number> = { 'china-palm': 549, 'aglaonema-pink-green': 1800, 'aglaonema-red': 1299, 'aglaonema-speckled': 1099, 'aglaonema-pink-new': 1800 };
  if (marketEstimates[key]) { plant.price = marketEstimates[key]; plant.estimatedPrice = true; }
  if (key === 'fiddle-2') {
    plant.detail = '12 inch pot';
    plant.matureReference = { image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Fiddle_Leaf_Fig_in_pot.jpg/500px-Fiddle_Leaf_Fig_in_pot.jpg', credit: 'Morrisjm', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fiddle_Leaf_Fig_in_pot.jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', licenseLabel: 'CC BY SA 3.0' };
  }
  if (key === 'money-plant') {
    plant.price = 1000;
    plant.sizes = [{ detail: '12 inch pot', price: 1000 }, { detail: '15 inch pot', price: 2000 }, { detail: '18 inch pot', price: 3000 }];
    plant.matureReference = { image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Variegated_Epipremnum_aureum_%28pothos%29_indoor_potted_plant.jpg/960px-Variegated_Epipremnum_aureum_%28pothos%29_indoor_potted_plant.jpg', credit: 'Gkm563', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Variegated_Epipremnum_aureum_(pothos)_indoor_potted_plant.jpg', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', licenseLabel: 'CC0' };
  }
  const sceneCount = ['fiddle-2', 'aglaonema-red', 'money-plant'].includes(key) ? 1 : 2;
  plant.additionalImages = [...(plant.additionalImages ?? []), ...Array.from({ length: sceneCount }, (_, index) => `/plant-images/dec2026-room-${key}-${index + 1}.webp`)];
}

export const plants: Plant[] = categories.flatMap((category) => {
  if (category.slug === 'indoor') return [...nurseryIndoor, ...newlySuppliedIndoor, ...additionalIndoor, ...decemberIndoor];
  if (category.slug === 'shrubs') return [];
  if (category.slug === 'topiary') return topiaryPlants;
  if (category.slug === 'trees') return [...clientPlants.filter((plant) => plant.category === 'trees'), ...nurseryTrees];
  const collection = names[category.slug];
  if (!collection || collection.length !== 30) throw new Error(`The ${category.slug} collection must contain 30 listings.`);
  const generated = collection.map((name, index) => ({
    slug: `${category.slug}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
    name,
    category: category.slug,
    image: category.images[index % category.images.length],
    example: true,
  }));
  const supplied = category.slug === 'palms' ? nurseryPalms : clientPlants.filter((plant) => plant.category === category.slug);
  return [...supplied, ...generated.filter((plant) => !supplied.some((item) => item.slug === plant.slug))];
});

export const categoryFor = (slug: string) => categories.find((category) => category.slug === slug);
export const isShrub = (plant: Plant) => ['outdoor-murraya', 'outdoor-duranta-gold', 'outdoor-ixora', 'outdoor-hibiscus', 'outdoor-oleander', 'outdoor-lantana', 'outdoor-pittosporum', 'outdoor-gardenia'].includes(plant.slug);
export const plantsFor = (slug: string) => plants.filter((plant) => slug === 'shrubs' ? isShrub(plant) : plant.category === slug);
export const priceLabel = (amount: number, maxPrice?: number) => 'Rs ' + new Intl.NumberFormat('en-PK').format(amount) + (maxPrice ? ' to Rs ' + new Intl.NumberFormat('en-PK').format(maxPrice) : '');
