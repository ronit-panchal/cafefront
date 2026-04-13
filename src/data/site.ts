import {
  CakeSlice,
  CalendarHeart,
  Coffee,
  Crown,
  Martini,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  Wine,
} from 'lucide-react';

export type NavItem = {
  label: string;
  path: string;
};

export type Specialty = {
  title: string;
  description: string;
  icon: typeof Coffee;
};

export type Statistic = {
  value: number;
  suffix: string;
  label: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  image: string;
};

export type GalleryImage = {
  title: string;
  image: string;
};

export type MenuCategory = 'Coffee' | 'Beverages' | 'Breakfast' | 'Main Course' | 'Desserts';

export type MenuItem = {
  category: MenuCategory;
  name: string;
  description: string;
  price: string;
  image: string;
};

export type EventType = 'Private Party' | 'Birthday' | 'Corporate' | 'Anniversary';

export type EventCard = {
  type: EventType;
  tagline: string;
  description: string;
  image: string;
  packages: string[];
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

export type TimelineEntry = {
  year: string;
  title: string;
  description: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'Events', path: '/events' },
  { label: 'About', path: '/about' },
  { label: 'Visit', path: '/contact' },
];

export const homeAnchors: NavItem[] = [
  { label: 'Rituals', path: '/#specialties' },
  { label: 'Space', path: '/#experience' },
  { label: 'Reviews', path: '/#testimonials' },
  { label: 'Gallery', path: '/#gallery' },
];

export const specialties: Specialty[] = [
  {
    title: 'Single Estate Coffee Rituals',
    description: 'Delhi mornings begin with small-batch Indian beans, polished service, and a rich, velvet finish.',
    icon: Coffee,
  },
  {
    title: 'Delhi Breakfast Salon',
    description: 'From truffle kulchas to saffron French toast, our breakfast menu blends comfort with quiet luxury.',
    icon: UtensilsCrossed,
  },
  {
    title: 'Artisanal Mithai Desserts',
    description: 'Contemporary Indian sweets, plated with patisserie finesse and seasonal pairings.',
    icon: CakeSlice,
  },
  {
    title: 'Private Hosting In Delhi',
    description: 'Intimate dinners, birthday brunches, and executive gatherings curated with concierge-style care.',
    icon: CalendarHeart,
  },
];

export const whyChooseUs = [
  {
    title: 'A South Delhi Luxury Setting',
    description: 'Warm sandstone tones, brass accents, and layered lighting create a polished Delhi cafe atmosphere.',
    icon: Crown,
  },
  {
    title: 'Modern Indian Craftsmanship',
    description: 'Every cup, plate, and dessert is designed with contemporary Indian flavor and elevated presentation.',
    icon: Sparkles,
  },
  {
    title: 'Concierge-Led Hospitality',
    description: 'Our team handles everyday coffee stops, festive evenings, and private celebrations with equal polish.',
    icon: ShieldCheck,
  },
];

export const statistics: Statistic[] = [
  { value: 9, suffix: '+', label: 'Years serving Delhi guests' },
  { value: 36, suffix: 'k', label: 'Signature brews poured' },
  { value: 94, suffix: '%', label: 'Weekend tables reserved in advance' },
  { value: 42, suffix: '', label: 'Private celebrations hosted yearly' },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Rhea Malhotra',
    role: 'Delhi Lifestyle Editor',
    quote:
      'Grapi Cafe feels like one of the few places in Delhi where the food, coffee, and room styling all feel equally considered.',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Karan Ahuja',
    role: 'Brand Consultant',
    quote:
      'The espresso service and breakfast menu feel very New Delhi luxury: warm, elegant, and ideal for long, unhurried meetings.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Ira Khanna',
    role: 'Event Curator',
    quote:
      'We hosted a private brand dinner here and the team managed every table detail with the calm confidence Delhi luxury clients expect.',
    image:
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80',
  },
];

export const galleryImages: GalleryImage[] = [
  {
    title: 'Golden Hour In Delhi',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Signature Brunch Table',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Stone Coffee Counter',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Private Dining Setup',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Modern Mithai Course',
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Evening Dining Room',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80',
  },
];

export const menuCategories: MenuCategory[] = [
  'Coffee',
  'Beverages',
  'Breakfast',
  'Main Course',
  'Desserts',
];

export const menuItems: MenuItem[] = [
  {
    category: 'Coffee',
    name: 'Nilgiri Reserve Espresso',
    description: 'Single-estate Indian espresso with caramel depth and a smooth crema finish.',
    price: 'Rs. 325',
    image:
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Coffee',
    name: 'Truffle Mocha Cloud',
    description: 'Dark cacao, toasted cream, and house espresso finished for a luxe Delhi evening crowd.',
    price: 'Rs. 425',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Beverages',
    name: 'Rose Saffron Sparkler',
    description: 'A chilled botanical cooler with rosewater, citrus pearls, and Kashmiri saffron syrup.',
    price: 'Rs. 395',
    image:
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Beverages',
    name: 'Artisanal Iced Chai Tonic',
    description: 'Spiced cold chai, tonic lift, orange zest, and a delicate smoked finish.',
    price: 'Rs. 365',
    image:
      'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Breakfast',
    name: 'Saffron Brioche French Toast',
    description: 'Brioche, kesar mascarpone, berries, and roasted pistachio praline.',
    price: 'Rs. 625',
    image:
      'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Breakfast',
    name: 'Truffle Kulcha Benedict',
    description: 'Mini kulchas, poached eggs, truffle hollandaise, and herbed greens.',
    price: 'Rs. 710',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Main Course',
    name: 'Makhani Burrata Ravioli',
    description: 'Fresh ravioli with burrata filling, tomato makhani glaze, and basil oil.',
    price: 'Rs. 925',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Main Course',
    name: 'Tandoori Salmon Saffron Rice',
    description: 'Delicately spiced salmon, saffron rice, and citrus yoghurt beurre blanc.',
    price: 'Rs. 1180',
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Desserts',
    name: 'Noir Hazelnut Dome',
    description: 'Dark chocolate dome with praline mousse and salted jaggery caramel centre.',
    price: 'Rs. 525',
    image:
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Desserts',
    name: 'Rasmalai Mille-Feuille',
    description: 'Crisp pastry layers with saffron cream, rasmalai notes, and fresh berries.',
    price: 'Rs. 560',
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=80',
  },
];

export const eventCards: EventCard[] = [
  {
    type: 'Private Party',
    tagline: 'Curated for intimate Delhi evenings',
    description: 'Private lounge setups, plated dining, and polished service for close-knit gatherings.',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
    packages: ['Lutyens Lounge', 'Velvet Mehfil', 'Signature Soiree'],
  },
  {
    type: 'Birthday',
    tagline: 'Birthdays styled with warmth and finesse',
    description: 'Designer dessert counters, celebratory pours, and a refined setting for memorable Delhi birthdays.',
    image:
      'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1200&q=80',
    packages: ['Brunch Royale', 'Golden Delhi', 'Midnight Salon'],
  },
  {
    type: 'Corporate',
    tagline: 'Refined hosting for executive gatherings',
    description: 'Ideal for investor breakfasts, leadership lunches, and polished Delhi business dinners.',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    packages: ['Boardroom Breakfast', 'Connaught Lunch', 'After Hours Prestige'],
  },
  {
    type: 'Anniversary',
    tagline: 'Romantic, polished, unforgettable',
    description: 'Candlelit dining, floral styling, and chef-curated menus for elegant celebrations.',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
    packages: ['Classic Romance', 'Moonlight Dilli', 'Heirloom Celebration'],
  },
];

export const storyHighlights = [
  'Grapi Cafe began in Delhi as a chef-and-roaster collaboration focused on making everyday cafe culture feel ceremonial and beautifully composed.',
  'The brand blends the ease of a modern South Delhi cafe with the polish of a luxury dining room, designed for guests who care about both flavour and atmosphere.',
  'Every material, menu detail, and hospitality touchpoint is curated to feel intimate, refined, and unmistakably premium within the Delhi dining scene.',
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Chef Ananya Khurana',
    role: 'Culinary Director',
    bio: 'Shapes Grapi Cafe with a modern Indian lens, balancing refined plating with warm Delhi hospitality.',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Raghav Dsouza',
    role: 'Head Barista',
    bio: 'Leads our bean program with Indian estates, tasting flights, and ritual-led tableside service.',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Meher Bedi',
    role: 'Guest Experience Lead',
    bio: 'Designs polished guest journeys for brunches, celebrations, and private dining across Delhi.',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80',
  },
];

export const timeline: TimelineEntry[] = [
  {
    year: '2016',
    title: 'The Delhi Idea Takes Shape',
    description: 'A premium neighbourhood cafe concept was imagined for guests who wanted Delhi polish without hotel formality.',
  },
  {
    year: '2018',
    title: 'Breakfast Becomes A Signature',
    description: 'Chef-led brunch plates, artisanal coffee, and plated desserts established the Grapi identity.',
  },
  {
    year: '2022',
    title: 'Private Hosting Launch',
    description: 'Grapi expanded into birthdays, anniversary dinners, and executive hosting for Delhi clients.',
  },
  {
    year: '2025',
    title: 'The Modern Flagship',
    description: 'A refined new interior language elevated Grapi Cafe into a boutique destination in New Delhi.',
  },
];

export const contactDetails = {
  phone: '+91 11 4168 2750',
  email: 'concierge@grapicafe.in',
  address: '27A, Khan Market, New Delhi, Delhi 110003',
  hours: [
    'Monday - Thursday: 8:00 AM - 10:30 PM',
    'Friday: 8:00 AM - 11:30 PM',
    'Saturday: 9:00 AM - 11:30 PM',
    'Sunday: 9:00 AM - 10:00 PM',
  ],
};

export const faqs: FAQItem[] = [
  {
    question: 'Do I need a reservation for breakfast or coffee?',
    answer: 'Walk-ins are welcome, but reservations are strongly recommended for weekend brunch, festive evenings, and Khan Market peak hours.',
  },
  {
    question: 'Can Grapi Cafe host private celebrations?',
    answer: 'Yes. We host birthdays, anniversaries, executive lunches, intimate dinners, and boutique brand evenings in Delhi.',
  },
  {
    question: 'Are dietary preferences accommodated?',
    answer: 'Yes. Our menu direction is designed to accommodate vegetarian, vegan, Jain-friendly, and allergen-sensitive requests with ease.',
  },
  {
    question: 'Is the current booking system connected to a backend?',
    answer: 'No. This Delhi version is still frontend-only and uses polished mock interactions that are ready for future API integration.',
  },
];

export const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Zomato', href: 'https://zomato.com' },
  { label: 'Facebook', href: 'https://facebook.com' },
];

export const pageHeroImages = {
  home:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80',
  menu:
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80',
  booking:
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1600&q=80',
  events:
    'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80',
  about:
    'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1600&q=80',
  contact:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80',
};

export const featuredEvents = [
  {
    title: 'Khan Market Tasting Supper',
    date: 'Every Friday - 8 PM',
    icon: Wine,
  },
  {
    title: 'Late Evening Jazz And Coffee',
    date: 'Every Saturday - 9 PM',
    icon: Martini,
  },
];
