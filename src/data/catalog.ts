export type Product = {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  rating: number;
  reviews: number;
  badge?: string;
  color: string;
};

export type Category = {
  id: string;
  title: string;
  count: string;
};

export const categories: Category[] = [
  { id: 'weekender', title: 'Weekend Edit', count: '32 pieces' },
  { id: 'desk', title: 'Desk Essentials', count: '18 pieces' },
  { id: 'travel', title: 'Travel Light', count: '24 pieces' },
  { id: 'studio', title: 'Studio Finds', count: '16 pieces' },
];

export const products: Product[] = [
  {
    id: 'p-01',
    name: 'Aero Weekender',
    subtitle: 'Soft-shell cabin bag with clean seams',
    price: '$168',
    rating: 4.8,
    reviews: 214,
    badge: 'Best seller',
    color: 'from-slate-900/90 via-slate-700 to-slate-500',
  },
  {
    id: 'p-02',
    name: 'Cloud Runner',
    subtitle: 'Cushioned sneakers with linen upper',
    price: '$124',
    rating: 4.7,
    reviews: 156,
    color: 'from-blue-700 via-sky-600 to-blue-400',
  },
  {
    id: 'p-03',
    name: 'Arc Bottle',
    subtitle: 'Insulated bottle with matte finish',
    price: '$48',
    rating: 4.9,
    reviews: 92,
    badge: 'New',
    color: 'from-emerald-600 via-emerald-400 to-lime-300',
  },
  {
    id: 'p-04',
    name: 'Sable Journal',
    subtitle: 'Hardbound daily planner, 160 pages',
    price: '$36',
    rating: 4.6,
    reviews: 63,
    color: 'from-amber-700 via-amber-500 to-orange-400',
  },
  {
    id: 'p-05',
    name: 'Drift Overshirt',
    subtitle: 'Structured cotton overshirt',
    price: '$98',
    rating: 4.5,
    reviews: 84,
    badge: 'Limited',
    color: 'from-stone-700 via-stone-500 to-stone-300',
  },
  {
    id: 'p-06',
    name: 'Echo Headphones',
    subtitle: 'Noise-softening on-ear set',
    price: '$140',
    rating: 4.7,
    reviews: 119,
    color: 'from-indigo-700 via-indigo-500 to-blue-300',
  },
];

export const perks = [
  'Complimentary 2-day shipping over $120',
  'Lifetime repairs on signature luggage',
  '30-day test drive on every order',
];

export const stats = [
  { label: 'Daily orders', value: '2.4k' },
  { label: 'Design partners', value: '36' },
  { label: 'Cities delivered', value: '120+' },
];
