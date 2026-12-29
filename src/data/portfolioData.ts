export const DRIFTER_IMAGES = {
  signboard: '/images/mascot/drifter-signboard.jpg',
  crate: '/images/mascot/drifter-crate.jpg',
  pointing: '/images/mascot/drifter-pointing.jpg',
  poseSheet: '/images/mascot/drifter-pose-sheet.jpg',
};

export type ProjectCategory =
  | 'All'
  | 'Social Media Creatives'
  | 'Video Editing & Motion Graphics'
  | 'Poster Design'
  | 'Club & Event Design';

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface GalleryImageItem {
  src: string;
  alt: string;
  title: string;
  caption?: string;
  aspect: 'portrait' | 'square';
}

export interface ProjectItem {
  id: string;
  slug: string;
  caseNumber: string;
  title: string;
  shortTitle?: string;
  year?: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  homeLabel?: string;
  featured: boolean;
  featuredOnHome?: boolean;
  masonrySpan: 'wide' | 'tall' | 'square';
  aspectRatio: 'portrait' | 'square';
  imageFit: 'contain' | 'cover';
  stackColors: [string, string];
  coverImage: string;
  image?: string;
  imageAlt: string;
  videoUrl?: string;
  videoPoster?: string;
  duration?: string;
  customArtVariant?:
    | 'kinetic-type'
    | 'drifter-pack'
    | 'monograph-ui'
    | 'rhythm-press'
    | 'vinyl-sleeve'
    | 'archive-grid';
  role: string;
  tools: string;
  subtitleMeta: string;
  overview: string;
  creativeBrief?: string;
  objective?: string;
  palette: PaletteSwatch[];
  typographyPrimary: { label: string; sample: string };
  typographyAccent: { label: string; sample: string };
  galleryImages: GalleryImageItem[];
  reflection?: string;
}

export const CATEGORIES: ProjectCategory[] = [
  'All',
  'Social Media Creatives',
  'Video Editing & Motion Graphics',
  'Poster Design',
  'Club & Event Design',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cinema-series-posters',
    slug: 'cinema-series-posters',
    caseNumber: '01',
    title: 'Cinema, Series & Game Posters',
    shortTitle: 'Cinema & Series Posters',
    category: 'Poster Design',
    description:
      'Portrait poster series led by Red Dead Redemption II (Arthur Morgan), alongside Dexter, The Boys, and Inception.',
    homeLabel: 'Poster Design',
    featured: true,
    featuredOnHome: true,
    masonrySpan: 'tall',
    aspectRatio: 'portrait',
    imageFit: 'contain',
    stackColors: ['bg-blob-rose', 'bg-blob-peach'],
    coverImage: '/images/projects/cinema-series-posters/red-dead-redemption-arthur-morgan.png',
    image: '/images/projects/cinema-series-posters/red-dead-redemption-arthur-morgan.png',
    imageAlt: 'Red Dead Redemption II — Arthur Morgan three-panel Western triptych poster',
    role: 'Poster Designer',
    tools: 'Adobe Photoshop',
    subtitleMeta: 'Project 01 / Game, Series & Film Posters (4 Artworks)',
    overview:
      'A curated collection of four portrait poster compositions (~3:4 and 4:5) led by the Red Dead Redemption II Arthur Morgan triptych—combining split-panel framing, distressed Western color grading, and character-driven typography—alongside Dexter, The Boys, and Inception.',
    palette: [
      { name: 'Frontier Scarlet', hex: '#B82318' },
      { name: 'Sunset Amber', hex: '#E8A848' },
      { name: 'Parchment Cream', hex: '#F3EAD3' },
      { name: 'Charcoal Ink', hex: '#1A1412' },
    ],
    typographyPrimary: {
      label: 'Display — Western Slab & Condensed Title Lockups (Observed in Artwork)',
      sample: 'ARTHUR MORGAN · RDR II',
    },
    typographyAccent: {
      label: 'Secondary — Highlighted Quote & Panel Callouts',
      sample: '“We’re more ghosts than people.”',
    },
    galleryImages: [
      {
        src: '/images/projects/cinema-series-posters/red-dead-redemption-arthur-morgan.png',
        alt: 'Red Dead Redemption II — Arthur Morgan portrait poster',
        title: 'Red Dead Redemption II — Arthur Morgan',
        caption: '1024 × 1326 · Three-panel Western triptych poster',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/cinema-series-posters/dexter-bay-harbour-butcher.jpg',
        alt: 'Dexter — The Bay Harbour Butcher portrait poster',
        title: 'Dexter — The Bay Harbour Butcher',
        caption: '1080 × 1350 · Halftone red-and-black multi-panel composition',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/cinema-series-posters/the-boys-series-poster.png',
        alt: 'The Boys portrait poster',
        title: 'The Boys — Series Poster',
        caption: '1080 × 1350 · Comic-panel layout on warm cream border',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/cinema-series-posters/inception-christopher-nolan.png',
        alt: 'Inception — Christopher Nolan and Leonardo DiCaprio poster',
        title: 'Inception (Draft / Variant)',
        caption:
          '1080 × 1350 · Inverted cityscape poster (exported as INCEPTION BEFORE.png — confirm if final)',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'sports-tribute-posters',
    slug: 'sports-tribute-posters',
    caseNumber: '02',
    title: 'Sports & Athlete Tribute Posters',
    shortTitle: 'Athlete Tribute Posters',
    category: 'Poster Design',
    description:
      'Five 4:5 tribute posters for Virat Kohli, Ravindra Jadeja, Ben Stokes, and Cristiano Ronaldo.',
    homeLabel: 'Athlete Posters',
    featured: true,
    featuredOnHome: true,
    masonrySpan: 'wide',
    aspectRatio: 'portrait',
    imageFit: 'contain',
    stackColors: ['bg-blob-sand', 'bg-blob-peach'],
    coverImage: '/images/projects/sports-tribute-posters/virat-kohli-18.png',
    image: '/images/projects/sports-tribute-posters/virat-kohli-18.png',
    imageAlt: 'Virat Kohli 18 layered jersey-number portrait poster signed Gowrish',
    role: 'Poster Designer',
    tools: 'Adobe Photoshop',
    subtitleMeta: 'Project 02 / Sports Tribute Posters (5 Artworks)',
    overview:
      'Five portrait (1080 × 1350) athlete tribute posters exploring bold condensed typography, outline-and-solid text stacking, gritty grain treatments, and stat-driven compositions across cricket and football.',
    palette: [
      { name: 'Kohli Burgundy', hex: '#6E1115' },
      { name: 'Stage Royal Blue', hex: '#0B43B8' },
      { name: 'Jadeja Gold', hex: '#E8C828' },
      { name: 'Ronaldo Red', hex: '#D8291E' },
    ],
    typographyPrimary: {
      label: 'Display — Tall Condensed Sans & Outlined Stacking (Observed)',
      sample: 'KOHLI 18 · JADEJA',
    },
    typographyAccent: {
      label: 'Secondary — Stat & Quote Callouts',
      sample: '“KING OF BIG STAGES.” · 950+ CAREER GOALS',
    },
    galleryImages: [
      {
        src: '/images/projects/sports-tribute-posters/virat-kohli-18.png',
        alt: 'Virat Kohli #18 tribute poster signed Gowrish',
        title: 'Virat Kohli — #18',
        caption: '1080 × 1350 · Layered burgundy numeral composition (signed Gowrish)',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/sports-tribute-posters/virat-kohli-king-of-big-stages.jpg',
        alt: 'Virat Kohli — King of Big Stages blue portrait poster',
        title: 'Virat Kohli — “King of Big Stages”',
        caption: '1080 × 1350 · Royal blue grain & outline-over-portrait typography',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/sports-tribute-posters/ravindra-jadeja-csk.jpg',
        alt: 'Ravindra Jadeja CSK yellow stacked typography poster',
        title: 'Ravindra Jadeja — CSK Tribute',
        caption: '1080 × 1350 · Repeating yellow outline & solid type (POSTIFYY GC)',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/sports-tribute-posters/ben-stokes-55-red-bull.jpg',
        alt: 'Ben Stokes 55 Red Bull back portrait poster',
        title: 'Ben Stokes — #55',
        caption: '1080 × 1350 · Textured monochrome & warm-tone portrait (POSTIFYY GC)',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/sports-tribute-posters/cristiano-ronaldo-950-goals.jpg',
        alt: 'Cristiano Ronaldo 950+ career goals red-on-black poster',
        title: 'Cristiano Ronaldo — 950+ Career Goals',
        caption: '1080 × 1350 · Red-on-black duotone halftone career-milestone poster',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'sol-vit-toastmasters',
    slug: 'sol-vit-toastmasters',
    caseNumber: '03',
    title: 'SOL-VIT Toastmasters — Meeting & Event Creatives',
    shortTitle: 'SOL-VIT Toastmasters',
    year: '2026',
    category: 'Club & Event Design',
    description:
      'Eight square social creatives designed as VPPR for SOL-VIT Toastmasters meetings #285–#299.',
    homeLabel: 'Club & Event Design',
    featured: true,
    featuredOnHome: true,
    masonrySpan: 'wide',
    aspectRatio: 'square',
    imageFit: 'contain',
    stackColors: ['bg-blob-peach', 'bg-blob-rose'],
    coverImage:
      '/images/projects/toastmasters-sol-vit/sol-vit-299-last-voyage-to-ithaca.png',
    image:
      '/images/projects/toastmasters-sol-vit/sol-vit-299-last-voyage-to-ithaca.png',
    imageAlt:
      'SOL-VIT Toastmasters #299 The Last Voyage to Ithaca Trojan horse event poster',
    role: 'Poster Designer',
    tools: 'Adobe Photoshop',
    subtitleMeta: 'Project 03 / SOL-VIT Toastmasters International (8 Creatives)',
    overview:
      'A series of eight 1080 × 1080 social media meeting posters created for SOL-VIT Toastmasters International (credited as VPPR — TM Gowrish Chandran). Each creative adapts a distinct visual theme—from Trojan mythology and Money Heist to Top Gun and the Oscars—while locking to the club’s recurring burgundy, navy, gold, and footer-bar system.',
    palette: [
      { name: 'Toastmasters Maroon', hex: '#772432' },
      { name: 'Club Navy', hex: '#133B5C' },
      { name: 'Spotlight Gold', hex: '#F2D16B' },
      { name: 'Poster Off-White', hex: '#F8F6F0' },
    ],
    typographyPrimary: {
      label: 'Display — Geometric Sans & Outlined Theme Titles (Observed)',
      sample: 'SOL-VIT #299 · ITHACA',
    },
    typographyAccent: {
      label: 'Footer & Meta — Toastmasters International Brand Bar',
      sample: 'VPPR - TM GOWRISH CHANDRAN',
    },
    galleryImages: [
      {
        src: '/images/projects/toastmasters-sol-vit/sol-vit-299-last-voyage-to-ithaca.png',
        alt: 'SOL-VIT #299 The Last Voyage to Ithaca poster',
        title: '#299 — The Last Voyage to Ithaca',
        caption: '10th December · SMV · 6:00 PM · TM Raajvee & TM Gokul',
        aspect: 'square',
      },
      {
        src: '/images/projects/toastmasters-sol-vit/sol-vit-298-royal-mint-heist.png',
        alt: 'SOL-VIT #298 La Casa De Toastmasters The Royal Mint Heist poster',
        title: '#298 — La Casa De Toastmasters: The Royal Mint Heist',
        caption: '3rd December · SMV · 6:00 PM · TM Vinayak & TM Tanzeel (source file 288.png)',
        aspect: 'square',
      },
      {
        src: '/images/projects/toastmasters-sol-vit/sol-vit-297-top-flight-academy.jpg',
        alt: 'SOL-VIT #297 The Top Flight Academy poster',
        title: '#297 — The Top Flight Academy',
        caption: '5th Nov · GMeet · 9:00 PM · TM Ojas & TM Adviknath',
        aspect: 'square',
      },
      {
        src: '/images/projects/toastmasters-sol-vit/sol-vit-296-toastmaster-oscars.jpg',
        alt: 'SOL-VIT #296 The Toasmaster Oscars poster',
        title: '#296 — The Toastmaster Oscars',
        caption: '29th Oct 2026 · SMV · 6:00 PM · TM Tejashri & TM Arnav',
        aspect: 'square',
      },
      {
        src: '/images/projects/toastmasters-sol-vit/sol-vit-293-table-topics-round-robin.jpg',
        alt: 'SOL-VIT #293 Table Topics Round Robin poster',
        title: '#293 — Table Topics Round Robin',
        caption: '15th Oct 2026 · SMV · 6:00 PM · TM Tejashri',
        aspect: 'square',
      },
      {
        src: '/images/projects/toastmasters-sol-vit/sol-vit-293-valley-of-peace.png',
        alt: 'SOL-VIT #293 The Valley of Peace poster',
        title: '#293 — The Valley of Peace',
        caption: '7th Oct 2026 · TT · 11:30 AM · TM Rahul & TM Ojas',
        aspect: 'square',
      },
      {
        src: '/images/projects/toastmasters-sol-vit/sol-vit-292-speech-marathon.jpg',
        alt: 'SOL-VIT #292 Speech Marathon poster',
        title: '#292 — Speech Marathon',
        caption: '21st Sep · GMeet · 9:00 PM · TM Gowrish',
        aspect: 'square',
      },
      {
        src: '/images/projects/toastmasters-sol-vit/sol-vit-285-great-speech-breach.jpg',
        alt: 'SOL-VIT #285 The Great Speech Breach poster',
        title: '#285 — The Great Speech Breach',
        caption: '15 July 2026 · TT · 11:30 AM · TM Rahul & TM Vinayak',
        aspect: 'square',
      },
    ],
  },
  {
    id: 'vit-dramatics-agneepath',
    slug: 'vit-dramatics-agneepath',
    caseNumber: '04',
    title: 'VIT Dramatics Club — Agneepath Musical',
    shortTitle: 'VIT Dramatics — Agneepath',
    year: '2026',
    category: 'Club & Event Design',
    description:
      'Bilingual English and Tamil (எம் சிரம்) promotional posters for Agneepath Musical at Anna Auditorium.',
    homeLabel: 'Event Posters',
    featured: true,
    featuredOnHome: false,
    masonrySpan: 'tall',
    aspectRatio: 'portrait',
    imageFit: 'contain',
    stackColors: ['bg-blob-sand', 'bg-blob-rose'],
    coverImage:
      '/images/projects/vit-dramatics-club/vit-dramatics-agneepath-musical-en.jpg',
    image:
      '/images/projects/vit-dramatics-club/vit-dramatics-agneepath-musical-en.jpg',
    imageAlt:
      'VIT Dramatics Club Agneepath Musical promotional poster for 1st Sep 2026 at Anna Auditorium',
    role: 'Poster Designer',
    tools: 'Adobe Photoshop',
    subtitleMeta: 'Project 04 / VIT Dramatics Club Event Campaign (2 Posters)',
    overview:
      'Two 1080 × 1350 event posters created for VIT Dramatics Club’s production of Agneepath Musical (1st Sep 2026, 4:00 PM at Anna Auditorium). The campaign pairs a warm amber-gold English key visual featuring a cinema projector beam and throne composition with a bold sunburst Tamil companion poster titled எம் சிரம்.',
    palette: [
      { name: 'Stage Amber', hex: '#D98218' },
      { name: 'Dramatic Crimson', hex: '#8C1D18' },
      { name: 'Projector Gold', hex: '#F2C94C' },
      { name: 'Silhouette Ink', hex: '#1A1412' },
    ],
    typographyPrimary: {
      label: 'Display — 3D Textured Title & Tamil Display Lettering (Observed)',
      sample: 'AGNEEPATH · எம் சிரம்',
    },
    typographyAccent: {
      label: 'Event Details — Condensed Schedule Lockup',
      sample: '4:00 PM · 1ST SEP 2026 · ANNA AUDITORIUM',
    },
    galleryImages: [
      {
        src: '/images/projects/vit-dramatics-club/vit-dramatics-agneepath-musical-en.jpg',
        alt: 'VIT Dramatics Club Agneepath Musical English poster',
        title: 'Agneepath Musical — English Key Visual',
        caption: '1080 × 1350 · 4:00 PM · 1st Sep 2026 · Anna Auditorium',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/vit-dramatics-club/vit-dramatics-em-siram-agneepath-ta.jpg',
        alt: 'VIT Dramatics Club எம் சிரம் Agneepath Musical Tamil poster',
        title: 'எம் சிரம் (Em Siram) — Agneepath Musical Tamil Poster',
        caption: '1080 × 1350 · Sunburst silhouette companion poster for the same event',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'botanica-skincare-campaign',
    slug: 'botanica-skincare-campaign',
    caseNumber: '05',
    title: 'BOTANICA — Skincare Launch Campaign',
    shortTitle: 'BOTANICA Skincare',
    year: '2026',
    category: 'Social Media Creatives',
    description:
      'Editorial skincare product launch campaign built around the tagline “Nature’s Touch. Your Skin’s Glow.” across three coordinated Instagram posts.',
    homeLabel: 'Skincare / Beauty',
    featured: true,
    featuredOnHome: false,
    masonrySpan: 'tall',
    aspectRatio: 'portrait',
    imageFit: 'contain',
    stackColors: ['bg-blob-sand', 'bg-blob-peach'],
    coverImage:
      '/images/projects/social-media-creatives/botanica/botanica-01-hero-launch.png',
    image:
      '/images/projects/social-media-creatives/botanica/botanica-01-hero-launch.png',
    imageAlt:
      'BOTANICA Luminous Barrier Serum editorial Instagram launch post with amber dropper bottle on travertine stone',
    role: 'Brand & Social Media Designer',
    tools: 'Adobe Photoshop, Figma, Studio Photography Direction',
    subtitleMeta: 'Project 05 / Skincare & Beauty Campaign (3 Creatives)',
    overview:
      'A three-part Instagram product launch campaign for BOTANICA, a fictional botanical skincare house. Built around the tagline “Nature’s Touch. Your Skin’s Glow.”, the system pairs warm travertine product photography with high-contrast serif typography and a restrained cream, forest green, and amber palette.',
    creativeBrief:
      'Position BOTANICA as a calm, tactile, editorial skincare brand—avoiding loud beauty-discount tropes in favour of generous negative space, botanical ingredient storytelling, and cohesive campaign pacing.',
    objective:
      'Establish a recognizable three-post launch sequence covering Hero Product Reveal, Formulation & Ingredient Study, and Daily Ritual Education.',
    palette: [
      { name: 'Forest Canopy', hex: '#1E3A2B' },
      { name: 'Travertine Cream', hex: '#F6F1E7' },
      { name: 'Amber Resin', hex: '#8E5422' },
      { name: 'Sage Mist', hex: '#7A8E78' },
    ],
    typographyPrimary: {
      label: 'Display — Cormorant Garamond Semibold & Italic',
      sample: "Nature's Touch. Your Skin's Glow.",
    },
    typographyAccent: {
      label: 'Micro-Labels — Plus Jakarta Sans Tracked Uppercase',
      sample: 'COLD-PRESSED TAMANU · ROSEHIP · GREEN TEA',
    },
    galleryImages: [
      {
        src: '/images/projects/social-media-creatives/botanica/botanica-01-hero-launch.png',
        alt: 'BOTANICA Hero Launch Post — Luminous Barrier Serum',
        title: '01 — Hero Launch: Luminous Barrier Serum',
        caption: '1080 × 1350 · Product-focused launch creative with travertine & leaf-shadow lighting',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/social-media-creatives/botanica/botanica-02-ingredients.png',
        alt: 'BOTANICA Formulation Study — Pure Botanicals. Zero Compromise.',
        title: '02 — Formulation Study: Pure Botanicals',
        caption: '1080 × 1350 · Arched macro emulsion flatlay with three-column ingredient breakdown',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/social-media-creatives/botanica/botanica-03-ritual.png',
        alt: 'BOTANICA Daily Ritual Guide — The Morning Ritual',
        title: '03 — The Morning Ritual Guide',
        caption: '1080 × 1350 · Deep forest green editorial split layout with three-step routine',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'vibrance-cultural-festival',
    slug: 'vibrance-cultural-festival',
    caseNumber: '06',
    title: "VIBRANCE '26 — College Cultural Festival",
    shortTitle: "VIBRANCE '26 Fest",
    year: '2026',
    category: 'Social Media Creatives',
    description:
      'High-energy festival identity system and promotional social campaign featuring a main announcement poster, stage lineup grid, and pass launch.',
    homeLabel: 'Cultural Festival',
    featured: true,
    featuredOnHome: false,
    masonrySpan: 'wide',
    aspectRatio: 'portrait',
    imageFit: 'contain',
    stackColors: ['bg-blob-rose', 'bg-blob-sand'],
    coverImage:
      '/images/projects/social-media-creatives/vibrance/vibrance-01-main-poster.png',
    image:
      '/images/projects/social-media-creatives/vibrance/vibrance-01-main-poster.png',
    imageAlt:
      "VIBRANCE '26 Annual College Cultural Festival main announcement poster with bold Syne typography",
    role: 'Campaign & Identity Designer',
    tools: 'Adobe Photoshop, Illustrator, Figma',
    subtitleMeta: 'Project 06 / College Cultural Festival Identity (3 Creatives)',
    overview:
      "A fictional college cultural festival identity system designed for VIBRANCE '26. Combining experimental Syne display typography, electric cobalt, coral-orange, acid lime, and risograph halftone textures, the campaign scales seamlessly from a flagship announcement poster to modular event highlights and registration posts.",
    creativeBrief:
      'Capture the restless, youthful energy of a three-day campus arts and music festival while keeping event hierarchies scannable on mobile feeds.',
    objective:
      'Build a repeatable visual system using bold ink borders, pill tags, and high-contrast colour-blocking across announcement, lineup, and registration creatives.',
    palette: [
      { name: 'Electric Cobalt', hex: '#1442E6' },
      { name: 'Acid Lime', hex: '#C8F526' },
      { name: 'Coral Pop', hex: '#FF4E2A' },
      { name: 'Deep Plum', hex: '#23123A' },
    ],
    typographyPrimary: {
      label: 'Display — Syne ExtraBold Experimental Sans',
      sample: "VIBRANCE '26 · JOIN THE NOISE",
    },
    typographyAccent: {
      label: 'System Tags — IBM Plex Mono Uppercase',
      sample: 'PRO-SHOWS ✦ BATTLE OF BANDS ✦ DESIGN LAB',
    },
    galleryImages: [
      {
        src: '/images/projects/social-media-creatives/vibrance/vibrance-01-main-poster.png',
        alt: "VIBRANCE '26 main festival announcement poster",
        title: "01 — Main Announcement Poster: VIBRANCE '26",
        caption: '1080 × 1350 · Layered 3D ribbon artwork with tactile editorial card lockup',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/social-media-creatives/vibrance/vibrance-02-stage-lineup.png',
        alt: "VIBRANCE '26 Stage Highlights lineup grid post",
        title: '02 — Stage Highlights & Flagship Events',
        caption: '1080 × 1350 · Colour-blocked 2×2 event grid on deep plum canvas',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/social-media-creatives/vibrance/vibrance-03-registrations.png',
        alt: "VIBRANCE '26 Passes and Registrations Open social post",
        title: '03 — Passes & Registrations Open',
        caption: '1080 × 1350 · Tilted ticket-stub typography on warm risograph paper',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'kixar-sports-campaign',
    slug: 'kixar-sports-campaign',
    caseNumber: '07',
    title: 'KIXAR — Sports Venue & Tournament Campaign',
    shortTitle: 'KIXAR Sports Tech',
    year: '2026',
    category: 'Social Media Creatives',
    description:
      'Complete sports-tech promotional campaign pairing the Kixar Box Cricket Championship poster with the 5-slide “Book a Slot in 30 Seconds” Instagram carousel.',
    homeLabel: 'Sports / Tech',
    featured: true,
    featuredOnHome: false,
    masonrySpan: 'wide',
    aspectRatio: 'portrait',
    imageFit: 'contain',
    stackColors: ['bg-blob-peach', 'bg-blob-sand'],
    coverImage:
      '/images/projects/social-media-creatives/kixar/kixar-carousel-01-book-a-slot.png',
    image:
      '/images/projects/social-media-creatives/kixar/kixar-carousel-01-book-a-slot.png',
    imageAlt:
      'KIXAR Book a Slot in 30 Seconds sports venue booking Instagram carousel cover slide',
    role: 'Social Media & Campaign Designer',
    tools: 'Adobe Photoshop, Figma',
    subtitleMeta: 'Project 07 / Sports-Tech Poster & 5-Slide Carousel (6 Creatives)',
    overview:
      'A dual-format promotional campaign for KIXAR, a sports venue booking platform. The campaign pairs a high-impact Box Cricket Championship tournament poster (charcoal & vibrant orange) with a five-slide “Book a Slot in 30 Seconds” Instagram product walkthrough (electric cobalt & stadium yellow) that guides athletes from venue discovery to instant UPI checkout.',
    creativeBrief:
      'Communicate speed, athleticism, and frictionless mobile booking through dynamic diagonal splits, athlete cutouts, and clean in-app UI mockups.',
    objective:
      'Drive tournament registrations and educate new users on Kixar’s 30-second booking flow in a cohesive swipeable carousel.',
    palette: [
      { name: 'Pitch Cobalt', hex: '#0B53C1' },
      { name: 'Floodlight Yellow', hex: '#FFD600' },
      { name: 'Turf Orange', hex: '#FF5A1F' },
      { name: 'Night Charcoal', hex: '#181A1F' },
    ],
    typographyPrimary: {
      label: 'Display — Condensed Athletic Impact Sans',
      sample: 'BOOK A SLOT. IN 30 SECONDS.',
    },
    typographyAccent: {
      label: 'UI & Callouts — Geometric Bold Caps',
      sample: '01 SEARCH VENUES · 02 SELECT SLOT · 03 ONE TAP',
    },
    galleryImages: [
      {
        src: '/images/projects/social-media-creatives/kixar/kixar-carousel-01-book-a-slot.png',
        alt: 'KIXAR Carousel Slide 01 — Book a Slot in 30 Seconds',
        title: 'Carousel 01/05 — Book a Slot in 30 Seconds',
        caption: '1080 × 1350 · Dynamic lightning bolt & footballer cutout hook',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/social-media-creatives/kixar/kixar-carousel-02-search-venues.png',
        alt: 'KIXAR Carousel Slide 02 — Find Your Playing Field',
        title: 'Carousel 02/05 — Search Nearby Venues',
        caption: '1080 × 1350 · Map & turf card UI walkthrough',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/social-media-creatives/kixar/kixar-carousel-03-select-sport.png',
        alt: 'KIXAR Carousel Slide 03 — Your Sport. Your Time.',
        title: 'Carousel 03/05 — Select Sport & Time Slot',
        caption: '1080 × 1350 · Interactive sport, date & slot picker preview',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/social-media-creatives/kixar/kixar-carousel-04-make-payment.png',
        alt: 'KIXAR Carousel Slide 04 — One Tap. You Are Booked.',
        title: 'Carousel 04/05 — Instant UPI & Payment Confirmation',
        caption: '1080 × 1350 · Frictionless checkout & confirmation screen',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/social-media-creatives/kixar/kixar-carousel-05-show-up-play.png',
        alt: 'KIXAR Carousel Slide 05 — Less Planning. More Playing.',
        title: 'Carousel 05/05 — Show Up & Play CTA',
        caption: '1080 × 1350 · Floodlit turf action photography & closing CTA',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/social-media-creatives/kixar/kixar-box-cricket-championship.png',
        alt: 'KIXAR Box Cricket Championship tournament poster',
        title: 'Tournament Poster — Kixar Box Cricket Championship',
        caption: '1080 × 1350 · Split-diagonal event poster with cricketer cutout & prize pool lockup',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'anirudh-chennai-concert-campaign',
    slug: 'anirudh-chennai-concert-campaign',
    caseNumber: '08',
    title: 'Anirudh Live — Chennai Concert Campaign',
    shortTitle: 'Anirudh Live (Concept)',
    year: '2026',
    category: 'Social Media Creatives',
    description:
      'Conceptual fan-made live concert poster and supporting social visual celebrating Anirudh’s stage energy in Chennai with dramatic typography and lighting.',
    homeLabel: 'Music / Concert',
    featured: true,
    featuredOnHome: false,
    masonrySpan: 'tall',
    aspectRatio: 'portrait',
    imageFit: 'contain',
    stackColors: ['bg-blob-rose', 'bg-blob-peach'],
    coverImage:
      '/images/projects/social-media-creatives/anirudh-live-chennai/anirudh-01-key-visual.png',
    image:
      '/images/projects/social-media-creatives/anirudh-live-chennai/anirudh-01-key-visual.png',
    imageAlt:
      'Conceptual fan-made concert poster for Anirudh Live in Chennai with volumetric crimson and amber stage lighting',
    role: 'Art Director & Poster Designer',
    tools: 'Adobe Photoshop, Editorial Compositing',
    subtitleMeta: 'Project 08 / Conceptual Fan-Made Concert Campaign (2 Creatives)',
    overview:
      'A conceptual, fan-made promotional campaign imagining a live Anirudh concert in Chennai. Built around towering condensed Anton typography, Instrument Serif italic contrast, and volumetric crimson-and-amber arena spotlights, the study focuses on pure musical atmosphere without inventing official dates, ticket prices, or venue claims.',
    creativeBrief:
      'Translate the euphoria of an arena concert into a disciplined editorial poster system—balancing massive headline scale with atmospheric stage depth.',
    objective:
      'Create a key visual poster and a typographic social companion post clearly framed as a conceptual fan tribute.',
    palette: [
      { name: 'Obsidian Stage', hex: '#0C0A0E' },
      { name: 'Crimson Spotlight', hex: '#E11D38' },
      { name: 'Electric Amber', hex: '#F59E0B' },
      { name: 'Warm Ivory', hex: '#FAF7F2' },
    ],
    typographyPrimary: {
      label: 'Display — Anton Condensed Impact',
      sample: 'ANIRUDH · TURN UP THE FREQUENCY',
    },
    typographyAccent: {
      label: 'Editorial Contrast — Instrument Serif Italic',
      sample: 'The Sound of Chennai',
    },
    galleryImages: [
      {
        src: '/images/projects/social-media-creatives/anirudh-live-chennai/anirudh-01-key-visual.png',
        alt: 'Anirudh Live in Chennai conceptual fan-made key visual poster',
        title: '01 — Key Visual: Anirudh Live in Chennai (Concept)',
        caption: '1080 × 1350 · Volumetric stage lighting, Anton lockup & fan-tribute framing',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/social-media-creatives/anirudh-live-chennai/anirudh-02-frequency-post.png',
        alt: 'Turn Up The Sound Frequency supporting social creative',
        title: '02 — Supporting Social Visual: Sound Frequency',
        caption: '1080 × 1350 · Solid & outlined stacked display type with equalizer bar accent',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'mono-audio-brand-campaign',
    slug: 'mono-audio-brand-campaign',
    caseNumber: '09',
    title: 'MONO // 01 — Industrial Audio Campaign',
    shortTitle: 'MONO // 01 Audio',
    year: '2026',
    category: 'Social Media Creatives',
    description:
      'Original lifestyle & consumer-tech brand campaign for MONO // 01 studio headphones, pairing Swiss-grid typography with precision industrial product photography.',
    homeLabel: 'Consumer Brand',
    featured: true,
    featuredOnHome: false,
    masonrySpan: 'tall',
    aspectRatio: 'portrait',
    imageFit: 'contain',
    stackColors: ['bg-blob-sand', 'bg-blob-rose'],
    coverImage:
      '/images/projects/social-media-creatives/mono-audio/mono-01-hero-launch.png',
    image:
      '/images/projects/social-media-creatives/mono-audio/mono-01-hero-launch.png',
    imageAlt:
      'MONO // 01 minimalist anodized silver and charcoal studio headphones launch advertisement',
    role: 'Brand Identity & Ad Designer',
    tools: 'Adobe Photoshop, Figma, Industrial Product Direction',
    subtitleMeta: 'Project 09 / Lifestyle & Consumer Hardware Campaign (3 Creatives)',
    overview:
      'An original consumer-tech brand identity and social advertising campaign for MONO // 01 Reference Wireless Headphones. Deliberately contrasting the organic warmth of BOTANICA, MONO // 01 adopts a disciplined Swiss-industrial aesthetic—matte slate, anodized silver, chalk white, and a single international orange signal dot.',
    creativeBrief:
      'Build an authentic hardware brand launch that communicates acoustic precision, tactile CNC materials, and zero visual clutter.',
    objective:
      'Deliver a coordinated three-piece campaign: Hero Product Launch (4:5), Precision Engineering Macro (1:1), and Editorial Lifestyle Ad (4:5).',
    palette: [
      { name: 'Matte Slate', hex: '#141619' },
      { name: 'Anodized Silver', hex: '#D6D9DE' },
      { name: 'Signal Orange', hex: '#FF4800' },
      { name: 'Studio Chalk', hex: '#F4F4F2' },
    ],
    typographyPrimary: {
      label: 'Display — Space Grotesk Bold',
      sample: 'Pure Signal. Zero Noise.',
    },
    typographyAccent: {
      label: 'Technical Specs — IBM Plex Mono',
      sample: '40MM BERYLLIUM · -42DB ANC · 45 HR',
    },
    galleryImages: [
      {
        src: '/images/projects/social-media-creatives/mono-audio/mono-01-hero-launch.png',
        alt: 'MONO // 01 Hero Product Launch advertisement',
        title: '01 — Hero Launch: Pure Signal. Zero Noise.',
        caption: '1080 × 1350 · Architectural concrete plinth shot with technical spec grid',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/social-media-creatives/mono-audio/mono-02-engineering-macro.png',
        alt: 'MONO // 01 Precision Engineering Macro square post',
        title: '02 — Material Detail: Precision in Every Decibel',
        caption: '1080 × 1080 · Macro knurled gain dial & acoustic grille study',
        aspect: 'square',
      },
      {
        src: '/images/projects/social-media-creatives/mono-audio/mono-03-editorial-post.png',
        alt: 'MONO // 01 Designed for Deep Focus editorial advertisement',
        title: '03 — Editorial Ad: Designed for Deep Focus',
        caption: '1080 × 1350 · High-contrast chalk-white Swiss layout with spec-sheet CTA',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'campus-swipe-app-reel',
    slug: 'campus-swipe-app-reel',
    caseNumber: '10',
    title: 'Campus Street Challenge — Swipe App Reel',
    shortTitle: 'Campus Swipe App Reel',
    year: '2026',
    category: 'Video Editing & Motion Graphics',
    description:
      'Fast-paced 9:16 vertical Reel combining street-interview pacing, comment-hook motion UI, kinetic captions, and a live animated saves counter.',
    homeLabel: 'Video & Motion',
    featured: true,
    featuredOnHome: false,
    masonrySpan: 'tall',
    aspectRatio: 'portrait',
    imageFit: 'contain',
    stackColors: ['bg-blob-rose', 'bg-blob-sand'],
    coverImage: '/images/projects/video-editing/campus-swipe-app-reel-cover.jpg',
    image: '/images/projects/video-editing/campus-swipe-app-reel-cover.jpg',
    imageAlt:
      'Campus Swipe App Reel opening comment hook overlay with animated mascot badge',
    videoUrl: '/videos/campus-swipe-app-reel.mp4',
    videoPoster: '/images/projects/video-editing/campus-swipe-app-reel-cover.jpg',
    duration: '0:25',
    role: 'Video Editor & Motion Designer',
    tools: 'DaVinci Resolve, Motion Graphics, Sound Design',
    subtitleMeta: 'Project 10 / 9:16 Vertical Reel · 1080 × 1920 · 30 FPS (0:25)',
    overview:
      'A 25-second vertical (1080 × 1920) promotional Reel edited for a campus street-challenge campaign. Built to hold retention from frame one, the edit opens with an animated social-comment hook card and character sticker, cuts rapidly across ten campus reactions, and tracks engagement with a live-incrementing “SAVES” HUD counter and punchy kinetic captions.',
    creativeBrief:
      'Turn a raw campus street-interview challenge into a high-retention short-form Reel using UI motion overlays, tight J/L-cut pacing, and readable mobile-safe subtitles.',
    objective:
      'Maintain narrative momentum across a 25-second arc—hook skepticism in the first 3 seconds, build social proof with the live saves counter, and land a clean punchline.',
    palette: [
      { name: 'Acid Lime HUD', hex: '#D8F526' },
      { name: 'Hook Crimson', hex: '#9E2A3B' },
      { name: 'Card Obsidian', hex: '#1B1C22' },
      { name: 'Caption White', hex: '#F7F7F5' },
    ],
    typographyPrimary: {
      label: 'Captions & HUD — Bold Geometric Sans with Lime Emphasis',
      sample: '10 PEOPLE, 60 SECONDS EACH.',
    },
    typographyAccent: {
      label: 'Motion Hook — Social Comment Card UI',
      sample: '@campus_skeptic · SAVES 00 → 20',
    },
    galleryImages: [
      {
        src: '/images/projects/video-editing/campus-swipe-app-reel-cover.jpg',
        alt: 'Opening hook frame with @campus_skeptic comment overlay and animated sticker',
        title: '01 — Opening Hook: Comment Card & Motion Sticker',
        caption: '00:02 · Blurred depth-of-field intro with UI comment pop-in',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/video-editing/campus-swipe-app-frame-02.jpg',
        alt: 'Campus challenge intro frame with kinetic caption and SAVES 00 HUD',
        title: '02 — Challenge Setup & Live Saves HUD',
        caption: '00:06 · Kinetic subtitle emphasis & animated top-right counter',
        aspect: 'portrait',
      },
      {
        src: '/images/projects/video-editing/campus-swipe-app-frame-03.jpg',
        alt: 'Closing payoff frame showing SAVES 20 counter and punchline caption',
        title: '03 — Payoff & Final Counter State (SAVES 20)',
        caption: '00:21 · Reaction cut & completed counter progression',
        aspect: 'portrait',
      },
    ],
  },
];

export interface ToolItem {
  name: string;
  icon: string;
  featuredHome: boolean;
  homeOnly?: boolean;
}

export const TOOLS_AND_SOFTWARE: ToolItem[] = [
  { name: 'Adobe Photoshop', icon: 'layers', featuredHome: true },
  { name: 'Canva', icon: 'dashboard_customize', featuredHome: true },
  { name: 'DaVinci Resolve', icon: 'movie', featuredHome: true },
  { name: 'Figma', icon: 'grid_view', featuredHome: true },
  { name: 'Typography', icon: 'text_fields', featuredHome: true, homeOnly: true },
];

export const DESIGN_CAPABILITIES: string[] = [
  'Poster Design',
  'Social Media Design',
  'Event & Campaign Creatives',
  'Typography & Layout Composition',
  'Colour Selection & Visual Hierarchy',
  'Visual Storytelling',
  'Creative Direction',
  'Concept Development',
  'Video Editing & Visual Content',
];

export const CREATIVE_INTERESTS = [
  'Movie & Series Posters',
  'Sports Tribute Designs',
  'Club & Event Creatives',
  'Experimental Typography',
  'Colour Theory & Composition',
  'Visual Storytelling',
  'Social Media Campaigns',
  'Vector Illustration',
  'Video Editing',
];

export interface ExperienceItem {
  period: string;
  organization: string;
  role: string;
  summary: string;
  highlight?: string;
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: '2026',
    organization: 'SOL-VIT Toastmasters International',
    role: 'Vice President Public Relations (VPPR)',
    summary:
      "Designed recurring weekly meeting posters and event promotional creatives for SOL-VIT Toastmasters International. Contributed to the club's visual communication and social media presence while working within the Toastmasters brand framework.",
    highlight: 'Themed weekly session creatives, including sessions #285–#299.',
  },
  {
    period: '2026',
    organization: 'VIT Dramatics Club',
    role: 'Event Poster Designer',
    summary:
      'Created bilingual English and Tamil promotional posters for the Agneepath Musical stage production at Anna Auditorium.',
  },
];

export const ADDITIONAL_CONTRIBUTIONS: string[] = [
  'Anti-Drug Club design work',
  'Tamil Literary Association creatives',
  'Movie and series poster designs',
];

export const STUDIO_STICKERS = [
  { label: '★ Film & series posters', bg: 'bg-blob-peach' },
  { label: '★ SOL-VIT VPPR creatives', bg: 'bg-blob-rose' },
  { label: '★ Sports tribute prints', bg: 'bg-secondary' },
];
