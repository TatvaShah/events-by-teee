import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "EventsbyTeee",
  tagline: "GTA event stylist and coordinator for pre wedding, bridal and private events.",
  category: "Event styling and coordination",
  schemaType: "LocalBusiness",
  area: "Toronto, ON",
  siteUrl: "https://events-by-teee-ca.vercel.app",

  theme: {
    tone: "blush",
    preset: "floral-elegant",
    colors: { accent: "#9e4f57" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Event stylist and coordinator in the GTA",
    headline: "Drapery, tablescapes and decor for your event",
    subhead: "EventsbyTeee styles and coordinates pre wedding, bridal and private events across the GTA, including proposals, showers, birthdays and shoots. DM or email Eventsbyteeee@gmail.com to plan yours.",
    primaryCta: { label: "Email to inquire", href: "mailto:Eventsbyteeee@gmail.com" },
    images: [
      { src: "/images/post-6.jpg", alt: "A burgundy draped backdrop with florals and candles by EventsbyTeee", width: 1290, height: 1699 },
      { src: "/images/post-2.jpg", alt: "A royal blue drapery setup with white florals and candles by EventsbyTeee", width: 1080, height: 1440 },
      { src: "/images/post-7.jpg", alt: "A burgundy dessert and drinks table with a champagne tower by EventsbyTeee", width: 1536, height: 2024 },
    ],
    secondaryCta: { label: "See our events", href: "#gallery" },
  },

  highlights: [
    "Event styling and coordination",
    "Pre wedding and bridal events",
    "Proposals and showers",
    "Birthdays",
    "Shoots",
  ],

  about: {
    title: "Welcome to EventsbyTeee",
    body: [
      "EventsbyTeee is a GTA event stylist and coordinator for pre wedding, bridal and private events, proposals, showers, birthdays and shoots.",
      "Recent work includes royal blue drapery for a Diwali ball, burgundy decor for a 30th birthday, decor and a tablescape for a Bollywood themed birthday, and decor for a bridal photoshoot.",
    ],
    image: { src: "/images/post-3.jpg", alt: "A royal blue draped backdrop with gold candle stands and florals by EventsbyTeee", width: 1080, height: 1440 },
  },

  menu: {
    label: "Services",
    title: "Styling and coordination",
    variant: "list",
    showPrices: false,
    priceNote: "DM or email for availability and a quote.",
    groups: [
      {
        title: "Events",
        items: [
          { name: "Pre wedding and bridal events", description: "Styling and coordination for your celebrations." },
          { name: "Private events and birthdays", description: "Themed decor and tablescapes." },
          { name: "Proposals and showers", description: "Styled setups for the big moments." },
          { name: "Shoots", description: "Decor for photoshoots and campaigns." },
        ],
      },
      {
        title: "Styling",
        items: [
          { name: "Drapery", description: "Draped backdrops in colours like royal blue and burgundy." },
          { name: "Tablescapes", description: "Styled tables and dessert displays." },
        ],
      },
    ],
    footnote: "Serving the GTA.",
  },

  gallery: {
    title: "Recent events",
    items: [
      { src: "/images/post-6.jpg", width: 1290, height: 1699, alt: "A burgundy draped backdrop with florals and candles by EventsbyTeee", caption: "Burgundy 30th", href: "https://www.instagram.com/p/Dgm7ZD9kdyU/" },
      { src: "/images/post-2.jpg", width: 1080, height: 1440, alt: "A royal blue drapery setup with white florals and candles by EventsbyTeee", caption: "Royal blue drapery", href: "https://www.instagram.com/p/Dgu6MR3oF0U/" },
      { src: "/images/post-7.jpg", width: 1536, height: 2024, alt: "A burgundy dessert and drinks table with a champagne tower by EventsbyTeee", caption: "The details", href: "https://www.instagram.com/p/Dgm7ZD9kdyU/" },
      { src: "/images/post-3.jpg", width: 1080, height: 1440, alt: "A royal blue draped backdrop with gold candle stands and florals by EventsbyTeee", caption: "Diwali ball decor", href: "https://www.instagram.com/p/Dgu6MR3oF0U/" },
      { src: "/images/post-8.jpg", width: 1290, height: 1707, alt: "Burgundy draped tables with florals by EventsbyTeee", caption: "Burgundy tables", href: "https://www.instagram.com/p/Dgm7Or9kRcw/" },
      { src: "/images/post-1.jpg", width: 1080, height: 1440, alt: "A navy welcome sign with florals and gold candle stands by EventsbyTeee", caption: "Welcome sign", href: "https://www.instagram.com/p/Dgu6MR3oF0U/" },
      { src: "/images/post-10.jpg", width: 480, height: 853, alt: "A Bollywood themed birthday backdrop by EventsbyTeee", caption: "Bollywood birthday", href: "https://www.instagram.com/p/DgIaT9rMpxI/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "eventsbyteee",
    embeds: ["https://www.instagram.com/p/Dgu6MR3oF0U/", "https://www.instagram.com/p/Dgm7ZD9kdyU/"],
  },

  order: {
    label: "Inquire",
    title: "Plan your event",
    intro: "DM or email Eventsbyteeee@gmail.com with your date, event type and venue.",
    headerCtaLabel: "DM us",
    dmMessage: "Hi EventsbyTeee! I would like to plan an event.\nEvent type:\nDate:\nVenue or city:",
    links: [
      { label: "Email Eventsbyteeee@gmail.com", href: "mailto:Eventsbyteeee@gmail.com" },
      { label: "Message on Instagram", href: "https://ig.me/m/eventsbyteee" },
    ],
    note: "Serving the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "What events do you style?", a: "Pre wedding, bridal and private events, proposals, showers, birthdays and shoots." },
    { q: "Do you coordinate too?", a: "Yes. EventsbyTeee is an event stylist and coordinator." },
    { q: "Where do you work?", a: "Across the GTA." },
    { q: "How do I inquire?", a: "DM or email Eventsbyteeee@gmail.com." },
  ],

  contact: {
    title: "Contact",
    area: "GTA, ON",
    email: "Eventsbyteeee@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/eventsbyteee/" },
      { label: "TikTok", href: "https://www.tiktok.com/@eventsbyteeee" },
    ],
  },

  seo: {
    title: "EventsbyTeee | Event stylist and coordinator in the GTA",
    description: "GTA event stylist and coordinator for pre wedding, bridal and private events, proposals, showers, birthdays and shoots. Drapery, tablescapes and decor.",
    keywords: ["EventsbyTeee", "event stylist GTA", "event decor Toronto", "bridal shower decor GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
