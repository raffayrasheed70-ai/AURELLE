// Every photograph on the site is listed here. All are free Unsplash photos.
// Swap an id (or return your own URL from `url`) to replace photography site-wide.
export const url = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const p = (id, alt) => ({ id, alt });

export const IMG = {
  hero: p('1566073771259-6a8506099945', 'Resort swimming pool in daylight'),
  exteriorMountain: p('1445019980597-93fa8acb246c', 'Sun loungers in front of hotel buildings near a mountain'),
  poolPalms: p('1549294413-26f195200c16', 'Wooden loungers beside a pool ringed with palms'),
  poolBench: p('1520250497591-112f2f40a3f4', 'Bench beside a resort swimming pool'),
  resortLake: p('1782392487710-38efdf25e93c', 'Resort with palm trees, a lake and outdoor seating'),
  palmsPool: p('1610641818989-c2051b5e2cfd', 'Green palms beside a swimming pool'),

  lobby: p('1782890790046-2aefb0b503cb', 'Hotel lobby with lounge seating and reception desk'),
  reception: p('1759038085950-1234ca8f5fed', 'Reception desk with wooden furniture'),
  lounge: p('1621293954908-907159247fc8', 'Lounge with designer furniture and wood walls'),

  roomGarden: p('1611892440504-42a792e24d32', 'Bedroom with a wooden bed and private garden view'),
  roomLinen: p('1618773928121-c32242e63f39', 'White bed linen with cushions'),
  roomGrey: p('1629140727571-9b5c6f6267b4', 'White bed with a grey pillow'),
  roomSheers: p('1759328257280-28bdb3050be3', 'Sunlight through sheer curtains in a hotel room'),
  suiteSofa: p('1578683010236-d716f9a3f461', 'Suite bed beside a sectional sofa'),
  suiteWood: p('1590381105924-c72589b9ef3f', 'Wood-panelled room with bed and lamps'),
  suiteWhite: p('1631049552057-403cdb8f0658', 'Crisp white bed linen'),
  suiteGardenView: p('1781572725438-ac8c41476752', 'Bedroom with a large bed and garden view'),
  presidential: p('1778205015308-1ed324aea202', 'Bedroom with a large bed and marble accent wall'),
  livingRoom: p('1583847268964-b28dc8f51f92', 'Living room with a large window'),
  roomBright: p('1631049307264-da0ec9d70304', 'Freshly made bed with white linen'),
  roomTimber: p('1765547090903-348b711f0eee', 'Bedroom with timber accents and natural light'),
  villa: p('1782397132095-668ba93778b4', 'Beach resort villas with a pool and the ocean'),
  villaDeck: p('1783101514857-7e50266c60b8', 'Infinity pool above the ocean with loungers'),

  poolSunset: p('1758192838598-a1de4da5dcaf', 'Infinity pool at sunset with palm trees'),
  poolBay: p('1543489822-c49534f3271f', 'Infinity pool overlooking a blue bay'),
  poolOcean: p('1772064901616-00264a6c4104', 'Infinity pool facing the ocean at sunset'),
  poolTerrace: p('1551882547-ff40c63fe5fa', 'Large pool surrounded by palm trees'),
  seaPool: p('1540541338287-41700207dee6', 'Swimming pool beside the ocean'),
  beach: p('1602002418816-5c0aeef426aa', 'Two loungers on white sand under palms'),
  coast: p('1523496922380-91d5afba98a3', 'Aerial view of a boat on clear water'),

  diningRoom: p('1766832255363-c9f060ade8b0', 'Dining tables set in an intimate restaurant'),
  diningDim: p('1687648431656-da99da578d50', 'Candle-lit dining room with white tablecloths'),
  diningLong: p('1562050344-f7ad946cee35', 'Long table set with plates, candles and glassware'),
  diningGlass: p('1509710398975-6454dcdf049f', 'Stemmed glass in soft focus'),
  diningLights: p('1770736929333-4fb8cd5a1657', 'Restaurant interior with hanging lights'),

  spaStones: p('1600334089648-b0d9d3028eb2', 'Hot stone treatment on a massage table'),
  spaCandles: p('1620733723572-11c53f73a416', 'Reed diffuser, rolled towel and candles'),
  spaRitual: p('1600334129128-685c5582fd35', 'Hot stone massage with white flowers'),
  spaRest: p('1544161515-4ab6ce6db874', 'Guest resting face down during a massage'),

  gym: p('1757924284732-4189190321cf', 'Gym with treadmills and large windows'),
  events: p('1775126964424-913480443772', 'Table set for a wedding reception'),
  banquet: p('1763429338698-439aa108e7fb', 'Event hall set for a banquet'),
  ceremony: p('1769812344081-92b3e2ac39c0', 'Outdoor ceremony with flowers and chairs'),
};
