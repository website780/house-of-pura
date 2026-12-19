import catalogue from './catalogue.json';

type CatalogueLine = { title: string; count: number; products: { name: string; image: string | null }[] };
const lines = catalogue as Record<string, CatalogueLine>;

export const company = {
  name: 'House of Pura',
  legal: 'House of Pura LLP',
  email: 'info@houseofpura.com',
  phone: '+91 85914 11885',
  phoneHref: 'tel:+918591411885',
  address: ['901, The Summit Business Bay', 'Off Andheri-Kurla Road, opp. PVR Cinema', 'Prakashwadi, Andheri East', 'Mumbai 400093, India'],
  mapUrl: 'https://maps.google.com/?q=The+Summit+Business+Bay+Andheri+East+Mumbai',
};

export const nav = [
  { label: 'Products', href: '/products/' },
  { label: 'Private label', href: '/private-label/' },
  { label: 'About', href: '/about/' },
  { label: 'Quality', href: '/quality/' },
  { label: 'Journal', href: '/journal/' },
];

/** Product lines: catalogue slug to display name (typos from the old site fixed). */
export const lineNames: Record<string, string> = {
  'whole-spices': 'Whole Spices',
  'spices-powder': 'Spice Powders',
  'dry-whole-chilli': 'Dry Whole Chillies',
  masala: 'Masalas',
  jaggery: 'Jaggery',
  'lentils-pulses': 'Lentils & Pulses',
  flour: 'Flours',
  namkeen: 'Namkeen',
  'banana-chips': 'Banana Chips',
  'vacuum-chips': 'Vacuum Fried Chips',
  makhana: 'Makhana',
  'jowar-puff': 'Jowar Puffs',
  'oatmeal-puff': 'Oatmeal Puffs',
  fyrums: 'Fryums',
  khakhra: 'Khakhra',
  'khari-nankhatai-rusk': 'Khari, Nankhatai & Rusk',
  chikki: 'Chikki',
  papad: 'Papad',
  'khichiya-papad': 'Khichiya Papad',
  mukhwas: 'Mukhwas',
  candy: 'Candy',
};

const familyDefs = [
  {
    slug: 'spices-and-masalas',
    name: 'Spices & Masalas',
    lines: ['whole-spices', 'spices-powder', 'dry-whole-chilli', 'masala'],
    image: 'family-spices',
    alt: 'Cones of ground spices and trays of whole spices at a spice market stall',
  },
  {
    slug: 'jaggery',
    name: 'Jaggery',
    lines: ['jaggery'],
    image: 'family-jaggery',
    alt: 'Dome-shaped cups of palm jaggery on red cloth',
    note: 'Blocks, cubes, powder, palm and coconut',
  },
  {
    slug: 'pulses-and-flours',
    name: 'Pulses & Flours',
    lines: ['lentils-pulses', 'flour'],
    image: 'family-pulses',
    alt: 'Hands holding split chana dal above bowls of lentils',
  },
  {
    slug: 'snacks',
    name: 'Snacks',
    lines: ['namkeen', 'makhana', 'jowar-puff', 'oatmeal-puff', 'banana-chips', 'vacuum-chips', 'fyrums'],
    image: 'family-snacks',
    alt: 'A wooden bowl of roasted makhana fox nuts on a dark table',
  },
  {
    slug: 'traditional-and-bakery',
    name: 'Traditional & Bakery',
    lines: ['khakhra', 'khari-nankhatai-rusk', 'chikki', 'papad', 'khichiya-papad'],
    image: 'family-traditional',
    alt: 'Golden nankhatai biscuits topped with pistachio on a wooden plate',
  },
  {
    slug: 'mukhwas-and-confectionery',
    name: 'Mukhwas & Confectionery',
    lines: ['mukhwas', 'candy'],
    image: 'family-mukhwas',
    alt: 'Colourful sugar-coated sweets in a clear container, close up',
  },
] as const;

export const families = familyDefs.map((f) => ({
  ...f,
  count: f.lines.reduce((n, l) => n + (lines[l]?.count ?? 0), 0),
  lineNames: f.lines.map((l) => lineNames[l]),
}));

export const totals = {
  products: Object.values(lines).reduce((n, l) => n + l.count, 0),
  lines: Object.keys(lines).length,
};

export const proof = [
  { value: '7', label: 'Years exporting' },
  { value: '20+', label: 'Countries supplied' },
  { value: String(totals.products), label: `Products across ${totals.lines} lines` },
  { value: '5', label: 'National registrations' },
];

export const certifications = [
  { name: 'Spices Board India', note: 'Registered spice exporter' },
  { name: 'APEDA', note: 'Agricultural and processed food exports' },
  { name: 'FSSAI', note: 'Food safety and standards licence' },
  { name: 'Coconut Development Board', note: 'Coconut products' },
  { name: 'Tea Board India', note: 'Tea exports' },
];

export const process = [
  { title: 'Brief and samples', text: 'Tell us your market, price point and the products you want. We send samples and specifications to match.' },
  { title: 'Sourcing and recipe', text: 'Our food scientists set grades, recipes and shelf life to suit your market and its rules.' },
  { title: 'Packaging and label', text: 'Our designers build the packs in your brand, with labelling for your country.' },
  { title: 'Documents and freight', text: 'Certificates, export paperwork and shipping, handled from Mumbai to your port.' },
];

export const audiences = [
  { name: 'Importers & distributors', text: 'One supplier for spices, staples and snacks, with the export documents done.' },
  { name: 'Supermarkets & retail', text: 'Shelf-ready packs under the House of Pura label or your own.' },
  { name: 'Restaurants & food service', text: 'Spices, masalas, pulses and flours in bulk packs for busy kitchens.' },
  { name: 'Food manufacturers', text: 'Consistent ingredient grades for your production line.' },
];

export const testimonials = [
  {
    quote:
      'We have been dealing with House of Pura since their inception. It has been a seamless, professional and fruitful relationship. We will undoubtedly continue to grow our business with House of Pura and introduce new products into the Australian market.',
    name: 'Mitesh S',
    place: 'Western Australia',
  },
  {
    quote:
      'Once we started, they were incredibly dedicated and attentive to every detail: products, expiration dates, government documentation and more. I am truly grateful to work with such a professional team.',
    name: 'Jasmine D',
    place: 'Chile',
  },
  {
    quote:
      'This company consistently provides exceptional service by attentively listening to importer and customer needs, responding with patience and resolving issues efficiently.',
    name: 'Suman K',
    place: 'Sydney',
  },
];

export const articles = [
  {
    title: 'A guide to jaggery varieties: what global buyers need to know from Indian exporters',
    href: '/journal/a-guide-to-jaggery-varieties/',
    topic: 'Jaggery',
    date: '2025-01-14',
    minutes: 4,
  },
  {
    title: 'Top 5 whole spices you should buy from a reliable manufacturer in India',
    href: '/journal/top-five-whole-spices/',
    topic: 'Spices',
    date: '2025-01-14',
    minutes: 4,
  },
  {
    title: 'Innovative packaging techniques by wholesale lentil manufacturers',
    href: '/journal/lentil-packaging/',
    topic: 'Pulses',
    date: '2025-01-14',
    minutes: 4,
  },
];

/** Real packshots from the catalogue, shown on the product shelf. File names in src/assets/products/. */
export const shelf = [
  { file: 'kashmiri-chilli-stemless', name: 'Kashmiri Chilli, stemless', line: 'dry-whole-chilli' },
  { file: 'cardamom', name: 'Green Cardamom', line: 'whole-spices' },
  { file: 'palm-jaggery', name: 'Palm Jaggery', line: 'jaggery' },
  { file: 'masoor-dal', name: 'Masoor Dal', line: 'lentils-pulses' },
  { file: 'star-anise', name: 'Star Anise', line: 'whole-spices' },
  { file: 'phool-makhana', name: 'Phool Makhana', line: 'makhana' },
  { file: 'kashmiri-chilli-powder', name: 'Kashmiri Chilli Powder', line: 'spices-powder' },
  { file: 'banana-chips-pepper-round', name: 'Banana Chips, pepper', line: 'banana-chips' },
  { file: 'rajma-chitra', name: 'Rajma Chitra', line: 'lentils-pulses' },
  { file: 'cassia-whole', name: 'Cassia, whole', line: 'whole-spices' },
  { file: 'wheel-color', name: 'Wheel Fryums', line: 'fyrums' },
  { file: 'dark-brown-jaggery-granules', name: 'Kolhapuri Jaggery Granules', line: 'jaggery' },
  { file: 'kabuli-chana', name: 'Kabuli Chana', line: 'lentils-pulses' },
  { file: 'cloves', name: 'Cloves', line: 'whole-spices' },
  { file: 'peri-peri', name: 'Peri Peri Makhana', line: 'makhana' },
  { file: 'turmeric-powder', name: 'Turmeric Powder', line: 'spices-powder' },
  { file: 'toor-dal', name: 'Toor Dal', line: 'lentils-pulses' },
  { file: 'byadagi-stemless', name: 'Byadagi Chilli, stemless', line: 'dry-whole-chilli' },
].map((p) => ({ ...p, lineName: lineNames[p.line], href: `/products/${p.line}/` }));

/** Journal cover photo by topic (files in src/assets/photos/). */
export const journalCovers: Record<string, { image: string; alt: string }> = {
  Jaggery: { image: 'journal-jaggery', alt: 'Freshly harvested sugarcane stalks piled in a field' },
  Spices: { image: 'journal-spices', alt: 'Cinnamon, star anise, turmeric, chilli and peppercorns spread on a board' },
  Pulses: { image: 'journal-lentils', alt: 'Two wooden spoons of red lentils on a weathered table' },
};

export const enquiryLines = Object.keys(lineNames).map((slug) => lineNames[slug]);
