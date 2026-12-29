import type { Photo, SiteContent } from "./types";

// The content the site ships with. It is used until the editor at /studio is
// connected, and `npm run cms:seed` copies it into the editor as the starting
// point. After that, edits happen in the editor and this file is not read.

const photo = (
  file: string,
  width: number,
  height: number,
  alt: string,
  focus?: string,
): Photo => ({ src: `/images/${file}`, width, height, alt, focus });

const trophy = photo(
  "profile/image00012.webp",
  2880,
  3600,
  "Papa Yaw Ataamle hugging his Comic Influencer of the Year trophy with his eyes closed",
  "50% 25%",
);

export const defaults: SiteContent = {
  home: {
    tagline:
      "Ghanaian stand-up comedian, making people laugh across stages, screens and feeds.",
    heroPhoto: {
      ...photo(
        "hero-cutout.webp",
        1084,
        1620,
        "Papa Yaw Ataamle leaning in from the side with a big grin",
      ),
      opaque: false,
    },
    highlightTitle: "Comic Influencer of the Year, 2025",
    highlightText:
      "Four headline specials, nearly every major comedy stage in Ghana, and a world tour that has already landed in Singapore and Togo.",
    highlightPhoto: trophy,
    whatsapp: "233503287620",
    instagram: "https://www.instagram.com/papayawataamle",
    youtube: "https://www.youtube.com/@papayawataamle",
    tiktok: "https://www.tiktok.com/@papayawataamle",
  },

  shows: [
    {
      id: "2927-comedy-club",
      title: "2927 Comedy Club",
      repeats: "weekly",
      weekday: "Thursday",
      time: "7:30 PM",
      address: "2927 Terema Street, Tesano",
      city: "Accra",
      price: "GHS 50",
      flyer: photo("shows/ComedyClub.webp", 1080, 1080, "2927 Comedy Club flyer"),
    },
    {
      id: "turd-talks-2",
      title: "Turd Talks 2.0",
      repeats: "once",
      date: "2026-04-18",
      time: "7 PM",
      address: "College of Physicians & Surgeons, Ridge",
      city: "Accra",
      price: "GHS 150 to GHS 300",
      flyer: photo("shows/Turd talks.jpeg", 864, 1080, "Turd Talks 2.0 flyer"),
    },
    {
      id: "anointed-and-funny",
      title: "Anointed & Funny",
      repeats: "once",
      date: "2026-04-05",
      time: "4:30 PM",
      address: "Perez Chapel, Dzorwulu Junction",
      city: "Accra",
      price: "Free",
      flyer: photo("shows/Anointed funny.jpeg", 1080, 739, "Anointed & Funny flyer"),
    },
  ],

  gallery: [
    photo("image035.webp", 2880, 3600, "Papa Yaw Ataamle crouching into a punchline beside a green neon sign"),
    photo("image00008.webp", 4000, 6000, "Papa Yaw Ataamle on a blue-lit stage, one arm raised"),
    photo("image00011.webp", 4032, 3024, "Comedians lined up on stage after a night at the Lemon Stand Comedy Club"),
    photo("image00001 2.webp", 1638, 2048, "Papa Yaw Ataamle sharing the mic with a guest on stage"),
    photo("image00009.webp", 3443, 5275, "Papa Yaw Ataamle on a blue sofa at the Ghana Comedy Awards"),
    photo("image00012.webp", 2500, 1748, "Group photo at a This Is Ataamle show"),
    photo("image00001.webp", 3648, 5472, "Papa Yaw Ataamle at the podium under pink stage lights"),
    photo("image00005.webp", 768, 960, "Black and white portrait of Papa Yaw Ataamle leaning in and grinning"),
    photo("image00003.webp", 6240, 4160, "Papa Yaw Ataamle and fellow comedians presenting on an awards stage"),
    photo("image00010.webp", 1160, 2048, "Papa Yaw Ataamle performing in front of a brick wall at a comedy club"),
    photo("image001.webp", 3024, 4032, "Group photo on a TV studio set"),
    photo("image00004.webp", 3024, 4032, "Papa Yaw Ataamle laughing, hand on chin, in front of a wall of photographs"),
    photo("image00003 2.webp", 3024, 4032, "Papa Yaw Ataamle outside The Brasserie at night"),
    photo("image00006.webp", 3024, 4032, "Papa Yaw Ataamle striking a thoughtful pose in front of a wall of photographs"),
    photo("image00007.webp", 3024, 4032, "Papa Yaw Ataamle beside a bookshelf in front of a wall of photographs"),
    photo("image004.webp", 1440, 1898, "Friends around a table in the audience"),
    photo("image002.webp", 1440, 1898, "Three people in the audience watching the show"),
    photo("image003.webp", 1440, 1898, "Two women smiling in the audience"),
    photo("image005.webp", 1440, 1898, "A man in the audience filming the show on his phone"),
    photo("image006.webp", 1440, 1898, "A woman in the audience watching the stage"),
    photo("image007.webp", 1200, 1592, "A woman in the audience smiling towards the stage"),
  ],

  videos: {
    clips: [
      { youtubeId: "5Kttehrq4wY", title: "Africa mosquitoes chew the skin" },
      { youtubeId: "ntipniWCRUs", title: "Fell in love with a fetish priest" },
      { youtubeId: "dmuoS5X-8Hk", title: "Ghana to Canada" },
      { youtubeId: "dpTo6kUtvEQ", title: "SOHO Comedy Night, sold out" },
    ],
    full: [
      { youtubeId: "sdTk6npMR_8", title: "Ghanaians in Canada" },
      { youtubeId: "mQcZYhHsgL8", title: "Sitting in for Professor LiarNel on The Half Serious Show" },
      { youtubeId: "0Wt-TlAY5-s", title: "Live at The New False, by Lekzy Decomic" },
    ],
  },

  brands: [
    {
      name: "KS Electricals",
      role: "Creative collaborator",
      description:
        "Lighting for homes, shops and offices, from the heart of Accra.",
      url: "http://kselectricalsgh.com/",
      photo: photo("brands/image00003.webp", 2048, 1666, "Papa Yaw Ataamle in a KS Electricals cap, carrying a light fitting on his shoulder", "30% 40%"),
    },
    {
      name: "Kantanka Immulate Herbal Supplement",
      role: "Campaign ambassador",
      description:
        "The first product from the Kantanka Herbal Pharmaceuticals and Research Centre.",
      url: "https://www.kantankafarms.com/product-page/immulate-herbal-supplement",
      photo: photo("brands/image00004.webp", 1462, 2048, "Papa Yaw Ataamle holding up a box of Immulate", "50% 15%"),
    },
    {
      name: "Benjamin Cargo Logistics",
      role: "Brand ambassador",
      description:
        "Sea freight, air freight, warehousing and container shipping in Ghana.",
      url: "https://www.benjamincargo.com/",
      photo: photo("brands/image00002.webp", 1638, 2048, "Papa Yaw Ataamle in Benjamin Cargo uniform, pointing at the logo", "50% 20%"),
    },
  ],

  about: {
    intro:
      "A multi-award-winning stand-up comedian, comic influencer and brand communicator who turns everyday life into sharp, relatable humour.",
    photo: photo(
      "image00009.webp",
      3443,
      5275,
      "Papa Yaw Ataamle on a blue sofa at the Ghana Comedy Awards",
      "50% 40%",
    ),
    journey: [
      "In 2025, he was named Comic Influencer of the Year at the Ghana Comedy Awards, a recognition that reflects years of consistency, growth and impact. He has headlined four comedy specials and performed on nearly every major comedy stage in Ghana.",
      "His work has expanded beyond borders with the launch of his international comedy world tour, which has already recorded successful performances in Singapore and Togo, taking Ghanaian comedy to global audiences.",
    ],
    work: [
      "Beyond the stage, Papa Yaw Ataamle works with brands as a trusted ambassador and marketing partner. He currently represents Kantanka Immulate Herbal Supplement, KS Electricals, Benjamin Cargo Logistics and Tealeys. Through his digital marketing company, he helps brands communicate with humour, storytelling and insight.",
      "He has been featured on major media platforms and has appeared in national advertising campaigns, including an Eazzy Paint TV commercial.",
    ],
    stats: [
      { number: "500+", label: "shows" },
      { number: "100K+", label: "followers" },
      { number: "5+", label: "years on stage" },
      { number: "5+", label: "brand partners" },
    ],
    venues: [
      { name: "2927 Comedy Club", place: "Accra" },
      { name: "Comedy Express", place: "Accra" },
      { name: "Comedy Bar", place: "Accra" },
      { name: "Kumasi Comedy Show", place: "Kumasi" },
      { name: "The Hahaha Show", place: "Tarkwa" },
      { name: "Lemon Stand Comedy Club", place: "Singapore" },
      { name: "East Coast Comedy Club", place: "Singapore" },
      { name: "Jinx Comedy", place: "Singapore" },
      { name: "Jokeground", place: "Togo" },
    ],
    media: [
      "TV3 Showbiz 360",
      "Half Serious Show, GHOne TV",
      "Joy Prime",
      "Adom TV",
      "UTV",
      "Kantanka TV",
      "WMT Show, 3FM",
    ],
  },
};
