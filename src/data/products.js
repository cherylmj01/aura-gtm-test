// Ten products. Flat array — no categories, no filtering.
// `image` is the product photo (files live in /public/images).
// `swatch` and `tone` remain as the fallback tile artwork if an image fails.

const unsplash = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

export const products = [
  {
    id: 'AC-1001',
    image: unsplash('1543334270-305dab05a6ab'),
    sku: 'SWT-MER-OLV',
    name: 'Merino crew sweater',
    price: 128,
    brand: 'Aura & Co.',
    category: 'Knitwear',
    blurb: 'Fine-gauge merino, knit in a single piece so the shoulders sit flat.',
    detail:
      'Spun from 19.5-micron merino and knit whole-garment, which means no shoulder seams and no bulk under a jacket. It holds its shape through a full day and softens after the first wash.',
    swatch: '#4A5340',
    tone: '#D9DCCF',
    feature: true,
  },
  {
    id: 'AC-1002',
    image: unsplash('1718862458358-2b1b421aa830'),
    sku: 'TRS-CAN-SND',
    name: 'Wide-leg canvas trouser',
    price: 98,
    brand: 'Aura & Co.',
    category: 'Trousers',
    blurb: 'Heavy cotton canvas with a pleated front and a generous leg.',
    detail:
      'Cut from 11oz cotton canvas that starts crisp and breaks in over a season. Single forward pleat, side-seam pockets deep enough to be useful.',
    swatch: '#C4A882',
    tone: '#F0E7D8',
  },
  {
    id: 'AC-1003',
    image: unsplash('1713881587420-113c1c43e28a'),
    sku: 'SHT-LIN-CHL',
    name: 'Linen camp shirt',
    price: 84,
    brand: 'Aura & Co.',
    category: 'Shirts',
    blurb: 'Washed European linen with an open collar and a boxy body.',
    detail:
      'Garment-washed so it arrives already soft, with the rumple linen is supposed to have. Wear it open over a tee or buttoned on its own.',
    swatch: '#8FA3AD',
    tone: '#E0E8EC',
  },
  {
    id: 'AC-1004',
    image: unsplash('1663044022903-caa195cb5b2e'),
    sku: 'DRS-POP-INK',
    name: 'Cotton poplin dress',
    price: 118,
    brand: 'Aura & Co.',
    category: 'Dresses',
    blurb: 'Crisp poplin, gathered at the waist, with pockets.',
    detail:
      'Compact cotton poplin that presses clean and travels without complaint. The waist seam sits at the natural waist and the skirt falls just below the knee.',
    swatch: '#26304A',
    tone: '#D3D8E4',
    feature: true,
  },
  {
    id: 'AC-1005',
    image: unsplash('1522120573867-e574959f84c8'),
    sku: 'MUG-STN-SET',
    name: 'Stoneware mug, set of two',
    price: 46,
    brand: 'Aura & Co.',
    category: 'Kitchen',
    blurb: 'Thrown stoneware with a reactive glaze. No two match exactly.',
    detail:
      'Twelve ounces, with a handle sized for a whole hand rather than two fingers. The glaze pools differently on every piece, so the pair you get is the pair only you have.',
    swatch: '#A8543C',
    tone: '#EFDBD2',
  },
  {
    id: 'AC-1006',
    image: unsplash('1574421233376-06f2ccf017f7'),
    sku: 'TWL-WAF-CLD',
    name: 'Waffle bath towel',
    price: 38,
    brand: 'Aura & Co.',
    category: 'Bath',
    blurb: 'Long-staple cotton in a waffle weave that dries fast.',
    detail:
      'Waffle weave holds less water than terry, so it dries on the rail instead of staying damp until evening. Lighter to pack, too.',
    swatch: '#DCD8CC',
    tone: '#F4F2EB',
  },
  {
    id: 'AC-1007',
    image: unsplash('1532033375034-a29004ea9769'),
    sku: 'WAL-LTH-TAN',
    name: 'Leather card holder',
    price: 62,
    brand: 'Aura & Co.',
    category: 'Accessories',
    blurb: 'Vegetable-tanned leather, four pockets, no lining.',
    detail:
      'One piece of vegetable-tanned hide, folded and stitched at the edges. Unlined, so it stays slim and takes on colour where you handle it most.',
    swatch: '#8C6239',
    tone: '#E8D9C6',
  },
  {
    id: 'AC-1008',
    image: unsplash('1637819976869-928427bd7380'),
    sku: 'THR-WOL-RST',
    name: 'Wool throw blanket',
    price: 145,
    brand: 'Aura & Co.',
    category: 'Home',
    blurb: 'Lambswool woven in a herringbone, finished with a hand-tied fringe.',
    detail:
      'Woven on a narrow loom from lambswool, warm without weight. The fringe is tied by hand, which is why the ends are never perfectly even.',
    swatch: '#9C4A3C',
    tone: '#EDD5CE',
    feature: true,
  },
  {
    id: 'AC-1009',
    image: unsplash('1594456313204-96b8151f1b88'),
    sku: 'JKT-DNM-IDG',
    name: 'Cropped denim jacket',
    price: 138,
    brand: 'Aura & Co.',
    category: 'Outerwear',
    blurb: 'Rigid Japanese denim that fades to your own pattern.',
    detail:
      'Fourteen-ounce rigid denim from a mill in Okayama. It arrives stiff and dark, and after three months it is unmistakably yours.',
    swatch: '#2E4257',
    tone: '#D6DEE7',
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
