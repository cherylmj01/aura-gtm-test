// Ten houseware products. Flat array — no categories, no filtering.
// `image` is a free Unsplash photo, hotlinked by its photo ID.
// `swatch` and `tone` remain as the fallback tile artwork if an image fails.

const unsplash = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

export const products = [
  {
    id: 'AC-1001',
    image: unsplash('1608135227059-95aacee01035'),
    sku: 'PLT-STN-SET',
    name: 'Stoneware dinner plates, set of four',
    price: 88,
    brand: 'Aura & Co.',
    category: 'Tableware',
    blurb: 'Speckled stoneware with a raw rim. Built for everyday use.',
    detail:
      'Ten and a half inches across, fired hot enough to go from oven to table to dishwasher. The unglazed rim is left bare on purpose, so no two edges look quite alike.',
    swatch: '#8C7B6B',
    tone: '#EDE6DD',
    feature: true,
  },
  {
    id: 'AC-1002',
    image: unsplash('1603199506016-b9a594b593c0'),
    sku: 'BWL-GLZ-BLU',
    name: 'Glazed serving bowl',
    price: 64,
    brand: 'Aura & Co.',
    category: 'Serveware',
    blurb: 'A wide, shallow bowl with a hand-brushed blue glaze.',
    detail:
      'Big enough for a salad for six, shallow enough that nothing hides at the bottom. The glaze is brushed by hand, so the blue runs a little differently on each one.',
    swatch: '#3E5C7A',
    tone: '#DDE5EE',
  },
  {
    id: 'AC-1003',
    image: unsplash('1522120573867-e574959f84c8'),
    sku: 'MUG-STN-SET',
    name: 'Stoneware mug, set of two',
    price: 46,
    brand: 'Aura & Co.',
    category: 'Drinkware',
    blurb: 'Thrown stoneware with a reactive glaze. No two match exactly.',
    detail:
      'Twelve ounces, with a handle sized for a whole hand rather than two fingers. The glaze pools differently on every piece, so the pair you get is the pair only you have.',
    swatch: '#A8543C',
    tone: '#EFDBD2',
  },
  {
    id: 'AC-1004',
    image: unsplash('1520981825232-ece5fae45120'),
    sku: 'SPN-WOD-SET',
    name: 'Beechwood spoon set',
    price: 34,
    brand: 'Aura & Co.',
    category: 'Kitchen tools',
    blurb: 'Three carved spoons for stirring, tasting and serving.',
    detail:
      'Carved from solid beech and finished with food-safe oil. Wood will not scratch your pans, and a quick rub of oil every few months keeps it from drying out.',
    swatch: '#B08A5E',
    tone: '#F1E6D6',
    feature: true,
  },
  {
    id: 'AC-1005',
    image: unsplash('1566509901678-c400e8e1b869'),
    sku: 'CUT-STL-16P',
    name: 'Brushed steel cutlery, 16 pieces',
    price: 120,
    brand: 'Aura & Co.',
    category: 'Cutlery',
    blurb: 'Forks, knives and spoons for four, in a soft brushed finish.',
    detail:
      'Heavy 18/10 stainless steel with a brushed surface that hides fingerprints. Balanced so the weight sits in your hand, not at the tip.',
    swatch: '#8E9399',
    tone: '#E6E8EA',
  },
  {
    id: 'AC-1006',
    image: unsplash('1548839140-29a749e1cf4d'),
    sku: 'GLS-TMB-SET',
    name: 'Clear glass tumblers, set of four',
    price: 42,
    brand: 'Aura & Co.',
    category: 'Drinkware',
    blurb: 'Simple, sturdy tumblers for water, juice or wine.',
    detail:
      'Ten ounces each, with a thick base so they sit steady on the table. Clear glass with no logo or pattern, so they go with everything.',
    swatch: '#9DB4BE',
    tone: '#E7EEF1',
  },
  {
    id: 'AC-1007',
    image: unsplash('1543773407-ebc74e2bc7ff'),
    sku: 'TEA-CER-POT',
    name: 'Ceramic teapot',
    price: 78,
    brand: 'Aura & Co.',
    category: 'Tea',
    blurb: 'Holds four cups, with a built-in strainer for loose leaf.',
    detail:
      'The strainer sits inside the spout, so leaves stay in the pot and out of your cup. The lid has a small lip that keeps it from slipping when you pour.',
    swatch: '#4F5D4A',
    tone: '#DFE3DA',
  },
  {
    id: 'AC-1008',
    image: unsplash('1721934081906-a92cdc010b75'),
    sku: 'BRD-WAL-LRG',
    name: 'Wooden cutting board',
    price: 96,
    brand: 'Aura & Co.',
    category: 'Kitchen',
    blurb: 'Solid hardwood, large enough for a whole loaf.',
    detail:
      'End-grain boards are kinder to knives because the blade slips between the fibres instead of cutting across them. Oil it once a month and it will outlast the kitchen.',
    swatch: '#5C4033',
    tone: '#E8DDD5',
    feature: true,
  },
  {
    id: 'AC-1009',
    image: unsplash('1596433904500-97b901c5d274'),
    sku: 'NAP-LIN-SET',
    name: 'Linen napkins, set of four',
    price: 38,
    brand: 'Aura & Co.',
    category: 'Table linen',
    blurb: 'Washed linen napkins that get softer every time.',
    detail:
      'Stone-washed so they arrive soft, with the gentle rumple linen is meant to have. No ironing needed; just wash, shake out and fold.',
    swatch: '#D8D2C4',
    tone: '#F4F1EA',
  },
  {
    id: 'AC-1010',
    image: unsplash('1652284290186-d7af13064eea'),
    sku: 'VAS-CER-CRM',
    name: 'Ceramic bud vase',
    price: 72,
    brand: 'Aura & Co.',
    category: 'Home',
    blurb: 'A narrow neck for single stems, matte outside and glazed within.',
    detail:
      'Seven inches tall with a neck narrow enough to hold one stem upright. Matte on the outside, glazed inside so it holds water indefinitely.',
    swatch: '#E4DFD3',
    tone: '#F6F4EE',
  },
];

export const findProduct = (id) => products.find((p) => p.id === id);
