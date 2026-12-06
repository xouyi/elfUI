import type { Component } from 'vue'
import { Backpack, Coffee, Droplet, Flame, Lamp, ShoppingBag, Sofa, Tent } from '@lucide/vue'

export type CategoryName = 'Outdoor' | 'Kitchen' | 'Home' | 'Carry'
export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating'

export interface Review {
  author: string
  rating: number
  title: string
  body: string
  date: string
}

export interface Product {
  id: string
  name: string
  category: CategoryName
  price: number
  rating: number
  reviews: number
  summary: string
  description: string
  colors: string[]
  sizes: string[]
  icon: Component
  /** Static gradient classes for the product image. */
  gradient: string
  badge?: string
  reviewList: Review[]
}

export interface CartLine {
  key: string
  productId: string
  color: string
  size: string
  quantity: number
}

export const categories: CategoryName[] = ['Outdoor', 'Kitchen', 'Home', 'Carry']

export const sortOptions: { value: SortKey, label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
]

export const priceBounds = { min: 0, max: 300 }

/** Static swatch classes so Tailwind can see them. */
export const swatchClasses: Record<string, string> = {
  Moss: 'bg-success',
  Clay: 'bg-warning',
  Slate: 'bg-info',
  Ink: 'bg-foreground',
  Sand: 'bg-muted-foreground',
  Plum: 'bg-chart-3',
}

export const galleryGradients = [
  'bg-linear-to-br from-primary/50 via-accent to-card',
  'bg-linear-to-tr from-chart-2/50 via-card to-primary/30',
  'bg-linear-to-bl from-chart-4/40 via-accent to-card',
]

const sampleReviews: Review[] = [
  { author: 'Deniz K.', rating: 5, title: 'Better than expected', body: 'Well made and it looks even nicer in person. Packed carefully and it arrived two days early.', date: 'Nov 18, 2026' },
  { author: 'Maya R.', rating: 4, title: 'Great for the price', body: 'Solid build and good finish. I would have liked one more colour option, but I am very happy with it.', date: 'Oct 29, 2026' },
  { author: 'Tom A.', rating: 5, title: 'Gift that landed well', body: 'Bought it as a present and the recipient uses it every day. Easy returns policy gave me the confidence to try it.', date: 'Oct 2, 2026' },
]

export const products: Product[] = [
  {
    id: 'ridge-pack',
    name: 'Ridge 28L Daypack',
    category: 'Carry',
    price: 148,
    rating: 4.8,
    reviews: 312,
    summary: 'Weatherproof daypack with a padded laptop sleeve.',
    description: 'A 28 litre daypack cut from recycled ripstop with taped seams, a padded 16 inch laptop sleeve and a quick-access top pocket. The harness is breathable, adjustable and comfortable on long commutes.',
    colors: ['Moss', 'Ink', 'Clay'],
    sizes: ['S/M', 'L'],
    icon: Backpack,
    gradient: 'bg-linear-to-br from-primary/50 to-accent',
    badge: 'Best seller',
    reviewList: sampleReviews,
  },
  {
    id: 'pour-over',
    name: 'Kiln Pour-over Set',
    category: 'Kitchen',
    price: 64,
    rating: 4.6,
    reviews: 188,
    summary: 'Stoneware dripper, carafe and two cups.',
    description: 'Hand-glazed stoneware dripper with a matching 600 ml carafe and two cups. The ribbed cone gives an even extraction and the set is dishwasher safe.',
    colors: ['Sand', 'Slate'],
    sizes: [],
    icon: Coffee,
    gradient: 'bg-linear-to-br from-chart-4/40 to-card',
    reviewList: sampleReviews,
  },
  {
    id: 'arc-lamp',
    name: 'Arc Desk Lamp',
    category: 'Home',
    price: 112,
    rating: 4.4,
    reviews: 94,
    summary: 'Dimmable LED lamp with a weighted base.',
    description: 'A slim arched lamp with a warm to neutral dimmable LED, a touch dial and a weighted base that stays put. Draws 7 W and has a ten year rated lifespan.',
    colors: ['Ink', 'Sand'],
    sizes: [],
    icon: Lamp,
    gradient: 'bg-linear-to-tr from-chart-2/40 to-accent',
    badge: 'New',
    reviewList: sampleReviews,
  },
  {
    id: 'merino-throw',
    name: 'Merino Throw Blanket',
    category: 'Home',
    price: 174,
    rating: 4.9,
    reviews: 421,
    summary: 'Soft, warm and woven in a herringbone pattern.',
    description: 'Woven from extra fine merino wool in a classic herringbone. Naturally temperature regulating, it is light enough for summer evenings and warm enough for winter.',
    colors: ['Clay', 'Slate', 'Plum'],
    sizes: ['130 x 180 cm', '150 x 200 cm'],
    icon: Sofa,
    gradient: 'bg-linear-to-bl from-chart-3/40 to-card',
    badge: 'Best seller',
    reviewList: sampleReviews,
  },
  {
    id: 'bottle',
    name: 'Summit Insulated Bottle',
    category: 'Outdoor',
    price: 36,
    rating: 4.7,
    reviews: 640,
    summary: 'Keeps drinks cold for 24 hours or hot for 12.',
    description: 'Double-wall vacuum insulated steel bottle with a leak-proof lid and a powder-coat finish that does not chip. Fits most cup holders.',
    colors: ['Moss', 'Ink', 'Clay', 'Slate'],
    sizes: ['500 ml', '750 ml', '1 L'],
    icon: Droplet,
    gradient: 'bg-linear-to-br from-chart-1/40 to-accent',
    reviewList: sampleReviews,
  },
  {
    id: 'tent',
    name: 'Alder 2P Tent',
    category: 'Outdoor',
    price: 289,
    rating: 4.5,
    reviews: 77,
    summary: 'Three-season tent that packs down to 1.9 kg.',
    description: 'A freestanding two person tent with a double door, two vestibules and a quick-pitch pole system. Rated for three seasons with a fully taped fly.',
    colors: ['Moss', 'Clay'],
    sizes: [],
    icon: Tent,
    gradient: 'bg-linear-to-tr from-success/30 to-card',
    reviewList: sampleReviews,
  },
  {
    id: 'stove',
    name: 'Ember Camp Stove',
    category: 'Outdoor',
    price: 79,
    rating: 4.2,
    reviews: 53,
    summary: 'Compact stove that boils a litre in under three minutes.',
    description: 'A pocketable canister stove with a precise flame control and a wind-resistant burner head. Weighs 85 g and ships with a hard case.',
    colors: ['Ink'],
    sizes: [],
    icon: Flame,
    gradient: 'bg-linear-to-bl from-warning/30 to-accent',
    reviewList: sampleReviews,
  },
  {
    id: 'tote',
    name: 'Harbor Canvas Tote',
    category: 'Carry',
    price: 42,
    rating: 4.3,
    reviews: 129,
    summary: 'Heavy waxed canvas with a zipped inner pocket.',
    description: 'A roomy tote in 14 oz waxed canvas with leather-look handles and a zipped inner pocket. Ages beautifully and wipes clean.',
    colors: ['Sand', 'Moss', 'Ink'],
    sizes: [],
    icon: ShoppingBag,
    gradient: 'bg-linear-to-tr from-chart-5/30 to-card',
    reviewList: sampleReviews,
  },
]

export const faq: { value: string, question: string, answer: string }[] = [
  { value: 'returns', question: 'What is the return policy?', answer: 'Return any unused item within 30 days for a full refund. We email you a prepaid label.' },
  { value: 'warranty', question: 'Is there a warranty?', answer: 'Every product has a two year warranty against defects in materials and workmanship.' },
  { value: 'care', question: 'How do I care for it?', answer: 'Wipe with a damp cloth and air dry. Care instructions are printed on the inner label of every item.' },
]

export const countries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'Türkiye']

export const FREE_SHIPPING_FROM = 100
export const SHIPPING_FEE = 9
export const TAX_RATE = 0.08

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
export function formatPrice(value: number): string {
  return money.format(value)
}

export interface CartEntry {
  line: CartLine
  product: Product
}
