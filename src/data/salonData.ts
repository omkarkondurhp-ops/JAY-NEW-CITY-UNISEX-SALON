export type PageRoute = 'home' | 'about' | 'services' | 'reviews' | 'booking' | 'contact';

export const SALON_LOGO_SRC = '/assets/aistudio/image_4a491b7f.png';
export const FOUNDER_PORTRAIT_SRC = '/src/assets/images/founder_shrinivas_salon_final_1798370783064.jpg';

export const SALON_INFO = {
  name: 'JAY NEW CITY Unisex Salon',
  shortName: 'JAY NEW CITY',
  subtitle: 'Unisex Salon',
  tagline: 'Your Style, Our Passion – Since 2015.',
  establishedDate: '22 April 2015',
  establishedYear: '2015',
  city: 'Solapur, Maharashtra',
  founder: 'Shrinivas Kondur',
  founderInitials: 'SK',
  founderBio:
    'Jay New City Unisex Salon was founded by Shrinivas Kondur on 22 April 2015. Since its establishment, the salon has aimed to provide professional beauty, grooming, and hair care services for both men and women.',
  address: 'Near H N College, Ekta Nagar MIDC Road, Ashok Chowk, Solapur-413006, Maharashtra',
  shortLocation: 'Ashok Chowk, Solapur',
  mapsUrl: 'https://maps.app.goo.gl/kHS8sBXg1YQK5aZa8',
  phones: [
    { display: '70203 13128', tel: '+917020313128', wa: '917020313128' },
    { display: '77095 94555', tel: '+917709594555', wa: '917709594555' },
  ],
  whatsappPrimary: {
    display: '77095 94555',
    number: '917709594555',
  },
  whatsappSecondary: {
    display: '70203 13128',
    number: '917020313128',
  },
  hours: {
    regularLabel: 'Monday - Sunday',
    regularTime: '08:30 AM – 09:00 PM',
    saturdayLabel: 'Saturday',
    saturdayTime: '10:30 AM – 05:00 PM',
  },
} as const;

export const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'booking', label: 'Booking' },
  { id: 'contact', label: 'Contact' },
];

export interface ServiceCategory {
  id: string;
  index: string;
  name: string;
  description: string;
  featuredDark?: boolean;
  iconKey:
    | 'scissors'
    | 'razor'
    | 'palette'
    | 'sparkles'
    | 'droplets'
    | 'crown'
    | 'wind';
  services: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'haircut-styling',
    index: '01',
    name: 'Haircut & Styling',
    description: 'Precision cutting, finishing, and everyday styling tailored for men, women, and children.',
    iconKey: 'scissors',
    services: [
      'Regular Haircut',
      'Premium Haircut',
      'Kids Haircut',
      'Hair Styling',
      'Hair Setting',
      'Hair Wash',
      'Haircut + Hair Wash',
      'Head Shave',
      'Zero Haircut',
    ],
  },
  {
    id: 'beard-shaving',
    index: '02',
    name: 'Beard & Shaving',
    description: 'Crisp contours, hot-towel clean shaves, beard shaping, and conditioning rituals.',
    iconKey: 'razor',
    services: [
      'Regular Beard Trim',
      'Premium Beard Styling',
      'Beard Shape',
      'French Beard Styling',
      'Full Beard Trim',
      'Clean Shave',
      'Premium Shave',
      'Beard Wash',
      'Beard Colour',
    ],
  },
  {
    id: 'hair-colour',
    index: '03',
    name: 'Hair Colour',
    description: 'Natural coverage and expressive fashion tones crafted with skin-conscious formulas.',
    iconKey: 'palette',
    services: [
      'Global Hair Colour',
      'Grey Hair Coverage',
      'Fashion Hair Colour',
      'Highlights',
      'Brown Hair Colour',
      'Burgundy Hair Colour',
      'Black Hair Colour',
      'Ammonia-Free Hair Colour',
    ],
  },
  {
    id: 'hair-treatments',
    index: '04',
    name: 'Hair Treatments',
    description: 'Restorative scalp therapies, smoothing rituals, and targeted repair for resilient hair.',
    iconKey: 'sparkles',
    services: [
      'Hair Spa',
      'Dandruff Treatment',
      'Anti-Hair Fall Treatment',
      'Hair Repair Treatment',
      'Keratin Treatment',
      'Hair Smoothening',
      'Hair Straightening',
      'Protein Treatment',
      'Deep Conditioning',
      'Scalp Treatment',
      'Hair Rebonding',
    ],
  },
  {
    id: 'facial-skin-care',
    index: '05',
    name: 'Facial & Skin Care',
    description: 'Purifying cleanups, de-tan care, and radiant hydra facials for fresh, balanced skin.',
    iconKey: 'droplets',
    services: [
      'Regular Cleanup',
      'Fruit Facial',
      'Gold Facial',
      'Diamond Facial',
      'Silver Facial',
      'Pearl Facial',
      'De-Tan Facial',
      'Hydra Facial',
      'Premium Hydra Facial',
      'Face Bleach',
    ],
  },
  {
    id: 'groom-packages',
    index: '06',
    name: 'Groom Packages',
    description: 'Curated wedding, engagement, and celebration grooming suites prepared for landmark days.',
    featuredDark: true,
    iconKey: 'crown',
    services: [
      'Basic Groom Package',
      'Premium Groom Package',
      'Royal Groom Package',
      'Pre-Wedding Groom Package',
      'Wedding Day Groom Package',
      'Engagement Groom Package',
      'Party Grooming Package',
      'Haircut + Beard + Facial',
      'Haircut + Shave + Cleanup',
      'Complete Grooming Package',
    ],
  },
  {
    id: 'head-massage',
    index: '07',
    name: 'Head Massage',
    description: 'Calming scalp and oil massage sessions designed to ease tension and restore comfort.',
    iconKey: 'wind',
    services: [
      'Regular Head Massage',
      'Oil Head Massage',
      'Relaxing Head Massage',
      'Premium Head Massage',
      'Head Massage + Hair Wash',
    ],
  },
];

export const ALL_SERVICES_LIST: string[] = SERVICE_CATEGORIES.flatMap((c) => c.services);

export const MARQUEE_ITEMS: string[] = [
  'HAIRCUT & STYLING',
  'BEARD & SHAVING',
  'HAIR COLOUR',
  'HAIR TREATMENTS',
  'FACIAL & SKIN CARE',
  'GROOM PACKAGES',
  'HEAD MASSAGE',
  'PRE-WEDDING SHOOT ALSO AVAILABLE',
];

export function buildWhatsAppUrl(message?: string, targetNumber: string = SALON_INFO.whatsappPrimary.number): string {
  const base = `https://wa.me/${targetNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function formatTimeSlot(minutesFromMidnight: number): string {
  const hours24 = Math.floor(minutesFromMidnight / 60);
  const mins = minutesFromMidnight % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const hStr = String(hours12).padStart(2, '0');
  const mStr = String(mins).padStart(2, '0');
  return `${hStr}:${mStr} ${period}`;
}

export function isSaturdayDateString(dateStr: string): boolean {
  if (!dateStr) return false;
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return false;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.getDay() === 6;
}

/**
 * Generates 30-minute appointment slots.
 * Normal days: 08:30 AM – 08:30 PM
 * Saturdays:   10:30 AM – 04:30 PM
 */
export function getAvailableTimeSlots(dateStr: string): string[] {
  const isSat = isSaturdayDateString(dateStr);
  const startMin = isSat ? 10 * 60 + 30 : 8 * 60 + 30;
  const endMin = isSat ? 16 * 60 + 30 : 20 * 60 + 30;
  const slots: string[] = [];
  for (let m = startMin; m <= endMin; m += 30) {
    slots.push(formatTimeSlot(m));
  }
  return slots;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatReadableDate(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function isValidPageRoute(value: string): value is PageRoute {
  return ['home', 'about', 'services', 'reviews', 'booking', 'contact'].includes(value);
}
