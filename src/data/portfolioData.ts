export const DRIFTER_IMAGES = {
  signboard: '/images/mascot/drifter-signboard.jpg',
  crate: '/images/mascot/drifter-crate.jpg',
  pointing: '/images/mascot/drifter-pointing.jpg',
  poseSheet: '/images/mascot/drifter-pose-sheet.jpg',
};

export type ProjectCategory =
  | 'All'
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
  customArtVariant?:
    | 'kinetic-type'
    | 'drifter-pack'
    | 'monograph-ui'
    | 'rhythm-press'
    | 'vinyl-sleeve'
    | 'archive-grid';
  role: string;
  tools: string;
  duration: string;
  subtitleMeta: string;
  overview: string;
  creativeBrief: string;
  objective: string;
  palette: PaletteSwatch[];
  typographyPrimary: { label: string; sample: string };
  typographyAccent: { label: string; sample: string };
  galleryImages: GalleryImageItem[];
  reflection: string;
  missingInfoNotes?: string[];
}

export const CATEGORIES: ProjectCategory[] = [
  'All',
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
    role: '[Placeholder: Add your role]',
    tools: '[Placeholder: Add tools used]',
    duration: '[Placeholder: Add timeline]',
    subtitleMeta: 'Project 01 / Game, Series & Film Posters (4 Artworks)',
    overview:
      'A curated collection of four portrait poster compositions (~3:4 and 4:5) led by the Red Dead Redemption II Arthur Morgan triptych—combining split-panel framing, distressed Western color grading, and character-driven typography—alongside Dexter, The Boys, and Inception.',
    creativeBrief:
      '[Placeholder: Add the creative brief or personal goal behind this poster series.]',
    objective:
      '[Placeholder: Add the visual or compositional objective you set for these posters.]',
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
    reflection:
      '[Placeholder: Add your design notes or reflection on creating this poster series.]',
    missingInfoNotes: [
      'Year of creation',
      'Tools used (e.g., Photoshop, Illustrator)',
      'Creative brief, design objective, and reflection',
      'Confirmation on INCEPTION BEFORE.png (whether this is the intended final export)',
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
    role: '[Placeholder: Add your role]',
    tools: '[Placeholder: Add tools used]',
    duration: '[Placeholder: Add timeline]',
    subtitleMeta: 'Project 02 / Sports Tribute Posters (5 Artworks)',
    overview:
      'Five portrait (1080 × 1350) athlete tribute posters exploring bold condensed typography, outline-and-solid text stacking, gritty grain treatments, and stat-driven compositions across cricket and football.',
    creativeBrief:
      '[Placeholder: Add the context or inspiration for these athlete tribute posters (and clarify the POSTIFYY GC mark if part of a social page).]',
    objective:
      '[Placeholder: Add your design objective for this sports series.]',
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
    reflection:
      '[Placeholder: Add your notes on typography treatments, photo grading, or lessons learned.]',
    missingInfoNotes: [
      'Year of creation',
      'Tools used',
      'Context for POSTIFYY GC / DRIVEXPULL marks and whether these should remain grouped together',
      'Creative brief, objective, and reflection',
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
    role: 'VPPR — TM Gowrish Chandran',
    tools: '[Placeholder: Add tools used]',
    duration: '2026 (Meetings #285 – #299)',
    subtitleMeta: 'Project 03 / SOL-VIT Toastmasters International (8 Creatives)',
    overview:
      'A series of eight 1080 × 1080 social media meeting posters created for SOL-VIT Toastmasters International (credited as VPPR — TM Gowrish Chandran). Each creative adapts a distinct visual theme—from Trojan mythology and Money Heist to Top Gun and the Oscars—while locking to the club’s recurring burgundy, navy, gold, and footer-bar system.',
    creativeBrief:
      '[Placeholder: Add your VPPR creative brief or club communication goals for SOL-VIT meeting promotions.]',
    objective:
      '[Placeholder: Add any engagement or attendance goals/results if you would like to share them.]',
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
    reflection:
      '[Placeholder: Add your reflection on managing the visual identity and weekly turnaround as VPPR.]',
    missingInfoNotes: [
      'Tools used (e.g., Canva / Photoshop / Illustrator)',
      'Confirmation on duplicate #293 numbering across Table Topics Round Robin (15 Oct) and The Valley of Peace (7 Oct)',
      'Confirmation on filename 288.png vs poster text #298 (Royal Mint Heist)',
      'Creative brief, campaign results, and reflection',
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
    role: '[Placeholder: Add your role in VIT Dramatics Club]',
    tools: '[Placeholder: Add tools used]',
    duration: '[Placeholder: Add timeline]',
    subtitleMeta: 'Project 04 / VIT Dramatics Club Event Campaign (2 Posters)',
    overview:
      'Two 1080 × 1350 event posters created for VIT Dramatics Club’s production of Agneepath Musical (1st Sep 2026, 4:00 PM at Anna Auditorium). The campaign pairs a warm amber-gold English key visual featuring a cinema projector beam and throne composition with a bold sunburst Tamil companion poster titled எம் சிரம்.',
    creativeBrief:
      '[Placeholder: Add the event brief or concept behind pairing the English and Tamil posters.]',
    objective:
      '[Placeholder: Add the promotional objective or audience reach goals for the production.]',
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
    reflection:
      '[Placeholder: Add your notes on adapting the production theme across English and Tamil visual languages.]',
    missingInfoNotes: [
      'Specific role/designation for VIT Dramatics Club',
      'Tools used',
      'Creative brief, production context, and reflection',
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
