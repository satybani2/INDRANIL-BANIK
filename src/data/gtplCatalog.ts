export type BillingCycle = '1m' | '3m' | '6m' | '12m';

export interface ComboPlan {
  id: string;
  name: string;
  subtitle: string;
  speedMbps: number;
  channelCount: string;
  prices: Record<BillingCycle, number>;
  popular?: boolean;
  offerNote?: string;
  features: string[];
  ctaLabel: string;
}

export type ChannelGenre =
  | 'All'
  | 'Regional HD'
  | 'Entertainment'
  | 'Movies'
  | 'Sports'
  | 'Kids'
  | 'News';

export interface ChannelItem {
  number: number;
  name: string;
  genre: Exclude<ChannelGenre, 'All'>;
  quality: 'HD' | 'SD';
  language: string;
}

export interface HardwareItem {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  fallbackIcon: 'router' | 'tv';
  specs: Array<{ label: string; value: string }>;
}

export interface ServiceCity {
  name: string;
  state: string;
  pincodePrefix: string;
  installEta: string;
}

export interface BroadbandApplication {
  id: string;
  title: string;
  description: string;
  icon: string;
  recommendedSpeed: string;
}

export const CONTACT_INFO = {
  phoneDisplay: '7002255367',
  phoneHref: 'tel:+917002255367',
  whatsappHref: 'https://wa.me/917002255367',
  address: 'Bhaskarnagar, Binovanagar, Guwahati, Assam',
  shortAddress: 'Bhaskarnagar, Guwahati',
  defaultCity: 'Guwahati (Bhaskarnagar / Binovanagar)',
  defaultPincode: '781018',
} as const;

export const ATTACHED_MEDIA = {
  applicationsBanner: '/assets/aistudio/GTPL_Fiber_Broadband_Applications_Ad_8b97258f.png',
  promoVideo: '/assets/aistudio/gtpl-45sec-realistic-commercial-7002255367-indian_ae5e8419.mp4',
  smartLivingRoom: '/assets/aistudio/hero-broadband-1778489468413-63ofms9chwk_9a286c89.png',
  ottGenieBanner: '/assets/aistudio/OTT_Explore-Plan_25022026_3_7793fd47.jpg',
  guwahatiComboPoster: '/assets/aistudio/Gemini_Generated_Image_rmsmtxrmsmtxrmsm_7bddad32.png',
  guwahatiCablePoster: '/assets/aistudio/ChatGPT_Image_Aug_29__2026__02_58_27_PM_de422015.png',
} as const;

export const STITCH_ASSETS = {
  cableTvBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrDaVjXsnuNiofdKGN68xbE-KSBNAldOcKCSz6N1Q-siqcgfNNknbXLJc0pFe2rchT5Ghf9MTODFmwKynQj1Da9zgV1cnp0oKRRYHmKPhiRDpPVcoLqqwKDMP0OTWq3NL7njVfXuiSEOVOM2xzPqAoFaWCFSAr7xv7W63lxmaBwYgaVu12Bj-yIzz03FXxB1E2EpMPDXeOuN_E-QNu_rpaww6P9D8vW2RYmLtwW1PMCWPdbNkQ',
  router:
    'https://lh3.googleusercontent.com/aida/ALJJyrCV2G_hq4gXUMoPZFWEy0NpbyxTycXQds3jlLYRDNdBMXFuVloSzc-u_LTz_59YvhA4323X5wRhYHHK-LtlVeNQk3uokOpN9zzV-XlpmFMZ5eX-XwdXN52MZ5zWlZ7AT5PTm_9zqSQXJ1YPK3u40NysPKiosZbXK4YTXibEBopAFKBLN_AJrozfucvfVG3X-zPeS-aWn2uEaqqTbA34WrTO81pBi7ElTCMGNPGUCA_OVkAa1Q',
  setTopBox:
    'https://lh3.googleusercontent.com/aida/ALJJyrBErGSSwglVuO07BOy2jbYqTA8gK60FOtO_qEEfryYzjOMj6vis8RhlzD8WN4q8wRALbBPzNR1ChMWoPDsNwK0NgjHRkPHqYqvPV5BH9OWPkwL5C88kArEe81waLO7axwMhZ2tEXE0LGOZcUANZPCb-T1vQvqeURTiFmuaJ0HY9ozTwnq59rVzR8-wMRPJ4eu6VDT43blcaHE7aMkdUeKJPx9f5OrT5OxTJXrXGl_yMKJEt1A',
} as const;

export const BILLING_OPTIONS: Array<{
  id: BillingCycle;
  label: string;
  months: number;
  shortNote: string;
}> = [
  { id: '1m', label: '1 Month', months: 1, shortNote: 'Prices inclusive of GST' },
  { id: '3m', label: '3 Months', months: 3, shortNote: 'Quarterly savings · Incl. GST' },
  { id: '6m', label: '6 Months', months: 6, shortNote: 'Get 1 Month Free on select plans' },
  { id: '12m', label: '12 Months', months: 12, shortNote: 'Get 2 Months Free + Free Installation' },
];

export const COMBO_PLANS: ComboPlan[] = [
  {
    id: 'combo-50-royal',
    name: '50 Mbps + Royal HD',
    subtitle: '50 Mbps Real Fiber + 100+ HD/SD Channels',
    speedMbps: 50,
    channelCount: '100+ HD & SD Channels',
    prices: {
      '1m': 590,
      '3m': 1700,
      '6m': 3300,
      '12m': 6400,
    },
    offerNote: 'Starts at ₹590*',
    features: [
      'Unlimited 50 Mbps Fiber + Royal HD TV Pack',
      'Free Dual-Band Wi-Fi Router & HD Set-Top Box*',
      'Ideal for Work from Home, Study & HD TV',
    ],
    ctaLabel: 'Select 50 Mbps Combo',
  },
  {
    id: 'combo-100-royal',
    name: '100 Mbps + Royal HD',
    subtitle: '100 Mbps Real Fiber + 500+ Channels',
    speedMbps: 100,
    channelCount: '500+ Live TV Channels',
    prices: {
      '1m': 825,
      '3m': 2400,
      '6m': 4700,
      '12m': 9000,
    },
    popular: true,
    offerNote: 'Most Popular',
    features: [
      '100 Mbps ultra-fast symmetrical fiber speed',
      'Sports, Movies, Kids & Regional Bengali/Assamese HD',
      '24x7 local Guwahati support & zero security deposit',
    ],
    ctaLabel: 'Select 100 Mbps Combo',
  },
  {
    id: 'combo-200-fiber',
    name: '200 Mbps Real Fiber',
    subtitle: '200 Mbps Ultra Fiber + 700+ TV Channels',
    speedMbps: 200,
    channelCount: '700+ Live TV Channels',
    prices: {
      '1m': 1099,
      '3m': 3150,
      '6m': 5995,
      '12m': 9898,
    },
    offerNote: 'Best Annual Value',
    features: [
      '200 Mbps lag-free gaming & 4K multi-device streaming',
      'Full 700+ Live TV bouquet with JHD-309 HD Set-Top Box',
      'Priority same-day installation in Bhaskarnagar & Guwahati',
    ],
    ctaLabel: 'Select 200 Mbps Combo',
  },
];

export const GENIE_ADDON = {
  id: 'gtpl-genie-plus',
  name: 'GTPL Genie+ (30+ OTTs)',
  monthlyPrice: 299,
  summary: '1 Subscription with 30+ OTT apps including Prime Video, JioHotstar, Sony LIV, ZEE5 & Discovery+.',
  apps: [
    'Prime Video',
    'JioHotstar',
    'Sony LIV',
    'ZEE5',
    'Sun NXT',
    'FanCode',
    'Discovery+',
    'Lionsgate Play',
    'ShemarooMe',
    'Times Play',
  ],
};

export const BROADBAND_APPLICATIONS: BroadbandApplication[] = [
  {
    id: 'wfh',
    title: 'Work from Home',
    description: 'Stable symmetrical upload and download speeds for VPNs, cloud drives, and remote desktops.',
    icon: 'laptop_mac',
    recommendedSpeed: '50+ Mbps',
  },
  {
    id: 'video-conf',
    title: 'Video Conference',
    description: 'Zero-freeze HD Zoom, Meet, and Teams calls even when multiple family members are online.',
    icon: 'groups',
    recommendedSpeed: '50+ Mbps',
  },
  {
    id: 'ott',
    title: 'Video & OTT',
    description: 'Buffer-free 4K streaming on Netflix, Prime Video, JioHotstar, Sony LIV, and ZEE5.',
    icon: 'smart_display',
    recommendedSpeed: '100+ Mbps',
  },
  {
    id: 'study',
    title: 'Study Online',
    description: 'Uninterrupted live classes, exam portals, and digital coursework for students.',
    icon: 'school',
    recommendedSpeed: '50+ Mbps',
  },
  {
    id: 'social',
    title: 'Social Media',
    description: 'Instant reels, HD photo uploads, and live broadcasting across Instagram, YouTube, and Facebook.',
    icon: 'share',
    recommendedSpeed: '100+ Mbps',
  },
  {
    id: 'gaming',
    title: 'Online Gaming & Music',
    description: 'Low-ping Real Fiber routing for competitive multiplayer gaming and lossless audio streaming.',
    icon: 'sports_esports',
    recommendedSpeed: '200+ Mbps',
  },
];

export const CHANNEL_GENRES: ChannelGenre[] = [
  'All',
  'Regional HD',
  'Entertainment',
  'Movies',
  'Sports',
  'Kids',
  'News',
];

export const FEATURED_CHANNELS: ChannelItem[] = [
  { number: 628, name: 'Star Jalsha HD', genre: 'Regional HD', quality: 'HD', language: 'Bengali' },
  { number: 632, name: 'Zee Bangla HD', genre: 'Regional HD', quality: 'HD', language: 'Bengali' },
  { number: 635, name: 'Colors Bangla HD', genre: 'Regional HD', quality: 'HD', language: 'Bengali' },
  { number: 642, name: 'Ramdhenu / Rang', genre: 'Regional HD', quality: 'SD', language: 'Assamese' },
  { number: 101, name: 'Star Plus HD', genre: 'Entertainment', quality: 'HD', language: 'Hindi' },
  { number: 104, name: 'Sony Entertainment TV HD', genre: 'Entertainment', quality: 'HD', language: 'Hindi' },
  { number: 110, name: 'Sony SAB HD', genre: 'Entertainment', quality: 'HD', language: 'Hindi' },
  { number: 114, name: '&TV HD', genre: 'Entertainment', quality: 'HD', language: 'Hindi' },
  { number: 401, name: 'Star Sports 1 HD', genre: 'Sports', quality: 'HD', language: 'English / Hindi' },
  { number: 405, name: 'Sony Sports Ten 1 HD', genre: 'Sports', quality: 'HD', language: 'English' },
  { number: 412, name: 'Sports18 1 HD', genre: 'Sports', quality: 'HD', language: 'English / Hindi' },
  { number: 201, name: 'Star Gold HD', genre: 'Movies', quality: 'HD', language: 'Hindi' },
  { number: 204, name: 'Sony MAX HD', genre: 'Movies', quality: 'HD', language: 'Hindi' },
  { number: 218, name: 'Movies Now HD', genre: 'Movies', quality: 'HD', language: 'English' },
  { number: 501, name: 'Cartoon Network HD+', genre: 'Kids', quality: 'HD', language: 'Multi-Audio' },
  { number: 504, name: 'Nick HD+', genre: 'Kids', quality: 'HD', language: 'Multi-Audio' },
  { number: 301, name: 'Prag News / DY 365', genre: 'News', quality: 'SD', language: 'Assamese' },
  { number: 306, name: 'Aaj Tak HD', genre: 'News', quality: 'HD', language: 'Hindi' },
];

export const HARDWARE_ITEMS: HardwareItem[] = [
  {
    id: 'router',
    title: 'Dual-Band Wi-Fi Router',
    summary: 'Wide-range 2.4 GHz & 5 GHz coverage for every room.',
    imageUrl: STITCH_ASSETS.router,
    fallbackIcon: 'router',
    specs: [
      { label: 'Wireless Bands', value: '2.4 GHz + 5 GHz Simultaneous' },
      { label: 'LAN Ports', value: '4× Gigabit Ethernet + Fiber WAN' },
      { label: 'Coverage', value: 'Up to 1,800 sq. ft. home reach' },
    ],
  },
  {
    id: 'set-top-box',
    title: 'HD Digital Set-Top Box (JHD-309)',
    summary: 'Crystal-clear HD picture quality with Dolby audio support.',
    imageUrl: STITCH_ASSETS.setTopBox,
    fallbackIcon: 'tv',
    specs: [
      { label: 'Model', value: 'GTPL JHD-309 Digital HD STB' },
      { label: 'Video & Audio', value: '1080p Full HD · Dolby Digital' },
      { label: 'Extra Features', value: '700+ Live Channels & USB Port' },
    ],
  },
];

export const SERVICE_CITIES: ServiceCity[] = [
  {
    name: 'Guwahati (Bhaskarnagar / Binovanagar)',
    state: 'Assam',
    pincodePrefix: '781',
    installEta: 'Same-day local installation',
  },
  {
    name: 'Dispur & Beltola, Guwahati',
    state: 'Assam',
    pincodePrefix: '781',
    installEta: 'Within 24 hours',
  },
  {
    name: 'Silchar',
    state: 'Assam',
    pincodePrefix: '788',
    installEta: 'Within 24 hours',
  },
  {
    name: 'Jorhat',
    state: 'Assam',
    pincodePrefix: '785',
    installEta: 'Within 24 hours',
  },
  {
    name: 'Dibrugarh',
    state: 'Assam',
    pincodePrefix: '786',
    installEta: 'Within 24 hours',
  },
  {
    name: 'Kolkata',
    state: 'West Bengal',
    pincodePrefix: '700',
    installEta: 'Within 24 hours',
  },
  {
    name: 'Ahmedabad',
    state: 'Gujarat',
    pincodePrefix: '380',
    installEta: 'Same-day installation',
  },
];
