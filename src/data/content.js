import { IMG } from './images';

export const EXPERIENCES = [
  { id: 'dining', name: 'Fine Dining', image: IMG.diningRoom, short: 'Seasonal tasting menus by candlelight.',
    long: 'At Maré, our chefs cook what the coast and the kitchen garden offer that morning. Seven courses, a cellar of four hundred labels, and no reason to hurry.', hours: 'Daily, 7:00 pm to 11:00 pm' },
  { id: 'spa', name: 'Luxury Spa', image: IMG.spaStones, short: 'Rituals with warm stone, sea salt and citrus.',
    long: 'Six treatment suites, a hammam and a quiet garden. Our signature ritual uses warmed stones and oils pressed from local citrus.', hours: 'Daily, 9:00 am to 8:00 pm' },
  { id: 'pool', name: 'Infinity Pool', image: IMG.poolSunset, short: 'Forty metres of water that meets the sea.',
    long: 'A heated pool on the cliff edge, with shaded cabanas, chilled towels and a bar that comes to you.', hours: 'Daily, 7:00 am to sunset' },
  { id: 'fitness', name: 'Fitness Center', image: IMG.gym, short: 'Light-filled studio with personal trainers.',
    long: 'Technogym equipment, sunrise yoga on the terrace and trainers on request. Towels, water and fruit are always ready.', hours: 'Open 24 hours to residents' },
  { id: 'events', name: 'Private Events', image: IMG.events, short: 'Weddings and gatherings, composed with care.',
    long: 'From a dinner for eight to a celebration for two hundred, one dedicated planner sees every detail from first call to last toast.', hours: 'By arrangement' },
];

// Placeholder reviews. Replace with real, permitted guest reviews before launch.
export const TESTIMONIALS = [
  { quote: 'The team remembered how we take our coffee by the second morning. Quiet, unforced attention from start to finish.', name: 'Sample guest A', country: 'United Kingdom', stars: 5 },
  { quote: 'We woke to the sea and fell asleep to it. The villa was the most restful place we have stayed together.', name: 'Sample guest B', country: 'Japan', stars: 5 },
  { quote: 'Dinner at Maré alone would justify the journey. The spa the next morning made it impossible to leave.', name: 'Sample guest C', country: 'United Arab Emirates', stars: 5 },
  { quote: 'Beautiful rooms and a thoughtful staff. We only wished we had booked one more night.', name: 'Sample guest D', country: 'Australia', stars: 4 },
];

export const OFFERS = [
  { id: 'weekend', name: 'Weekend Escape', image: IMG.poolPalms, discount: 0.15, minNights: 2, text: 'Two nights with breakfast and late checkout.' },
  { id: 'romance', name: 'Romantic Getaway', image: IMG.beach, discount: 0.10, minNights: 2, text: 'Champagne on arrival and dinner for two on the terrace.' },
  { id: 'luxury', name: 'Luxury Stay Package', image: IMG.villaDeck, discount: 0.20, minNights: 4, text: 'Four nights or more with daily spa access and transfers.' },
];

export const GALLERY_CATEGORIES = ['All', 'Exterior', 'Rooms', 'Pool', 'Restaurant', 'Spa', 'Landscapes'];
const g = (category, ...imgs) => imgs.map((i) => ({ ...i, category }));
export const GALLERY = [
  ...g('Exterior', IMG.hero, IMG.exteriorMountain),
  ...g('Rooms', IMG.presidential, IMG.roomGarden),
  ...g('Pool', IMG.poolBay, IMG.poolOcean),
  ...g('Restaurant', IMG.diningDim, IMG.diningLights),
  ...g('Spa', IMG.spaCandles, IMG.spaRitual),
  ...g('Landscapes', IMG.coast, IMG.seaPool),
  ...g('Exterior', IMG.resortLake, IMG.poolPalms),
  ...g('Rooms', IMG.suiteWood, IMG.roomSheers),
  ...g('Pool', IMG.poolTerrace), ...g('Restaurant', IMG.diningLong), ...g('Spa', IMG.spaRest), ...g('Landscapes', IMG.beach),
];

export const MENU = [
  { course: 'To begin', items: [['Raw scallop, green citrus, fennel pollen', 28], ['Heirloom tomato, smoked ricotta, basil oil', 22]] },
  { course: 'From sea and land', items: [['Line-caught sea bass, saffron, sea herbs', 46], ['Lamb saddle, black garlic, young carrot', 52], ['Wild mushroom risotto, aged parmesan', 34]] },
  { course: 'To finish', items: [['Amalfi lemon tart, burnt meringue', 18], ['Dark chocolate, olive oil, sea salt', 19]] },
];

export const CONTACT = {
  address: '1 Aurelle Cove, Amalfi Coast, Italy',
  phone: '+1 (555) 010-2040',
  email: 'stay@aurelle.example',
  lat: 40.634, lng: 14.602,
};
