export const INSTAGRAM_URL = 'https://www.instagram.com/_sumanth____roxx/';

export const CONTACT_PLACEHOLDERS = {
  email: 'pvttrohith@gmail.com',
  whatsapp: '9010313109',
  location: 'India · Available Worldwide',
  primaryApp: '[YOUR EDITING APP]',
  secondaryApp: '[SECOND APP]',
  startingPrice: '₹299',
  turnaroundDays: '2',
  revisionRounds: '2',
};

export type ViewRoute = 'home' | 'work' | 'about' | 'contact';

export const NAV_LINKS: Array<{ label: string; route: ViewRoute }> = [
  { label: 'Home', route: 'home' },
  { label: 'Work', route: 'work' },
  { label: 'About', route: 'about' },
  { label: 'Contact', route: 'contact' },
];

export const MARQUEE_THEMES = [
  'Instagram Reels',
  'Text-on-Beat Edits',
  'Bike & Ride Films',
  'Trip Recaps',
  'Color Grading',
  'Sound Design',
];

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Reels that hook',
    description:
      'The first three seconds decide everything. I structure openings so viewers stay through the final frame.',
  },
  {
    number: '02',
    title: 'Text that moves',
    description:
      'Glow titles, lyric lines, and clean captions timed directly to the beat — crisp, minimal, and easy to read.',
  },
  {
    number: '03',
    title: 'Color with a mood',
    description:
      'Flat daylight, overcast skies, or mixed phone clips — graded together so the whole reel plays like one film.',
  },
  {
    number: '04',
    title: 'Cuts on the beat',
    description:
      'Optical-flow speed ramps, seamless match cuts, and layered sound effects locked to the track you choose.',
  },
];

export type ReelCategory = 'All' | 'Story' | 'Typography' | 'Cinematic';

export interface ReelItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<ReelCategory, 'All'>;
  year: string;
  duration: string;
  specs: string;
  client: string;
  imageUrl?: string;
  imageAlt: string;
  videoUrl?: string;
  featuredSpan: 'wide' | 'compact';
  deliverables: string[];
  breakdown: {
    hook: string;
    pacing: string;
    grade: string;
  };
}

export const REELS: ReelItem[] = [
  {
    id: 'ride-cinematic',
    title: 'Ride cinematic',
    subtitle: 'Night highway rolling study with moody amber reflections.',
    description:
      'The bike, the road, and a disciplined color grade — built around engine audio, optical-flow speed ramps, and controlled shadows.',
    category: 'Cinematic',
    year: '2026',
    duration: '00:34',
    specs: '9:16 · 60 fps',
    client: 'Personal Reel Series',
    imageAlt: 'Ride cinematic reel poster graphic',
    featuredSpan: 'wide',
    deliverables: [
      'Vertical 1080 × 1920 · 60 fps master',
      'Engine exhaust & ambient wind sound mix',
      'Custom night-amber color grade LUT',
      'Instagram grid cover frame',
    ],
    breakdown: {
      hook: 'Sound-led rolling shot ramping sharply into the coastal highway curve inside the first two seconds.',
      pacing: 'Smooth optical-flow speed ramps transitioning between real-time throttle bursts and suspended apex frames.',
      grade: 'Deep slate-obsidian shadows paired with restrained warm amber streetlight halation.',
    },
  },
  {
    id: 'glow-text-edit',
    title: 'Glow text edit',
    subtitle: 'Beat-locked kinetic lyrics with restrained light design.',
    description:
      'Lines that arrive right on the snare without crowding the frame — designed for clarity on mobile screens.',
    category: 'Typography',
    year: '2026',
    duration: '00:19',
    specs: '9:16 · 60 fps',
    client: 'Audio-Visual Study',
    imageAlt: 'Glow text edit typographic reel poster',
    featuredSpan: 'compact',
    deliverables: [
      'Vertical 1080 × 1920 · 60 fps master',
      'Custom syllable-synced title animation',
      'Subtle glow composite & grain overlay',
    ],
    breakdown: {
      hook: 'Opening lyric lands cleanly on the drop against high-contrast negative space.',
      pacing: 'Syllable-synced motion typography timed to percussive hits and vocal breaths.',
      grade: 'Matte charcoal shadows keep white and amber lettering razor sharp after compression.',
    },
  },
  {
    id: 'trip-recap',
    title: 'Trip recap',
    subtitle: 'A multi-day mountain drive condensed into one coherent arc.',
    description:
      'From morning departure to twilight ridge roads — every transition carries momentum so the full journey feels effortless.',
    category: 'Story',
    year: '2025',
    duration: '00:42',
    specs: '9:16 · 60 fps',
    client: 'Travel Highlight Reel',
    imageAlt: 'Trip recap mountain horizon graphic poster',
    featuredSpan: 'compact',
    deliverables: [
      'Vertical 1080 × 1920 · 60 fps master',
      'Multi-day clip selection & story edit',
      'Unified twilight color balance across clips',
    ],
    breakdown: {
      hook: 'Match-cut departure opening that pulls viewers straight into the elevation climb.',
      pacing: 'Measured breathing room during scenic wide frames balanced against tight kinetic road cuts.',
      grade: 'Consistent atmospheric mood linking overcast midday footage with dusk horizon shots.',
    },
  },
  {
    id: 'college-life',
    title: 'College life',
    subtitle: 'Everyday campus moments shaped into a warm short film.',
    description:
      'Candid phone clips turned into a nostalgic story reel with real room sound, clean cuts, and unified golden-hour color.',
    category: 'Story',
    year: '2025',
    duration: '00:28',
    specs: '9:16 · 60 fps',
    client: 'Campus Film Series',
    imageAlt: 'College life film contact sheet graphic poster',
    featuredSpan: 'wide',
    deliverables: [
      'Vertical 1080 × 1920 · 60 fps master',
      'Dialogue & laughter ambient audio polish',
      'Warm 35mm documentary color grade',
      'Cover frame ready for Instagram profile',
    ],
    breakdown: {
      hook: 'Fast documentary montage of laughter and movement landing inside the opening two seconds.',
      pacing: 'Rhythmic jump cuts paired with quiet moments so real audio carries emotional weight.',
      grade: 'Soft golden contrast tying together different smartphones and classroom lighting.',
    },
  },
];

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Share raw clips & direction',
    description:
      'Send uncompressed footage over Drive, Telegram, or WhatsApp alongside a reference vibe or track link.',
  },
  {
    number: '02',
    title: 'First cut delivery',
    description:
      'Receive a paced draft with beat-synced cuts, sound polish, and preliminary color inside 2 days.',
  },
  {
    number: '03',
    title: 'Precision revisions',
    description:
      'Share timestamped feedback across 2 revision rounds to tighten timing, typography, or transitions.',
  },
  {
    number: '04',
    title: 'Master export ready to post',
    description:
      'Final 1080 × 1920 · 60 fps MP4 tuned specifically for Instagram compression so color and text stay crisp.',
  },
];

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  basePrice: number;
  note: string;
  tagline: string;
  featured?: boolean;
  deliverables: string[];
  ctaLabel: string;
}

export interface CouponCode {
  code: string;
  type: 'flat' | 'percent';
  value: number;
  minAmount: number;
  label: string;
  description: string;
}

export const COUPON_CODES: CouponCode[] = [
  {
    code: 'FIRST50',
    type: 'flat',
    value: 50,
    minAmount: 0,
    label: '₹50 off',
    description: 'First-time client discount on any package.',
  },
  {
    code: 'REEL100',
    type: 'flat',
    value: 100,
    minAmount: 500,
    label: '₹100 off',
    description: 'Valid on Signature Reel (₹599) or Creator Pack (₹1,499).',
  },
  {
    code: 'PACK15',
    type: 'percent',
    value: 15,
    minAmount: 1000,
    label: '15% off',
    description: 'Extra 15% off on Creator Pack (₹1,499).',
  },
];

// Retained exclusively for the Booking Drawer & Contact brief builder
export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'single-reel',
    name: 'Quick Reel Cut',
    price: '₹299',
    basePrice: 299,
    note: 'Starter edit',
    tagline: 'Clean single reel edit when you already have the clips.',
    deliverables: [
      'Up to 30 sec vertical 9:16 export',
      'Beat-synced cuts & clean transitions',
      'Basic color balance & sound polish',
      'First cut in 2 days · 2 revisions',
    ],
    ctaLabel: 'Book Quick Reel',
  },
  {
    id: 'signature-edit',
    name: 'Signature Reel',
    price: '₹599',
    basePrice: 599,
    note: 'Most picked',
    tagline: 'Only ₹300 more for glow text, speed ramps & full mood grade.',
    featured: true,
    deliverables: [
      'Up to 45 sec vertical 1080 × 1920 · 60 fps',
      'Motion text, glow titles & lyrics on beat',
      'Speed ramps, masking & full mood color grade',
      'First cut in 2 days · 2 revisions',
    ],
    ctaLabel: 'Book Signature Edit',
  },
  {
    id: 'monthly-pack',
    name: 'Creator Pack',
    price: '₹1,499',
    basePrice: 1499,
    note: '4 reels · ₹375 each',
    tagline: 'Save ₹897 compared to booking 4 Signature Reels separately.',
    deliverables: [
      '4 signature reels delivered per pack',
      'Consistent grade & text style across all cuts',
      'Priority queue & direct WhatsApp updates',
      'Cover frame styling ready for Instagram grid',
    ],
    ctaLabel: 'Discuss Pack',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do I send you my raw phone clips?',
    answer:
      'DM me on Instagram or share a Google Drive or Telegram link over WhatsApp. Original uncompressed files keep the final reel razor sharp.',
  },
  {
    question: 'Can I pick the song or audio for the edit?',
    answer:
      'Yes. Send the Instagram reel link, audio name, or track file you prefer. If you are unsure, I can suggest two tracks that fit the pace of your footage.',
  },
  {
    question: 'How long does it take to get the first cut?',
    answer:
      'First cuts typically land in 2 days depending on footage volume and complexity. Mention any tight launch deadline in your DM.',
  },
  {
    question: 'What if I want to tweak a clip, text line, or timing?',
    answer:
      'Every project includes 2 revision rounds. Reply with the exact timestamp and adjustment, and I will tighten it cleanly.',
  },
  {
    question: 'What quality file will I receive?',
    answer:
      'A crisp vertical 1080 × 1920 MP4 exported at 60 fps, tuned so Instagram compression preserves color contrast and clean typography.',
  },
];
