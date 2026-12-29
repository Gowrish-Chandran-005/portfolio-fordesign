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

export type ProjectStatus =
  | 'Conceptual'
  | 'Conceptual (Fan-Made)'
  | 'Organizational Work'
  | 'Club Work';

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

export interface ProjectBrief {
  objective: string;
  problem: string;
  audience: string;
  goal: string;
}

export interface ProjectStrategy {
  visualDirection: string;
  moodboard: string;
  colourRationale: string;
  typographyRationale: string;
  composition: string;
}

export interface ProjectReflection {
  learned: string;
  challenge: string;
  nextIteration: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  caseNumber: string;
  title: string;
  shortTitle?: string;
  year?: string;
  category: Exclude<ProjectCategory, 'All'>;
  industry: string;
  projectType: string;
  status: ProjectStatus;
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
  brief: ProjectBrief;
  strategy: ProjectStrategy;
  applications: string[];
  palette: PaletteSwatch[];
  typographyPrimary: { label: string; sample: string };
  typographyAccent: { label: string; sample: string };
  galleryImages: GalleryImageItem[];
  reflection: ProjectReflection;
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
    year: '2025–2026',
    category: 'Poster Design',
    industry: 'Entertainment & Pop Culture',
    projectType: 'Independent Poster Study Series',
    status: 'Conceptual (Fan-Made)',
    description:
      'Portrait poster series led by Red Dead Redemption II (Arthur Morgan), alongside Dexter, The Boys, and Inception.',
    homeLabel: 'Poster Design',
    featured: true,
    featuredOnHome: false,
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
    brief: {
      objective: 'Reimagine iconic film, television, and video game stories as cohesive portrait key visuals.',
      problem: 'Translate dense multi-hour narratives into single-frame compositions with clear focal hierarchy.',
      audience: 'Film enthusiasts, gaming communities, and art-direction recruiters reviewing compositing craft.',
      goal: 'Demonstrate range across Western triptychs, halftone noir, comic-panel layouts, and architectural surrealism.',
    },
    strategy: {
      visualDirection: 'Genre-authentic visual language tailored to each title rather than a uniform template.',
      moodboard: '1970s spaghetti-western print bills, darkroom halftone zines, and comic-book gutter framing.',
      colourRationale: 'Frontier scarlet and sunset amber for RDR II; stark crimson-on-black for Dexter; warm cream framing for The Boys.',
      typographyRationale: 'Distressed slab and condensed display lockups paired with highlighted character quotes.',
      composition: 'Multi-panel grids and triptych divisions that pace the viewer’s eye across character and setting.',
    },
    applications: [
      'A3/A2 Print Poster Studies',
      '4:5 Instagram Portfolio Posts',
      'Editorial Character Triptychs',
    ],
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
    reflection: {
      learned: 'Panel rhythm and negative-space borders can carry narrative tension just as strongly as heavy photo manipulation.',
      challenge: 'Balancing busy character cutouts with readable quote typography inside tight 4:5 frames.',
      nextIteration: 'Refine the Inception composition into a final print-ready pass with tighter tonal integration.',
    },
  },
  {
    id: 'sports-tribute-posters',
    slug: 'sports-tribute-posters',
    caseNumber: '02',
    title: 'Sports & Athlete Tribute Posters',
    shortTitle: 'Athlete Tribute Posters',
    year: '2025–2026',
    category: 'Poster Design',
    industry: 'Sports & Athletics',
    projectType: 'Independent Tribute Poster Series',
    status: 'Conceptual (Fan-Made)',
    description:
      'Five 4:5 tribute posters for Virat Kohli, Ravindra Jadeja, Ben Stokes, and Cristiano Ronaldo.',
    homeLabel: 'Athlete Posters',
    featured: true,
    featuredOnHome: false,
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
    brief: {
      objective: 'Create high-impact social-ready sports tribute posters celebrating iconic athletes.',
      problem: 'Avoid generic sports-edit clichés by anchoring each poster around one clear typographic or numerical device.',
      audience: 'Sports fans, athletic brands, and creative directors evaluating cutout masking and typographic scale.',
      goal: 'Explore depth layering—weaving jersey numbers and outline type both behind and in front of subjects.',
    },
    strategy: {
      visualDirection: 'Editorial sports print meets modern stadium-screen graphics with tactile grain.',
      moodboard: 'Matchday programme covers, Nike/Adidas athlete campaign lockups, and halftone print textures.',
      colourRationale: 'Team-anchored palettes: Kohli Burgundy (#6E1115), Stage Royal Blue (#0B43B8), Jadeja Gold (#E8C828), Ronaldo Red (#D8291E).',
      typographyRationale: 'Tall condensed sans-serifs stacked in alternating solid and stroked weights for instant visual rhythm.',
      composition: 'Centralized athlete silhouettes framed by oversized numerals and milestone callouts.',
    },
    applications: [
      '4:5 Instagram Tribute Posts',
      'Sports Fan Print Editions',
      'Social Milestone Announcements',
    ],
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
    reflection: {
      learned: 'Layering stroked typography over a subject’s shoulders creates immediate three-dimensional depth without heavy 3D effects.',
      challenge: 'Maintaining legibility on textured grain backgrounds when pairing thin outline letters with photography.',
      nextIteration: 'Unify signature placement and create a cohesive multi-athlete editorial grid.',
    },
  },
  {
    id: 'sol-vit-toastmasters',
    slug: 'sol-vit-toastmasters',
    caseNumber: '03',
    title: 'SOL-VIT Toastmasters — Meeting & Event Creatives',
    shortTitle: 'SOL-VIT Toastmasters',
    year: '2026',
    category: 'Club & Event Design',
    industry: 'Public Speaking & Student Organization',
    projectType: 'VPPR Weekly Social & Meeting Campaign',
    status: 'Organizational Work',
    description:
      'Eight square social creatives designed as VPPR for SOL-VIT Toastmasters meetings #285–#299.',
    homeLabel: 'Club & Event Design',
    featured: true,
    featuredOnHome: false,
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
    role: 'Vice President Public Relations (VPPR)',
    tools: 'Adobe Photoshop',
    subtitleMeta: 'Project 03 / SOL-VIT Toastmasters International (8 Creatives)',
    overview:
      'A series of eight 1080 × 1080 social media meeting posters created for SOL-VIT Toastmasters International (credited as VPPR — TM Gowrish Chandran). Each creative adapts a distinct visual theme—from Trojan mythology and Money Heist to Top Gun and the Oscars—while locking to the club’s recurring burgundy, navy, gold, and footer-bar system.',
    brief: {
      objective: 'Produce weekly meeting promotional posters for SOL-VIT Toastmasters sessions #285 through #299.',
      problem: 'Keep recurring weekly announcements fresh and thematic while strictly respecting Toastmasters International brand guidelines.',
      audience: 'VIT student members, guest speakers, and Toastmasters club officers.',
      goal: 'Deliver clear meeting metadata (date, venue, time, TMOD/TTM roles) inside an engaging, theme-driven visual.',
    },
    strategy: {
      visualDirection: 'Themed storytelling per session anchored by a consistent organizational footer and crest system.',
      moodboard: 'Cinema, mythology, and pop-culture references translated into clean 1:1 social squares.',
      colourRationale: 'Toastmasters Maroon (#772432), Club Navy (#133B5C), and Spotlight Gold (#F2D16B) balanced with theme-specific accents.',
      typographyRationale: 'Bold geometric sans display titles paired with clean condensed metadata in the brand bar.',
      composition: 'Central focal illustration or key visual framed above a locked organizational info bar.',
    },
    applications: [
      '1:1 Instagram Club Feed Posts',
      'WhatsApp & Campus Group Announcements',
      'Weekly Session Role Spotlights',
    ],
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
    reflection: {
      learned: 'Working within strict organizational brand rules sharpens layout discipline and speeds up weekly turnaround.',
      challenge: 'Adapting wildly different meeting themes without breaking the club’s recognizable footer and colour system.',
      nextIteration: 'Build reusable smart-object templates for faster multi-role updates across future terms.',
    },
  },
  {
    id: 'vit-dramatics-agneepath',
    slug: 'vit-dramatics-agneepath',
    caseNumber: '04',
    title: 'VIT Dramatics Club — Agneepath Musical',
    shortTitle: 'VIT Dramatics — Agneepath',
    year: '2026',
    category: 'Club & Event Design',
    industry: 'Performing Arts & Campus Theatre',
    projectType: 'Bilingual Stage Production Campaign',
    status: 'Club Work',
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
    role: 'Event Poster Designer',
    tools: 'Adobe Photoshop',
    subtitleMeta: 'Project 04 / VIT Dramatics Club Event Campaign (2 Posters)',
    overview:
      'Two 1080 × 1350 event posters created for VIT Dramatics Club’s production of Agneepath Musical (1st Sep 2026, 4:00 PM at Anna Auditorium). The campaign pairs a warm amber-gold English key visual featuring a cinema projector beam and throne composition with a bold sunburst Tamil companion poster titled எம் சிரம்.',
    brief: {
      objective: 'Promote VIT Dramatics Club’s live stage musical across English- and Tamil-speaking campus audiences.',
      problem: 'Create two distinct language key visuals that clearly belong to the same theatrical production.',
      audience: 'University students, theatre enthusiasts, and campus event attendees.',
      goal: 'Communicate venue, date, and showtime at a glance while evoking stage drama and theatrical scale.',
    },
    strategy: {
      visualDirection: 'Theatrical spotlighting, dramatic silhouettes, and vintage cinema-projector warmth.',
      moodboard: 'Classic Indian stage-play bills, amber stage washes, and bold vernacular display lettering.',
      colourRationale: 'Stage Amber (#D98218), Dramatic Crimson (#8C1D18), and Projector Gold (#F2C94C) anchored by deep silhouette ink.',
      typographyRationale: '3D textured English display title paired with expressive Tamil display lettering (எம் சிரம்) and condensed schedule lockups.',
      composition: 'Vertical spotlight cones drawing the eye from the title straight down to the auditorium schedule.',
    },
    applications: [
      '4:5 Instagram Event Announcements',
      'Bilingual Campus Digital Displays',
      'Auditorium Showtime Posters',
    ],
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
    reflection: {
      learned: 'Bilingual campaigns work best when each language version is composed natively around its script’s visual weight rather than simply swapping text.',
      challenge: 'Balancing dramatic silhouette contrast with clear readability for time and auditorium details.',
      nextIteration: 'Expand the production identity into matching stage-pass tickets and cast-reveal Instagram stories.',
    },
  },
  {
    id: 'botanica-skincare-campaign',
    slug: 'botanica-skincare-campaign',
    caseNumber: '05',
    title: 'BOTANICA — Skincare Launch Campaign',
    shortTitle: 'BOTANICA Skincare',
    year: '2026',
    category: 'Social Media Creatives',
    industry: 'Skincare & Beauty',
    projectType: 'Brand Launch Social Campaign',
    status: 'Conceptual',
    description:
      'Editorial skincare product launch campaign built around the tagline “Nature’s Touch. Your Skin’s Glow.” across three coordinated Instagram posts.',
    homeLabel: 'Skincare / Beauty',
    featured: true,
    featuredOnHome: true,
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
    subtitleMeta: 'Project 05 / Conceptual Skincare Launch Campaign (3 Creatives)',
    overview:
      'A three-part conceptual Instagram product launch campaign for BOTANICA, a botanical skincare house. Built around the tagline “Nature’s Touch. Your Skin’s Glow.”, the system pairs warm travertine product photography with high-contrast serif typography and a restrained cream, forest green, and amber palette.',
    creativeBrief:
      'Position BOTANICA as a calm, tactile, editorial skincare brand—avoiding loud beauty-discount tropes in favour of generous negative space, botanical ingredient storytelling, and cohesive campaign pacing.',
    objective:
      'Establish a recognizable three-post launch sequence covering Hero Product Reveal, Formulation & Ingredient Study, and Daily Ritual Education.',
    brief: {
      objective: 'Launch a conceptual botanical skincare serum through a cohesive three-post Instagram campaign.',
      problem: 'Differentiate a clean skincare launch in crowded social feeds without relying on loud discount badges or cluttered layouts.',
      audience: 'Design-conscious skincare consumers aged 20–35 who value ingredient transparency and calm editorial aesthetics.',
      goal: 'Pair hero product presentation, ingredient education, and daily routine storytelling under one unmistakable visual identity.',
    },
    strategy: {
      visualDirection: 'Quiet luxury editorial beauty—natural daylight, porous travertine stone, dappled foliage shadows, and crisp hairline rules.',
      moodboard: 'Botanical apothecary packaging, Aesop-inspired editorial print, and warm linen-toned beauty lookbooks.',
      colourRationale: 'Forest Canopy (#1E3A2B) for grounding authority, Travertine Cream (#F6F1E7) for warmth, and Amber Resin (#8E5422) for italic highlights.',
      typographyRationale: 'Cormorant Garamond (regular + italic) for refined editorial emotion paired with Plus Jakarta Sans tracked uppercase micro-labels.',
      composition: 'Generous upper negative space for headlines on Post 01, arched framing on Post 02, and an inverted dark-green split layout on Post 03.',
    },
    applications: [
      '4:5 Instagram Product Launch Post',
      '4:5 Ingredient Spotlight Creative',
      '4:5 Daily Ritual Guide Post',
      'Coordinated Brand Grid Preview',
    ],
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
    reflection: {
      learned: 'Restraint—leaving 40%+ breathing room around a hero bottle—makes a skincare ad feel immediately more trustworthy and premium.',
      challenge: 'Maintaining consistent visual rhythm across three posts while varying the layout structure so the grid never feels repetitive.',
      nextIteration: 'Extend the system into 9:16 Instagram Story cutdowns and a product unboxing carousel.',
    },
  },
  {
    id: 'vibrance-cultural-festival',
    slug: 'vibrance-cultural-festival',
    caseNumber: '06',
    title: "VIBRANCE '26 — College Cultural Festival",
    shortTitle: "VIBRANCE '26 Fest",
    year: '2026',
    category: 'Social Media Creatives',
    industry: 'College Cultural Festival & Live Arts',
    projectType: 'Festival Identity & Social Campaign',
    status: 'Conceptual',
    description:
      'High-energy festival identity system and promotional social campaign featuring a main announcement poster, stage lineup grid, and pass launch.',
    homeLabel: 'Cultural Festival',
    featured: true,
    featuredOnHome: true,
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
    subtitleMeta: "Project 06 / Conceptual Cultural Festival Identity (3 Creatives)",
    overview:
      "A conceptual college cultural festival identity system designed for VIBRANCE '26. Combining experimental Syne display typography, electric cobalt, coral-orange, acid lime, and risograph halftone textures, the campaign scales seamlessly from a flagship announcement poster to modular event highlights and registration posts.",
    creativeBrief:
      'Capture the restless, youthful energy of a three-day campus arts and music festival while keeping event hierarchies scannable on mobile feeds.',
    objective:
      'Build a repeatable visual system using bold ink borders, pill tags, and high-contrast colour-blocking across announcement, lineup, and registration creatives.',
    brief: {
      objective: 'Design a cohesive festival identity and three-part social rollout for a fictional college cultural fest.',
      problem: 'College fest creatives often suffer from visual clutter; the system needed to feel electric and experimental while staying instantly readable.',
      audience: 'College students, campus bands, dance crews, and student design/arts participants.',
      goal: 'Create a modular design language that links the flagship poster, event lineup grid, and pass-registration announcement.',
    },
    strategy: {
      visualDirection: 'Youthful editorial neo-brutalism layered over tactile risograph-textured 3D ribbons.',
      moodboard: 'Indie music festival zines, Swiss-grid event posters, and bold screen-printed campus flyers.',
      colourRationale: 'Electric Cobalt (#1442E6), Acid Lime (#C8F526), Coral Pop (#FF4E2A), and Deep Plum (#23123A) for high-energy contrast.',
      typographyRationale: 'Syne ExtraBold for expressive wide display headlines paired with IBM Plex Mono for structured tags and passes.',
      composition: 'Thick ink outlines, hard-offset shadows, and tilted ticket-stub motifs that unify all three creatives.',
    },
    applications: [
      '4:5 Main Festival Announcement Poster',
      '4:5 Stage Lineup & Flagship Grid',
      '4:5 Passes & Registration Promo',
      'Campus Digital Standee Adaptation',
    ],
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
    reflection: {
      learned: 'Repeating structural rules—like 3px ink borders and pill metadata—lets you swap backgrounds freely without losing brand recognition.',
      challenge: 'Preventing high-saturation lime, cobalt, and coral from clashing on dark plum and cream surfaces.',
      nextIteration: 'Add animated motion-poster loops for Pro-Show countdown stories.',
    },
  },
  {
    id: 'kixar-sports-campaign',
    slug: 'kixar-sports-campaign',
    caseNumber: '07',
    title: 'KIXAR — Sports Venue & Tournament Campaign',
    shortTitle: 'KIXAR Sports Tech',
    year: '2026',
    category: 'Social Media Creatives',
    industry: 'Sports Technology & Venue Booking',
    projectType: 'Product Carousel & Tournament Campaign',
    status: 'Conceptual',
    description:
      'Complete sports-tech promotional campaign pairing the Kixar Box Cricket Championship poster with the 5-slide “Book a Slot in 30 Seconds” Instagram carousel.',
    homeLabel: 'Sports / Tech',
    featured: true,
    featuredOnHome: true,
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
    subtitleMeta: 'Project 07 / Conceptual Sports-Tech Poster & 5-Slide Carousel (6 Creatives)',
    overview:
      'A dual-format conceptual promotional campaign for KIXAR, a sports venue booking platform. The campaign pairs a high-impact Box Cricket Championship tournament poster (charcoal & vibrant orange) with a five-slide “Book a Slot in 30 Seconds” Instagram product walkthrough (electric cobalt & stadium yellow) that guides athletes from venue discovery to instant UPI checkout.',
    creativeBrief:
      'Communicate speed, athleticism, and frictionless mobile booking through dynamic diagonal splits, athlete cutouts, and clean in-app UI mockups.',
    objective:
      'Drive tournament registrations and educate new users on Kixar’s 30-second booking flow in a cohesive swipeable carousel.',
    brief: {
      objective: 'Explain a 4-step turf booking journey in 5 swipeable slides while promoting a flagship box cricket tournament.',
      problem: 'App walkthrough ads often feel dry and technical; they needed stadium energy to stop athletes scrolling.',
      audience: 'Weekend footballers, box-cricket teams, and urban amateur athletes aged 18–32.',
      goal: 'Blend athletic cutout hooks with clean UI mockups so every slide feels both energetic and product-clear.',
    },
    strategy: {
      visualDirection: 'Modern sports-tech advertising—diagonal pitch lines, halftone textures, and crisp mobile UI frames.',
      moodboard: 'Sports apparel launch graphics, stadium floodlight photography, and clean fintech/booking app cards.',
      colourRationale: 'Pitch Cobalt (#0B53C1) and Floodlight Yellow (#FFD600) for the app carousel; Night Charcoal (#181A1F) and Turf Orange (#FF5A1F) for the tournament poster.',
      typographyRationale: 'Bold condensed athletic sans headlines paired with high-legibility UI labels inside phone mockups.',
      composition: 'Slide 01 hooks with a dynamic lightning-bolt athlete cutout; Slides 02–04 alternate phone UI placement; Slide 05 closes with floodlit turf action.',
    },
    applications: [
      '5-Slide 4:5 Instagram Product Carousel',
      '4:5 Tournament Registration Poster',
      'Paid Social App-Install Creative',
    ],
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
    reflection: {
      learned: 'Alternating UI frame alignment across carousel slides creates natural swipe momentum and prevents visual fatigue.',
      challenge: 'Keeping simulated app-screen text crisp and legible at mobile Instagram viewing sizes.',
      nextIteration: 'Animate the 5-slide walkthrough into a 15-second vertical product Reel.',
    },
  },
  {
    id: 'anirudh-chennai-concert-campaign',
    slug: 'anirudh-chennai-concert-campaign',
    caseNumber: '08',
    title: 'Anirudh Live — Chennai Concert Campaign',
    shortTitle: 'Anirudh Live (Concept)',
    year: '2026',
    category: 'Social Media Creatives',
    industry: 'Music & Live Entertainment',
    projectType: 'Conceptual Fan-Made Concert Campaign',
    status: 'Conceptual (Fan-Made)',
    description:
      'Conceptual fan-made live concert poster and supporting social visual celebrating Anirudh’s stage energy in Chennai with dramatic typography and lighting.',
    homeLabel: 'Music / Concert',
    featured: true,
    featuredOnHome: true,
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
      'Create a key visual poster and a typographic social companion post clearly framed as a conceptual fan tribute (no official event affiliation).',
    brief: {
      objective: 'Design a conceptual fan-made live concert poster and social companion creative celebrating Anirudh in Chennai.',
      problem: 'Capture arena-scale sound and light energy without relying on fabricated ticket tiers, fake dates, or misleading official branding.',
      audience: 'Music fans, live-event creative directors, and entertainment art-direction teams.',
      goal: 'Deliver dramatic typographic hierarchy and atmospheric stage lighting with clear fan-tribute attribution.',
    },
    strategy: {
      visualDirection: 'High-contrast arena editorial—volumetric spotlights, deep obsidian shadows, and razor-sharp condensed headlines.',
      moodboard: 'Modern tour key visuals, live-album cover typography, and concert stage light-beam photography.',
      colourRationale: 'Obsidian Stage (#0C0A0E) framed by Crimson Spotlight (#E11D38), Electric Amber (#F59E0B), and Warm Ivory (#FAF7F2).',
      typographyRationale: 'Towering Anton condensed caps paired with Instrument Serif italic for emotional contrast and Space Mono tribute notes.',
      composition: 'Upper-third headline dominance over a wide crowd-and-stage frame, with a grounded bottom tribute bar.',
    },
    applications: [
      '4:5 Concert Key Visual Poster (Concept)',
      '4:5 Typographic Social Companion Post',
      'Music Campaign Visual Direction Study',
    ],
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
    reflection: {
      learned: 'Pairing massive condensed sans headlines with a single italic serif line instantly elevates a concert poster from loud to editorial.',
      challenge: 'Creating strong contrast for the bottom tribute strip over an energetic foreground crowd.',
      nextIteration: 'Build a motion-reactive lyric/audio visualizer story loop using the crimson equalizer motif.',
    },
  },
  {
    id: 'mono-audio-brand-campaign',
    slug: 'mono-audio-brand-campaign',
    caseNumber: '09',
    title: 'MONO // 01 — Industrial Audio Campaign',
    shortTitle: 'MONO // 01 Audio',
    year: '2026',
    category: 'Social Media Creatives',
    industry: 'Consumer Electronics & Audio Hardware',
    projectType: 'Brand Identity & Product Ad Campaign',
    status: 'Conceptual',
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
    subtitleMeta: 'Project 09 / Conceptual Consumer Hardware Campaign (3 Creatives)',
    overview:
      'An original conceptual consumer-tech brand identity and social advertising campaign for MONO // 01 Reference Wireless Headphones. Deliberately contrasting the organic warmth of BOTANICA, MONO // 01 adopts a disciplined Swiss-industrial aesthetic—matte slate, anodized silver, chalk white, and a single international orange signal dot.',
    creativeBrief:
      'Build an authentic hardware brand launch that communicates acoustic precision, tactile CNC materials, and zero visual clutter.',
    objective:
      'Deliver a coordinated three-piece campaign: Hero Product Launch (4:5), Precision Engineering Macro (1:1), and Editorial Lifestyle Ad (4:5).',
    brief: {
      objective: 'Create a distinct consumer hardware brand identity and three-part social ad campaign.',
      problem: 'Stand apart from neon-lit gaming audio ads by leaning into quiet, precision-engineered industrial design.',
      audience: 'Audio purists, designers, engineers, and minimal-tech buyers.',
      goal: 'Showcase product form, machined material detail, and brand philosophy across 4:5 and 1:1 social formats.',
    },
    strategy: {
      visualDirection: 'Swiss industrial minimalism—brushed aluminum, raw concrete plinths, technical hairline rules, and zero decorative fluff.',
      moodboard: 'Dieter Rams Braun hardware, Teenage Engineering packaging, and classic Swiss typographic grids.',
      colourRationale: 'Matte Slate (#141619) and Anodized Silver (#D6D9DE) anchored by a single Signal Orange (#FF4800) indicator accent.',
      typographyRationale: 'Space Grotesk Bold for crisp geometric headlines paired with IBM Plex Mono for technical acoustic specs.',
      composition: 'Strict grid alignment with top/bottom rule bars and macro material framing.',
    },
    applications: [
      '4:5 Hero Product Launch Ad',
      '1:1 Macro Material Detail Post',
      '4:5 Chalk-White Editorial Print/Social Ad',
    ],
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
    reflection: {
      learned: 'Limiting an accent colour to a single functional dot and key phrase makes industrial typography feel intentional and sharp.',
      challenge: 'Balancing dark-mode slate ads (01 & 02) with a light-mode chalk editorial post (03) while keeping one cohesive brand voice.',
      nextIteration: 'Design a matching spec-sheet carousel and packaging box sleeve mockup.',
    },
  },
  {
    id: 'campus-swipe-app-reel',
    slug: 'campus-swipe-app-reel',
    caseNumber: '10',
    title: 'Campus Street Challenge — Swipe App Reel',
    shortTitle: 'Campus Swipe App Reel',
    year: '2026',
    category: 'Video Editing & Motion Graphics',
    industry: 'Consumer App & Campus Social Media',
    projectType: 'Short-Form 9:16 Promotional Reel',
    status: 'Conceptual',
    description:
      'Fast-paced 9:16 vertical Reel combining street-interview pacing, comment-hook motion UI, kinetic captions, and a live animated saves counter.',
    homeLabel: 'Video & Motion',
    featured: true,
    featuredOnHome: true,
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
      'A 25-second vertical (1080 × 1920) promotional Reel edited for a campus street-challenge campaign. Built to hold retention from frame one, the edit opens with an animated social-comment hook card and character sticker, cuts rapidly across campus reactions, and tracks engagement with a live-incrementing “SAVES” HUD counter and punchy kinetic captions.',
    creativeBrief:
      'Turn a raw campus street-interview challenge into a high-retention short-form Reel using UI motion overlays, tight J/L-cut pacing, and readable mobile-safe subtitles.',
    objective:
      'Maintain narrative momentum across a 25-second arc—hook skepticism in the first 3 seconds, build social proof with the live saves counter, and land a clean punchline.',
    brief: {
      objective: 'Edit a 25-second 9:16 promotional Reel for a clothing swipe-app campus challenge.',
      problem: 'Raw street-interview footage loses viewer attention quickly without a visual hook, clear pacing, and on-screen progress cues.',
      audience: 'Gen-Z college students and short-form social media users on Instagram Reels / Shorts.',
      goal: 'Pair snappy sound-synced cuts with animated comment UI, kinetic captions, and a live SAVES counter HUD.',
    },
    strategy: {
      visualDirection: 'Native social-first motion design—blurred opening hook, crisp UI comment card, and high-contrast acid-lime HUD badges.',
      moodboard: 'Retention-focused street-interview Reels, modern app-launch Shorts, and HUD counter motion overlays.',
      colourRationale: 'Acid Lime HUD (#D8F526) and Hook Crimson (#9E2A3B) against dark Card Obsidian (#1B1C22) for instant contrast over outdoor footage.',
      typographyRationale: 'Bold geometric sans captions with lime emphasis words positioned safely above the bottom UI chrome.',
      composition: '9:16 vertical safe-zone framing keeping faces centered, captions in the lower third, and the SAVES counter locked in the upper-right corner.',
    },
    applications: [
      '9:16 Instagram Reels',
      'YouTube Shorts & TikTok Vertical Cut',
      'App Launch Social Ad Placement',
    ],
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
    reflection: {
      learned: 'A persistent HUD counter (SAVES 00 → 20) gives viewers a visual reason to stay until the end of a street-challenge edit.',
      challenge: 'Keeping captions and UI cards clear of Instagram’s bottom and right-hand interface overlays.',
      nextIteration: 'Pair the Reel with an end-card app-store CTA and matching 4:5 thumbnail cover.',
    },
  },
];

export interface WhatIDoItem {
  number: string;
  title: string;
  deliverables: string[];
  targetCategory?: ProjectCategory;
  targetRoute?: 'services';
}

export const WHAT_I_DO: WhatIDoItem[] = [
  {
    number: '01',
    title: 'Social Media Design',
    deliverables: [
      'Instagram posts',
      'Carousel designs',
      'Promotional campaigns',
      'Stories and advertisements',
    ],
    targetCategory: 'Social Media Creatives',
  },
  {
    number: '02',
    title: 'Poster & Event Design',
    deliverables: [
      'Event posters',
      'Concert announcements',
      'College festivals',
      'Promotional artwork',
    ],
    targetCategory: 'Poster Design',
  },
  {
    number: '03',
    title: 'Brand Visuals',
    deliverables: [
      'Visual identity exploration',
      'Brand campaign assets',
      'Typography and layout systems',
      'Promotional creatives',
    ],
    targetRoute: 'services',
  },
  {
    number: '04',
    title: 'Video & Motion Graphics',
    deliverables: [
      'Short-form video editing',
      'Kinetic typography',
      'Motion graphics',
      'Promotional reels',
    ],
    targetCategory: 'Video Editing & Motion Graphics',
  },
];

export interface WorkflowStepItem {
  step: string;
  title: string;
  description: string;
}

export const WORKFLOW_STEPS: WorkflowStepItem[] = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand the brief, audience and objective.',
  },
  {
    step: '02',
    title: 'Explore',
    description: 'Research references, develop moodboards and explore visual directions.',
  },
  {
    step: '03',
    title: 'Create',
    description: 'Design, refine and build the final artwork.',
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'Prepare optimized exports and organized final assets.',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  inquiryType: string;
  shortDescription: string;
  deliverables: string[];
  relevantSlugs: string[];
  workflow: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'social-media-design',
    number: '01',
    name: 'Social Media Design',
    inquiryType: 'Social Media Design',
    shortDescription:
      'Coordinated Instagram posts, swipeable product carousels, and campaign creatives structured for clarity and scroll-stopping hierarchy on mobile feeds.',
    deliverables: [
      '4:5 & 1:1 Instagram promotional posts',
      'Multi-slide educational & product carousels',
      'Launch campaign visual sequences',
      'Story cutdowns & digital ad variations',
    ],
    relevantSlugs: [
      'botanica-skincare-campaign',
      'kixar-sports-campaign',
      'mono-audio-brand-campaign',
    ],
    workflow: 'Brief Alignment → Moodboard & Grid System → Draft Creatives → Feedback & Final Exports',
  },
  {
    id: 'poster-event-design',
    number: '02',
    name: 'Poster & Event Design',
    inquiryType: 'Poster / Event Design',
    shortDescription:
      'Key visuals and announcement posters for cultural festivals, campus productions, tournaments, and conceptual music/entertainment campaigns.',
    deliverables: [
      'Main event & festival key visuals',
      'Tournament & stage-lineup posters',
      'Bilingual or multi-format poster adaptations',
      'Print-ready & social-optimized exports',
    ],
    relevantSlugs: [
      'vibrance-cultural-festival',
      'anirudh-chennai-concert-campaign',
      'vit-dramatics-agneepath',
    ],
    workflow: 'Concept & Hierarchy → Key Visual Direction → Typography & Compositing → Print/Social Delivery',
  },
  {
    id: 'brand-visuals',
    number: '03',
    name: 'Brand Visuals & Campaign Systems',
    inquiryType: 'Brand Visuals',
    shortDescription:
      'Visual identity exploration, typography pairings, colour systems, and repeatable campaign templates that keep every touchpoint consistent.',
    deliverables: [
      'Campaign colour & typography systems',
      'Product-focused advertising layouts',
      'Reusable club & organization post templates',
      'Editorial art direction & visual guidelines',
    ],
    relevantSlugs: [
      'botanica-skincare-campaign',
      'mono-audio-brand-campaign',
      'sol-vit-toastmasters',
    ],
    workflow: 'Brand Discovery → Visual Territory Exploration → System & Templates → Asset Handoff',
  },
  {
    id: 'video-motion-graphics',
    number: '04',
    name: 'Video Editing & Motion Graphics',
    inquiryType: 'Video Editing / Motion Graphics',
    shortDescription:
      'Retention-focused short-form 9:16 Reels featuring tight pacing, kinetic captions, UI motion overlays, and clean sound design.',
    deliverables: [
      '9:16 Instagram Reels & YouTube Shorts',
      'Kinetic captions & emphasized subtitles',
      'Animated HUD counters & UI comment hooks',
      'Rhythm-synced cuts & sound-effect layering',
    ],
    relevantSlugs: ['campus-swipe-app-reel'],
    workflow: 'Footage & Hook Review → Rough Cut & Pacing → Motion Overlays & Captions → Final 1080×1920 Render',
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
  { name: 'Adobe Illustrator', icon: 'pen_size_2', featuredHome: false },
  { name: 'Figma', icon: 'grid_view', featuredHome: true },
  { name: 'Canva', icon: 'dashboard_customize', featuredHome: true },
  { name: 'DaVinci Resolve', icon: 'movie', featuredHome: true },
  { name: 'Adobe InDesign', icon: 'menu_book', featuredHome: false },
  { name: 'Typography', icon: 'text_fields', featuredHome: true, homeOnly: true },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Graphic Design',
    items: [
      'Composition',
      'Typography',
      'Colour theory',
      'Visual hierarchy',
      'Photo manipulation',
    ],
  },
  {
    category: 'Social Media Design',
    items: [
      'Campaign design',
      'Instagram creatives',
      'Carousel storytelling',
      'Promotional layouts',
    ],
  },
  {
    category: 'Video & Motion',
    items: [
      'Video editing',
      'Kinetic typography',
      'Motion graphics',
      'Short-form content',
    ],
  },
  {
    category: 'UI/UX',
    items: ['Figma', 'Layout design', 'Interface design'],
  },
  {
    category: 'Software',
    items: [
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Figma',
      'Canva',
      'DaVinci Resolve',
      'Adobe InDesign',
    ],
  },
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
  contributions?: string[];
  highlight?: string;
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: '2026',
    organization: 'SOL-VIT Toastmasters International',
    role: 'Vice President Public Relations (VPPR)',
    summary:
      "Led promotional and weekly meeting creative production for SOL-VIT Toastmasters International while maintaining visual consistency within the Toastmasters brand framework.",
    contributions: [
      'Promotional and meeting creative production',
      'Visual communication for club sessions',
      'Social media design contributions across sessions #285–#299',
    ],
    highlight: 'Themed weekly session creatives, including sessions #285–#299.',
  },
  {
    period: '2026',
    organization: 'VIT Dramatics Club',
    role: 'Event Poster Designer',
    summary:
      'Designed bilingual promotional artwork for the Agneepath Musical stage production at Anna Auditorium, adapting key visuals cleanly across scripts.',
    contributions: [
      'Event promotional artwork for live campus theatre',
      'Key visual development (cinema projector & stage silhouette)',
      'English and Tamil (எம் சிரம்) poster variations',
    ],
  },
];

export interface CollaborationItem {
  name: string;
  context: string;
  scope: string;
}

export const SELECTED_COLLABORATIONS: CollaborationItem[] = [
  {
    name: 'SOL-VIT Toastmasters International',
    context: 'VPPR · 2026',
    scope: 'Weekly meeting posters, role spotlights, and club visual communication.',
  },
  {
    name: 'VIT Dramatics Club',
    context: 'Stage Production · 2026',
    scope: 'Bilingual English and Tamil promotional key visuals for Agneepath Musical.',
  },
  {
    name: 'Anti-Drug Club & Tamil Literary Association',
    context: 'Campus Organizations',
    scope: 'Awareness creatives, event posters, and literary club visual assets.',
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
