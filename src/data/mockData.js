// Demo data shaped exactly like the real API responses (see server/models),
// so swapping mock imports for live axios calls in src/api/ is a drop-in change.

export const categories = ['Clothes', 'Jewelry', 'Shoes', 'Nails', 'Makeup'];

export const occasions = [
  { id: 'date-night', label: 'Date Night' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'summer', label: 'Summer' },
  { id: 'winter', label: 'Winter' },
  { id: 'sale', label: 'Sale' },
];

export const sellers = [
  {
    _id: 's1',
    shopName: 'Marigold & Thread',
    handle: '@marigoldandthread',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
    category: 'Clothes',
    location: 'Jaipur',
    igConnected: true,
    followers: '18.2k',
  },
  {
    _id: 's2',
    shopName: 'Little Lane Jewelry',
    handle: '@littlelane.jewelry',
    avatar: 'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=200&h=200&fit=crop',
    category: 'Jewelry',
    location: 'Udaipur',
    igConnected: true,
    followers: '9.8k',
  },
  {
    _id: 's3',
    shopName: 'Sable Shoe Studio',
    handle: '@sableshoes',
    avatar: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=200&h=200&fit=crop',
    category: 'Shoes',
    location: 'Mumbai',
    igConnected: true,
    followers: '14.5k',
  },
  {
    _id: 's4',
    shopName: 'Clay & Willow Home',
    handle: '@clayandwillow',
    avatar: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=200&h=200&fit=crop',
    category: 'Clothes',
    location: 'Goa',
    igConnected: false,
    followers: '6.1k',
  },
  {
    _id: 's5',
    shopName: 'Bare Bloom Nails',
    handle: '@barebloom.nails',
    avatar: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=200&h=200&fit=crop',
    category: 'Nails',
    location: 'Bengaluru',
    igConnected: true,
    followers: '22.4k',
  },
  {
    _id: 's6',
    shopName: 'Velvet Vanity',
    handle: '@velvetvanity.mua',
    avatar: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=200&h=200&fit=crop',
    category: 'Makeup',
    location: 'Delhi',
    igConnected: true,
    followers: '31.6k',
  },
  {
    _id: 's7',
    shopName: 'Amber & Oak',
    handle: '@amberandoak',
    avatar: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop',
    category: 'Makeup',
    location: 'Pune',
    igConnected: true,
    followers: '11.3k',
  },
  {
    _id: 's8',
    shopName: 'Rosewater Rings',
    handle: '@rosewater.rings',
    avatar: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&h=200&fit=crop',
    category: 'Jewelry',
    location: 'Jaipur',
    igConnected: true,
    followers: '8.9k',
  },
];

export const products = [
  // Clothes
  { _id: 'p1', sellerId: 's1', name: 'Amara Wrap Midi Dress', price: 3200, currency: 'INR', images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=750&fit=crop'], category: 'Clothes', occasions: ['date-night'], onSale: false },
  { _id: 'p5', sellerId: 's1', name: 'Linen Sundress, Sage', price: 2800, currency: 'INR', images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=750&fit=crop'], category: 'Clothes', occasions: ['summer'], onSale: false },
  { _id: 'p7', sellerId: 's4', name: 'Camille Cutout Dress', price: 2950, currency: 'INR', images: ['https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=600&h=750&fit=crop'], category: 'Clothes', occasions: ['date-night', 'birthday'], onSale: true, salePrice: 2199 },
  { _id: 'p8', sellerId: 's1', name: 'Merino Wrap Coat, Camel', price: 4600, currency: 'INR', images: ['https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=750&fit=crop'], category: 'Clothes', occasions: ['winter'], onSale: false },
  { _id: 'p9', sellerId: 's4', name: 'Poppy Puff-Sleeve Blouse', price: 1750, currency: 'INR', images: ['https://images.unsplash.com/photo-1485462537746-965f33f7f6a3?w=600&h=750&fit=crop'], category: 'Clothes', occasions: ['summer', 'sale'], onSale: true, salePrice: 1299 },
  { _id: 'p10', sellerId: 's1', name: 'Noor Sequin Slip Dress', price: 3900, currency: 'INR', images: ['https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=750&fit=crop'], category: 'Clothes', occasions: ['birthday', 'date-night'], onSale: false },

  // Jewelry
  { _id: 'p2', sellerId: 's2', name: 'Sun Drop Hoops', price: 890, currency: 'INR', images: ['https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&h=750&fit=crop'], category: 'Jewelry', occasions: ['summer'], onSale: false },
  { _id: 'p4', sellerId: 's2', name: 'Petal Layer Necklace', price: 1150, currency: 'INR', images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=750&fit=crop'], category: 'Jewelry', occasions: ['date-night'], onSale: false },
  { _id: 'p11', sellerId: 's8', name: 'Rosewater Signet Ring', price: 1450, currency: 'INR', images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=750&fit=crop'], category: 'Jewelry', occasions: ['birthday', 'sale'], onSale: true, salePrice: 999 },
  { _id: 'p12', sellerId: 's8', name: 'Winter Garnet Studs', price: 1050, currency: 'INR', images: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=750&fit=crop'], category: 'Jewelry', occasions: ['winter'], onSale: false },

  // Shoes
  { _id: 'p3', sellerId: 's3', name: 'Odette Woven Flats', price: 2450, currency: 'INR', images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=750&fit=crop'], category: 'Shoes', occasions: ['summer'], onSale: false },
  { _id: 'p13', sellerId: 's3', name: 'Rosalind Satin Heels', price: 3400, currency: 'INR', images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=750&fit=crop'], category: 'Shoes', occasions: ['date-night', 'birthday'], onSale: false },
  { _id: 'p14', sellerId: 's3', name: 'Sable Ankle Boots', price: 3950, currency: 'INR', images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=750&fit=crop&sat=-20'], category: 'Shoes', occasions: ['winter', 'sale'], onSale: true, salePrice: 2999 },

  // Nails
  { _id: 'p15', sellerId: 's5', name: 'Bare Bloom Press-Ons, Rosé', price: 650, currency: 'INR', images: ['https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=750&fit=crop'], category: 'Nails', occasions: ['date-night'], onSale: false },
  { _id: 'p16', sellerId: 's5', name: 'Frosted Pink Gel Kit', price: 780, currency: 'INR', images: ['https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600&h=750&fit=crop'], category: 'Nails', occasions: ['birthday', 'summer'], onSale: false },
  { _id: 'p17', sellerId: 's5', name: 'Cranberry Chrome Set', price: 720, currency: 'INR', images: ['https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=600&h=750&fit=crop'], category: 'Nails', occasions: ['winter', 'sale'], onSale: true, salePrice: 499 },

  // Makeup
  { _id: 'p18', sellerId: 's6', name: 'Velvet Vanity Blush Duo', price: 990, currency: 'INR', images: ['https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=750&fit=crop'], category: 'Makeup', occasions: ['date-night'], onSale: false },
  { _id: 'p19', sellerId: 's6', name: 'Sheer Rose Lip Tint', price: 550, currency: 'INR', images: ['https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&h=750&fit=crop'], category: 'Makeup', occasions: ['summer', 'sale'], onSale: true, salePrice: 399 },
  { _id: 'p20', sellerId: 's7', name: 'Amber & Oak Bronzer', price: 1150, currency: 'INR', images: ['https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=750&fit=crop'], category: 'Makeup', occasions: ['summer'], onSale: false },
  { _id: 'p21', sellerId: 's7', name: 'Merlot Matte Lipstick', price: 890, currency: 'INR', images: ['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=750&fit=crop'], category: 'Makeup', occasions: ['winter', 'birthday'], onSale: false },
];

// A "Look" is the core discovery unit: one shoppable image/video pinned
// with products from potentially several different sellers.
export const looks = [
  {
    _id: 'l1',
    title: 'Golden hour, borrowed jewelry energy',
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=900&h=1125&fit=crop' },
    creatorSellerId: 's1',
    occasion: 'date-night',
    pins: [
      { productId: 'p1', x: 52, y: 58 },
      { productId: 'p2', x: 34, y: 22 },
      { productId: 'p3', x: 68, y: 88 },
    ],
  },
  {
    _id: 'l2',
    title: 'Sunday market, layered gold',
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&h=1125&fit=crop' },
    creatorSellerId: 's2',
    occasion: 'summer',
    pins: [
      { productId: 'p4', x: 46, y: 30 },
      { productId: 'p5', x: 50, y: 62 },
    ],
  },
  {
    _id: 'l3',
    title: 'Soft glam, birthday-dinner ready',
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=900&h=1125&fit=crop' },
    creatorSellerId: 's6',
    occasion: 'birthday',
    pins: [
      { productId: 'p10', x: 40, y: 55 },
      { productId: 'p18', x: 62, y: 30 },
      { productId: 'p11', x: 30, y: 40 },
    ],
  },
  {
    _id: 'l4',
    title: 'Evening walk, wrap dress + flats',
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&h=1125&fit=crop' },
    creatorSellerId: 's1',
    occasion: 'date-night',
    pins: [
      { productId: 'p1', x: 50, y: 50 },
      { productId: 'p3', x: 62, y: 90 },
    ],
  },
  {
    _id: 'l5',
    title: 'Camel coat, cold-weather uniform',
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&h=1125&fit=crop' },
    creatorSellerId: 's1',
    occasion: 'winter',
    pins: [
      { productId: 'p8', x: 48, y: 45 },
      { productId: 'p14', x: 55, y: 88 },
      { productId: 'p12', x: 34, y: 24 },
    ],
  },
  {
    _id: 'l6',
    title: 'Poolside, everything under ₹2k',
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1523359346063-d879354c0ea5?w=900&h=1125&fit=crop' },
    creatorSellerId: 's4',
    occasion: 'summer',
    pins: [
      { productId: 'p9', x: 50, y: 48 },
      { productId: 'p2', x: 30, y: 25 },
    ],
  },
  {
    _id: 'l7',
    title: 'Clearance edit, our most-pinned sale looks',
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=900&h=1125&fit=crop' },
    creatorSellerId: 's4',
    occasion: 'sale',
    pins: [
      { productId: 'p7', x: 50, y: 52 },
      { productId: 'p17', x: 30, y: 78 },
      { productId: 'p11', x: 68, y: 30 },
    ],
  },
];

// Instagram-style shoppable stories — a strip of seller circles at the top
// of Discover. Each story is a few slides; a slide can carry a tagged
// product exactly like a look pin, so shoppers can buy straight out of it.
export const stories = [
  {
    _id: 'st1',
    sellerId: 's1',
    slides: [
      { media: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&h=1400&fit=crop', productId: 'p1', caption: 'New in: the Amara wrap, restocked' },
      { media: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1400&fit=crop', productId: 'p5', caption: 'Sage linen, back in stock' },
    ],
  },
  {
    _id: 'st2',
    sellerId: 's6',
    slides: [
      { media: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=1400&fit=crop', productId: 'p18', caption: 'Our best-selling blush duo' },
      { media: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&h=1400&fit=crop', productId: 'p19', caption: 'Sheer rose tint, summer shade' },
    ],
  },
  {
    _id: 'st3',
    sellerId: 's5',
    slides: [
      { media: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&h=1400&fit=crop', productId: 'p15', caption: 'Press-ons for your next date night' },
    ],
  },
  {
    _id: 'st4',
    sellerId: 's2',
    slides: [
      { media: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&h=1400&fit=crop', productId: 'p2', caption: 'Sun drop hoops, made to order' },
      { media: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=1400&fit=crop', productId: 'p4', caption: 'Layer it up' },
    ],
  },
  {
    _id: 'st5',
    sellerId: 's3',
    slides: [
      { media: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=1400&fit=crop', productId: 'p3', caption: 'Odette flats, walking you through summer' },
    ],
  },
  {
    _id: 'st6',
    sellerId: 's8',
    slides: [
      { media: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=1400&fit=crop', productId: 'p11', caption: 'Birthday-girl stack' },
    ],
  },
  {
    _id: 'st7',
    sellerId: 's7',
    slides: [
      { media: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=1400&fit=crop', productId: 'p21', caption: 'Merlot for the cold months' },
    ],
  },
];

// Customer reviews shown in "What is Muse" — the trending, most-loved
// pieces bought through the site.
export const reviews = [
  {
    _id: 'r1',
    name: 'Ananya R.',
    rating: 5,
    text: "Ordered a dress from one shop and earrings from another in the same cart — showed up separately but both exactly like the photos. Didn't think I'd ever get out of Instagram DMs for this.",
    productName: 'Amara Wrap Midi Dress',
    productImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop',
  },
  {
    _id: 'r2',
    name: 'Devika S.',
    rating: 5,
    text: 'The press-on nails were even better in person. Loved that I could add the lip tint from a totally different seller and check out once.',
    productName: 'Bare Bloom Press-Ons, Rosé',
    productImage: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=300&h=300&fit=crop',
  },
  {
    _id: 'r3',
    name: 'Meher K.',
    rating: 4,
    text: 'Found a whole birthday outfit — dress, ring, and blush — all pinned on one photo. That "complete the look" thing is genuinely useful, not just a gimmick.',
    productName: 'Rosewater Signet Ring',
    productImage: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=300&h=300&fit=crop',
  },
  {
    _id: 'r4',
    name: 'Priyanka T.',
    rating: 5,
    text: 'Sale section saved me — got the cutout dress at a fraction of the price and it still shipped in three days.',
    productName: 'Camille Cutout Dress',
    productImage: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=300&h=300&fit=crop',
  },
];

export const getProduct = (id) => products.find((p) => p._id === id);
export const getSeller = (id) => sellers.find((s) => s._id === id);
export const getStoriesForSeller = (id) => stories.find((s) => s.sellerId === id);
