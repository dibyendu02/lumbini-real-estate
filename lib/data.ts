export interface Property {
  id: string
  title: string
  location: string
  price: string
  priceNote?: string
  type: string
  beds?: number
  baths?: number
  area: string
  image: string
  badge?: string
}

export interface Service {
  id: string
  title: string
  description: string
  icon: string
}

export interface Province {
  id: string
  name: string
  region: string
  description: string
  projectCount: number
  image: string
  highlight: string
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  location: string
  image?: string
}

export const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'The Terraces Kathmandu',
    location: 'Lazimpat, Kathmandu',
    price: 'NPR 2.50 Cr',
    priceNote: 'Negotiable',
    type: 'Luxury Apartment',
    beds: 3,
    baths: 2,
    area: '1,850 sq.ft',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
    badge: 'Featured',
  },
  {
    id: 'prop-2',
    title: 'Lumbini Garden Villas',
    location: 'Rupandehi, Lumbini',
    price: 'NPR 4.20 Cr',
    type: 'Private Villa',
    beds: 5,
    baths: 4,
    area: '4,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85',
    badge: 'New',
  },
  {
    id: 'prop-3',
    title: 'Pokhara Lakeside Retreat',
    location: 'Lakeside, Pokhara',
    price: 'NPR 3.80 Cr',
    type: 'Premium House',
    beds: 4,
    baths: 3,
    area: '3,100 sq.ft',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003a0f67b?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-4',
    title: 'Boudha Heritage Penthouse',
    location: 'Boudha, Kathmandu',
    price: 'NPR 5.10 Cr',
    type: 'Penthouse',
    beds: 4,
    baths: 4,
    area: '3,600 sq.ft',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=85',
    badge: 'Premium',
  },
  {
    id: 'prop-5',
    title: 'Bhaisepati Modern Residence',
    location: 'Bhaisepati, Lalitpur',
    price: 'NPR 6.50 Cr',
    type: 'Modern House',
    beds: 6,
    baths: 5,
    area: '5,400 sq.ft',
    image: 'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'prop-6',
    title: 'Lalitpur Heritage Estate',
    location: 'Patan, Lalitpur',
    price: 'NPR 7.20 Cr',
    type: 'Heritage Property',
    beds: 7,
    baths: 6,
    area: '6,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=85',
    badge: 'Exclusive',
  },
]

export const SERVICES: Service[] = [
  {
    id: 'svc-1',
    title: 'Property Buy & Sell',
    description: 'Comprehensive end-to-end assistance for buying and selling residential and commercial properties across Nepal with transparent negotiations.',
    icon: 'Building2',
  },
  {
    id: 'svc-2',
    title: 'Land Transactions',
    description: 'Expert guidance through land acquisition, documentation, legal verification, and title transfer in all seven provinces of Nepal.',
    icon: 'Map',
  },
  {
    id: 'svc-3',
    title: 'Investment Consulting',
    description: 'Strategic real estate investment advisory — market analysis, portfolio building, ROI projections, and high-value opportunities.',
    icon: 'TrendingUp',
  },
  {
    id: 'svc-4',
    title: 'Housing Development',
    description: 'Full-cycle housing project development from land sourcing and planning to construction management and final delivery.',
    icon: 'Landmark',
  },
  {
    id: 'svc-5',
    title: 'Rental Management',
    description: 'Professional property management for residential and commercial rentals — tenant sourcing, maintenance, and income optimization.',
    icon: 'KeyRound',
  },
]

export const PROVINCES: Province[] = [
  {
    id: 'prov-1',
    name: 'Koshi Province',
    region: 'Eastern Nepal',
    description: 'Gateway to the eastern Himalayas with growing urban developments in Biratnagar and Dharan.',
    projectCount: 12,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80',
    highlight: 'Industrial & Residential Growth',
  },
  {
    id: 'prov-2',
    name: 'Bagmati Province',
    region: 'Central Nepal',
    description: 'The capital region anchored by Kathmandu — Nepal\'s most dynamic real estate market with luxury and commercial properties.',
    projectCount: 38,
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80',
    highlight: 'Capital Region Flagship Projects',
  },
  {
    id: 'prov-3',
    name: 'Gandaki Province',
    region: 'Western Nepal',
    description: 'Pokhara\'s scenic lakeside and mountain vistas offer premium hospitality and lifestyle real estate.',
    projectCount: 17,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    highlight: 'Tourism & Lifestyle Properties',
  },
  {
    id: 'prov-4',
    name: 'Lumbini Province',
    region: 'South-Central Nepal',
    description: 'Our heartland — Butwal and Bhairahawa\'s rapid urbanization creates unmatched land and housing investment opportunities.',
    projectCount: 29,
    image: 'https://images.unsplash.com/photo-1580654843061-8c90a9ac4e49?auto=format&fit=crop&w=1200&q=80',
    highlight: 'Our Core Market',
  },
  {
    id: 'prov-5',
    name: 'Karnali & Far-West',
    region: 'Western Frontier',
    description: 'Emerging investment corridors in Surkhet and Dhangadhi with tremendous long-term growth potential.',
    projectCount: 8,
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80',
    highlight: 'Emerging Investment Frontier',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote: 'Lumbini Real Estate redefined what I expected from a property transaction. Their team\'s knowledge of the Kathmandu market was extraordinary — they found our family home in exactly the neighbourhood we wanted, within budget.',
    author: 'Dr. Arjun Sharma',
    role: 'Physician & Property Investor',
    location: 'Kathmandu',
  },
  {
    id: 'test-2',
    quote: 'After relocating from Australia, I needed a trustworthy partner for my investment portfolio in Nepal. Lumbini\'s consulting team provided transparent guidance and excellent ROI projections. I now own three properties through them.',
    author: 'Priya Thapa',
    role: 'NRN Investor',
    location: 'Pokhara',
  },
  {
    id: 'test-3',
    quote: 'The land transaction process in Lumbini Province was seamless — every document was verified, every step was communicated clearly. I felt completely supported throughout. Exceptional professionalism.',
    author: 'Ramesh Gurung',
    role: 'Business Owner',
    location: 'Rupandehi',
  },
  {
    id: 'test-4',
    quote: 'Working with Lumbini Real Estate on our housing development project was transformative. Their market insight helped us price and position the units perfectly. We sold out three months ahead of schedule.',
    author: 'Sunita Rai',
    role: 'Property Developer',
    location: 'Biratnagar',
  },
]
