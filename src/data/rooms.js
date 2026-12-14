import { IMG } from './images';

export const AMENITIES = ['King bed', 'Rain shower', 'Nespresso bar', 'Evening turndown', 'High-speed Wi-Fi', '24-hour in-room dining'];

export const ROOMS = [
  { slug: 'deluxe-room', name: 'Deluxe Room', category: 'Room', view: 'Garden', price: 320, guests: 2, size: 42, inventory: 18,
    short: 'A calm garden-facing room with hand-finished oak and soft Italian linen.',
    long: 'Morning light arrives through the garden. The Deluxe Room pairs hand-finished oak with stone and washed linen, with a deep window seat made for slow coffee and unhurried reading.',
    images: [IMG.roomGarden, IMG.roomLinen, IMG.roomGrey, IMG.roomSheers], extras: ['Garden terrace', 'Window daybed'] },
  { slug: 'executive-suite', name: 'Executive Suite', category: 'Suite', view: 'City', price: 540, guests: 3, size: 68, inventory: 10,
    short: 'A separate lounge, a writing desk and quiet space to work or retreat.',
    long: 'Two rooms, one unbroken sense of ease. A generous lounge opens to a walnut writing desk, while the bedroom closes away entirely for true rest.',
    images: [IMG.suiteSofa, IMG.suiteWood, IMG.suiteWhite, IMG.suiteGardenView], extras: ['Separate lounge', 'Walnut writing desk', 'Club lounge access'] },
  { slug: 'presidential-suite', name: 'Presidential Suite', category: 'Suite', view: 'Ocean', price: 1450, guests: 4, size: 180, inventory: 2,
    short: 'Our most private residence, with a dining salon and dedicated butler.',
    long: 'The entire top floor corner, wrapped in marble and light. A dining salon seats eight, the terrace follows the line of the coast, and a butler anticipates the rest.',
    images: [IMG.presidential, IMG.lounge, IMG.livingRoom, IMG.roomBright], extras: ['Private butler', 'Dining salon', 'Wraparound terrace', 'Airport transfers'] },
  { slug: 'ocean-view-villa', name: 'Ocean View Villa', category: 'Villa', view: 'Ocean', price: 980, guests: 4, size: 140, inventory: 6,
    short: 'A standalone villa with a plunge pool set above the water.',
    long: 'Steps from the shore and entirely your own. Sliding walls open the villa to the sea breeze, and the plunge pool meets the horizon without interruption.',
    images: [IMG.villa, IMG.villaDeck, IMG.roomTimber, IMG.beach], extras: ['Private plunge pool', 'Outdoor shower', 'Buggy service'] },
  { slug: 'garden-junior-suite', name: 'Garden Junior Suite', category: 'Suite', view: 'Garden', price: 430, guests: 3, size: 56, inventory: 8,
    short: 'An open-plan suite that spills onto a planted courtyard.',
    long: 'Designed around a courtyard of olive and jasmine, this open-plan suite blurs the line between indoors and out.',
    images: [IMG.suiteGardenView, IMG.roomGarden, IMG.roomSheers, IMG.palmsPool], extras: ['Private courtyard', 'Freestanding bath'] },
  { slug: 'family-residence', name: 'Family Residence', category: 'Villa', view: 'Pool', price: 760, guests: 6, size: 120, inventory: 4,
    short: 'Two bedrooms and a shared living room a few steps from the pool.',
    long: 'Room for everyone, without compromise. Two bedrooms share a living and dining space that opens straight onto the pool gardens.',
    images: [IMG.roomTimber, IMG.livingRoom, IMG.roomBright, IMG.poolTerrace], extras: ['Two bedrooms', 'Kitchenette', 'Pool access'] },
];

export const getRoom = (slug) => ROOMS.find((r) => r.slug === slug);
