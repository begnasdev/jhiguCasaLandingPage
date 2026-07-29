/* ============================================================
   IMAGERY — every image path as one named constant, so a photo
   can be swapped by changing a single line; layouts never touch
   these decisions. Files live under public/images/.
   ============================================================ */

const base = '/images/scenes'

export const scene = {
  welcomeHost: `${base}/welcome-host.jpg`, // a host's namaste at the reception (real photo)
  teaPour: `${base}/tea-pour.jpg`, // tea being poured
  stupa: `${base}/boudha-v2.jpg`, // Boudhanath stupa (owner photo)
  pagoda: `${base}/pagoda.jpg`, // tiered Newari pagoda temple
  durbar: `${base}/durbar.jpg`, // Kathmandu Durbar Square
  bhaktapur: `${base}/bhaktapur.jpg`, // Bhaktapur Durbar Square
  sunrise: `${base}/sunrise.jpg`, // Himalaya blush at dawn
  nearThamel: `${base}/thamel-v2.jpg`, // Thamel street life (owner photo)
  nearPashupati: `${base}/near-pashupati.jpg`, // Pashupatinath pagoda complex
  nearNyatapola: `${base}/near-nyatapola.jpg`, // Nyatapola five-tiered pagoda, Bhaktapur
  nearPottery: `${base}/near-pottery.jpg`, // Bhaktapur old lanes / potters' square
  nearGarden: `${base}/near-garden.jpg`, // manicured garden path (Garden of Dreams)
  nearGodavari: `${base}/godavari.webp`, // botanical conservatory greenery (Godavari)
  nearMahabouddha: `${base}/near-mahabouddha.jpg`, // ornate temple with bell (Mahabouddha / Patan)
  nearAdinath: `${base}/adinath.webp`, // red-and-gold Newari temple facade (Adinath)
  nearJalbinayak: `${base}/jalbinayak.webp`, // brick Newari temple with prayer flags (Jal Binayak)
  nearTsoknyi: `${base}/near-tsoknyi.jpg`, // gompa against the mountains (Tsoknyi Gechak Ling)
  nearHospital: `${base}/kirtipur-hospital.webp`, // hospital building (Kirtipur Hospital)
  nearUniversity: `${base}/tu-campus.webp`, // campus building & lawn (Tribhuvan University)
  nearGround: `${base}/khokho.webp`, // open playing field (Kho Kho Ground)
  nearCricket: `${base}/tu-stadium.webp`, // cricket stadium (TU National Cricket Ground)
  nearPatanDurbar: `${base}/patan-durbar.webp`, // Patan Durbar Square (owner-supplied)
  nearBaghBhairab: `${base}/baghbhairab.webp`, // Bagh Bhairab Temple, Kirtipur (owner-supplied)
  nearTaudaha: `${base}/taudaha.webp`, // Taudaha Lake from the ridge (owner-supplied)
  nearChobhar: `${base}/chobhar-v2.jpg`, // Chobhar Gorge (owner photo)
  nearBasantapur: `${base}/basantapur.jpg`, // Basantapur / Kathmandu Durbar (owner photo)
  nearKirtiBihar: `${base}/kirti-bihar.jpg`, // Kirti Bihar monastery (owner photo)
  nearWhoopee: `${base}/whoopee-land.jpg`, // Whoopee Land water park (owner photo)
  nearDahachowk: `${base}/dahachowk.jpg`, // Dahachowk hill (owner photo)
  nearMatsya: `${base}/matsya-narayan.jpg`, // Matsya Narayan temple (owner photo)
  nearKirtipurChandragiri: `${base}/kirtipur-chandragiri.jpg`, // Chandragiri hilltop (owner photo)
  nearSanga: `${base}/sanga.jpg`, // Sanga — Kailashnath Mahadev (owner photo)
  nearSkywalk: `${base}/skywalk-tower.jpg`, // Skywalk tower (owner photo)
  nearKrishna: `${base}/krishna-mandir.jpg`, // Krishna Mandir, Patan (owner photo)
  nearChampadevi: `${base}/champadevi.webp`, // the Champadevi trail (owner-supplied)
  kirtipurGate: `${base}/kirtipur-gate-v2.jpg`, // the town gate of Kirtipur (owner photo)
  nearHanumanDhoka: `${base}/near-hanumandhoka.jpg`, // stone temple tower at Kathmandu Durbar Square
  kirtipurSunrise: `${base}/kirtipur-sunrise.jpg`, // sun rising over the valley
  kirtipurNight: `${base}/kirtipur-night-v2.jpg`, // the valley lit up after dark (owner photo, replaced)
  svcRental: `${base}/svc-rental-v2.jpg`, // driver at the wheel (owner photo, watermark cropped)
  swayambhuNight: `${base}/swayambhu-night.jpg`, // Swayambhunath above the night city
  foodMomo: `${base}/food-momos.jpg`, // momos
  foodThali: `${base}/food-thali.jpg`, // Newari thali, top-down
  foodDalBhat: `${base}/food-dalbhat.jpg`, // dal bhat plate

  /* --- REAL Jhigu Casa DSLR photography (24MP, July 2026) ---------------
     Shot on a Sony DSLR and served as WebP. These replaced the earlier
     phone snaps; originals live in `DSLR/photo` at the project root. */
  jcShiva: `/images/dslr/shrine-wide.webp`, // our Shiva shrine + Kailash mural
  jcExterior: `/images/dslr/exterior-front.webp`, // red-brick Newari facade + our sign
  jcExteriorSign: `/images/dslr/exterior-facade-v3.webp`, // the facade head-on: carved windows + the Jhigu Casa sign
  jcReception: `/images/dslr/reception.webp`, // reception, logo + the motto sign
  jcLaundry: `${base}/svc-laundry.jpg`, // our laundry room (owner photo)
  jcViewHero: `/images/dslr/valley-hero.webp`, // the valley from our rooftop
  jcViewFlags: `/images/dslr/valley-flags.webp`, // prayer-flag pole over the rooftops
  jcViewChandragiri: `/images/dslr/valley-green.webp`, // green terraces toward the ridge
  jcViewPanorama: `/images/dslr/valley-city.webp`, // wide valley panorama
  jcViewDusk: `/images/dslr/valley-mist.webp`, // mist rolling over the hills

  // --- Views from Jhigu Casa units (owner photos) ---
  unitChandragiri: `${base}/unit-chandragiri.jpg`, // the Chandragiri outlook
  unitChampadevi: `${base}/unit-champadevi.jpg`, // the Champadevi outlook
  unitIndrasthan: `${base}/unit-indrasthan.jpg`, // toward Indrasthan

  // --- Experiences ---
  svcAirport: `${base}/svc-airport-v2.webp`,
  svcDaytrip: `${base}/svc-daytrip.jpg`,
}

export const logo = '/brand/jhigu-casa-logo.jpg'

/* Our own footage, web-optimised and muted. */
export const jcValleyVideo = '/video/jc-valley.mp4' // rooftop valley-view pan
export const jcOpenVideo = '/video/jc-open.mp4' // the opener: the shrine and its fountain, with ambient sound

/* Video gallery — owner clips. Each card shows a poster frame (extracted
   from the clip) and only loads the video itself when opened, so the page
   stays light. */
export const galleryClips = [
  { id: 'g1', src: '/video/gallery-1.mp4', poster: '/video/gallery-1.jpg' },
  { id: 'g2', src: '/video/gallery-2.mp4', poster: '/video/gallery-2.jpg' },
  { id: 'g3', src: '/video/gallery-3.mp4', poster: '/video/gallery-3.jpg' },
  { id: 'g4', src: '/video/gallery-4.mp4', poster: '/video/gallery-4.jpg' },
  { id: 'g5', src: '/video/gallery-5.mp4', poster: '/video/gallery-5.jpg' },
]
