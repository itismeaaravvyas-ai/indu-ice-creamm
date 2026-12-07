export interface CraftSlide {
  id: string;
  num: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface MaskScreen {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export interface FlavourSlide {
  id: string;
  num: string;
  name: string;
  notes: string;
  image: string;
  alt: string;
}

export interface MenuStep {
  id: string;
  num: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  priceRange: string;
  items: string[];
  image: string;
  alt: string;
}

export interface OrderOption {
  id: string;
  name: string;
  size: string;
  price: number;
  image: string;
  alt: string;
}

export const CRAFT_SLIDES: CraftSlide[] = [
  {
    id: 'clean-ingredients',
    num: '01.',
    title: 'Clean Ingredients',
    description: 'Single-origin West Godavari cacao, real dairy, and organic jaggery with zero artificial stabilizers.',
    image: './images/indu-dark-chocolate-jaggery.jpg',
    alt: 'Dark chocolate jaggery ice cream scoops drizzled with caramel and sesame chikki',
  },
  {
    id: 'indian-roots',
    num: '02.',
    title: 'Indian Roots',
    description: 'Heirloom spices, South Indian filter kaapi, Alphonso, kokum, and kaju katli folded into modern textures.',
    image: './images/indu-kitchen-craft.jpg',
    alt: 'Strawberry malai ice cream served in a traditional clay matka with green cardamom pods',
  },
  {
    id: 'matka-cloth',
    num: '03.',
    title: 'Matka & Cloth Craft',
    description: 'Small tubs packed in earthen terracotta and tied with hand-block-printed cotton cloth.',
    image: './images/indu-fridge-shot.jpg',
    alt: 'Rows of terracotta ice cream tubs wrapped in floral block-printed cotton fabric',
  },
  {
    id: 'daily-batches',
    num: '04.',
    title: 'Daily Small Batches',
    description: 'Churned fresh every morning at our Pali Hill kitchen in Bandra West, Mumbai.',
    image: './images/indu-bag-shot.jpg',
    alt: 'Indu Ice Cream kraft carry bag stamped Ice Cream With Roots holding cloth-wrapped tubs',
  },
];

export const MASK_SCREENS: MaskScreen[] = [
  {
    id: 'matka-chilled',
    title: 'Matka Chilled',
    subtitle: 'Hand-poured into breathable terracotta pots and sealed in block-printed cotton for a home-like table ritual.',
    image: './images/indu-fridge-shot.jpg',
    alt: 'Hand retrieving a Vanilla Hot Fudge with Kaju Chikki matka tub from the freezer',
  },
  {
    id: 'clean-dairy',
    title: 'Clean Dairy',
    subtitle: 'Pure milk, slow-simmered malai, Mahabaleshwar berries, and raw jaggery—crafted with nothing to hide.',
    image: './images/indu-kitchen-craft.jpg',
    alt: 'Earthen pot filled with creamy strawberry malai ice cream surrounded by fresh strawberries and cardamom',
  },
  {
    id: 'rooted-craft',
    title: 'Rooted Craft',
    subtitle: 'Made from scratch daily inside Unit 3C, Mac Ronnels Compound, Pali Hill, Bandra West.',
    image: './images/indu-bag-shot.jpg',
    alt: 'Signature Indu Ice Cream With Roots kraft paper takeaway bag with block-printed tubs',
  },
];

export const FLAVOUR_SLIDES: FlavourSlide[] = [
  {
    id: 'filter-kaapi',
    num: '01',
    name: 'Filter Kaapi',
    notes: 'South Indian decoction, toasted hazelnut butter & dark chocolate shards',
    image: './images/indu-filter-kaapi-tiramisu.jpg',
    alt: 'Filter Kaapi Tiramisu ice cream scoops drizzled with coffee caramel and hazelnut butter',
  },
  {
    id: 'pista-baklava',
    num: '02',
    name: 'Pista Baklava',
    notes: 'Roasted Iranian pistachio, flaky filo pastry, rose water & orange blossom',
    image: './images/indu-pistachio-baklava.jpg',
    alt: 'Pistachio Baklava ice cream in terracotta matka topped with crisp filo and dried rose petals',
  },
  {
    id: 'dark-choc-jaggery',
    num: '03',
    name: 'Dark Choc Jaggery',
    notes: '60% single-origin dark chocolate with silky palm jaggery caramel & sesame',
    image: './images/indu-dark-chocolate-jaggery.jpg',
    alt: 'Dark Chocolate Jaggery ice cream scoops with caramel drizzle and sesame brittle',
  },
  {
    id: 'strawberry-malai',
    num: '04',
    name: 'Strawberry Malai',
    notes: 'Mahabaleshwar strawberry compote layered over spiced malai cheesecake',
    image: './images/indu-kitchen-craft.jpg',
    alt: 'Strawberry Malai Cheesecake ice cream served in a clay matka with fresh berries',
  },
];

export const MENU_STEPS: MenuStep[] = [
  {
    id: 'tasting-tubs',
    num: '01',
    shortTitle: '100ml Tubs',
    title: '100ml Tasting Tubs',
    subtitle: 'Solo-sized scoops built for late-night cravings—from Masala Doodh and Paan Kaju Katli to Kala Khatta Sorbet.',
    priceRange: '₹180 – ₹240',
    items: ['Masala Doodh', 'Dark Chocolate Jaggery', 'Kala Khatta Sorbet'],
    image: './images/indu-dark-chocolate-jaggery.jpg',
    alt: 'Dark chocolate jaggery 100ml ice cream showcase',
  },
  {
    id: 'sundaes',
    num: '02',
    shortTitle: '250ml Sundaes',
    title: '250ml Layered Sundaes',
    subtitle: 'Generous tubs crowned with crisp filo discs, dark chocolate shards, fudgy brownie chunks, and toasted nuts.',
    priceRange: '₹350 – ₹450',
    items: ['Pistachio Baklava', 'Filter Kaapi Brownie', 'Tender Coconut Caramel'],
    image: './images/indu-pistachio-baklava.jpg',
    alt: 'Pistachio Baklava 250ml sundae topped with filo and rose petals',
  },
  {
    id: 'date-bites',
    num: '03',
    shortTitle: 'Date Bites & Cookies',
    title: 'Date Bites & Warm Cookies',
    subtitle: 'Medjool dates stuffed with Filter Kaapi or Pistachio Kunafa ice cream, plus Khapli atta Nutella stuffed cookies.',
    priceRange: '₹400 – ₹650',
    items: ['Kaapi Date Bites', 'Pista Kunafa Bites', 'Khapli Nutella Cookie'],
    image: './images/indu-filter-kaapi-tiramisu.jpg',
    alt: 'Filter kaapi ice cream pairing with dark chocolate bark and roasted coffee beans',
  },
  {
    id: 'cloud-kitchen',
    num: '04',
    shortTitle: 'Bandra Cloud Kitchen',
    title: 'Fresh From Pali Hill',
    subtitle: 'Handcrafted daily at our Bandra West kitchen in Unit 3C, Mac Ronnels Compound, open 11:00 am to 11:00 pm.',
    priceRange: '11 AM – 11 PM',
    items: ['Unit 3C Mac Ronnels', 'Bandra West, Mumbai', '@induicecream'],
    image: './images/indu-bag-shot.jpg',
    alt: 'Indu Ice Cream Bandra West takeaway bag ready for delivery',
  },
];

export const PRIMARY_TUBS: OrderOption[] = [
  {
    id: 'tub-jaggery',
    name: 'Dark Chocolate Jaggery',
    size: '250ml Sundae',
    price: 450,
    image: './images/indu-dark-chocolate-jaggery.jpg',
    alt: 'Dark Chocolate Jaggery 250ml Sundae',
  },
  {
    id: 'tub-baklava',
    name: 'Pistachio Baklava',
    size: '250ml Sundae',
    price: 450,
    image: './images/indu-pistachio-baklava.jpg',
    alt: 'Pistachio Baklava 250ml Sundae',
  },
  {
    id: 'tub-kaapi',
    name: 'Filter Kaapi Hazelnut',
    size: '250ml Sundae',
    price: 420,
    image: './images/indu-filter-kaapi-tiramisu.jpg',
    alt: 'Filter Kaapi Hazelnut 250ml Sundae',
  },
];

export const ADDON_TREATS: OrderOption[] = [
  {
    id: 'addon-date-bites',
    name: 'Kaapi Date Bites',
    size: 'Box of 5',
    price: 650,
    image: './images/indu-fridge-shot.jpg',
    alt: 'Filter Kaapi Ice Cream Date Bites',
  },
  {
    id: 'addon-cookie',
    name: 'Khapli Nutella Cookie',
    size: 'Warm Baked',
    price: 400,
    image: './images/indu-hand-held-tub.jpg',
    alt: 'Khapli Atta Nutella Stuffed Cookie',
  },
  {
    id: 'addon-sorbet',
    name: 'Kala Khatta Sorbet',
    size: '100ml Tub',
    price: 180,
    image: './images/indu-kitchen-craft.jpg',
    alt: 'Kala Khatta Sorbet 100ml Tub',
  },
];
