/* ============================================================
   JHIGU CASA — CONTENT MODEL
   The single source of truth for every word and number on the
   site. Copy is deliberately spare. Room dimensions come from the
   on-site survey; any cell left blank there stays `null` and
   simply doesn't render.
   ============================================================ */

import { scene } from './scenes'

export const brand = {
  name: 'Jhigu Casa',
  devanagari: 'Jhigu', // brand word (romanised, matches the logo)
  slogan: 'Our home is your home',
  place: 'Kirtipur · Kathmandu Valley',
  mapsUrl: 'https://maps.app.goo.gl/Z8WgZmFKBXNuZYRj9',
  // The booking / reservation app — "Reserve a stay" & "Enquire" redirect here.
  bookingUrl: 'https://jhigucasa-nonprod.web.app',
  // Where booking requests are emailed. Each enquiry is saved to Firestore
  // and a Cloud Function emails it here as a table — no third-party relay.
  enquiryTo: 'jhigucasa@gmail.com',
  phone: '+977 974-9496286',
  // the other lines the house answers on — mobile, then the landline
  phoneAlt: '+977 985-1083236',
  phoneAltTel: '+9779851083236',
  landline: '01-4331812',
  landlineTel: '+97714331812',
  whatsapp: 'https://wa.me/9779749496286',
  // Viber click-to-chat, same number as WhatsApp.
  viber: 'viber://chat?number=%2B9779749496286',
  email: 'jhigucasa@gmail.com',
  emailInfo: 'info@jhigucasa.com',
  socials: [
    { label: 'Instagram', handle: '@jhigu_casa', href: 'https://www.instagram.com/jhigu_casa?igsh=MThoamxvcnprNmM5bA==' },
    { label: 'Facebook', handle: 'Jhigu Casa', href: 'https://www.facebook.com/profile.php?id=61591259409768' },
    { label: 'TikTok', handle: '@jhigu_casa', href: 'https://www.tiktok.com/@jhigu_casa?_r=1&_t=ZS-97ls1s9RhPY' },
    { label: 'WhatsApp', handle: '+977 974-9496286', href: 'https://wa.me/9779749496286' },
    { label: 'Viber', handle: '+977 974-9496286', href: 'viber://chat?number=%2B9779749496286' },
  ],
}

/* The emotional centre of the whole site. */
export const meaning = {
  jhigu: { word: 'Jhigu', roman: 'Jhigu', means: 'Our' },
  casa: { word: 'Casa', roman: 'Casa', means: 'Home' },
  together: 'Our Home',
}

/* The Namaste welcome — a warm, full introduction to the house and
   its town, spread into themed blocks so it never reads as a wall. */
export const welcome = {
  greeting: { newa: '𑐖𑐸𑐖𑐮𑐜𑐵', devanagari: 'नमस्ते', roman: 'Namaste' },
  lede: 'JhiguCasa Home Stay welcomes you to the historic and culturally vibrant town of Kirtipur, where Newari heritage, peaceful neighborhoods, and warm hospitality come together. Built in traditional red-brick Newari architecture with carved wooden windows, JhiguCasa offers an authentic cultural stay with modern comfort and safety.',
  blocks: [
    {
      k: 'Heritage within minutes',
      t: 'Surrounded by Kirtipur’s most iconic landmarks — Bagh Bhairab Temple, Uma Maheshwar Temple, Adinath Lokeshwar Temple, Jal Binayak Temple, and Tsoknyi Gechak Ling — guests can experience the town’s deep spiritual and cultural roots within minutes.',
    },
    {
      k: 'Leisure & adventure',
      t: 'JhiguCasa is close to Whoopee Land Water Park, Chandragiri Hill Top, Indradaha Lake, Chobhar Gorge, the lively Kho Kho Ground, and the only cricket stadium within walking distance. Essential facilities like the Kirtipur Burn Center Hospital and Kirtipur Hospital are also nearby, ensuring convenience and peace of mind.',
    },
    {
      k: 'For food lovers & scholars',
      t: 'We are a stone’s throw from two of Kirtipur’s most beloved eateries: Sa:Sa Newari Restaurant, known for its authentic Newa flavors, and Lahana Restaurant, celebrated for its heritage-style ambiance. We are also within walking distance of Tribhuvan University — ideal for students, researchers and academic visitors.',
    },
    {
      k: 'Trails & nature',
      t: 'Kirtipur is a gateway to beautiful nature trails. The popular Champadevi Trek begins close by, with forest paths and stunning Himalayan views. Other routes include Hattiban–Phulchoki, the Chobhar–Taudaha Nature Walk, and the Chandragiri–Thankot Ridge Trail — a perfect base for hikers.',
    },
    {
      k: 'Cared for, around the clock',
      t: 'Managed by a family with over a decade of professional Airbnb hosting experience in the USA, JhiguCasa ensures a clean, secure and homely environment — 24/7 surveillance, reliable staff support, a fully equipped kitchen, and easy access to Kirtipur Gate and Tribhuvan International Airport.',
    },
  ],
  close: 'Whether you’re here for culture, food, adventure, academia or events — our home is truly your home.',
}

/* What you'll find in each kind of room — representative comforts,
   the same across our suites. (Confirm/adjust per suite as needed.) */
export const roomFeatures = {
  R: {
    label: 'Bedroom',
    items: ['Comfortable bed, fresh linens', 'Wardrobe & cloth hangers', 'Wall-mounted TV', 'Table, chairs & reading lamp'],
  },
  B: {
    label: 'Restroom',
    items: ['Hot & cold shower', 'Wash basin & mirror', 'Fresh towels', 'Hair dryer'],
  },
  K: {
    label: 'Kitchen',
    items: ['Cookware & utensils', 'Dishwasher', 'Hot & cold water', 'Water filter (RO)', 'Exhaust fan', 'Microwave'],
  },
  S: { label: 'Living space', items: ['Sofa & seating', 'Warm daylight', 'Room to gather'] },
  M: { label: 'Master retreat', items: ['King bed', 'Wardrobe', 'Private sitting area'] },
}

/* First, Second, Third … for naming each bedroom in a suite. */
export const ORDINALS = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth']

/* Per-bed facts, the same across every suite. */
export const bed = { size: `5' × 7'` }

/* Prices already include tax — shown with this note so guests know. */
export const taxNote = 'incl. tax'

/* Real DSLR room photography, filed by suite folder. Filenames are the
   owner's readable labels (room number, "washroom", "kitchen"), so every
   path is URL-encoded — several folders and files contain spaces, an
   ampersand, or mixed-case extensions. Each constant points at a real
   file under public/images/rooms/. */
const room = (folder, file) =>
  `/images/rooms/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`

// Bagh Bhairab 100 — rooms 101 & 102 + kitchen
const bagh = {
  r1: room('Bagh bhairrab', '101.webp'),
  r3: room('Bagh bhairrab', '102.webp'),
  bath: room('Bagh bhairrab', '101 washroom.jpeg'),
  bath2: room('Bagh bhairrab', '102 washroom.webp'),
  kitchen: room('Bagh bhairrab', 'kitchen.webp'),
}
// Nagarkot 150 — rooms 151, 152 & 154 + kitchen
// (151 and 154 share one washroom — the file is literally named so)
const nag = {
  r1: room('Nagarkot vista', '151.webp'),
  r2: room('Nagarkot vista', '152.jpeg'),
  r3: room('Nagarkot vista', '154.webp'),
  bath: room('Nagarkot vista', '151 & 154 combined washroom.webp'),
  bath152: room('Nagarkot vista', '152 washroom.webp'),
  kitchen: room('Nagarkot vista', 'kitchen.jpeg'),
}
// Chandragiri 200 — rooms 201 & 202 + kitchen
const chan = {
  r1: room('chandragiri', '201.webp'),
  r2: room('chandragiri', '202.webp'),
  bath: room('chandragiri', '201 washroom.webp'),
  bath2: room('chandragiri', '202 washroom.webp'),
  kitchen: room('chandragiri', 'kitchen.jpeg'),
}
// Champadevi 250 — rooms 251 & 252 + kitchen
const cham = {
  r1: room('champadevi', '251.jpg'),
  r2: room('champadevi', '252.jpeg'),
  bath: room('champadevi', '251 washroom.jpg'),
  bath2: room('champadevi', '252 washroo.webp'),
  kitchen: room('champadevi', 'kitchen.webp'),
}
// Adinath 300 — rooms 301 & 302 (kitchen photo borrows Chandragiri's)
const adi = {
  r1: room('adinath adobe', '301.webp'),
  r3: room('adinath adobe', '302.jpg'),
  bath: room('adinath adobe', '301 washroom.webp'),
  bath2: room('adinath adobe', '302 washroom.webp'),
}
// Jal Binayak 350 — rooms 351 & 352
const jal = {
  r1: room('jal binayak', '351.JPG'),
  r2: room('jal binayak', '352.jpeg'),
  bath: room('jal binayak', '351 washroom.jpg'),
  bath2: room('jal binayak', '352 washroom.webp'),
}
// Uma Maheshwor 400 — room 401
const uma = {
  r1: room('uma maheshwor', '401.webp'),
  bath: room('uma maheshwor', '401 washroom.JPG'),
}

/* ------------------------------------------------------------------
   MEASURED ROOM PLANS — from the on-site survey (feet ' inches ").
   `ac` marks air-conditioned suites. `rest` is the attached restroom.
   Cells the survey left blank (or that need re-checking) are `null`
   and simply don't render — we never guess a dimension.
   ------------------------------------------------------------------ */
export const roomPlan = {
  'bagh-bhairab': {
    ac: true,
    rooms: [
      { code: '101', type: 'R', price: 12, size: `8'8" × 12'3"`, img: bagh.r1, rest: `7'7" × 7'11"`, restImg: bagh.bath },
      { code: '102', type: 'R', price: 15, size: `12'9" × 10'1"`, img: bagh.r3, rest: `6'3" × 6'2"`, restImg: bagh.bath2 },
      { code: '100', type: 'K', size: `7'3" × 23'6"`, img: bagh.kitchen },
    ],
  },
  'nagarkot-vista': {
    ac: true,
    rooms: [
      { code: '151', type: 'R', price: 20, beds: 2, size: `12' × 13'7"`, img: nag.r1, rest: `6'7" × 4'6"`, restImg: nag.bath },
      { code: '152', type: 'R', price: 24, beds: 2, size: `15'11" × 16'5"`, img: nag.r2, rest: `3'8" × 5'8"`, restImg: nag.bath152 },
      // 154 shares 151's washroom — confirmed by the on-site photo,
      // filed as "151 & 154 combined washroom". Size held back until measured.
      { code: '154', type: 'R', price: 20, beds: 2, size: null, img: nag.r3, rest: null, restImg: nag.bath },
      { code: '153', type: 'K', size: `19'10" × 15'11"`, img: nag.kitchen },
    ],
  },
  chandragiri: {
    ac: false,
    rooms: [
      { code: '201', type: 'R', price: 12, size: null, img: chan.r1, rest: `7'6" × 4'3"`, restImg: chan.bath },
      { code: '202', type: 'R', price: 15, size: `13' × 10'1"`, img: chan.r2, rest: `6'8" × 6'3"`, restImg: chan.bath2 },
      { code: '200', type: 'K', size: `27'1" × 7'1"`, img: chan.kitchen },
    ],
  },
  champadevi: {
    ac: true,
    rooms: [
      { code: '251', type: 'R', price: 20, size: `13'2"`, img: cham.r1, rest: null, restImg: cham.bath },
      { code: '252', type: 'R', price: 20, size: `13'10" × 13'5"`, img: cham.r2, rest: `4'10" × 4'2"`, restImg: cham.bath2 },
      { code: '253', type: 'K', size: `11'10" × 11'9"`, img: cham.kitchen },
    ],
  },
  'adinath-abode': {
    ac: false,
    rooms: [
      { code: '301', type: 'R', price: 12, size: `12'5" × 9'11"`, img: adi.r1, rest: `7'10" × 6'5"`, restImg: adi.bath },
      { code: '302', type: 'R', price: 15, size: `13'2" × 9'`, img: adi.r3, rest: `7'8" × 4'10"`, restImg: adi.bath2 },
      // The survey numbered this kitchen 301, which now belongs to a
      // bedroom — its number is held back until the owner confirms it.
      { code: null, type: 'K', size: null, img: chan.kitchen },
    ],
  },
  'jal-binayak': {
    rooms: [
      { code: '351', type: 'R', price: 10, size: `12'10" × 11'6"`, img: jal.r1, rest: `8'3" × 4'10"`, restImg: jal.bath, balcony: `13'5" × 16'` },
      { code: '352', type: 'R', price: 14, beds: 2, size: `12'8" × 11'6"`, img: jal.r2, rest: `6'8" × 4'10"`, restImg: jal.bath2 },
    ],
  },
  'uma-maheshwor': {
    rooms: [
      { code: '401', type: 'R', price: 12, size: `13'5" × 9'3"`, img: uma.r1, rest: `7'6" × 4'10"`, restImg: uma.bath },
      { code: '402', type: 'R', price: 15, size: null, img: uma.r1, rest: null, restImg: uma.bath },
    ],
  },
}


// Build the room-chip list from a suite's real counts.
const mkRooms = (prefix, no, beds, baths, kitchen) => {
  const out = []
  const base = Number(no)
  let n = 0
  for (let i = 0; i < beds; i++) out.push({ code: `${prefix}-${base + ++n}R`, type: 'R' })
  for (let i = 0; i < baths; i++) out.push({ code: `${prefix}-${base + ++n}B`, type: 'B' })
  if (kitchen) out.push({ code: `${prefix}-${base + ++n}K`, type: 'K' })
  return out
}

export const suites = [
  {
    id: 'bagh-bhairab',
    name: 'Bagh Bhairab Terrace',
    suiteNo: '100',
    namesake: 'Bagh Bhairab — the tiger-god who guards the old town',
    line: 'Where Kirtipur’s rooftops catch the first light.',
    beds: 2, baths: 2, kitchen: true,
    guests: { adults: 4, kids: 2 },
    area: 472,
    price: 27,
    rooms: mkRooms('B', '100', 2, 2, true),
    images: [bagh.r1, bagh.r3, bagh.bath, bagh.bath2, bagh.kitchen],
    ambient: null,
  },
  {
    id: 'nagarkot-vista',
    name: 'Nagarkot Vista',
    suiteNo: '150',
    namesake: 'Nagarkot — where Nepal watches the Himalaya turn gold',
    line: 'Made for the stillness just after sunrise.',
    beds: 3, baths: 2, kitchen: true,
    guests: { adults: 11, kids: 3 },
    area: 975,
    price: 64,
    rooms: mkRooms('N', '150', 3, 2, true),
    images: [nag.r1, nag.r2, nag.r3, nag.kitchen],
    ambient: null,
  },
  {
    id: 'chandragiri',
    name: 'Chandragiri Hilltop',
    suiteNo: '200',
    namesake: 'Chandragiri — the ridge the valley’s founders first gazed from',
    line: 'Wide windows that lean toward the far Himalaya.',
    beds: 2, baths: 2, kitchen: true,
    guests: { adults: 4, kids: 2 },
    area: 519,
    price: 27,
    rooms: mkRooms('C', '200', 2, 2, true),
    images: [chan.r1, chan.r2, chan.bath, chan.bath2, chan.kitchen],
    ambient: null,
  },
  {
    id: 'champadevi',
    name: 'Champadevi Heights',
    suiteNo: '250',
    namesake: 'Champadevi — a pilgrim’s peak on the southern rim',
    line: 'The hush of the mountain, kept indoors.',
    beds: 2, baths: 2, kitchen: true,
    guests: { adults: 4, kids: 2 },
    area: 525,
    price: 40,
    rooms: mkRooms('C', '250', 2, 2, true),
    images: [cham.r1, cham.r2, cham.bath, cham.bath2, cham.kitchen],
    ambient: null,
  },
  {
    id: 'adinath-abode',
    name: 'Adinath Abode',
    suiteNo: '300',
    namesake: 'Adinath Lokeshwar — the red temple on the Chobhar hill',
    line: 'Rooms kept as calm as an old pilgrimage.',
    beds: 2, baths: 2, kitchen: true,
    guests: { adults: 4, kids: 2 },
    area: 541,
    price: 27,
    rooms: mkRooms('A', '300', 2, 2, true),
    images: [adi.r1, adi.r3, adi.bath, adi.bath2],
    ambient: null,
  },
  {
    id: 'jal-binayak',
    name: 'Jal Binayak Haven',
    suiteNo: '350',
    namesake: 'Jal Binayak — the riverside Ganesh at the Chobhar gorge',
    line: 'Soft green light, pale wood, linens like a held breath.',
    beds: 2, baths: 2, kitchen: false,
    guests: { adults: 6, kids: 2 },
    area: 620,
    price: 24,
    rooms: mkRooms('J', '350', 2, 2, false),
    images: [jal.r1, jal.r2, jal.bath, jal.bath2],
    ambient: null,
  },
  {
    id: 'uma-maheshwor',
    name: 'Uma Maheshwor Heritage',
    suiteNo: '400',
    namesake: 'Uma Maheshwar — Shiva and Parvati enthroned above Kirtipur',
    line: 'Carved warmth, and the whole valley laid out below.',
    beds: 2, baths: 2, kitchen: false,
    guests: { adults: 4, kids: 2 },
    area: 541,
    price: 27,
    rooms: mkRooms('U', '400', 2, 2, false),
    images: [uma.r1, uma.bath],
    ambient: null,
  },
]

/* Every suite is named for a nearby temple or peak, and carries the
   same Sanskrit blessing — गृहं अतिथिसुखाय, "a home for the happiness
   of the guest." The lore below is drawn from the framed histories
   that hang in each suite. */
export const suiteMotto = { deva: 'गृहं अतिथिसुखाय', roman: 'a home for the happiness of the guest' }

export const suiteLore = {
  'bagh-bhairab': {
    story: 'Named for the historic Bagh Bhairab Temple it overlooks, this 16th-century sanctuary honours Bagh Bhairab — the tiger incarnation of Lord Shiva. Locals believe he watches over Kirtipur, guarding its people and its heritage.',
    highlights: [
      'A three-tiered pagoda crowned with 18 gilded pinnacles',
      'The wide, open-mouthed idol of Bagh Bhairab',
      'Circle the shrine 108 times, and success is said to follow',
      'Swords from the Battle of Kirtipur are kept within',
    ],
  },
  'nagarkot-vista': {
    story: 'Perched high on a ridge east of Kathmandu, Nagarkot is a tranquil escape with panoramic views of the Himalaya. Its serene dawns and breathtaking sunrises make it a place for reflection and rejuvenation.',
    highlights: [
      'One of Nepal’s most famed sunrise destinations',
      'Sweeping views of the Himalaya — Everest on clear days',
    ],
  },
  'chandragiri': {
    story: 'At 2,551 metres, Chandragiri is where devotion meets discovery. The shrine of Bhaleshwor Mahadev draws pilgrims, while sweeping views of the valley and Himalaya inspire every traveller — the summit reached by a modern cable car.',
    highlights: [
      'The revered shrine of Bhaleshwor Mahadev',
      'Panoramic Himalayan views, Everest on clear days',
      'A cable-car ascent from valley to summit',
      'Beloved by pilgrims and trekkers alike',
    ],
  },
  'champadevi': {
    story: 'Champadevi, on a ridge south of Kathmandu, offers solitude and sublime panoramas. A sacred trek leads to a serene summit shrine with expansive views of the valley and beyond — ideal for reflection and rejuvenation.',
    highlights: [
      'The ridge shrine of Champadevi',
      'Panoramic valley views',
      'A beloved pilgrimage and hiking trail',
    ],
  },
  'adinath-abode': {
    story: 'Nestled in the serene heights of Kirtipur, Adinath Temple is a sanctuary of peace dedicated to Avalokiteshvara — known to locals as Adinath. Its iconic white dome blends Buddhist and Hindu traditions.',
    highlights: [
      'Dedicated to Avalokiteshvara, the deity of compassion',
      'A pagoda-style temple with a white dome stupa',
      'Believed to grant blessings and protection',
      'Honoured in the Red Machindranath Chariot Festival',
    ],
  },
  'jal-binayak': {
    story: 'The Jala Binayak Ganesh of Chobhar is reached through a river gorge, where waters flow amid verdant hills. Beloved by devotees, it is a place of prayer and serenity — a peaceful pause from the bustle of Kathmandu.',
    highlights: [
      'The Ganesh shrine of Jala Binayak',
      'A pathway through the dramatic Chobhar Gorge',
      'A quiet favourite among devotees',
    ],
  },
  'uma-maheshwor': {
    story: 'Inspired by the serene Umamaheshwor Temple, this suite is named for the divine couple Parvati and Shiva. Some 7 km to the southwest, the ancient site offers awe-inspiring mountain views alongside worship.',
    highlights: [
      'A three-tiered pagoda crowned with a golden finial',
      'Statues of Shiva-Parvati and other Hindu deities',
      'An ancient site, extended and restored over centuries',
      'Celebrated in the Umamaheshwor Jatra festival',
    ],
  },
}

/* Four signature outlooks, each framed by a specific room or hall —
   all shot from the Jhigu Casa rooftop and terraces. */
export const views = [
  { id: 'unit-chandragiri', time: 'By day', from: 'Chandragiri Hilltop', title: 'Chandragiri', image: scene.unitChandragiri, caption: 'A tranquil glimpse of Chandragiri mountain as seen from our Chandragiri Hilltop unit.' },
  { id: 'unit-champadevi', time: 'By day', from: 'Champadevi Heights', title: 'Champadevi', image: scene.unitChampadevi, caption: 'A tranquil glimpse of Champadevi mountain as seen from our Champadevi terrace.' },
  { id: 'unit-indrasthan', time: 'By day', from: 'Our units', title: 'Indrasthan', image: scene.unitIndrasthan, caption: 'From our terrace, guests enjoy a breathtaking sweep across Indradaha and the Dahachowk ridgeline.' },
  { id: 'sunrise', time: 'First light', from: 'Champadevi Heights', title: 'Sunrise', image: scene.kirtipurSunrise, caption: 'A peaceful sunrise from our Jhigu Casa balcony, where the morning light touches the hills beautifully.' },
  { id: 'panorama', time: 'All day', from: 'Kitchen · Dining Hall', title: 'Southwest view from Jhigu Casa', image: scene.jcViewPanorama, caption: 'A beautiful southwest-facing view from the Jhigu Casa unit, capturing the valley, greenery, and distant hills.' },
  { id: 'terraces', time: 'Monsoon green', from: 'Chandragiri Hilltop', title: 'Southeast view from Jhigu Casa', image: scene.jcViewChandragiri, caption: 'From the Jhigu Casa unit, enjoy a serene south-east view toward the Tsoknyi Gechak Ling Nunnery (Adinath-Chobhar), with the valley and hillside homes creating a beautiful backdrop.' },
  { id: 'night', time: 'After dark', from: 'Rooftop terrace', title: 'Lantern View', image: scene.kirtipurNight, caption: 'The warm lantern glow from the Jhigu Casa units, illuminating the night with a peaceful ambiance.' },
  { id: 'gate', time: 'On the way home', from: 'The road into town', title: 'The Kirtipur Gate', image: scene.kirtipurGate, caption: 'The gateway into the old town — home is about 1 km ahead.', story: 'Kirtipur Gate marks the official entrance into the historic town of Kirtipur. Once you pass through this gate, you step into a culturally rich area known for its temples, traditional Newari settlements, peaceful surroundings, and scenic hilltop views. Jhigu Casa Homestay is approximately 1 km ahead, making it easy and convenient for guests to reach us.' },
]

/* The services we provide — a curated sequence, each with its own
   photograph. Ordered exactly as the guest journey unfolds:
   arrival → exploring → getting around → the small comforts.
   A service with `image: null` renders a blank frame until we have
   photography for it. */
export const experiences = [
  {
    id: 'meals',
    name: 'Fresh Meals from Our Kitchen',
    tag: 'Jhigu Cocina',
    line: 'Please inquire about our freshly prepared meal service from our kitchen when you arrive. Give us enough advance notice, and our family will cook you a fresh, authentic home-cooked meal — vegetarian or non-vegetarian — made with the warmth and flavours of a Newari home.',
    // no kitchen photo yet — the card shows a blank frame
    image: null,
  },
  {
    id: 'transfers',
    name: 'Airport Pick-Up & Drop-Off',
    tag: 'Arrivals & departures',
    line: 'Jhigu Casa provides reliable airport pick-up and drop-off services for all guests. Our team ensures timely, safe, and comfortable transportation to and from Tribhuvan International Airport, making your arrival and departure completely hassle-free. Enjoy a smooth start and finish to your stay with our convenient travel support.',
    image: scene.svcAirport,
  },
  {
    id: 'daytrips',
    name: 'Day Trip Experiences',
    tag: 'Out into the valley',
    line: 'Comfortable, well-planned day trips to nearby cities and iconic landmarks — guided visits to Kathmandu, Lalitpur and Bhaktapur, with their heritage, temples, markets and historic squares. For spiritual travellers, dedicated trips to Pashupatinath and Swayambhunath, the famous Monkey Temple. Choose from our curated destinations, or we’ll create a personalised day trip around your interests.',
    image: scene.svcDaytrip,
  },
  {
    id: 'rental',
    name: 'Chauffeured Rentals',
    tag: 'By the day or the week',
    line: 'A flexible private vehicle and driver service designed to support guests for any duration — a single day, several days, or an extended stay. Our professional driver ensures safe, comfortable, reliable transport within the Kathmandu Valley and out to nearby cities and attractions. Plan your own schedule, make multiple stops, and travel at your own pace, with trusted assistance and local guidance throughout the journey.',
    image: scene.svcRental,
  },
  {
    id: 'laundry',
    name: 'On-Site Laundry Service',
    tag: 'The small comforts',
    line: 'Convenient on-site laundry for every guest. Our dedicated team handles the washing and drying of your clothing with real care for quality and cleanliness. Whether you stay a night or a season, it keeps your essentials fresh and ready throughout your visit.',
    image: scene.jcLaundry,
  },
]

/* Places nearby — grouped by Kirtipur (right at our door) and the
   three royal cities (puras) of the Kathmandu Valley. */
export const nearby = [
  {
    id: 'kirtipur',
    area: 'Kirtipur',
    label: 'Right at our door',
    blurb: 'Our own Newari hill town — temples, stupas, old lanes, lakes and forest trails, all within minutes on foot.',
    places: [
      { name: 'Bagh Bhairab Temple', kind: 'Temple', distance: '0.6 km', image: scene.nearBaghBhairab },
      { name: 'Kho Kho Ground', kind: 'Sport', distance: '0.8 km', image: scene.nearGround },
      { name: 'Kirtipur Hospital', kind: 'Healthcare', distance: '300 m', image: scene.nearHospital },
      { name: 'Uma Maheshwar Temple', kind: 'Temple', distance: '300 m', image: scene.pagoda },
      { name: 'Tribhuvan University', kind: 'Landmark', distance: '1.5 km', image: scene.nearUniversity },
      { name: 'TU National Cricket Stadium', kind: 'Cricket', distance: '1.5 km', image: scene.nearCricket },
      { name: 'Tsoknyi Gechak Ling', kind: 'Nunnery', distance: '3.5 km', image: scene.nearTsoknyi },
      { name: 'Adinath Lokeshwar Temple', kind: 'Temple', distance: '3.5 km', image: scene.nearAdinath },
      { name: 'Jal Binayak Temple', kind: 'Temple', distance: '4.5 km', image: scene.nearJalbinayak },
      { name: 'Kirti Bihar', kind: 'Monastery', distance: '1 km', image: scene.nearKirtiBihar },
      { name: 'Matsya Narayan Temple', kind: 'Temple', distance: '3 km', image: scene.nearMatsya },
      { name: 'Taudaha Lake', kind: 'Nature', distance: '5.5 km', image: scene.nearTaudaha },
      { name: 'Chobhar Gorge', kind: 'Nature', distance: '4 km', image: scene.nearChobhar },
      { name: 'Whoopee Land', kind: 'Water park', distance: '5 km', image: scene.nearWhoopee },
      { name: 'Champadevi Trek', kind: 'Trail', distance: '7 km', image: scene.nearChampadevi },
      { name: 'Dahachowk', kind: 'Hill', distance: '9 km', image: scene.nearDahachowk },
      { name: 'Chandragiri Hills', kind: 'Viewpoint', distance: '10 km', image: scene.nearKirtipurChandragiri },
    ],
  },
  {
    id: 'kathmandu',
    area: 'Kathmandu',
    label: 'Kantipur · the first pura',
    blurb: 'The valley’s beating heart — royal squares, the eyes of Swayambhu, and the tangle of old bazaars.',
    places: [
      { name: 'Swayambhunath (Monkey Temple)', kind: 'Temple', distance: '6 km', image: scene.swayambhuNight },
      { name: 'Basantapur', kind: 'Heritage', distance: '7 km', image: scene.nearBasantapur },
      { name: 'Thamel & Ason Bazaar', kind: 'City life', distance: '8 km', image: scene.nearThamel },
      { name: 'Garden of Dreams', kind: 'Garden', distance: '8 km', image: scene.nearGarden },
      { name: 'Skywalk Tower', kind: 'Viewpoint', distance: '8 km', image: scene.nearSkywalk },
      { name: 'Pashupatinath', kind: 'Temple', distance: '12 km', image: scene.nearPashupati },
      { name: 'Boudhanath Stupa', kind: 'Stupa', distance: '15 km', image: scene.stupa },
    ],
  },
  {
    id: 'lalitpur',
    area: 'Lalitpur',
    label: 'Patan · the city of artisans',
    blurb: 'The valley’s finest metalwork and Newari craft, square upon courtyard square.',
    places: [
      { name: 'Patan Durbar Square', kind: 'Heritage', distance: '8 km', image: scene.nearPatanDurbar },
      { name: 'Krishna Mandir', kind: 'Temple', distance: '8 km', image: scene.nearKrishna },
      { name: 'Godavari Botanical Garden', kind: 'Garden', distance: '14 km', image: scene.nearGodavari },
    ],
  },
  {
    id: 'bhaktapur',
    area: 'Bhaktapur',
    label: 'Bhadgaon · the living museum',
    blurb: 'A medieval city kept almost perfectly intact — potters’ squares, towering pagodas, and the dawn ridge of Nagarkot beyond.',
    places: [
      { name: 'Bhaktapur Durbar Square', kind: 'Heritage', distance: '18 km', image: scene.bhaktapur },
      { name: 'Nyatapola Temple', kind: 'Temple', distance: '18 km', image: scene.nearNyatapola },
      { name: 'Pottery Square', kind: 'Craft', distance: '18 km', image: scene.nearPottery },
      { name: 'Sanga (Kailashnath Mahadev)', kind: 'Landmark', distance: '25 km', image: scene.nearSanga, focal: '50% 18%' },
      { name: 'Nagarkot Sunrise', kind: 'Viewpoint', distance: '30 km', image: scene.sunrise },
    ],
  },
]

export const nav = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'suites', label: 'Suites' },
  { id: 'experiences', label: 'Services' },
  { id: 'views', label: 'Sceneries' },
  { id: 'nearby', label: 'Places nearby' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Find us' },
]
