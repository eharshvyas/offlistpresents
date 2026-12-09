import { useState, useEffect, useRef, useMemo } from 'react';
import {
  ArrowUpRight,
  Calendar,
  MapPin,
  Sparkles,
  Copy,
  Check,
  X,
  Menu,
  Mail,
  Lock,
  Trash2,
  Edit3,
  Upload,
  Image as ImageIcon,
  Download,
  Search,
  Globe,
  Code,
  Star,
  CheckCircle2,
  Database,
  Shield,
  Music,
  QrCode,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
  Square,
  Sliders,
  FileText,
  Layers,
  Volume2,
  VolumeX,
  Zap,
  Disc3,
  Radio,
  SlidersHorizontal
} from 'lucide-react';

const Instagram = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><circle cx="12" cy="12" r="5"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.51"/>
  </svg>
);

// ============================================================================
// BRAND CONSTANTS & INITIAL DATA — OFFLIST PRESENTS (CHICAGO & SUBURBS)
// ============================================================================

const SITE_URL = 'https://offlistpresents.com';
const OFFICIAL_EMAIL = 'info@offlistpresents.com';
const INSTAGRAM_URL = 'https://www.instagram.com/offlist.presents';
const INSTAGRAM_HANDLE = '@offlist.presents';

const DJ_DECK_PRESETS = [
  {
    id: 'bollywood-noir',
    name: 'BOLLYWOOD NOIR',
    shortName: 'BOLLYWOOD',
    bpm: 128,
    color: '#FF2E54',
    pattern: 'bollywood',
    desc: 'Flagship Bollywood remixes, Punjabi club edits & Desi House.'
  },
  {
    id: 'tech-house',
    name: 'TECH HOUSE',
    shortName: 'TECH HOUSE',
    bpm: 124,
    color: '#00E5FF',
    pattern: 'house',
    desc: 'Driving Chicago House basslines & peak-hour warehouse percussion.'
  },
  {
    id: 'desi-hiphop',
    name: 'DESI x HIP-HOP',
    shortName: 'HIP-HOP',
    bpm: 102,
    color: '#FF007A',
    pattern: 'hiphop',
    desc: 'Heavy 808s, chart-topping Hip-Hop & Bhangra crossover mashups.'
  },
  {
    id: 'afro-house',
    name: 'AFRO-HOUSE',
    shortName: 'AFRO-HOUSE',
    bpm: 120,
    color: '#7C3AED',
    pattern: 'afro',
    desc: 'Hypnotic Afro-House drums, melodic synths & late-night grooves.'
  }
];

const LIGHTING_SCENES = ['LASER SWEEP', 'CLUB WASH', 'STROBE PULSE', 'PURE B&W'];

const MARQUEE_ITEMS = [
  'BOLLYWOOD NIGHTS',
  'HOUSE & AFRO-HOUSE',
  'HIP-HOP',
  'RIVER NORTH',
  'WEST LOOP',
  'GOLD COAST',
  'FULTON MARKET',
  'ALL ACROSS CHICAGO'
];

const CHICAGO_DISTRICTS = [
  'River North',
  'West Loop',
  'Gold Coast',
  'Fulton Market',
  'Streeterville',
  'Wicker Park',
  'Downtown Loop'
];

const CHICAGOLAND_SUBURBS = [
  'Naperville',
  'Schaumburg',
  'Oak Brook',
  'Evanston',
  'Skokie',
  'Downers Grove'
];

const INITIAL_EVENTS = [
  {
    id: 'bollywood-noir-midnight',
    title: 'BOLLYWOOD NOIR: MIDNIGHT EDITION',
    genre: 'BOLLYWOOD',
    genreLabel: 'Bollywood · Punjabi · Desi House',
    district: 'River North',
    date: 'Fri, Dec 18, 2026',
    isoDate: '2026-12-18T22:00:00-06:00',
    time: '10:00 PM – 3:00 AM',
    venue: 'ĒLA Nightclub',
    address: '222 W Ontario St, River North, Chicago',
    lineup: 'DJ AARYA · KABIR B2B RHEA · OFFLIST RESIDENTS',
    dressCode: 'Upscale Nightlife / Sharp Monochrome & Evening Attire',
    price: 'From $20',
    capacity: 92,
    status: 'ALMOST FULL',
    featured: true,
    ticketUrl: 'https://www.eventbrite.com/e/offlist-presents-this-is-house-tickets-2005419300111',
    bannerUrl:
      'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=85',
    description:
      'Chicago’s flagship late-night Bollywood & Desi House experience inside ĒLA Nightclub. High-energy Bollywood remixes, Punjabi anthems, and custom club lighting until 3 AM.'
  },
  {
    id: 'this-is-house-session',
    title: 'THIS IS HOUSE: LATE NIGHT SESSION',
    genre: 'HOUSE & AFRO',
    genreLabel: 'Deep & Afro-House',
    district: 'West Loop',
    date: 'Sat, Dec 19, 2026',
    isoDate: '2026-12-19T22:00:00-06:00',
    time: '10:00 PM – 3:00 AM',
    venue: 'West Loop Underground',
    address: 'Fulton & Halsted Corridor, West Loop, Chicago',
    lineup: 'KAIRO · NALA V · SAINT 312',
    dressCode: 'Dark Minimalist / Street-Luxe',
    price: 'From $15',
    capacity: 78,
    status: 'LIMITED',
    featured: false,
    ticketUrl: 'https://www.eventbrite.com/o/offlist-122015469086',
    bannerUrl:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85',
    description:
      'Pure Chicago House, Afro-House percussion, and hypnotic late-night grooves in a raw West Loop sound room.'
  },
  {
    id: 'desi-x-hiphop-gold-coast',
    title: 'DESI x HIP-HOP: GOLD COAST TAKEOVER',
    genre: 'HIP-HOP',
    genreLabel: 'Bollywood Mashups · Hip-Hop',
    district: 'Gold Coast',
    date: 'Fri, Dec 25, 2026',
    isoDate: '2026-12-25T22:00:00-06:00',
    time: '10:00 PM – 3:00 AM',
    venue: 'Gold Coast Premier Room',
    address: 'Division & Rush District, Gold Coast, Chicago',
    lineup: 'DJ VEXX · DEVON · SPECIAL GUEST SELECTOR',
    dressCode: 'Elevated Cocktail / No Athletic Wear',
    price: 'From $20',
    capacity: 64,
    status: 'OPEN',
    featured: false,
    ticketUrl: 'https://www.eventbrite.com/o/offlist-122015469086',
    bannerUrl:
      'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=1200&q=85',
    description:
      'High-voltage holiday takeover fusing chart-topping Hip-Hop with relentless Bollywood & Bhangra club mashups in the heart of Gold Coast.'
  },
  {
    id: 'nye-2027-all-access',
    title: 'NYE 2027: ALL-ACCESS CHICAGO',
    genre: 'ALL-ACCESS',
    genreLabel: 'Bollywood · House · Open Format',
    district: 'River North & Fulton Market',
    date: 'Thu, Dec 31, 2026',
    isoDate: '2026-12-31T21:00:00-06:00',
    time: '9:00 PM – 4:00 AM',
    venue: 'Multi-Venue River North & Fulton Market',
    address: 'Exact Check-In Dispatched via info@offlistpresents.com',
    lineup: 'TWO ROOMS · HEADLINING BOLLYWOOD & HOUSE COLLECTIVE',
    dressCode: 'Black & White Formal / Couture Nightlife',
    price: 'Early Access RSVP',
    capacity: 88,
    status: 'SELLING FAST',
    featured: false,
    ticketUrl: 'https://www.eventbrite.com/o/offlist-122015469086',
    bannerUrl:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
    description:
      'Ring in 2027 across two curated Chicago rooms. Midnight countdown production, VIP bottle service, and seamless priority entry.'
  }
];

const INITIAL_ARCHIVE = [
  {
    id: 'arc-1',
    url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1000&q=85',
    caption: 'BOLLYWOOD NOIR // MAIN ROOM AT ĒLA',
    category: 'BOLLYWOOD',
    date: 'NOV 2026 · RIVER NORTH',
    span: 'md:col-span-2 md:row-span-2'
  },
  {
    id: 'arc-2',
    url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85',
    caption: 'PACKED FLOOR AT 2:15 AM',
    category: 'CROWD',
    date: 'NOV 2026 · RIVER NORTH',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'arc-3',
    url: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=900&q=85',
    caption: 'WEST LOOP AFTER-HOURS',
    category: 'HOUSE',
    date: 'NOV 2026 · WEST LOOP',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'arc-4',
    url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=900&q=85',
    caption: 'RESIDENT BOOTH // GOLD COAST',
    category: 'HIP-HOP',
    date: 'OCT 2026 · GOLD COAST',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'arc-5',
    url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=85',
    caption: 'FULTON MARKET SOUND CHECK',
    category: 'PRODUCTION',
    date: 'OCT 2026 · FULTON MARKET',
    span: 'md:col-span-1 md:row-span-1'
  }
];

const VERIFIED_CLUB_FALLBACKS = [
  'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85'
];

function sanitizeImageUrl(url, fallbackIndex = 0) {
  if (!url || typeof url !== 'string' || url.includes('1571266028243-d220c6a6db93')) {
    return VERIFIED_CLUB_FALLBACKS[fallbackIndex % VERIFIED_CLUB_FALLBACKS.length];
  }
  return url;
}

function buildInlineClubArtwork(label = 'OFFLIST PRESENTS', accent = '#FF2E54') {
  const safeLabel = String(label).replace(/[<>&"']/g, '').slice(0, 36);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
    <defs>
      <radialGradient id="g" cx="50%" cy="22%" r="72%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.55"/>
        <stop offset="55%" stop-color="#111118" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#050507" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="750" fill="url(#g)"/>
    <g stroke="${accent}" stroke-opacity="0.4" stroke-width="2">
      <line x1="220" y1="0" x2="620" y2="750"/>
      <line x1="600" y1="0" x2="180" y2="750"/>
      <line x1="980" y1="0" x2="540" y2="750"/>
    </g>
    <circle cx="600" cy="360" r="190" fill="none" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="2" stroke-dasharray="10 8"/>
    <circle cx="600" cy="360" r="115" fill="none" stroke="${accent}" stroke-opacity="0.5" stroke-width="3"/>
    <text x="600" y="352" fill="#FFFFFF" font-family="sans-serif" font-weight="800" font-size="38" text-anchor="middle" letter-spacing="6">OFFLIST PRESENTS</text>
    <text x="600" y="396" fill="${accent}" font-family="monospace" font-weight="700" font-size="18" text-anchor="middle" letter-spacing="4">${safeLabel}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Resilient Image Component — guarantees zero broken image icons even if external CDN fails
function ClubImage({
  src,
  alt,
  fallbackIndex = 0,
  accent = '#FF2E54',
  className = '',
  ...rest
}) {
  const [attempt, setAttempt] = useState(0);
  const [activeSrc, setActiveSrc] = useState(() => sanitizeImageUrl(src, fallbackIndex));

  useEffect(() => {
    setAttempt(0);
    setActiveSrc(sanitizeImageUrl(src, fallbackIndex));
  }, [src, fallbackIndex]);

  const handleError = () => {
    if (attempt === 0) {
      setAttempt(1);
      setActiveSrc(VERIFIED_CLUB_FALLBACKS[(fallbackIndex + 1) % VERIFIED_CLUB_FALLBACKS.length]);
    } else if (attempt === 1) {
      setAttempt(2);
      setActiveSrc(VERIFIED_CLUB_FALLBACKS[(fallbackIndex + 2) % VERIFIED_CLUB_FALLBACKS.length]);
    } else if (attempt === 2) {
      setAttempt(3);
      setActiveSrc(buildInlineClubArtwork(alt || 'CHICAGO NIGHTLIFE', accent));
    }
  };

  return (
    <img
      src={activeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
      {...rest}
    />
  );
}

const INITIAL_RSVPS = [
  {
    id: 'OFL-26-8841',
    name: 'Aanya Sharma',
    email: 'aanya.sharma@example.com',
    phone: '312-555-0148',
    vibe: 'Bollywood',
    eventTitle: 'BOLLYWOOD NOIR: MIDNIGHT EDITION',
    eventDate: 'Fri, Dec 18, 2026',
    venue: 'ĒLA Nightclub',
    partySize: '+2',
    checkedIn: true,
    createdAt: '2026-12-08 19:20'
  },
  {
    id: 'OFL-26-7319',
    name: 'Dev Patel',
    email: 'dev.patel@example.com',
    phone: '630-555-0192',
    vibe: 'House & Afro',
    eventTitle: 'THIS IS HOUSE: LATE NIGHT SESSION',
    eventDate: 'Sat, Dec 19, 2026',
    venue: 'West Loop Underground',
    partySize: '+1',
    checkedIn: false,
    createdAt: '2026-12-08 20:05'
  },
  {
    id: 'OFL-26-5092',
    name: 'Maya Chen',
    email: 'maya.chen@example.com',
    phone: '773-555-0164',
    vibe: 'Hip-Hop',
    eventTitle: 'DESI x HIP-HOP: GOLD COAST TAKEOVER',
    eventDate: 'Fri, Dec 25, 2026',
    venue: 'Gold Coast Premier Room',
    partySize: '+3',
    checkedIn: false,
    createdAt: '2026-12-08 21:14'
  }
];

const INITIAL_SUBSCRIBERS = [
  { id: 'SUB-101', email: 'aanya.sharma@example.com', source: 'Priority RSVP', createdAt: '2026-12-08' },
  { id: 'SUB-102', email: 'rohan.k@example.com', source: 'Drop List', createdAt: '2026-12-07' },
  { id: 'SUB-103', email: 'nina.m@example.com', source: 'Drop List', createdAt: '2026-12-06' }
];

const INITIAL_EMAIL_TEMPLATE = {
  subject: 'OFFLIST PASS CONFIRMED // {{PASS_CODE}} — Chicago Priority Entry',
  headline: 'YOU ARE ON THE PRIORITY LIST.',
  body: 'Your digital OFFLIST PRESENTS pass is active. Present your scannable QR code at the priority check-in lane before 11:30 PM for expedited entry.',
  doorNote: '21+ with valid government-issued physical ID. Upscale monochrome or evening nightlife attire strictly enforced by venue security.',
  footerNote: 'Dispatched by OFFLIST PRESENTS · info@offlistpresents.com · @offlist.presents'
};

const INITIAL_SEO = {
  title: 'OFFLIST PRESENTS | Chicago Bollywood Nights, House, Afro-House & Hip-Hop Parties',
  description:
    'Chicago’s premier multi-venue nightlife collective. Flagship Bollywood & Desi parties, House, Afro-House, and Hip-Hop events across River North, West Loop, Gold Coast, Fulton Market & Chicagoland suburbs.',
  keywords:
    'Chicago Bollywood parties, Chicago nightlife, River North clubs, West Loop house music, Gold Coast nightlife, Desi parties Chicago, Afro-House Chicago, Naperville Schaumburg nightlife, OFFLIST PRESENTS'
};

const INITIAL_FAQS = [
  {
    q: 'How does the OFFLIST PRESENTS Priority RSVP pass work?',
    a: 'Registering generates an instant scannable QR pass and sends confirmation details from info@offlistpresents.com. Show your pass at the dedicated priority check-in lane for faster door access.'
  },
  {
    q: 'Which Chicago neighborhoods and venues do you host parties in?',
    a: 'We curate multi-venue nights across River North, West Loop, Gold Coast, Fulton Market, Streeterville, Wicker Park, and Downtown Loop—welcoming guests from across Chicago and suburbs like Naperville, Schaumburg, Oak Brook, and Evanston.'
  },
  {
    q: 'What music genres are featured at OFFLIST events?',
    a: 'Our headline attractions are luxury Bollywood, Punjabi, and Desi House nights, alongside dedicated Chicago House, Afro-House, and Hip-Hop / Open-Format takeovers.'
  },
  {
    q: 'How do I book VIP tables or bottle service for a group?',
    a: 'Use the VIP Tables & Bottle Service calculator on this page to select your district, sound vibe, and venue zone, then send your pre-filled inquiry directly to info@offlistpresents.com.'
  },
  {
    q: 'What is the age requirement and dress code?',
    a: 'All OFFLIST PRESENTS nightlife events are strictly 21+ with valid physical government ID. We recommend upscale evening or sharp monochrome nightlife attire—no athletic wear or flip-flops.'
  }
];

// ============================================================================
// BESPOKE O// VECTOR LOGO MARK & STANDALONE SVG GENERATOR
// ============================================================================

function getLogoSvgString(dark = true) {
  const bg = dark ? '#050505' : '#FFFFFF';
  const fg = dark ? '#FFFFFF' : '#050505';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512" fill="none">
  <rect width="64" height="64" fill="${bg}"/>
  <rect x="3" y="3" width="58" height="58" stroke="${fg}" stroke-width="4"/>
  <rect x="12" y="15" width="18" height="34" stroke="${fg}" stroke-width="4"/>
  <line x1="38" y1="49" x2="46" y2="15" stroke="#FF2E54" stroke-width="4.5"/>
  <line x1="47" y1="49" x2="55" y2="15" stroke="${fg}" stroke-width="4"/>
</svg>`;
}

function OfflistLogoMark({ className = 'w-8 h-8', accent = '#FF2E54' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" fill="#050505" />
      <rect x="3" y="3" width="58" height="58" stroke="#FFFFFF" strokeWidth="4" />
      <rect x="12" y="15" width="18" height="34" stroke="#FFFFFF" strokeWidth="4" />
      <line x1="38" y1="49" x2="46" y2="15" stroke={accent} strokeWidth="4.5" />
      <line x1="47" y1="49" x2="55" y2="15" stroke="#FFFFFF" strokeWidth="4" />
    </svg>
  );
}

// ============================================================================
// GENUINE ISO/IEC 18004 PURE-JS QR CODE ENCODER (BYTE MODE, ECC LEVEL L)
// ============================================================================

const QR_VERSIONS_L = [
  { version: 2, size: 25, dataCw: 34, ecCw: 10, align: [18] },
  { version: 3, size: 29, dataCw: 55, ecCw: 15, align: [22] },
  { version: 4, size: 33, dataCw: 80, ecCw: 20, align: [26] }
];

function gfMul(a, b) {
  let res = 0;
  let x = a;
  let y = b;
  while (y > 0) {
    if (y & 1) res ^= x;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
    y >>= 1;
  }
  return res;
}

function rsComputeEcc(data, ecLen) {
  let gen = [1];
  let root = 1;
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(gen.length + 1).fill(0);
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= gfMul(gen[j], root);
    }
    gen = next;
    root = gfMul(root, 2);
  }
  const rem = new Array(ecLen).fill(0);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ rem.shift();
    rem.push(0);
    for (let j = 0; j < ecLen; j++) {
      rem[j] ^= gfMul(gen[j + 1], factor);
    }
  }
  return rem;
}

function generateQRMatrix(text) {
  const bytes = Array.from(new TextEncoder().encode(String(text || SITE_URL))).slice(0, 78);
  const spec =
    QR_VERSIONS_L.find((v) => bytes.length <= v.dataCw - 2) ||
    QR_VERSIONS_L[QR_VERSIONS_L.length - 1];
  const n = spec.size;

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  bytes.forEach((b) => pushBits(b, 8));
  const maxBits = spec.dataCw * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCw = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    dataCw.push(byte);
  }
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (dataCw.length < spec.dataCw) {
    dataCw.push(padBytes[padIdx % 2]);
    padIdx += 1;
  }

  const allCw = [...dataCw, ...rsComputeEcc(dataCw, spec.ecCw)];
  const allBits = [];
  allCw.forEach((b) => {
    for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);
  });

  const mat = Array.from({ length: n }, () => new Array(n).fill(0));
  const isFunc = Array.from({ length: n }, () => new Array(n).fill(false));

  const setModule = (r, c, val, fn = true) => {
    if (r >= 0 && r < n && c >= 0 && c < n) {
      mat[r][c] = val ? 1 : 0;
      if (fn) isFunc[r][c] = true;
    }
  };

  const drawFinder = (tr, tc) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = tr + r;
        const cc = tc + c;
        if (rr < 0 || rr >= n || cc < 0 || cc >= n) continue;
        const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const onBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setModule(rr, cc, inOuter && (onBorder || inCore), true);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, n - 7);
  drawFinder(n - 7, 0);

  spec.align.forEach((pos) => {
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const dark = Math.max(Math.abs(r), Math.abs(c)) !== 1;
        setModule(pos + r, pos + c, dark, true);
      }
    }
  });

  for (let i = 8; i < n - 8; i++) {
    setModule(6, i, i % 2 === 0, true);
    setModule(i, 6, i % 2 === 0, true);
  }

  for (let i = 0; i <= 8; i++) {
    if (!isFunc[8][i]) setModule(8, i, 0, true);
    if (!isFunc[i][8]) setModule(i, 8, 0, true);
  }
  for (let i = n - 8; i < n; i++) {
    setModule(8, i, 0, true);
    setModule(i, 8, 0, true);
  }
  setModule(n - 8, 8, 1, true);

  let bitIdx = 0;
  let upward = true;
  for (let col = n - 1; col >= 1; col -= 2) {
    if (col === 6) col = 5;
    for (let step = 0; step < n; step++) {
      const r = upward ? n - 1 - step : step;
      for (let dx = 0; dx < 2; dx++) {
        const c = col - dx;
        if (!isFunc[r][c]) {
          const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          const masked = (r + c) % 2 === 0 ? bit ^ 1 : bit;
          mat[r][c] = masked;
        }
      }
    }
    upward = !upward;
  }

  const formatBits = 0x77c4;
  const fBit = (i) => (formatBits >> (14 - i)) & 1;
  const topLeftRow8 = [0, 1, 2, 3, 4, 5, 7, 8];
  const topLeftCol8 = [7, 5, 4, 3, 2, 1, 0];
  topLeftRow8.forEach((c, idx) => {
    mat[8][c] = fBit(idx);
  });
  topLeftCol8.forEach((r, idx) => {
    mat[r][8] = fBit(idx + 8);
  });
  for (let i = 0; i < 7; i++) mat[n - 1 - i][8] = fBit(i);
  for (let i = 0; i < 8; i++) mat[8][n - 8 + i] = fBit(i + 7);

  return mat;
}

function ScannableQR({ value = SITE_URL, size = 140, className = '' }) {
  const matrix = useMemo(() => generateQRMatrix(value), [value]);
  const n = matrix.length;
  const quiet = 3;
  const total = n + quiet * 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${total} ${total}`}
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label={`Scannable QR code for ${value}`}
    >
      <rect width={total} height={total} fill="#FFFFFF" />
      {matrix.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect
              key={`${r}-${c}`}
              x={c + quiet}
              y={r + quiet}
              width="1"
              height="1"
              fill="#050505"
            />
          ) : null
        )
      )}
    </svg>
  );
}

// ============================================================================
// GPU-OPTIMIZED VOLUMETRIC DJ LIGHTING RIG & LASER CANVAS
// ============================================================================

function DJLightingCanvas({ accentColor = '#FF2E54', bpm = 128, scene = 'LASER SWEEP', dropActive = false }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const motes = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.12 - Math.random() * 0.35,
      a: 0.15 + Math.random() * 0.35
    }));

    const onMove = (e) => {
      pointerRef.current = { x: e.clientX, y: e.clientY };
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });

    const draw = (now) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const t = now * 0.001;
      const beatHz = bpm / 60;
      const beatWave = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * (beatHz * 0.5));
      const isMono = scene === 'PURE B&W';
      const primary = isMono ? '#FFFFFF' : accentColor;
      const secondary = isMono ? '#FFFFFF' : '#00E5FF';
      const intensity = dropActive ? 1.65 : scene === 'STROBE PULSE' ? 0.8 + beatWave * 0.65 : 1;

      const anchors = [width * 0.18, width * 0.5, width * 0.82];
      anchors.forEach((ax, idx) => {
        const sweep = prefersReduced
          ? (idx - 1) * 0.25
          : Math.sin(t * (0.55 + idx * 0.14) + idx * 2.1) * 0.52;
        const spread = scene === 'CLUB WASH' ? 240 : 150;
        const endX = ax + Math.sin(sweep) * height * 0.85;
        const endY = height * 1.05;

        const grad = ctx.createLinearGradient(ax, 0, endX, endY);
        const col = idx === 1 ? primary : secondary;
        grad.addColorStop(0, `${col}${isMono ? '22' : '30'}`);
        grad.addColorStop(0.55, `${col}${isMono ? '0D' : '12'}`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.save();
        ctx.globalAlpha = Math.min(1, 0.55 * intensity);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(ax - 12, 0);
        ctx.lineTo(ax + 12, 0);
        ctx.lineTo(endX + spread, endY);
        ctx.lineTo(endX - spread, endY);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      if (scene === 'LASER SWEEP' || scene === 'STROBE PULSE' || dropActive) {
        const beamCount = dropActive ? 6 : 4;
        ctx.save();
        ctx.lineWidth = dropActive ? 2 : 1.25;
        for (let i = 0; i < beamCount; i++) {
          const originX = (width / (beamCount + 1)) * (i + 1);
          const angle = prefersReduced
            ? (i - 1.5) * 0.3
            : Math.sin(t * (0.9 + i * 0.2) + i) * 0.75;
          const targetX = originX + Math.sin(angle) * height * 1.1;
          ctx.strokeStyle = i % 2 === 0 ? primary : secondary;
          ctx.globalAlpha = (0.14 + beatWave * 0.16) * (dropActive ? 1.6 : 1);
          ctx.beginPath();
          ctx.moveTo(originX, 0);
          ctx.lineTo(targetX, height);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (pointerRef.current.x > 0 && pointerRef.current.y > 0) {
        const { x, y } = pointerRef.current;
        const pGrad = ctx.createRadialGradient(x, y, 0, x, y, 220);
        pGrad.addColorStop(0, `${primary}${isMono ? '14' : '1C'}`);
        pGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = pGrad;
        ctx.fillRect(x - 220, y - 220, 440, 440);
      }

      if (!prefersReduced) {
        ctx.fillStyle = '#FFFFFF';
        motes.forEach((m) => {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -10) {
            m.y = height + 10;
            m.x = Math.random() * width;
          }
          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;
          ctx.globalAlpha = m.a * (0.65 + beatWave * 0.35);
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [accentColor, bpm, scene, dropActive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 w-full h-full"
    />
  );
}

// ============================================================================
// $10K AGENCY MOTION PRIMITIVES (ZERO-DEPENDENCY, GPU-COMPOSITED, 100/100 LCP)
// ============================================================================

function MagneticButton({
  children,
  className = '',
  strength = 0.24,
  onClick,
  type = 'button',
  style = {},
  ...props
}) {
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <button
      ref={btnRef}
      type={type}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        ...style,
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 80ms linear'
      }}
      className={`group relative overflow-hidden active:scale-[0.97] ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"
        style={{
          background:
            'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.34) 50%, transparent 70%)'
        }}
      />
      <span
        className="relative z-10 inline-flex items-center justify-center gap-2"
        style={{
          transform: `translate3d(${offset.x * 0.22}px, ${offset.y * 0.22}px, 0)`,
          transition: 'transform 160ms ease-out'
        }}
      >
        {children}
      </span>
    </button>
  );
}

const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//';

function ScrambleText({ text, className = '' }) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef(null);

  const triggerScramble = () => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    let iteration = 0;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ' || char === '&') return char;
            if (idx < iteration) return text[idx];
            return CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
          })
          .join('')
      );
      iteration += 0.6;
      if (iteration >= text.length) {
        clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 22);
  };

  useEffect(() => () => clearInterval(timerRef.current), []);

  return (
    <span onMouseEnter={triggerScramble} className={className}>
      {display}
    </span>
  );
}

function MaskedReveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        style={{
          transform: visible ? 'translate3d(0, 0%, 0)' : 'translate3d(0, 104%, 0)',
          opacity: visible ? 1 : 0.001,
          transition: `transform 760ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, opacity 500ms ease ${delay}ms`
        }}
      >
        {children}
      </div>
    </div>
  );
}

function SplitFlapDigit({ val, label, accent = '#FF2E54' }) {
  return (
    <div className="bg-[#050505] border border-white/20 py-2.5 text-center relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-white/10"
      />
      <div
        key={val}
        className="flap-tick font-mono-tech text-lg sm:text-xl font-bold text-white leading-none"
      >
        {val}
      </div>
      <div
        className="font-mono-tech text-[9px] tracking-[0.2em] mt-1"
        style={{ color: accent }}
      >
        {label}
      </div>
    </div>
  );
}

function RadialColorClubPhoto({ src, alt, fallbackIndex = 0, accent = '#FF007A' }) {
  const containerRef = useRef(null);
  const [pos, setPos] = useState({ x: 50, y: 50, hovering: false });
  const [isFinePointer, setIsFinePointer] = useState(true);

  useEffect(() => {
    setIsFinePointer(window.matchMedia('(pointer: fine)').matches);
  }, []);

  const handleMove = (e) => {
    if (!isFinePointer) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      hovering: true
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, hovering: false }))}
      className="absolute inset-0 w-full h-full overflow-hidden"
    >
      <ClubImage
        src={src}
        alt={alt}
        fallbackIndex={fallbackIndex}
        accent={accent}
        width="900"
        height="600"
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover grayscale contrast-125 transition-all duration-700 ease-out group-hover:scale-105 ${
          !isFinePointer ? 'group-hover:grayscale-0' : ''
        }`}
      />

      {isFinePointer && (
        <>
          <ClubImage
            src={src}
            alt=""
            aria-hidden="true"
            fallbackIndex={fallbackIndex}
            accent={accent}
            width="900"
            height="600"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            style={{
              clipPath: pos.hovering
                ? `circle(155px at ${pos.x}px ${pos.y}px)`
                : 'circle(0px at 50% 50%)',
              transition: pos.hovering
                ? 'clip-path 80ms linear, transform 700ms ease-out'
                : 'clip-path 420ms cubic-bezier(0.16, 1, 0.3, 1), transform 700ms ease-out'
            }}
          />
          {pos.hovering && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[310px] h-[310px] rounded-full -translate-x-1/2 -translate-y-1/2"
              style={{
                left: pos.x,
                top: pos.y,
                border: `1px solid ${accent}88`,
                boxShadow: `0 0 36px ${accent}44 inset`
              }}
            />
          )}
        </>
      )}
    </div>
  );
}

function SpecularCard({
  children,
  accent = '#FF2E54',
  enableTilt = true,
  className = '',
  style = {},
  ...rest
}) {
  const cardRef = useRef(null);
  const [state, setState] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const onMove = (e) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setState({
      rx: enableTilt ? (py - 0.5) * -8 : 0,
      ry: enableTilt ? (px - 0.5) * 8 : 0,
      gx: px * 100,
      gy: py * 100,
      active: true
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={() => setState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
      style={{
        ...style,
        transform: enableTilt
          ? `perspective(1000px) rotateX(${state.rx}deg) rotateY(${state.ry}deg)`
          : undefined,
        transition: state.active
          ? 'transform 90ms linear'
          : 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      className={`relative ${className}`}
      {...rest}
    >
      <span aria-hidden="true" className="pointer-events-none absolute -top-2.5 -left-2.5 z-30 text-[10px] font-mono-tech text-white/55 select-none">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute -top-2.5 -right-2.5 z-30 text-[10px] font-mono-tech text-white/55 select-none">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -left-2.5 z-30 text-[10px] font-mono-tech text-white/55 select-none">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 -right-2.5 z-30 text-[10px] font-mono-tech text-white/55 select-none">+</span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: state.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${state.gx}% ${state.gy}%, ${accent}24, rgba(255,255,255,0.06) 35%, transparent 70%)`
        }}
      />
      {children}
    </div>
  );
}

function VelocitySkewGrid({ children, className = '' }) {
  const gridRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let lastY = window.scrollY;
    let currentSkew = 0;
    let rafId = 0;

    const tick = () => {
      if (!document.hidden) {
        const nextY = window.scrollY;
        const delta = nextY - lastY;
        lastY = nextY;

        const targetSkew = Math.max(-2.8, Math.min(2.8, delta * 0.08));
        currentSkew += (targetSkew - currentSkew) * 0.14;

        if (gridRef.current) {
          gridRef.current.style.transform =
            Math.abs(currentSkew) < 0.02 ? 'none' : `skewY(${currentSkew.toFixed(2)}deg)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div ref={gridRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

const SECTION_ACCENTS = [
  { id: 'main-content', color: '#FF2E54' },
  { id: 'drops', color: '#00E5FF' },
  { id: 'circuit', color: '#7C3AED' },
  { id: 'archive', color: '#FF007A' },
  { id: 'vip', color: '#FFB800' },
  { id: 'drop-list', color: '#1D4ED8' }
];

function ScrollAccentLaser() {
  const [progress, setProgress] = useState(0);
  const [accent, setAccent] = useState('#FF2E54');

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);

      for (let i = SECTION_ACCENTS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_ACCENTS[i].id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          setAccent(SECTION_ACCENTS[i].color);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-16 inset-x-0 z-40 h-[2px] bg-white/10 pointer-events-none"
    >
      <div
        className="h-full transition-colors duration-500"
        style={{
          width: `${progress}%`,
          backgroundColor: accent,
          boxShadow: `0 0 12px ${accent}`
        }}
      />
    </div>
  );
}

function CustomClubCursor() {
  const dotRef = useRef(null);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;
    let rafId = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);
      const target = e.target?.closest?.('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') || '' : '');
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      if (!document.hidden) {
        cx += (mx - cx) * 0.24;
        cy += (my - cy) * 0.24;
        if (dotRef.current) {
          dotRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        }
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 transition-[width,height,background-color] duration-200 flex items-center justify-center mix-blend-difference"
      style={{
        width: label ? 'auto' : '14px',
        height: label ? '26px' : '14px',
        padding: label ? '0 10px' : '0',
        borderRadius: label ? '0px' : '9999px',
        backgroundColor: label ? '#FFFFFF' : 'transparent',
        border: '1.5px solid #FFFFFF'
      }}
    >
      {label && (
        <span className="font-mono-tech text-[9px] font-bold tracking-[0.2em] text-black uppercase whitespace-nowrap">
          {label}
        </span>
      )}
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const [events, setEvents] = useState(() => {
    try {
      const saved = localStorage.getItem('offlist_events_v4');
      if (!saved) return INITIAL_EVENTS;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length
        ? parsed.map((ev, i) => ({ ...ev, bannerUrl: sanitizeImageUrl(ev.bannerUrl, i) }))
        : INITIAL_EVENTS;
    } catch {
      return INITIAL_EVENTS;
    }
  });

  const [archive, setArchive] = useState(() => {
    try {
      const saved = localStorage.getItem('offlist_archive_v4');
      if (!saved) return INITIAL_ARCHIVE;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length
        ? parsed.map((item, i) => ({ ...item, url: sanitizeImageUrl(item.url, i + 1) }))
        : INITIAL_ARCHIVE;
    } catch {
      return INITIAL_ARCHIVE;
    }
  });

  const [rsvps, setRsvps] = useState(() => {
    try {
      const saved = localStorage.getItem('offlist_rsvps_v4');
      return saved ? JSON.parse(saved) : INITIAL_RSVPS;
    } catch {
      return INITIAL_RSVPS;
    }
  });

  const [subscribers, setSubscribers] = useState(() => {
    try {
      const saved = localStorage.getItem('offlist_subs_v4');
      return saved ? JSON.parse(saved) : INITIAL_SUBSCRIBERS;
    } catch {
      return INITIAL_SUBSCRIBERS;
    }
  });

  const [emailTemplate, setEmailTemplate] = useState(() => {
    try {
      const saved = localStorage.getItem('offlist_email_v4');
      return saved ? JSON.parse(saved) : INITIAL_EMAIL_TEMPLATE;
    } catch {
      return INITIAL_EMAIL_TEMPLATE;
    }
  });

  const [seoConfig, setSeoConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('offlist_seo_v4');
      return saved ? JSON.parse(saved) : INITIAL_SEO;
    } catch {
      return INITIAL_SEO;
    }
  });

  const [adminPin, setAdminPin] = useState(() => {
    try {
      return localStorage.getItem('offlist_admin_pin_v4') || '2026';
    } catch {
      return '2026';
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [detailEvent, setDetailEvent] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [toast, setToast] = useState({ msg: '', color: '#00E5FF' });
  const [copiedId, setCopiedId] = useState(null);

  const [rsvpModalOpen, setRsvpModalOpen] = useState(false);
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [showEmailPreview, setShowEmailPreview] = useState(false);
  const [rsvpForm, setRsvpForm] = useState({
    eventTitle: INITIAL_EVENTS[0].title,
    name: '',
    email: '',
    phone: '',
    vibe: 'Bollywood',
    partySize: '+1'
  });
  const [generatedPass, setGeneratedPass] = useState(null);
  const [passTilt, setPassTilt] = useState({ x: 0, y: 0 });

  const [vipForm, setVipForm] = useState({
    district: 'River North',
    vibe: 'Bollywood',
    guests: 8,
    tier: 'DJ BOOTH STAGE',
    name: '',
    contact: ''
  });

  const [deckOpen, setDeckOpen] = useState(false);
  const [activeDeck, setActiveDeck] = useState(DJ_DECK_PRESETS[0]);
  const [lightingScene, setLightingScene] = useState('LASER SWEEP');
  const [dropActive, setDropActive] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [eqBars, setEqBars] = useState(() => Array.from({ length: 24 }, () => 22));
  const audioCtxRef = useRef(null);
  const stepIndexRef = useRef(0);

  const [subEmail, setSubEmail] = useState('');
  const [subConfirmed, setSubConfirmed] = useState(false);

  const [cmsOpen, setCmsOpen] = useState(false);
  const [cmsUnlocked, setCmsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [cmsTab, setCmsTab] = useState('drops');
  const [newPinDraft, setNewPinDraft] = useState('');
  const [crmSearch, setCrmSearch] = useState('');
  const [crmEventFilter, setCrmEventFilter] = useState('ALL');

  const [editingEventId, setEditingEventId] = useState(null);
  const [eventDraft, setEventDraft] = useState({
    title: '',
    genre: 'BOLLYWOOD',
    genreLabel: 'Bollywood · Punjabi · Desi House',
    district: 'River North',
    date: 'Sat, Jan 16, 2027',
    time: '10:00 PM – 3:00 AM',
    venue: 'ĒLA Nightclub',
    address: '222 W Ontario St, River North, Chicago',
    lineup: 'OFFLIST RESIDENT SELECTORS',
    dressCode: 'Upscale Nightlife / Monochrome',
    price: 'From $20',
    capacity: 50,
    status: 'OPEN',
    ticketUrl: '',
    bannerUrl: '',
    description: ''
  });
  const [newArchiveCaption, setNewArchiveCaption] = useState('');
  const [newArchiveCategory, setNewArchiveCategory] = useState('BOLLYWOOD');

  const ogCanvasRef = useRef(null);
  const iconCanvasRef = useRef(null);

  const footerTapCountRef = useRef(0);
  const footerTapTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('offlist_events_v4', JSON.stringify(events));
      localStorage.setItem('offlist_archive_v4', JSON.stringify(archive));
      localStorage.setItem('offlist_rsvps_v4', JSON.stringify(rsvps));
      localStorage.setItem('offlist_subs_v4', JSON.stringify(subscribers));
      localStorage.setItem('offlist_email_v4', JSON.stringify(emailTemplate));
      localStorage.setItem('offlist_seo_v4', JSON.stringify(seoConfig));
      localStorage.setItem('offlist_admin_pin_v4', adminPin);
    } catch {
      // Ignore storage quota issues
    }
  }, [events, archive, rsvps, subscribers, emailTemplate, seoConfig, adminPin]);

  useEffect(() => {
    const checkUrlTrigger = () => {
      const hash = window.location.hash.toLowerCase();
      const params = new URLSearchParams(window.location.search);
      if (hash === '#admin' || params.get('admin') === '1') {
        setCmsOpen(true);
      }
    };

    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        setCmsOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape') {
        setDetailEvent(null);
        setLightboxIdx(null);
        setRsvpModalOpen(false);
        setQrModalOpen(false);
        setMobileMenuOpen(false);
        setCmsOpen(false);
      }
      if (lightboxIdx !== null) {
        if (e.key === 'ArrowRight') {
          setLightboxIdx((prev) => (prev + 1) % archive.length);
        } else if (e.key === 'ArrowLeft') {
          setLightboxIdx((prev) => (prev - 1 + archive.length) % archive.length);
        }
      }
    };

    checkUrlTrigger();
    window.addEventListener('hashchange', checkUrlTrigger);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('hashchange', checkUrlTrigger);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIdx, archive.length]);

  const handleFooterSecretTap = () => {
    footerTapCountRef.current += 1;
    if (footerTapTimerRef.current) clearTimeout(footerTapTimerRef.current);
    if (footerTapCountRef.current >= 5) {
      footerTapCountRef.current = 0;
      setCmsOpen(true);
      return;
    }
    footerTapTimerRef.current = setTimeout(() => {
      footerTapCountRef.current = 0;
    }, 3000);
  };

  useEffect(() => {
    const stepMs = (60 / activeDeck.bpm / 4) * 1000;
    const triggerSynthStep = (step) => {
      const ctx = audioCtxRef.current;
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const pattern = activeDeck.pattern;

      const isKick =
        pattern === 'hiphop'
          ? step === 0 || step === 7 || step === 10
          : step % 4 === 0;
      if (isKick) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.19);
      }

      const isHat = pattern === 'afro' ? step % 2 === 1 : step % 4 === 2;
      if (isHat) {
        const bufferSize = ctx.sampleRate * 0.04;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 6500;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start(now);
      }

      if (step === 0 || step === 8 || (pattern === 'bollywood' && step === 12)) {
        const sub = ctx.createOscillator();
        const subGain = ctx.createGain();
        sub.type = 'triangle';
        const freq = pattern === 'bollywood' ? 58.27 : pattern === 'hiphop' ? 48.99 : 55.0;
        sub.frequency.setValueAtTime(freq, now);
        subGain.gain.setValueAtTime(0.12, now);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        sub.connect(subGain);
        subGain.connect(ctx.destination);
        sub.start(now);
        sub.stop(now + 0.25);
      }
    };

    const intervalId = setInterval(() => {
      if (document.hidden) return;
      const step = stepIndexRef.current % 16;
      stepIndexRef.current += 1;

      if (soundOn) triggerSynthStep(step);

      const isDownbeat = step % 4 === 0;
      setEqBars((prev) =>
        prev.map((_, idx) => {
          const centerWeight = 1 - Math.abs(idx - 11.5) / 14;
          const base = dropActive ? 68 : isDownbeat ? 46 : 18;
          const jitter = Math.random() * (dropActive ? 32 : soundOn ? 44 : 28);
          return Math.min(100, Math.max(10, Math.round((base + jitter) * (0.55 + centerWeight * 0.6))));
        })
      );
    }, stepMs);

    return () => clearInterval(intervalId);
  }, [activeDeck, soundOn, dropActive]);

  const toggleClubSound = async () => {
    if (!soundOn) {
      try {
        if (!audioCtxRef.current) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          audioCtxRef.current = new AudioCtx();
        }
        if (audioCtxRef.current.state === 'suspended') {
          await audioCtxRef.current.resume();
        }
        setSoundOn(true);
        showToast(`GROOVE LIVE · ${activeDeck.name} (${activeDeck.bpm} BPM)`, activeDeck.color);
      } catch {
        showToast('AUDIO UNAVAILABLE IN BROWSER', '#FF2E54');
      }
    } else {
      setSoundOn(false);
      showToast('CLUB GROOVE MUTED', '#FFFFFF');
    }
  };

  const triggerClubDrop = () => {
    if (dropActive) return;
    setDropActive(true);
    showToast(`DROP TRIGGERED · ${activeDeck.bpm} BPM`, activeDeck.color);
    setTimeout(() => setDropActive(false), 1600);
  };

  const selectDeckPreset = (preset) => {
    setActiveDeck(preset);
    showToast(`DECK SYNCED: ${preset.name} (${preset.bpm} BPM)`, preset.color);
  };

  const featuredEvent = useMemo(
    () => events.find((e) => e.featured) || events[0],
    [events]
  );

  const [countdown, setCountdown] = useState({ d: '00', h: '00', m: '00', s: '00' });
  useEffect(() => {
    const target = featuredEvent?.isoDate
      ? new Date(featuredEvent.isoDate).getTime()
      : new Date('2026-12-18T22:00:00-06:00').getTime();

    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        d: String(Math.floor(diff / 86400000)).padStart(2, '0'),
        h: String(Math.floor((diff / 3600000) % 24)).padStart(2, '0'),
        m: String(Math.floor((diff / 60000) % 60)).padStart(2, '0'),
        s: String(Math.floor((diff / 1000) % 60)).padStart(2, '0')
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [featuredEvent]);

  const schemaJson = useMemo(() => {
    const graph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['Organization', 'EntertainmentBusiness'],
          name: 'OFFLIST PRESENTS',
          url: SITE_URL,
          email: OFFICIAL_EMAIL,
          sameAs: [INSTAGRAM_URL],
          areaServed: [...CHICAGO_DISTRICTS, ...CHICAGOLAND_SUBURBS].map((name) => ({
            '@type': 'Place',
            name: `${name}, IL`
          }))
        },
        {
          '@type': 'ItemList',
          name: 'Upcoming OFFLIST PRESENTS Chicago Events',
          itemListElement: events.map((ev, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'MusicEvent',
              name: ev.title,
              startDate: ev.isoDate || '2026-12-18T22:00:00-06:00',
              eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
              eventStatus: 'https://schema.org/EventScheduled',
              location: {
                '@type': 'Place',
                name: ev.venue,
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: ev.address,
                  addressLocality: 'Chicago',
                  addressRegion: 'IL',
                  addressCountry: 'US'
                }
              },
              organizer: {
                '@type': 'Organization',
                name: 'OFFLIST PRESENTS',
                url: SITE_URL,
                email: OFFICIAL_EMAIL
              },
              url: ev.ticketUrl || SITE_URL
            }
          }))
        },
        {
          '@type': 'FAQPage',
          mainEntity: INITIAL_FAQS.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    };
    return JSON.stringify(graph, null, 2);
  }, [events]);

  useEffect(() => {
    document.title = seoConfig.title;

    const setMeta = (attr, key, content) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setLink = (rel, href, type) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute(rel, rel);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
      if (type) el.setAttribute('type', type);
    };

    const svgDataUri = `data:image/svg+xml,${encodeURIComponent(getLogoSvgString(true))}`;
    setLink('icon', svgDataUri, 'image/svg+xml');
    setLink('apple-touch-icon', svgDataUri);
    setLink('canonical', `${SITE_URL}/`);

    setMeta('name', 'theme-color', '#050505');
    setMeta('name', 'description', seoConfig.description);
    setMeta('name', 'keywords', seoConfig.keywords);
    setMeta('name', 'robots', 'index, follow, max-image-preview:large');

    setMeta('property', 'og:title', seoConfig.title);
    setMeta('property', 'og:description', seoConfig.description);
    setMeta('property', 'og:url', `${SITE_URL}/`);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', 'OFFLIST PRESENTS');
    setMeta('property', 'og:image', `${SITE_URL}/og-banner-1200x630.png`);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', seoConfig.title);
    setMeta('name', 'twitter:description', seoConfig.description);
    setMeta('name', 'twitter:image', `${SITE_URL}/og-banner-1200x630.png`);

    let script = document.getElementById('offlist-jsonld');
    if (!script) {
      script = document.createElement('script');
      script.id = 'offlist-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = schemaJson;
  }, [seoConfig, schemaJson]);

  useEffect(() => {
    if (!cmsOpen || !cmsUnlocked || cmsTab !== 'seo') return;

    const ogCanvas = ogCanvasRef.current;
    if (ogCanvas) {
      const ctx = ogCanvas.getContext('2d');
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, 1200, 630);

      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      for (let x = 24; x < 1200; x += 28) {
        for (let y = 24; y < 630; y += 28) {
          ctx.fillRect(x, y, 2, 2);
        }
      }

      const barColors = ['#FF2E54', '#00E5FF', '#7C3AED', '#FF007A', '#FFB800', '#1D4ED8'];
      barColors.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(i * 200, 0, 200, 10);
      });

      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 2;
      ctx.strokeRect(42, 42, 1116, 546);

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 5;
      ctx.strokeRect(86, 86, 72, 72);
      ctx.strokeRect(98, 102, 22, 40);
      ctx.strokeStyle = '#FF2E54';
      ctx.beginPath();
      ctx.moveTo(130, 142);
      ctx.lineTo(141, 102);
      ctx.stroke();
      ctx.strokeStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(140, 142);
      ctx.lineTo(151, 102);
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 84px Syne, sans-serif';
      ctx.fillText('OFFLIST PRESENTS', 84, 300);

      ctx.fillStyle = '#00E5FF';
      ctx.font = '700 28px monospace';
      ctx.fillText('BOLLYWOOD NIGHTS · HOUSE · AFRO-HOUSE · HIP-HOP', 86, 360);

      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = '500 24px sans-serif';
      ctx.fillText('RIVER NORTH · WEST LOOP · GOLD COAST · FULTON MARKET · CHICAGO', 86, 415);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 22px monospace';
      ctx.fillText('OFFLISTPRESENTS.COM', 86, 530);

      ctx.fillStyle = '#FF007A';
      ctx.fillText('@OFFLIST.PRESENTS', 440, 530);

      ctx.fillStyle = '#FFB800';
      ctx.fillText('INFO@OFFLISTPRESENTS.COM', 760, 530);
    }

    const iconCanvas = iconCanvasRef.current;
    if (iconCanvas) {
      const ctx = iconCanvas.getContext('2d');
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 26;
      ctx.strokeRect(28, 28, 456, 456);
      ctx.lineWidth = 30;
      ctx.strokeRect(96, 120, 148, 272);
      ctx.strokeStyle = '#FF2E54';
      ctx.lineWidth = 34;
      ctx.beginPath();
      ctx.moveTo(316, 392);
      ctx.lineTo(384, 120);
      ctx.stroke();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 30;
      ctx.beginPath();
      ctx.moveTo(382, 392);
      ctx.lineTo(450, 120);
      ctx.stroke();
    }
  }, [cmsOpen, cmsUnlocked, cmsTab]);

  const showToast = (msg, color = '#00E5FF') => {
    setToast({ msg, color });
    setTimeout(() => {
      setToast((prev) => (prev.msg === msg ? { msg: '', color: '#00E5FF' } : prev));
    }, 3200);
  };

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyText = async (text, toastMsg, color = '#00E5FF') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast(toastMsg, color);
  };

  const downloadBlob = (content, filename, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`DOWNLOADED ${filename}`, '#00E5FF');
  };

  const downloadQrPng = (value = SITE_URL, filename = 'offlist-website-qr.png') => {
    const matrix = generateQRMatrix(value);
    const n = matrix.length;
    const quiet = 4;
    const total = n + quiet * 2;
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 1000;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 1000, 1000);
    const cellPx = Math.floor(1000 / total);
    const offset = Math.floor((1000 - cellPx * total) / 2);
    ctx.fillStyle = '#050505';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c]) {
          ctx.fillRect(offset + (c + quiet) * cellPx, offset + (r + quiet) * cellPx, cellPx, cellPx);
        }
      }
    }
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = filename;
    a.click();
    showToast(`DOWNLOADED ${filename}`, '#1D4ED8');
  };

  const downloadCanvasPng = (canvas, filename, targetSize = null) => {
    if (!canvas) return;
    let dataUrl = canvas.toDataURL('image/png');
    if (targetSize) {
      const tmp = document.createElement('canvas');
      tmp.width = targetSize;
      tmp.height = targetSize;
      tmp.getContext('2d').drawImage(canvas, 0, 0, targetSize, targetSize);
      dataUrl = tmp.toDataURL('image/png');
    }
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    a.click();
    showToast(`DOWNLOADED ${filename}`, '#00E5FF');
  };

  const openRsvp = (eventTitle) => {
    setGeneratedPass(null);
    setShowEmailPreview(false);
    setDetailEvent(null);
    setRsvpForm((prev) => ({
      ...prev,
      eventTitle: eventTitle || featuredEvent?.title || INITIAL_EVENTS[0].title
    }));
    setRsvpModalOpen(true);
  };

  const handleShareEvent = (ev) => {
    const text = `OFFLIST PRESENTS: ${ev.title} — ${ev.date} (${ev.time}) @ ${ev.venue} (${ev.district}). Priority RSVP: ${SITE_URL}`;
    copyText(text, 'GROUP CHAT INVITE COPIED', '#00E5FF');
    setCopiedId(ev.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();
    if (!rsvpForm.name.trim() || !rsvpForm.email.trim()) return;

    setRsvpSubmitting(true);
    const passCode = `OFL-26-${Math.floor(1000 + Math.random() * 9000)}`;
    const matchedEvent = events.find((ev) => ev.title === rsvpForm.eventTitle) || featuredEvent;

    const record = {
      id: passCode,
      name: rsvpForm.name.trim(),
      email: rsvpForm.email.trim(),
      phone: rsvpForm.phone.trim(),
      vibe: rsvpForm.vibe,
      eventTitle: rsvpForm.eventTitle,
      eventDate: matchedEvent?.date || 'Fri, Dec 18, 2026',
      venue: matchedEvent?.venue || 'ĒLA Nightclub',
      partySize: rsvpForm.partySize,
      checkedIn: false,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' ')
    };

    try {
      await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record)
      });
    } catch {
      // Graceful local persistence fallback
    }

    setRsvps((prev) => [record, ...prev]);
    if (!subscribers.some((s) => s.email.toLowerCase() === record.email.toLowerCase())) {
      setSubscribers((prev) => [
        {
          id: `SUB-${Math.floor(100 + Math.random() * 900)}`,
          email: record.email,
          source: 'Priority RSVP',
          createdAt: new Date().toISOString().slice(0, 10)
        },
        ...prev
      ]);
    }

    setGeneratedPass(record);
    setRsvpSubmitting(false);
    showToast(`PRIORITY PASS ${passCode} GENERATED`, '#FF2E54');
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!subEmail.trim()) return;

    try {
      await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: subEmail.trim() })
      });
    } catch {
      // Graceful local persistence
    }

    setSubscribers((prev) => [
      {
        id: `SUB-${Math.floor(100 + Math.random() * 900)}`,
        email: subEmail.trim(),
        source: 'Drop List',
        createdAt: new Date().toISOString().slice(0, 10)
      },
      ...prev
    ]);
    setSubConfirmed(true);
    setSubEmail('');
    showToast('ADDED TO THE DROP LIST', '#1D4ED8');
  };

  const vipEstimate = useMemo(() => {
    const base =
      vipForm.tier === 'MEZZANINE SKYBOX'
        ? 1800
        : vipForm.tier === 'DJ BOOTH STAGE'
          ? 1250
          : 750;
    const perGuest = Math.max(0, vipForm.guests - 6) * 110;
    const low = Math.round((base + perGuest) / 50) * 50;
    const high = Math.round((low * 1.35) / 50) * 50;
    return `$${low.toLocaleString()} – $${high.toLocaleString()}`;
  }, [vipForm.guests, vipForm.tier]);

  const buildVipSummary = () =>
    [
      `OFFLIST PRESENTS — VIP TABLE & BOTTLE SERVICE INQUIRY`,
      `District: ${vipForm.district}`,
      `Sound Vibe: ${vipForm.vibe}`,
      `Group Size: ${vipForm.guests} Guests`,
      `Table Tier: ${vipForm.tier} (Est. ${vipEstimate})`,
      `Name: ${vipForm.name || 'Guest'}`,
      `Contact: ${vipForm.contact || 'Provided on reply'}`
    ].join('\n');

  const handleVipEmail = () => {
    const subject = encodeURIComponent(`VIP Table Inquiry — ${vipForm.district} (${vipForm.vibe})`);
    const body = encodeURIComponent(buildVipSummary());
    window.location.href = `mailto:${OFFICIAL_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleBannerUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setEventDraft((prev) => ({ ...prev, bannerUrl: ev.target.result }));
      showToast('BANNER LOADED', '#00E5FF');
    };
    reader.readAsDataURL(file);
  };

  const handleArchiveUpload = (files) => {
    if (!files || !files.length) return;
    Array.from(files).forEach((file, idx) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setArchive((prev) => [
          {
            id: `arc-${Date.now()}-${idx}`,
            url: ev.target.result,
            caption: newArchiveCaption.trim() || 'LAST NIGHT IN CHICAGO',
            category: newArchiveCategory,
            date: 'DEC 2026 · CHICAGO',
            span: 'md:col-span-1 md:row-span-1'
          },
          ...prev
        ]);
      };
      reader.readAsDataURL(file);
    });
    setNewArchiveCaption('');
    showToast(`ADDED ${files.length} PHOTO(S) TO ARCHIVE`, '#FF007A');
  };

  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (!eventDraft.title.trim()) return;

    if (editingEventId) {
      setEvents((prev) =>
        prev.map((ev) => (ev.id === editingEventId ? { ...ev, ...eventDraft } : ev))
      );
      setEditingEventId(null);
      showToast('EVENT UPDATED', '#00E5FF');
    } else {
      const newEv = {
        ...eventDraft,
        id: `ev-${Date.now()}`,
        isoDate: '2027-01-16T22:00:00-06:00',
        featured: false,
        bannerUrl:
          eventDraft.bannerUrl ||
          'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=85'
      };
      setEvents((prev) => [newEv, ...prev]);
      showToast('NEW EVENT PUBLISHED', '#00E5FF');
    }

    setEventDraft({
      title: '',
      genre: 'BOLLYWOOD',
      genreLabel: 'Bollywood · Punjabi · Desi House',
      district: 'River North',
      date: 'Sat, Jan 16, 2027',
      time: '10:00 PM – 3:00 AM',
      venue: 'ĒLA Nightclub',
      address: '222 W Ontario St, River North, Chicago',
      lineup: 'OFFLIST RESIDENT SELECTORS',
      dressCode: 'Upscale Nightlife / Monochrome',
      price: 'From $20',
      capacity: 50,
      status: 'OPEN',
      ticketUrl: '',
      bannerUrl: '',
      description: ''
    });
  };

  const handleExportCsv = () => {
    const headers = ['Pass ID', 'Name', 'Email', 'Phone', 'Vibe', 'Event', 'Party Size', 'Checked In', 'Timestamp'];
    const rows = rsvps.map((r) => [
      r.id,
      `"${r.name}"`,
      r.email,
      `"${r.phone || ''}"`,
      `"${r.vibe || ''}"`,
      `"${r.eventTitle}"`,
      r.partySize,
      r.checkedIn ? 'YES' : 'NO',
      r.createdAt
    ]);
    downloadBlob([headers.join(','), ...rows.map((r) => r.join(','))].join('\n'), 'offlist-guestlist.csv', 'text/csv');
  };

  const seoHeadSnippet = useMemo(
    () => `<!-- OFFLIST PRESENTS — Production SEO & Open Graph Head -->
<title>${seoConfig.title}</title>
<meta name="description" content="${seoConfig.description}" />
<meta name="keywords" content="${seoConfig.keywords}" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta name="theme-color" content="#050505" />
<link rel="canonical" href="${SITE_URL}/" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="OFFLIST PRESENTS" />
<meta property="og:url" content="${SITE_URL}/" />
<meta property="og:title" content="${seoConfig.title}" />
<meta property="og:description" content="${seoConfig.description}" />
<meta property="og:image" content="${SITE_URL}/og-banner-1200x630.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${seoConfig.title}" />
<meta name="twitter:description" content="${seoConfig.description}" />
<meta name="twitter:image" content="${SITE_URL}/og-banner-1200x630.png" />`,
    [seoConfig]
  );

  const filteredEvents =
    activeFilter === 'ALL' ? events : events.filter((e) => e.genre === activeFilter);

  const filteredRsvps = rsvps.filter((r) => {
    const matchesEvent = crmEventFilter === 'ALL' || r.eventTitle === crmEventFilter;
    const q = crmSearch.toLowerCase();
    const matchesQuery =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.id.toLowerCase().includes(q);
    return matchesEvent && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#FF2E54] selection:text-white overflow-x-hidden relative font-body pb-16 sm:pb-0">
      {/* GPU-Optimized Volumetric DJ Lighting Rig & Laser Canvas */}
      <DJLightingCanvas
        accentColor={activeDeck.color}
        bpm={activeDeck.bpm}
        scene={lightingScene}
        dropActive={dropActive}
      />

      {/* Smooth Non-Seizure Drop Shockwave Overlay */}
      {dropActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 30%, ${activeDeck.color}33, transparent 70%)`
          }}
        />
      )}

      {/* $10K Agency Global Layers: 35mm Club Film Grain + Color-Morphing Laser + Reticle Cursor */}
      <div className="film-grain-overlay" aria-hidden="true" />
      <ScrollAccentLaser />
      <CustomClubCursor />

      {/* ====================================================================
          TYPOGRAPHY, MICRO-TEXTURES & REDUCED-MOTION STYLES
      ==================================================================== */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&family=Syne:wght@700;800&display=swap');

        :root {
          --ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1);
          --ease-snap: cubic-bezier(0.2, 0.9, 0.2, 1);
        }

        html { scroll-behavior: smooth; background: #050505; }
        .font-display { font-family: 'Syne', sans-serif; }
        .font-body { font-family: 'Space Grotesk', sans-serif; }
        .font-mono-tech { font-family: 'JetBrains Mono', monospace; }

        .bg-dot-dark {
          background-image: radial-gradient(rgba(255,255,255,0.13) 1px, transparent 1px);
          background-size: 24px 24px;
        }
        .bg-dot-light {
          background-image: radial-gradient(rgba(5,5,5,0.12) 1px, transparent 1px);
          background-size: 22px 22px;
        }

        .film-grain-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 60;
          opacity: 0.032;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        .specular-hairline {
          position: relative;
        }
        .specular-hairline::after {
          content: "";
          position: absolute;
          top: 0;
          left: 12%;
          right: 12%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent);
          pointer-events: none;
        }

        @property --beam-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes spinBeam {
          to { --beam-angle: 360deg; }
        }
        .border-beam-card {
          position: relative;
          isolation: isolate;
        }
        .border-beam-card::before {
          content: "";
          position: absolute;
          inset: -2px;
          z-index: -1;
          background: conic-gradient(
            from var(--beam-angle),
            transparent 0deg 275deg,
            var(--beam-color, #FF2E54) 320deg,
            #FFFFFF 348deg,
            transparent 360deg
          );
          animation: spinBeam 4.8s linear infinite;
        }

        @keyframes rgbPulse {
          0%, 100% {
            text-shadow: 0 0 0 transparent, 0 0 0 transparent;
            transform: translate3d(0, 0, 0);
          }
          25% {
            text-shadow: -3px 0 0 #FF2E54, 3px 0 0 #00E5FF;
            transform: translate3d(1px, -1px, 0);
          }
          50% {
            text-shadow: 2px 0 0 #FF007A, -2px 0 0 #00E5FF;
            transform: translate3d(-1px, 1px, 0);
          }
          75% {
            text-shadow: -2px 0 0 #FFB800, 2px 0 0 #7C3AED;
            transform: translate3d(0, 0, 0);
          }
        }
        .rgb-drop-active {
          animation: rgbPulse 260ms steps(2) 5;
        }

        @keyframes shutterOpen {
          0% {
            clip-path: inset(48% 0 48% 0);
            opacity: 0.45;
            transform: scale(0.98);
          }
          100% {
            clip-path: inset(0% 0 0% 0);
            opacity: 1;
            transform: scale(1);
          }
        }
        .modal-shutter {
          animation: shutterOpen 440ms var(--ease-expo-out) forwards;
        }

        @keyframes flapTick {
          0% {
            transform: perspective(260px) rotateX(-68deg);
            opacity: 0.55;
          }
          100% {
            transform: perspective(260px) rotateX(0deg);
            opacity: 1;
          }
        }
        .flap-tick {
          transform-origin: center top;
          animation: flapTick 320ms var(--ease-expo-out);
        }

        @keyframes marqueeRun {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marqueeRun 28s linear infinite;
        }
        .animate-marquee:hover { animation-play-state: paused; }

        @keyframes cdjSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-cdj-spin {
          animation: cdjSpin 18s linear infinite;
        }

        @keyframes holoSheen {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .holo-border {
          background: linear-gradient(125deg, #FF2E54, #00E5FF, #7C3AED, #FFB800, #FF007A);
          background-size: 300% 300%;
          animation: holoSheen 5s ease infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee, .holo-border, .animate-ping, .animate-cdj-spin,
          .border-beam-card::before, .rgb-drop-active, .modal-shutter, .flap-tick {
            animation: none !important;
          }
          html { scroll-behavior: auto; }
        }
      `}</style>

      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:font-mono-tech focus:text-xs focus:font-bold"
      >
        SKIP TO MAIN CONTENT
      </a>

      {/* ====================================================================
          HEADER & PRIMARY NAVIGATION
      ==================================================================== */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#050505]/90 backdrop-blur-xl border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#main-content" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2E54]">
            <OfflistLogoMark className="w-8 h-8 transition-transform group-hover:scale-105" />
            <div className="leading-none">
              <div className="font-display font-extrabold text-base sm:text-lg tracking-tight uppercase">
                OFFLIST PRESENTS
              </div>
              <div className="font-mono-tech text-[9px] tracking-[0.25em] text-white/55">
                CHICAGO NIGHTLIFE
              </div>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {[
              { label: 'DROPS', id: 'drops', hover: 'hover:text-[#00E5FF]' },
              { label: 'SOUND & CLUBS', id: 'circuit', hover: 'hover:text-[#7C3AED]' },
              { label: 'ARCHIVE', id: 'archive', hover: 'hover:text-[#FF007A]' },
              { label: 'VIP TABLES', id: 'vip', hover: 'hover:text-[#FFB800]' },
              { label: 'DROP LIST', id: 'drop-list', hover: 'hover:text-white' }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`font-mono-tech text-[11px] tracking-[0.2em] text-white/75 ${link.hover} transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline`}
              >
                <ScrambleText text={link.label} />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setQrModalOpen(true)}
              data-cursor="SCAN QR"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/25 hover:border-white text-white font-mono-tech text-[11px] tracking-wider transition-colors cursor-pointer"
              aria-label="Open Website QR Pass"
            >
              <QrCode className="w-3.5 h-3.5" />
              QR PASS
            </button>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="FOLLOW"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/25 hover:border-[#FF007A] hover:text-[#FF007A] font-mono-tech text-[11px] tracking-wider transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              {INSTAGRAM_HANDLE}
            </a>

            <MagneticButton
              onClick={() => openRsvp(featuredEvent?.title)}
              data-cursor="RSVP"
              className="px-4 py-1.5 bg-[#FF2E54] text-white hover:bg-white hover:text-[#050505] font-mono-tech text-[11px] font-bold tracking-[0.18em] uppercase transition-colors cursor-pointer"
            >
              RSVP
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 border border-white/25 text-white cursor-pointer"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav aria-label="Mobile" className="lg:hidden bg-[#050505] border-t border-white/15 px-4 py-4 space-y-2">
            {[
              { label: 'UPCOMING DROPS', id: 'drops' },
              { label: 'CHICAGO SOUND & CIRCUIT', id: 'circuit' },
              { label: 'VISUAL ARCHIVE', id: 'archive' },
              { label: 'VIP BOTTLE SERVICE', id: 'vip' },
              { label: 'PRIORITY DROP LIST', id: 'drop-list' }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="w-full text-left px-3 py-2.5 border border-white/15 font-mono-tech text-xs tracking-widest uppercase hover:bg-white hover:text-[#050505] transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setQrModalOpen(true);
                }}
                className="py-3 border border-white/30 font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-1.5"
              >
                <QrCode className="w-3.5 h-3.5" /> QR PASS
              </button>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 bg-[#FF007A] text-white font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-1.5"
              >
                <Instagram className="w-3.5 h-3.5" /> INSTAGRAM
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* ====================================================================
          MAIN CONTENT
      ==================================================================== */}
      <main id="main-content" className="pt-16 relative z-10">
        {/* ==================================================================
            SECTION 1: HERO — PURE OBSIDIAN (#050505) + CLEAN VOLUMETRIC BEAMS
        ================================================================== */}
        <section
          aria-labelledby="hero-heading"
          className="relative min-h-[88vh] bg-transparent border-b border-white/15 flex flex-col justify-between overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-10 w-[440px] h-[440px] sm:w-[540px] sm:h-[540px] opacity-[0.06] animate-cdj-spin"
          >
            <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
              <circle cx="200" cy="200" r="190" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="8 6" />
              <circle cx="200" cy="200" r="155" stroke="#FFFFFF" strokeWidth="1" />
              <circle cx="200" cy="200" r="118" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 9" />
              <circle cx="200" cy="200" r="78" stroke="#FFFFFF" strokeWidth="1.5" />
              <line x1="200" y1="10" x2="200" y2="55" stroke="#FFFFFF" strokeWidth="2" />
              <line x1="200" y1="345" x2="200" y2="390" stroke="#FFFFFF" strokeWidth="2" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-12 sm:pt-16 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-6">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#FF2E54] text-white font-mono-tech text-[11px] font-bold tracking-[0.2em] uppercase">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                  </span>
                  NEXT FLAGSHIP DROP · {featuredEvent?.status || 'ALMOST FULL'}
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/80 border border-white/25 font-mono-tech text-[10px] tracking-[0.2em] text-white/85 uppercase">
                  <Radio className="w-3 h-3 text-[#FF2E54]" />
                  DOORS 10PM // LIVE DECKS · {activeDeck.bpm} BPM
                </div>
                <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 bg-black/60 border border-white/15 font-mono-tech text-[10px] tracking-[0.18em] text-white/60 uppercase">
                  CHICAGO 41.8781° N · 21+
                </div>
              </div>

              <h1
                id="hero-heading"
                className={`font-display font-extrabold text-5xl sm:text-7xl xl:text-[5.7rem] leading-[0.88] tracking-[-0.04em] uppercase ${
                  dropActive ? 'rgb-drop-active' : ''
                }`}
              >
                OFFLIST
                <span className="block text-transparent [-webkit-text-stroke:2px_#FFFFFF]">
                  PRESENTS
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-white/75 text-base sm:text-lg leading-relaxed">
                Chicago’s premier multi-venue nightlife collective. Flagship{' '}
                <strong className="text-white">Bollywood &amp; Desi Nights</strong>,{' '}
                <strong className="text-white">House</strong>,{' '}
                <strong className="text-white">Afro-House</strong>, and{' '}
                <strong className="text-white">Hip-Hop</strong> takeovers across the city’s top
                nightclubs.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <MagneticButton
                  onClick={() => openRsvp(featuredEvent?.title)}
                  data-cursor="LOCK PASS"
                  className="px-7 py-4 bg-[#FF2E54] text-white hover:bg-white hover:text-[#050505] font-mono-tech text-xs sm:text-sm font-bold tracking-[0.18em] uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  RSVP PRIORITY LIST <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
                <MagneticButton
                  onClick={() => scrollTo('drops')}
                  data-cursor="EXPLORE"
                  className="px-7 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#050505] font-mono-tech text-xs sm:text-sm font-bold tracking-[0.18em] uppercase transition-colors cursor-pointer"
                >
                  EXPLORE DROPS
                </MagneticButton>
              </div>
            </div>

            {featuredEvent && (
              <div className="lg:col-span-5">
                <SpecularCard
                  accent="#FF2E54"
                  data-cursor="FLAGSHIP"
                  className="border-beam-card"
                  style={{ '--beam-color': '#FF2E54' }}
                >
                  <article className="bg-[#0B0B0D] border border-white/25 specular-hairline group overflow-hidden">
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-white/20 bg-[#050507]">
                      <ClubImage
                        src={featuredEvent.bannerUrl}
                        alt={featuredEvent.title}
                        fallbackIndex={0}
                        accent="#FF2E54"
                        width="1200"
                        height="750"
                        fetchpriority="high"
                        className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/30 to-transparent" />
                      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-1 bg-[#FF2E54] text-white font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                          {featuredEvent.status}
                        </span>
                        <span className="px-2.5 py-1 bg-black/85 border border-white/25 font-mono-tech text-[10px] tracking-widest uppercase">
                          {featuredEvent.district}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="font-mono-tech text-[10px] tracking-[0.2em] text-white/60 uppercase">
                        {featuredEvent.date} · {featuredEvent.time}
                      </div>
                      <h2 className="mt-1.5 font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight">
                        {featuredEvent.title}
                      </h2>
                      <div className="mt-2 flex items-center gap-2 font-mono-tech text-xs text-white/80">
                        <MapPin className="w-3.5 h-3.5 text-[#FF2E54] shrink-0" />
                        <span>
                          {featuredEvent.venue} · {featuredEvent.district}
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-4 gap-2" aria-label="Countdown to event">
                        {[
                          { label: 'DAYS', val: countdown.d },
                          { label: 'HRS', val: countdown.h },
                          { label: 'MIN', val: countdown.m },
                          { label: 'SEC', val: countdown.s }
                        ].map((u) => (
                          <SplitFlapDigit key={u.label} val={u.val} label={u.label} accent="#FF2E54" />
                        ))}
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-2.5">
                        <button
                          onClick={() => openRsvp(featuredEvent.title)}
                          className="py-3 px-3 bg-[#FF2E54] text-white hover:bg-white hover:text-[#050505] active:scale-[0.97] font-mono-tech text-[11px] font-bold tracking-widest uppercase transition-all cursor-pointer"
                        >
                          PRIORITY RSVP
                        </button>
                        <button
                          onClick={() => setDetailEvent(featuredEvent)}
                          className="py-3 px-3 border border-white text-white hover:bg-white hover:text-[#050505] active:scale-[0.97] font-mono-tech text-[11px] font-bold tracking-widest uppercase transition-all cursor-pointer"
                        >
                          EVENT DETAILS
                        </button>
                      </div>
                    </div>
                  </article>
                </SpecularCard>
              </div>
            )}
          </div>

          <div
            aria-hidden="true"
            className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-3 flex items-end gap-1 h-11 relative z-10"
          >
            {eqBars.map((val, idx) => (
              <div
                key={idx}
                className="flex-1 transition-all duration-150"
                style={{
                  height: `${Math.max(12, val)}%`,
                  backgroundColor:
                    lightingScene === 'PURE B&W'
                      ? idx % 2 === 0
                        ? '#FFFFFF'
                        : 'rgba(255,255,255,0.35)'
                      : idx % 3 === 0
                        ? activeDeck.color
                        : 'rgba(255,255,255,0.4)'
                }}
              />
            ))}
          </div>

          <div className="w-full border-t border-white/20 bg-white text-[#050505] py-2.5 overflow-hidden select-none">
            <div className="animate-marquee">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center shrink-0">
                  {MARQUEE_ITEMS.map((item, i) => (
                    <span
                      key={`${dup}-${i}`}
                      className="inline-flex items-center font-mono-tech text-xs font-bold tracking-[0.22em] uppercase"
                    >
                      <span>{item}</span>
                      <span className="mx-5 text-[#FF2E54]">•</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 2: UPCOMING DROPS — VOID BLACK (#070709) + ELECTRIC CYAN (#00E5FF)
        ================================================================== */}
        <section
          id="drops"
          aria-labelledby="drops-heading"
          className="bg-[#070709]/85 border-b border-white/15 py-20 sm:py-24 scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="font-mono-tech text-xs tracking-[0.25em] text-[#00E5FF] uppercase mb-2">
                  UPCOMING CALENDAR
                </p>
                <MaskedReveal>
                  <h2
                    id="drops-heading"
                    className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight uppercase"
                  >
                    UPCOMING DROPS
                  </h2>
                </MaskedReveal>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter events by genre">
                {['ALL', 'BOLLYWOOD', 'HOUSE & AFRO', 'HIP-HOP', 'ALL-ACCESS'].map((tab) => {
                  const active = activeFilter === tab;
                  return (
                    <button
                      key={tab}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(tab)}
                      className={`px-4 py-2 font-mono-tech text-[11px] font-bold tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#00E5FF] text-[#050505] border-[#00E5FF]'
                          : 'bg-[#050505] text-white border-white/25 hover:border-[#00E5FF]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredEvents.map((ev, evIdx) => (
                <article
                  key={ev.id}
                  data-cursor="DROP"
                  className="group relative specular-hairline bg-[#0B0B0D]/95 border border-white/20 hover:border-[#00E5FF] transition-colors flex flex-col justify-between overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-10"
                    style={{
                      background:
                        'linear-gradient(115deg, transparent 35%, rgba(0,229,255,0.16) 50%, transparent 65%)'
                    }}
                  />
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden border-b border-white/15 bg-[#050507]">
                      <ClubImage
                        src={ev.bannerUrl}
                        alt={ev.title}
                        fallbackIndex={evIdx}
                        accent="#00E5FF"
                        width="1200"
                        height="675"
                        decoding="async"
                        className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-black/20 to-transparent" />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                        <span className="px-2.5 py-1 bg-[#00E5FF] text-[#050505] font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                          {ev.genre}
                        </span>
                        <span className="px-2.5 py-1 bg-black/85 border border-white/25 font-mono-tech text-[10px] tracking-widest uppercase">
                          {ev.district}
                        </span>
                      </div>
                      <span className="absolute top-3 right-3 px-2.5 py-1 bg-white text-[#050505] font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                        {ev.status}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="font-mono-tech text-[11px] tracking-[0.18em] text-[#00E5FF] uppercase">
                        {ev.date} · {ev.time}
                      </div>
                      <h3 className="mt-2 font-display font-extrabold text-2xl uppercase tracking-tight">
                        {ev.title}
                      </h3>
                      <div className="mt-2 font-mono-tech text-xs text-white/75 flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
                        <span>{ev.venue}</span>
                      </div>
                      <p className="mt-3 text-sm text-white/70 leading-relaxed">{ev.description}</p>

                      <div className="mt-5">
                        <div className="flex justify-between font-mono-tech text-[10px] tracking-widest text-white/60 uppercase mb-1.5">
                          <span>ROOM CAPACITY</span>
                          <span className="text-[#00E5FF]">{ev.capacity || 80}% RESERVED</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full bg-[#00E5FF]"
                            style={{ width: `${ev.capacity || 80}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                    <button
                      onClick={() => openRsvp(ev.title)}
                      className="flex-1 min-w-[130px] py-3 px-3 bg-[#00E5FF] text-[#050505] hover:bg-white font-mono-tech text-[11px] font-bold tracking-widest uppercase transition-colors cursor-pointer"
                    >
                      PRIORITY RSVP
                    </button>
                    <button
                      onClick={() => setDetailEvent(ev)}
                      className="py-3 px-4 border border-white/30 hover:bg-white hover:text-[#050505] font-mono-tech text-[11px] font-bold tracking-widest uppercase transition-colors cursor-pointer"
                    >
                      DETAILS
                    </button>
                    <button
                      onClick={() => handleShareEvent(ev)}
                      className="py-3 px-3.5 border border-white/25 hover:border-[#00E5FF] hover:text-[#00E5FF] font-mono-tech text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer"
                      aria-label={`Copy group chat invite for ${ev.title}`}
                    >
                      {copiedId === ev.id ? (
                        <Check className="w-3.5 h-3.5 text-[#00E5FF]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span className="hidden sm:inline">
                        {copiedId === ev.id ? 'COPIED' : 'SHARE'}
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 3: SOUND & CHICAGO CLUB CIRCUIT — PURE WHITE (#FFFFFF) + ELECTRIC VIOLET (#7C3AED)
        ================================================================== */}
        <section
          id="circuit"
          aria-labelledby="circuit-heading"
          className="bg-white text-[#050505] bg-dot-light border-b-4 border-[#050505] py-20 sm:py-24 scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-12">
              <p className="font-mono-tech text-xs font-bold tracking-[0.25em] text-[#7C3AED] uppercase mb-2">
                CHICAGO SOUND &amp; CIRCUIT
              </p>
              <MaskedReveal>
                <h2
                  id="circuit-heading"
                  className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight uppercase leading-[0.95]"
                >
                  BOLLYWOOD FLAGSHIPS. MULTI-VENUE CHICAGO REACH.
                </h2>
              </MaskedReveal>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {DJ_DECK_PRESETS.map((preset) => {
                  const isActive = activeDeck.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      data-cursor="LOAD DECK"
                      onClick={() => selectDeckPreset(preset)}
                      className={`text-left p-5 border-2 active:scale-[0.98] transition-all cursor-pointer flex flex-col justify-between ${
                        isActive
                          ? 'bg-[#050505] text-white border-[#050505] shadow-[6px_6px_0px_#7C3AED]'
                          : 'bg-white text-[#050505] border-[#050505] hover:bg-[#050505] hover:text-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="px-2 py-0.5 font-mono-tech text-[10px] font-bold tracking-widest uppercase"
                            style={{
                              backgroundColor: preset.color,
                              color: preset.color === '#00E5FF' ? '#050505' : '#FFFFFF'
                            }}
                          >
                            {preset.bpm} BPM
                          </span>
                          <Disc3
                            className={`w-4 h-4 ${isActive ? 'animate-cdj-spin text-[#7C3AED]' : 'opacity-40'}`}
                          />
                        </div>
                        <h3 className="mt-3 font-display font-extrabold text-xl uppercase tracking-tight">
                          {preset.name}
                        </h3>
                        <p className={`mt-2 text-xs leading-relaxed ${isActive ? 'text-white/75' : 'text-black/70'}`}>
                          {preset.desc}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-current/15 font-mono-tech text-[10px] font-bold tracking-widest uppercase flex items-center justify-between">
                        <span>{isActive ? 'ACTIVE ON DECK' : 'LOAD ON DECK'}</span>
                        <Zap className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  );
                })}
              </div>

              <article className="lg:col-span-6 bg-[#050505] text-white border-2 border-[#050505] p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 bg-[#7C3AED] text-white font-mono-tech text-[10px] font-bold tracking-widest uppercase mb-4">
                    HEADLINE ATTRACTION
                  </span>
                  <h3 className="font-display font-extrabold text-3xl uppercase tracking-tight">
                    BOLLYWOOD &amp; DESI LUXURY NIGHTS
                  </h3>
                  <p className="mt-3 text-white/75 text-sm sm:text-base leading-relaxed">
                    Our signature rooms bring together Chicago’s best Bollywood, Punjabi, Bhangra, and
                    Desi House selectors—paired with concert-grade sound, monochrome-chic crowds,
                    and seamless VIP hospitality.
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between font-mono-tech text-xs">
                  <span className="text-white/60">WEEKLY &amp; HOLIDAY TAKEOVERS</span>
                  <button
                    onClick={() => {
                      setActiveFilter('BOLLYWOOD');
                      scrollTo('drops');
                    }}
                    className="text-white hover:text-[#7C3AED] font-bold uppercase flex items-center gap-1 cursor-pointer"
                  >
                    VIEW BOLLYWOOD DROPS <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <article className="bg-white border-2 border-[#050505] p-6 flex flex-col justify-between">
                  <div>
                    <span className="font-mono-tech text-[10px] font-bold tracking-widest text-[#7C3AED] uppercase">
                      SOUND PILLAR
                    </span>
                    <h3 className="mt-2 font-display font-extrabold text-2xl uppercase tracking-tight">
                      HOUSE &amp; AFRO-HOUSE
                    </h3>
                    <p className="mt-3 text-black/75 text-sm leading-relaxed">
                      Deep Chicago House roots meet Afro-House percussion and melodic late-night
                      cuts in intimate, high-output sound rooms.
                    </p>
                  </div>
                  <div className="mt-5 font-mono-tech text-[11px] font-bold text-[#7C3AED]">
                    WEST LOOP · RIVER NORTH
                  </div>
                </article>

                <article className="bg-white border-2 border-[#050505] p-6 flex flex-col justify-between">
                  <div>
                    <span className="font-mono-tech text-[10px] font-bold tracking-widest text-[#7C3AED] uppercase">
                      SOUND PILLAR
                    </span>
                    <h3 className="mt-2 font-display font-extrabold text-2xl uppercase tracking-tight">
                      HIP-HOP &amp; MASHUPS
                    </h3>
                    <p className="mt-3 text-black/75 text-sm leading-relaxed">
                      High-energy open-format Hip-Hop, R&amp;B, and custom Bollywood crossover sets
                      engineered for packed dancefloors until 4 AM.
                    </p>
                  </div>
                  <div className="mt-5 font-mono-tech text-[11px] font-bold text-[#7C3AED]">
                    GOLD COAST · FULTON MARKET
                  </div>
                </article>
              </div>

              <div className="lg:col-span-12 bg-white border-2 border-[#050505] p-6 sm:p-8 shadow-[8px_8px_0px_#7C3AED]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-display font-extrabold text-xl uppercase mb-3">
                      CHICAGO NIGHTCLUB DISTRICTS
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {CHICAGO_DISTRICTS.map((d) => (
                        <span
                          key={d}
                          className="px-3 py-1.5 bg-[#050505] text-white font-mono-tech text-[11px] font-bold tracking-wider uppercase"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-xl uppercase mb-3">
                      CHICAGOLAND SUBURBS COMMUNITY
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {CHICAGOLAND_SUBURBS.map((s) => (
                        <span
                          key={s}
                          className="px-3 py-1.5 border-2 border-[#7C3AED] text-[#7C3AED] font-mono-tech text-[11px] font-bold tracking-wider uppercase"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 4: VISUAL ARCHIVE — VOID BLACK (#050507) + HOT MAGENTA (#FF007A)
        ================================================================== */}
        <section
          id="archive"
          aria-labelledby="archive-heading"
          className="bg-[#050507]/85 border-b border-white/15 py-20 sm:py-24 scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono-tech text-xs tracking-[0.25em] text-[#FF007A] uppercase mb-2">
                  VISUAL ARCHIVE
                </p>
                <MaskedReveal>
                  <h2
                    id="archive-heading"
                    className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight uppercase"
                  >
                    LAST NIGHT IN CHICAGO
                  </h2>
                </MaskedReveal>
              </div>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="INSTAGRAM"
                className="self-start sm:self-auto px-5 py-3 bg-[#FF007A] text-white hover:bg-white hover:text-[#050505] font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center gap-2 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                {INSTAGRAM_HANDLE}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <VelocitySkewGrid className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[240px]">
              {archive.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  data-cursor="FULL COLOR"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group block relative w-full h-full min-h-[240px] overflow-hidden border border-white/25 hover:border-[#FF007A] hover:shadow-[0_0_28px_rgba(255,0,122,0.35)] bg-[#0B0B0D] text-left cursor-pointer transition-all ${
                    photo.span || 'md:col-span-1 md:row-span-1'
                  }`}
                  aria-label={`Open full color photo: ${photo.caption}`}
                >
                  <RadialColorClubPhoto
                    src={photo.url}
                    alt={photo.caption}
                    fallbackIndex={idx + 1}
                    accent="#FF007A"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#FF007A]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-screen"
                  />
                  <span className="relative z-10 inline-block m-3 px-2 py-0.5 bg-[#FF007A] text-white font-mono-tech text-[9px] font-bold tracking-widest uppercase">
                    {photo.category}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 z-10 p-3.5 bg-gradient-to-t from-black via-black/80 to-transparent">
                    <div className="font-mono-tech text-[10px] tracking-widest text-white/65">
                      {photo.date}
                    </div>
                    <div className="font-display font-bold text-sm uppercase tracking-tight">
                      {photo.caption}
                    </div>
                  </div>
                </button>
              ))}
            </VelocitySkewGrid>
          </div>
        </section>

        {/* ==================================================================
            SECTION 5: VIP TABLES & BOTTLE SERVICE — VOID BLACK (#0A0A0D) + SOLAR GOLD (#FFB800)
        ================================================================== */}
        <section
          id="vip"
          aria-labelledby="vip-heading"
          className="relative bg-[#0A0A0D]/90 border-b border-white/15 py-20 sm:py-24 scroll-mt-16 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-10 w-[420px] h-[420px] rounded-full opacity-15 blur-[130px]"
            style={{ background: '#FFB800' }}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono-tech text-xs tracking-[0.25em] text-[#FFB800] uppercase">
                BOTTLE SERVICE &amp; TABLES
              </p>
              <MaskedReveal>
                <h2
                  id="vip-heading"
                  className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-tight leading-[0.95]"
                >
                  VIP TABLES &amp; PRIVATE HOSTING.
                </h2>
              </MaskedReveal>
              <p className="text-white/75 text-base leading-relaxed">
                Dedicated express entry, prime DJ booth or stage placement, and direct host
                coordination across River North, West Loop, and Gold Coast venues.
              </p>

              <div className="p-5 border border-[#FFB800]/40 bg-[#050505] specular-hairline">
                <div className="font-mono-tech text-[10px] tracking-widest text-[#FFB800] uppercase">
                  ESTIMATED TABLE MINIMUM
                </div>
                <div className="font-display font-extrabold text-3xl text-white mt-1">
                  {vipEstimate}
                </div>
                <div className="font-mono-tech text-[11px] text-white/60 mt-1">
                  {vipForm.guests} GUESTS · {vipForm.tier} · {vipForm.district.toUpperCase()}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SpecularCard
                accent="#FFB800"
                enableTilt={false}
                className="border-beam-card"
                style={{ '--beam-color': '#FFB800' }}
              >
                <div className="bg-[#050505] border border-[#FFB800]/50 p-6 sm:p-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="vip-district"
                        className="block font-mono-tech text-[10px] tracking-widest text-white/60 uppercase mb-1.5"
                      >
                        CLUB DISTRICT
                      </label>
                      <select
                        id="vip-district"
                        value={vipForm.district}
                        onChange={(e) => setVipForm({ ...vipForm, district: e.target.value })}
                        className="w-full bg-[#0A0A0D] border border-white/25 px-3.5 py-3 font-mono-tech text-xs text-white focus:border-[#FFB800] focus:outline-none"
                      >
                        {CHICAGO_DISTRICTS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="vip-vibe"
                        className="block font-mono-tech text-[10px] tracking-widest text-white/60 uppercase mb-1.5"
                      >
                        PREFERRED SOUND
                      </label>
                      <select
                        id="vip-vibe"
                        value={vipForm.vibe}
                        onChange={(e) => setVipForm({ ...vipForm, vibe: e.target.value })}
                        className="w-full bg-[#0A0A0D] border border-white/25 px-3.5 py-3 font-mono-tech text-xs text-white focus:border-[#FFB800] focus:outline-none"
                      >
                        {['Bollywood', 'House & Afro-House', 'Hip-Hop', 'Mixed / All-Access'].map(
                          (v) => (
                            <option key={v} value={v}>
                              {v}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-mono-tech text-xs mb-2">
                      <label htmlFor="vip-guests" className="text-white/65">
                        GROUP SIZE
                      </label>
                      <span className="text-[#FFB800] font-bold">{vipForm.guests} GUESTS</span>
                    </div>
                    <input
                      id="vip-guests"
                      type="range"
                      min="4"
                      max="25"
                      value={vipForm.guests}
                      onChange={(e) => setVipForm({ ...vipForm, guests: Number(e.target.value) })}
                      className="w-full accent-[#FFB800]"
                    />
                  </div>

                  <div>
                    <span className="block font-mono-tech text-[10px] tracking-widest text-white/60 uppercase mb-2">
                      VENUE ZONE
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {['MAIN FLOOR RAIL', 'DJ BOOTH STAGE', 'MEZZANINE SKYBOX'].map((tier) => {
                        const active = vipForm.tier === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setVipForm({ ...vipForm, tier })}
                            className={`py-2.5 px-2 font-mono-tech text-[10px] sm:text-[11px] font-bold tracking-wider uppercase border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#FFB800] text-[#050505] border-[#FFB800]'
                                : 'bg-[#0A0A0D] text-white/80 border-white/25 hover:border-[#FFB800]'
                            }`}
                          >
                            {tier}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      aria-label="Your Name"
                      placeholder="YOUR NAME"
                      value={vipForm.name}
                      onChange={(e) => setVipForm({ ...vipForm, name: e.target.value })}
                      className="bg-[#0A0A0D] border border-white/25 px-3.5 py-3 text-xs font-mono-tech text-white focus:border-[#FFB800] focus:outline-none"
                    />
                    <input
                      type="text"
                      aria-label="Phone or Instagram Handle"
                      placeholder="PHONE OR @INSTAGRAM"
                      value={vipForm.contact}
                      onChange={(e) => setVipForm({ ...vipForm, contact: e.target.value })}
                      className="bg-[#0A0A0D] border border-white/25 px-3.5 py-3 text-xs font-mono-tech text-white focus:border-[#FFB800] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <MagneticButton
                      type="button"
                      onClick={handleVipEmail}
                      data-cursor="BOOK VIP"
                      className="py-3.5 px-4 bg-[#FFB800] text-[#050505] hover:bg-white font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Mail className="w-4 h-4" /> EMAIL {OFFICIAL_EMAIL}
                    </MagneticButton>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(buildVipSummary(), 'VIP INQUIRY COPIED TO CLIPBOARD', '#FFB800')
                      }
                      className="py-3.5 px-4 border-2 border-white text-white hover:border-[#FFB800] hover:text-[#FFB800] active:scale-[0.97] font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <Copy className="w-4 h-4" /> COPY INQUIRY
                    </button>
                  </div>
                </div>
              </SpecularCard>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 6: DROP LIST & WEBSITE QR ACCESS — PURE WHITE (#FFFFFF) + ELECTRIC COBALT (#1D4ED8) + SUBTLE ACID LIME BADGE
        ================================================================== */}
        <section
          id="drop-list"
          aria-labelledby="droplist-heading"
          className="bg-white text-[#050505] bg-dot-light border-b-4 border-[#050505] py-20 sm:py-24 scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Instant Drop List Signup */}
            <div className="lg:col-span-7 bg-white border-4 border-[#050505] p-6 sm:p-10 shadow-[10px_10px_0px_#1D4ED8] flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="font-mono-tech text-xs font-bold tracking-[0.25em] text-[#1D4ED8] uppercase">
                    PRIORITY ACCESS
                  </span>
                  <span className="px-2.5 py-0.5 bg-[#CCFF00] text-[#050505] font-mono-tech text-[10px] font-bold tracking-widest uppercase border border-[#050505]">
                    FIRST ACCESS
                  </span>
                </div>
                <MaskedReveal>
                  <h2
                    id="droplist-heading"
                    className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-tight leading-[0.92]"
                  >
                    JOIN THE DROP LIST.
                  </h2>
                </MaskedReveal>
                <p className="mt-4 text-black/75 text-base leading-relaxed max-w-xl">
                  Get secret Chicago venue drops, early-bird Bollywood &amp; House tickets, and
                  priority entry links directly from {OFFICIAL_EMAIL}.
                </p>

                <form onSubmit={handleSubscribe} className="mt-7 flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    aria-label="Email address for Drop List"
                    placeholder="ENTER YOUR EMAIL *"
                    value={subEmail}
                    onChange={(e) => setSubEmail(e.target.value)}
                    className="flex-1 px-4 py-4 bg-white border-2 border-[#050505] font-mono-tech text-xs text-[#050505] placeholder:text-black/50 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                  <MagneticButton
                    type="submit"
                    data-cursor="JOIN"
                    className="px-6 py-4 bg-[#1D4ED8] text-white hover:bg-[#050505] font-mono-tech text-xs font-bold tracking-[0.18em] uppercase transition-colors cursor-pointer shrink-0"
                  >
                    JOIN LIST →
                  </MagneticButton>
                </form>

                {subConfirmed && (
                  <div className="mt-4 p-3.5 bg-[#050505] text-white font-mono-tech text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00] shrink-0" />
                    <span>Confirmed. Watch your inbox for dispatches from {OFFICIAL_EMAIL}.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Official Scannable Website QR Card */}
            <div
              data-cursor="SCAN QR"
              className="lg:col-span-5 bg-[#050505] text-white border-4 border-[#050505] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#00E5FF] uppercase">
                    OFFICIAL SITE PASS
                  </span>
                  <QrCode className="w-4 h-4 text-white/60" />
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight">
                  SCAN FOR INSTANT ACCESS
                </h3>
                <p className="mt-2 font-mono-tech text-[11px] text-white/65 leading-relaxed">
                  Share on flyers, club screens, or group chats to open {SITE_URL.replace('https://', '')}.
                </p>

                <div className="mt-5 flex justify-center">
                  <div className="bg-white p-3 border-2 border-[#1D4ED8]">
                    <ScannableQR value={SITE_URL} size={164} />
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => downloadQrPng(SITE_URL, 'offlist-website-qr.png')}
                  className="py-3 px-3 bg-white text-[#050505] hover:bg-[#1D4ED8] hover:text-white font-mono-tech text-[11px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> SAVE PNG
                </button>
                <button
                  type="button"
                  onClick={() => copyText(SITE_URL, 'WEBSITE LINK COPIED', '#1D4ED8')}
                  className="py-3 px-3 border border-white/35 hover:bg-white hover:text-[#050505] font-mono-tech text-[11px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" /> COPY LINK
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 7: SEO & FAQ ACCORDION (MATCHES JSON-LD FAQPage)
        ================================================================== */}
        <section
          aria-labelledby="faq-heading"
          className="bg-[#050505] border-b border-white/15 py-20 sm:py-24"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <p className="font-mono-tech text-xs tracking-[0.25em] text-white/55 uppercase mb-2">
              FREQUENTLY ASKED
            </p>
            <MaskedReveal>
              <h2
                id="faq-heading"
                className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight mb-8"
              >
                CHICAGO NIGHTLIFE &amp; DOOR FAQ
              </h2>
            </MaskedReveal>

            <div className="divide-y divide-white/15 border-y border-white/15">
              {INITIAL_FAQS.map((item, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                      aria-expanded={open}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="font-display font-bold text-base sm:text-lg uppercase group-hover:text-[#00E5FF] transition-colors">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform ${
                          open ? 'rotate-180 text-[#00E5FF]' : 'text-white/50'
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="pb-5 text-sm sm:text-base text-white/75 leading-relaxed pr-8">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          FOOTER (MADE WITH ♥ IN CHICAGO + 5-TAP STEALTH CMS TRIGGER)
      ==================================================================== */}
      <footer className="bg-[#050505] pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/15">
          <div className="flex items-center gap-3.5">
            <OfflistLogoMark className="w-10 h-10" />
            <div>
              <div className="font-display font-extrabold text-2xl uppercase tracking-tight">
                OFFLIST PRESENTS
              </div>
              <div className="font-mono-tech text-[11px] text-white/55 mt-0.5">
                RIVER NORTH · WEST LOOP · GOLD COAST · FULTON MARKET · CHICAGOLAND
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setQrModalOpen(true)}
              className="px-4 py-2.5 border border-white/25 hover:border-white font-mono-tech text-xs tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5" /> WEBSITE QR
            </button>
            <a
              href={`mailto:${OFFICIAL_EMAIL}`}
              className="px-4 py-2.5 border border-white/25 hover:border-[#FFB800] hover:text-[#FFB800] font-mono-tech text-xs tracking-wider flex items-center gap-2 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" /> {OFFICIAL_EMAIL}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-white text-[#050505] hover:bg-[#FF007A] hover:text-white font-mono-tech text-xs font-bold tracking-wider flex items-center gap-2 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" /> {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-tech text-[11px] text-white/50">
          <span onClick={handleFooterSecretTap} className="select-none cursor-default">
            © 2026 OFFLIST PRESENTS. ALL RIGHTS RESERVED.
          </span>
          <span className="tracking-[0.2em] uppercase text-white/80">
            MADE WITH <span className="text-[#FF2E54]">♥</span> IN CHICAGO
          </span>
          <span>21+ WITH VALID GOVERNMENT ID</span>
        </div>
      </footer>

      {/* ====================================================================
          STICKY MOBILE ACTION BAR
      ==================================================================== */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#050505]/95 backdrop-blur-lg border-t border-white/20 p-2 grid grid-cols-3 gap-2">
        <button
          onClick={() => openRsvp(featuredEvent?.title)}
          className="py-2.5 bg-[#FF2E54] text-white font-mono-tech text-[11px] font-bold tracking-widest uppercase cursor-pointer"
        >
          RSVP
        </button>
        <button
          onClick={() => scrollTo('drops')}
          className="py-2.5 border border-white/30 text-white font-mono-tech text-[11px] font-bold tracking-widest uppercase cursor-pointer"
        >
          DROPS
        </button>
        <button
          onClick={() => setDeckOpen((v) => !v)}
          className="py-2.5 border border-white/30 text-white font-mono-tech text-[11px] font-bold tracking-widest uppercase flex items-center justify-center gap-1 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" /> DECK
        </button>
      </div>

      {/* ====================================================================
          FLOATING DJ DMX LIGHTING & LIVE DECK CONSOLE (PIONEER-STYLE MINI)
      ==================================================================== */}
      <div className="fixed bottom-16 sm:bottom-5 right-3 sm:right-5 z-40 flex flex-col items-end">
        {deckOpen && (
          <div className="mb-2.5 w-[310px] sm:w-[340px] bg-[#07070A]/95 backdrop-blur-xl border-2 border-white/30 shadow-2xl p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
              <div className="flex items-center gap-2">
                <Disc3
                  className="w-4 h-4 animate-cdj-spin"
                  style={{ color: activeDeck.color }}
                />
                <span className="font-mono-tech text-[11px] font-bold tracking-widest uppercase">
                  DJ LIGHTING &amp; DECK
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDeckOpen(false)}
                className="p-1 text-white/60 hover:text-white cursor-pointer"
                aria-label="Collapse DJ Console"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <div className="font-mono-tech text-[9px] tracking-[0.2em] text-white/55 uppercase mb-1.5">
                DMX LIGHTING SCENE
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {LIGHTING_SCENES.map((sc) => {
                  const active = lightingScene === sc;
                  return (
                    <button
                      key={sc}
                      type="button"
                      onClick={() => setLightingScene(sc)}
                      className={`py-1.5 px-2 font-mono-tech text-[10px] font-bold tracking-wider uppercase border transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-[#050505] border-white'
                          : 'bg-black/60 text-white/75 border-white/20 hover:border-white/60'
                      }`}
                    >
                      {sc}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-[9px] tracking-[0.2em] text-white/55 uppercase mb-1.5">
                GENRE &amp; TEMPO DECK
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {DJ_DECK_PRESETS.map((preset) => {
                  const active = activeDeck.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => selectDeckPreset(preset)}
                      className={`py-2 px-2 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-white/10 border-white text-white'
                          : 'bg-black/60 border-white/15 text-white/65 hover:border-white/40'
                      }`}
                    >
                      <div className="font-mono-tech text-[10px] font-bold truncate">
                        {preset.shortName}
                      </div>
                      <div
                        className="font-mono-tech text-[9px] font-bold mt-0.5"
                        style={{ color: preset.color }}
                      >
                        {preset.bpm} BPM
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-end gap-0.5 h-6 bg-black/70 border border-white/15 px-1.5 py-1">
              {eqBars.slice(0, 16).map((val, idx) => (
                <div
                  key={idx}
                  className="flex-1 transition-all duration-100"
                  style={{
                    height: `${Math.max(15, val)}%`,
                    backgroundColor: lightingScene === 'PURE B&W' ? '#FFFFFF' : activeDeck.color
                  }}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <MagneticButton
                type="button"
                onClick={triggerClubDrop}
                className="py-2.5 px-2 font-mono-tech text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                style={{
                  backgroundColor: dropActive ? '#FFFFFF' : activeDeck.color,
                  color: dropActive || activeDeck.color === '#00E5FF' ? '#050505' : '#FFFFFF'
                }}
              >
                <Zap className="w-3.5 h-3.5" />
                {dropActive ? 'DROPPING!' : 'TRIGGER DROP'}
              </MagneticButton>

              <button
                type="button"
                onClick={toggleClubSound}
                className={`py-2.5 px-2 border font-mono-tech text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  soundOn
                    ? 'bg-white text-[#050505] border-white'
                    : 'bg-black/60 text-white border-white/30 hover:border-white'
                }`}
              >
                {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                {soundOn ? 'SOUND: ON' : 'PLAY GROOVE'}
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          data-cursor="DJ DECK"
          onClick={() => setDeckOpen((v) => !v)}
          className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 bg-[#07070A]/90 backdrop-blur-xl border border-white/30 hover:border-white shadow-2xl font-mono-tech text-[11px] font-bold tracking-wider uppercase cursor-pointer"
          aria-expanded={deckOpen}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: lightingScene === 'PURE B&W' ? '#FFFFFF' : activeDeck.color }}
          />
          <span>DJ DECK · {activeDeck.bpm} BPM</span>
          <SlidersHorizontal className="w-3.5 h-3.5 text-white/70" />
        </button>
      </div>

      {/* ====================================================================
          WEBSITE QR PASS MODAL
      ==================================================================== */}
      {qrModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="modal-shutter w-full max-w-sm bg-[#050505] border-2 border-white p-6 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setQrModalOpen(false)}
              className="absolute top-3 right-3 p-2 border border-white/25 hover:bg-white hover:text-[#050505] cursor-pointer"
              aria-label="Close Website QR Modal"
            >
              <X className="w-4 h-4" />
            </button>
            <OfflistLogoMark className="w-9 h-9 mx-auto mb-3" />
            <h3 className="font-display font-extrabold text-2xl uppercase">OFFLIST PRESENTS</h3>
            <p className="font-mono-tech text-[11px] text-white/60 mt-1 mb-5">
              SCAN TO OPEN OFFLISTPRESENTS.COM
            </p>
            <div className="bg-white p-4 inline-block border-2 border-[#00E5FF]">
              <ScannableQR value={SITE_URL} size={210} />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                onClick={() => downloadQrPng(SITE_URL, 'offlist-website-qr.png')}
                className="py-3 bg-white text-[#050505] hover:bg-[#00E5FF] font-mono-tech text-xs font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> PNG
              </button>
              <button
                onClick={() => copyText(SITE_URL, 'SITE URL COPIED', '#00E5FF')}
                className="py-3 border border-white/30 hover:border-white font-mono-tech text-xs font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" /> COPY LINK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          EVENT DETAILS MODAL
      ==================================================================== */}
      {detailEvent && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setDetailEvent(null)}
        >
          <div
            className="modal-shutter w-full max-w-xl bg-[#0B0B0D] border-2 border-white overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] border-b border-white/20 bg-[#050507]">
              <ClubImage
                src={detailEvent.bannerUrl}
                alt={detailEvent.title}
                fallbackIndex={0}
                accent="#00E5FF"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setDetailEvent(null)}
                className="absolute top-3 right-3 p-2 bg-black/80 border border-white text-white hover:bg-white hover:text-[#050505] cursor-pointer"
                aria-label="Close Event Details"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#00E5FF] text-[#050505] font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                {detailEvent.genreLabel || detailEvent.genre}
              </span>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <div className="font-mono-tech text-[11px] text-[#00E5FF] uppercase">
                  {detailEvent.date} · {detailEvent.time} · 21+
                </div>
                <h3 className="font-display font-extrabold text-3xl uppercase mt-1">
                  {detailEvent.title}
                </h3>
              </div>

              <div className="space-y-2 font-mono-tech text-xs text-white/85">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#00E5FF] shrink-0" />
                  <span>
                    {detailEvent.venue} — {detailEvent.address}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-[#FF007A] shrink-0" />
                  <span>LINEUP: {detailEvent.lineup}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FFB800] shrink-0" />
                  <span>DRESS CODE: {detailEvent.dressCode}</span>
                </div>
              </div>

              <p className="text-sm text-white/75 leading-relaxed">{detailEvent.description}</p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  onClick={() => openRsvp(detailEvent.title)}
                  className="py-3.5 px-3 bg-[#00E5FF] text-[#050505] hover:bg-white font-mono-tech text-xs font-bold tracking-widest uppercase cursor-pointer"
                >
                  PRIORITY RSVP
                </button>
                <button
                  onClick={() => handleShareEvent(detailEvent)}
                  className="py-3.5 px-3 border border-white/35 hover:border-[#00E5FF] font-mono-tech text-xs font-bold tracking-widest uppercase cursor-pointer"
                >
                  COPY INVITE
                </button>
                {detailEvent.ticketUrl && (
                  <a
                    href={detailEvent.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-3 border border-white text-white hover:bg-white hover:text-[#050505] font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-1 transition-colors"
                  >
                    TICKETS <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          PRIORITY RSVP MODAL + 3D HOLOGRAPHIC SCANNABLE QR PASS
      ==================================================================== */}
      {rsvpModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setRsvpModalOpen(false)}
        >
          <div
            className="modal-shutter w-full max-w-lg bg-[#0B0B0D] border-2 border-white p-6 sm:p-8 relative my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setRsvpModalOpen(false)}
              className="absolute top-4 right-4 p-2 border border-white/25 hover:bg-white hover:text-[#050505] cursor-pointer"
              aria-label="Close RSVP Modal"
            >
              <X className="w-4 h-4" />
            </button>

            {!generatedPass ? (
              <form onSubmit={handleRsvpSubmit} className="space-y-4">
                <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#FF2E54] uppercase">
                  PRIORITY REGISTRATION
                </p>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase">
                  LOCK YOUR OFFLIST PASS
                </h3>

                <div>
                  <label htmlFor="rsvp-event" className="block font-mono-tech text-[10px] tracking-widest text-white/60 uppercase mb-1">
                    SELECT EVENT
                  </label>
                  <select
                    id="rsvp-event"
                    value={rsvpForm.eventTitle}
                    onChange={(e) => setRsvpForm({ ...rsvpForm, eventTitle: e.target.value })}
                    className="w-full bg-[#050505] border border-white/30 px-3.5 py-3 font-mono-tech text-xs text-white focus:border-[#FF2E54] focus:outline-none"
                  >
                    {events.map((ev) => (
                      <option key={ev.id} value={ev.title}>
                        {ev.title} ({ev.date})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="rsvp-name" className="block font-mono-tech text-[10px] tracking-widest text-white/60 uppercase mb-1">
                      FULL NAME *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      required
                      placeholder="Aanya Sharma"
                      value={rsvpForm.name}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, name: e.target.value })}
                      className="w-full bg-[#050505] border border-white/30 px-3.5 py-3 text-sm text-white focus:border-[#FF2E54] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rsvp-email" className="block font-mono-tech text-[10px] tracking-widest text-white/60 uppercase mb-1">
                      EMAIL *
                    </label>
                    <input
                      id="rsvp-email"
                      type="email"
                      required
                      placeholder="you@domain.com"
                      value={rsvpForm.email}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, email: e.target.value })}
                      className="w-full bg-[#050505] border border-white/30 px-3.5 py-3 text-sm text-white focus:border-[#FF2E54] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="rsvp-phone" className="block font-mono-tech text-[10px] tracking-widest text-white/60 uppercase mb-1">
                      PHONE (OPTIONAL)
                    </label>
                    <input
                      id="rsvp-phone"
                      type="tel"
                      placeholder="312-555-0199"
                      value={rsvpForm.phone}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, phone: e.target.value })}
                      className="w-full bg-[#050505] border border-white/30 px-3.5 py-3 text-sm text-white focus:border-[#FF2E54] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rsvp-vibe" className="block font-mono-tech text-[10px] tracking-widest text-white/60 uppercase mb-1">
                      MUSIC VIBE
                    </label>
                    <select
                      id="rsvp-vibe"
                      value={rsvpForm.vibe}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, vibe: e.target.value })}
                      className="w-full bg-[#050505] border border-white/30 px-3.5 py-3 font-mono-tech text-xs text-white focus:border-[#FF2E54] focus:outline-none"
                    >
                      {['Bollywood', 'House & Afro', 'Hip-Hop', 'All-Access'].map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block font-mono-tech text-[10px] tracking-widest text-white/60 uppercase mb-1.5">
                    ADDITIONAL GUESTS
                  </span>
                  <div className="grid grid-cols-5 gap-2">
                    {['+0', '+1', '+2', '+3', '+4'].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setRsvpForm({ ...rsvpForm, partySize: sz })}
                        className={`py-2.5 font-mono-tech text-xs font-bold border transition-colors cursor-pointer ${
                          rsvpForm.partySize === sz
                            ? 'bg-[#FF2E54] text-white border-[#FF2E54]'
                            : 'bg-[#050505] text-white border-white/25 hover:border-white'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={rsvpSubmitting}
                  className="w-full py-4 bg-[#FF2E54] text-white hover:bg-white hover:text-[#050505] font-mono-tech text-xs font-bold tracking-[0.2em] uppercase transition-colors cursor-pointer"
                >
                  {rsvpSubmitting ? 'GENERATING SCANNABLE PASS...' : 'CONFIRM PRIORITY RSVP'}
                </button>
              </form>
            ) : (
              <div className="space-y-5">
                <div className="text-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FF2E54] text-white font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5" /> SCANNABLE PASS ACTIVE
                  </span>
                </div>

                <div
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
                    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
                    setPassTilt({ x, y });
                  }}
                  onMouseLeave={() => setPassTilt({ x: 0, y: 0 })}
                  style={{
                    transform: `perspective(900px) rotateX(${passTilt.y}deg) rotateY(${passTilt.x}deg)`
                  }}
                  className="p-[2px] holo-border transition-transform duration-150"
                >
                  <div className="bg-[#050505] bg-dot-dark p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3 border-b border-white/20 pb-4">
                      <div className="flex items-center gap-2.5">
                        <OfflistLogoMark className="w-7 h-7" />
                        <div>
                          <div className="font-display font-extrabold text-lg uppercase leading-none">
                            OFFLIST PASS
                          </div>
                          <div className="font-mono-tech text-[10px] text-white/60 uppercase mt-1">
                            {generatedPass.eventTitle}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono-tech text-xs font-bold px-2 py-1 bg-white text-[#050505] shrink-0">
                        {generatedPass.id}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4">
                      <div className="space-y-2 font-mono-tech text-xs">
                        <div>
                          <span className="text-white/45 block text-[9px]">GUEST</span>
                          <span className="font-bold text-base uppercase">{generatedPass.name}</span>
                        </div>
                        <div>
                          <span className="text-white/45 block text-[9px]">DATE &amp; VENUE</span>
                          <span>
                            {generatedPass.eventDate} · {generatedPass.venue}
                          </span>
                        </div>
                        <div>
                          <span className="text-white/45 block text-[9px]">PARTY / VIBE</span>
                          <span className="text-[#00E5FF]">
                            {generatedPass.partySize} · {generatedPass.vibe.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="bg-white p-1.5 shrink-0">
                        <ScannableQR
                          value={`${SITE_URL}/?pass=${generatedPass.id}`}
                          size={96}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      downloadQrPng(
                        `${SITE_URL}/?pass=${generatedPass.id}`,
                        `offlist-pass-${generatedPass.id}.png`
                      )
                    }
                    className="flex-1 py-2.5 bg-white text-[#050505] hover:bg-[#00E5FF] font-mono-tech text-[11px] font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> SAVE QR PNG
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowEmailPreview((v) => !v)}
                    className="flex-1 py-2.5 border border-white/30 hover:border-white font-mono-tech text-[11px] font-bold uppercase cursor-pointer"
                  >
                    {showEmailPreview ? 'HIDE EMAIL PREVIEW' : 'VIEW AUTO-EMAIL'}
                  </button>
                </div>

                {showEmailPreview && (
                  <div className="bg-[#050505] border border-white/25 p-4 font-mono-tech text-[11px] space-y-2 text-white/80">
                    <div>
                      <strong className="text-white">FROM:</strong> {OFFICIAL_EMAIL}
                    </div>
                    <div>
                      <strong className="text-white">SUBJECT:</strong>{' '}
                      {emailTemplate.subject.replace('{{PASS_CODE}}', generatedPass.id)}
                    </div>
                    <p className="text-white/70 pt-2 border-t border-white/15 leading-relaxed">
                      {emailTemplate.body}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ====================================================================
          FULL-COLOR ARCHIVE LIGHTBOX WITH KEYBOARD NAVIGATION
      ==================================================================== */}
      {lightboxIdx !== null && archive[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="modal-shutter max-w-4xl w-full bg-[#050505] border-2 border-white overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxIdx(null)}
              className="absolute top-3 right-3 z-10 p-2 bg-black/80 border border-white text-white hover:bg-white hover:text-[#050505] cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={() => setLightboxIdx((lightboxIdx - 1 + archive.length) % archive.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2.5 bg-black/80 border border-white/40 hover:border-[#FF007A] text-white cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setLightboxIdx((lightboxIdx + 1) % archive.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2.5 bg-black/80 border border-white/40 hover:border-[#FF007A] text-white cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <ClubImage
              src={archive[lightboxIdx].url}
              alt={archive[lightboxIdx].caption}
              fallbackIndex={lightboxIdx + 1}
              accent="#FF007A"
              className="w-full max-h-[74vh] object-contain bg-black"
            />
            <div className="p-4 border-t border-white/20 flex items-center justify-between gap-4">
              <div>
                <div className="font-display font-bold text-lg uppercase">
                  {archive[lightboxIdx].caption}
                </div>
                <div className="font-mono-tech text-xs text-white/60">
                  {archive[lightboxIdx].date} · {lightboxIdx + 1} / {archive.length}
                </div>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#FF007A] text-white font-mono-tech text-xs font-bold uppercase flex items-center gap-1.5 shrink-0"
              >
                <Instagram className="w-3.5 h-3.5" /> {INSTAGRAM_HANDLE}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          STEALTH 5-TAB INTERNAL CMS & BRAND ASSET STUDIO (HIDDEN FROM PUBLIC)
      ==================================================================== */}
      {cmsOpen && (
        <div className="fixed inset-0 z-50 bg-[#050505]/98 backdrop-blur-xl overflow-y-auto">
          <div className="sticky top-0 z-20 bg-[#050505] border-b border-white/20 px-4 sm:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-[#00E5FF]" />
              <span className="font-display font-extrabold text-lg uppercase">
                OFFLIST INTERNAL STUDIO
              </span>
            </div>
            <button
              onClick={() => {
                setCmsOpen(false);
                setPinInput('');
                setPinError(false);
              }}
              className="px-3.5 py-1.5 border border-white/30 hover:bg-white hover:text-[#050505] font-mono-tech text-xs uppercase flex items-center gap-1.5 cursor-pointer"
            >
              CLOSE <X className="w-4 h-4" />
            </button>
          </div>

          {!cmsUnlocked ? (
            <div className="max-w-sm mx-auto px-4 py-28">
              <div className="border-2 border-white bg-[#050505] p-8 text-center space-y-6">
                <Lock className="w-8 h-8 mx-auto text-white" />
                <div className="font-mono-tech text-xs tracking-[0.25em] uppercase text-white/70">
                  AUTHORIZATION REQUIRED
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (pinInput === adminPin) {
                      setCmsUnlocked(true);
                      setPinError(false);
                      setPinInput('');
                    } else {
                      setPinError(true);
                      setPinInput('');
                    }
                  }}
                  className="space-y-3"
                >
                  <input
                    type="password"
                    autoFocus
                    aria-label="Admin PIN"
                    placeholder="ENTER PIN"
                    value={pinInput}
                    onChange={(e) => {
                      setPinInput(e.target.value);
                      setPinError(false);
                    }}
                    className={`w-full bg-[#050505] border px-4 py-3 text-center font-mono-tech text-sm tracking-[0.35em] focus:outline-none ${
                      pinError ? 'border-[#FF2E54] text-[#FF2E54]' : 'border-white/40 focus:border-[#00E5FF]'
                    }`}
                  />
                  <button
                    type="submit"
                    className="w-full py-3 bg-white text-[#050505] hover:bg-[#00E5FF] font-mono-tech text-xs font-bold tracking-widest uppercase cursor-pointer"
                  >
                    UNLOCK
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
              <div className="flex flex-wrap gap-2 pb-6 mb-8 border-b border-white/15">
                {[
                  { id: 'drops', label: 'DROPS', icon: Calendar },
                  { id: 'archive', label: 'ARCHIVE', icon: ImageIcon },
                  { id: 'crm', label: 'GUESTLIST & CRM', icon: Database },
                  { id: 'email', label: 'AUTO-EMAIL', icon: Mail },
                  { id: 'seo', label: 'BRAND, LOGO, OG & SEO KIT', icon: Layers }
                ].map((t) => {
                  const Icon = t.icon;
                  const active = cmsTab === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setCmsTab(t.id)}
                      className={`px-4 py-2.5 font-mono-tech text-[11px] font-bold tracking-widest uppercase border flex items-center gap-2 cursor-pointer ${
                        active
                          ? 'bg-[#00E5FF] text-[#050505] border-[#00E5FF]'
                          : 'bg-[#050505] text-white/75 border-white/20 hover:border-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" /> {t.label}
                    </button>
                  );
                })}
              </div>

              {cmsTab === 'drops' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <form
                    onSubmit={handleSaveEvent}
                    className="lg:col-span-5 bg-[#0B0B0D] border border-white/20 p-6 space-y-3"
                  >
                    <div className="font-display font-bold text-xl uppercase flex items-center justify-between">
                      <span>{editingEventId ? 'EDIT DROP' : 'CREATE DROP'}</span>
                      {editingEventId && (
                        <button
                          type="button"
                          onClick={() => setEditingEventId(null)}
                          className="font-mono-tech text-[10px] text-[#FF2E54] cursor-pointer"
                        >
                          CANCEL
                        </button>
                      )}
                    </div>

                    <input
                      type="text"
                      placeholder="EVENT TITLE *"
                      value={eventDraft.title}
                      onChange={(e) => setEventDraft({ ...eventDraft, title: e.target.value })}
                      className="w-full bg-[#050505] border border-white/25 px-3 py-2.5 text-sm"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={eventDraft.genre}
                        onChange={(e) => setEventDraft({ ...eventDraft, genre: e.target.value })}
                        className="bg-[#050505] border border-white/25 px-3 py-2.5 text-xs font-mono-tech"
                      >
                        <option value="BOLLYWOOD">BOLLYWOOD</option>
                        <option value="HOUSE & AFRO">HOUSE &amp; AFRO</option>
                        <option value="HIP-HOP">HIP-HOP</option>
                        <option value="ALL-ACCESS">ALL-ACCESS</option>
                      </select>
                      <input
                        type="text"
                        placeholder="DISTRICT"
                        value={eventDraft.district}
                        onChange={(e) => setEventDraft({ ...eventDraft, district: e.target.value })}
                        className="bg-[#050505] border border-white/25 px-3 py-2.5 text-xs font-mono-tech"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="DATE"
                        value={eventDraft.date}
                        onChange={(e) => setEventDraft({ ...eventDraft, date: e.target.value })}
                        className="bg-[#050505] border border-white/25 px-3 py-2.5 text-xs font-mono-tech"
                      />
                      <input
                        type="text"
                        placeholder="VENUE"
                        value={eventDraft.venue}
                        onChange={(e) => setEventDraft({ ...eventDraft, venue: e.target.value })}
                        className="bg-[#050505] border border-white/25 px-3 py-2.5 text-xs font-mono-tech"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="STATUS (ALMOST FULL / OPEN)"
                        value={eventDraft.status}
                        onChange={(e) => setEventDraft({ ...eventDraft, status: e.target.value })}
                        className="bg-[#050505] border border-white/25 px-3 py-2.5 text-xs font-mono-tech"
                      />
                      <input
                        type="url"
                        placeholder="TICKET URL"
                        value={eventDraft.ticketUrl}
                        onChange={(e) => setEventDraft({ ...eventDraft, ticketUrl: e.target.value })}
                        className="bg-[#050505] border border-white/25 px-3 py-2.5 text-xs font-mono-tech"
                      />
                    </div>
                    <textarea
                      rows={2}
                      placeholder="DESCRIPTION"
                      value={eventDraft.description}
                      onChange={(e) => setEventDraft({ ...eventDraft, description: e.target.value })}
                      className="w-full bg-[#050505] border border-white/25 px-3 py-2 text-xs"
                    />
                    <div className="border border-dashed border-white/30 p-3 bg-[#050505] space-y-2">
                      <div className="font-mono-tech text-[10px] text-[#00E5FF] uppercase">
                        UPLOAD BANNER IMAGE
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleBannerUpload(e.target.files?.[0])}
                        className="w-full font-mono-tech text-[11px] text-white/75"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-[#00E5FF] text-[#050505] font-mono-tech text-xs font-bold tracking-widest uppercase cursor-pointer"
                    >
                      {editingEventId ? 'SAVE CHANGES' : '+ PUBLISH DROP'}
                    </button>
                  </form>

                  <div className="lg:col-span-7 space-y-3">
                    {events.map((ev) => (
                      <div
                        key={ev.id}
                        className="bg-[#0B0B0D] border border-white/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4">
                          <ClubImage
                            src={ev.bannerUrl}
                            alt={ev.title}
                            fallbackIndex={0}
                            accent="#00E5FF"
                            className="w-16 h-16 object-cover border border-white/20 shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-display font-bold text-base uppercase">
                                {ev.title}
                              </span>
                              {ev.featured && (
                                <span className="px-2 py-0.5 bg-[#FF2E54] text-white font-mono-tech text-[9px] font-bold">
                                  HERO
                                </span>
                              )}
                            </div>
                            <div className="font-mono-tech text-[11px] text-white/60">
                              {ev.genre} · {ev.date} · {ev.venue}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              setEvents((prev) =>
                                prev.map((item) => ({ ...item, featured: item.id === ev.id }))
                              )
                            }
                            className="p-2 border border-white/20 hover:border-[#FFB800] hover:text-[#FFB800] cursor-pointer"
                            title="Set Featured Hero"
                          >
                            <Star className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setEditingEventId(ev.id);
                              setEventDraft({ ...ev });
                            }}
                            className="p-2 border border-white/20 hover:border-[#00E5FF] hover:text-[#00E5FF] cursor-pointer"
                            title="Edit"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setEvents((prev) => prev.filter((i) => i.id !== ev.id))}
                            className="p-2 border border-white/20 hover:border-[#FF2E54] hover:text-[#FF2E54] cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {cmsTab === 'archive' && (
                <div className="space-y-6">
                  <div className="bg-[#0B0B0D] border-2 border-dashed border-white/30 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 w-full">
                      <input
                        type="text"
                        placeholder="PHOTO CAPTION"
                        value={newArchiveCaption}
                        onChange={(e) => setNewArchiveCaption(e.target.value)}
                        className="bg-[#050505] border border-white/25 px-3 py-2.5 font-mono-tech text-xs"
                      />
                      <select
                        value={newArchiveCategory}
                        onChange={(e) => setNewArchiveCategory(e.target.value)}
                        className="bg-[#050505] border border-white/25 px-3 py-2.5 font-mono-tech text-xs"
                      >
                        <option value="BOLLYWOOD">BOLLYWOOD</option>
                        <option value="HOUSE">HOUSE</option>
                        <option value="HIP-HOP">HIP-HOP</option>
                        <option value="CROWD">CROWD</option>
                      </select>
                    </div>
                    <label className="px-5 py-3 bg-[#FF007A] text-white font-mono-tech text-xs font-bold tracking-widest uppercase cursor-pointer flex items-center gap-2 shrink-0">
                      <Upload className="w-4 h-4" /> UPLOAD PHOTOS
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => handleArchiveUpload(e.target.files)}
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {archive.map((photo, idx) => (
                      <div key={photo.id} className="border border-white/20 bg-[#050505]">
                        <ClubImage
                          src={photo.url}
                          alt={photo.caption}
                          fallbackIndex={idx + 1}
                          accent="#FF007A"
                          className="w-full h-44 object-cover grayscale hover:grayscale-0 transition-all"
                        />
                        <div className="p-2.5 flex items-center justify-between gap-2">
                          <div className="truncate">
                            <div className="font-mono-tech text-[10px] truncate">{photo.caption}</div>
                            <div className="font-mono-tech text-[9px] text-white/50">{photo.category}</div>
                          </div>
                          <button
                            onClick={() => setArchive((prev) => prev.filter((p) => p.id !== photo.id))}
                            className="text-white/50 hover:text-[#FF2E54] cursor-pointer"
                            aria-label="Delete photo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {cmsTab === 'crm' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-[#0B0B0D] border border-white/20 p-4">
                      <div className="font-mono-tech text-[10px] text-white/50">TOTAL RSVPS</div>
                      <div className="font-display font-extrabold text-3xl text-[#00E5FF]">
                        {rsvps.length}
                      </div>
                    </div>
                    <div className="bg-[#0B0B0D] border border-white/20 p-4">
                      <div className="font-mono-tech text-[10px] text-white/50">CHECKED IN</div>
                      <div className="font-display font-extrabold text-3xl text-[#FF2E54]">
                        {rsvps.filter((r) => r.checkedIn).length}
                      </div>
                    </div>
                    <div className="bg-[#0B0B0D] border border-white/20 p-4">
                      <div className="font-mono-tech text-[10px] text-white/50">DROP LIST SUBS</div>
                      <div className="font-display font-extrabold text-3xl text-[#FFB800]">
                        {subscribers.length}
                      </div>
                    </div>
                    <div className="bg-[#0B0B0D] border border-white/20 p-4 flex items-center justify-center">
                      <button
                        onClick={handleExportCsv}
                        className="w-full py-3 bg-[#00E5FF] text-[#050505] font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Download className="w-4 h-4" /> EXPORT CSV
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 absolute left-3 top-3 text-white/40" />
                      <input
                        type="text"
                        placeholder="SEARCH NAME, EMAIL, PASS ID..."
                        value={crmSearch}
                        onChange={(e) => setCrmSearch(e.target.value)}
                        className="w-full bg-[#050505] border border-white/25 pl-9 pr-4 py-2.5 font-mono-tech text-xs"
                      />
                    </div>
                    <select
                      value={crmEventFilter}
                      onChange={(e) => setCrmEventFilter(e.target.value)}
                      className="bg-[#050505] border border-white/25 px-3 py-2.5 font-mono-tech text-xs"
                    >
                      <option value="ALL">ALL EVENTS</option>
                      {events.map((ev) => (
                        <option key={ev.id} value={ev.title}>
                          {ev.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="overflow-x-auto border border-white/20">
                    <table className="w-full text-left font-mono-tech text-xs">
                      <thead className="bg-white text-[#050505] uppercase text-[10px]">
                        <tr>
                          <th className="p-3">DOOR</th>
                          <th className="p-3">PASS ID</th>
                          <th className="p-3">GUEST</th>
                          <th className="p-3">VIBE</th>
                          <th className="p-3">EVENT</th>
                          <th className="p-3">SIZE</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 bg-[#0B0B0D]">
                        {filteredRsvps.map((r) => (
                          <tr key={r.id}>
                            <td className="p-3">
                              <button
                                onClick={() =>
                                  setRsvps((prev) =>
                                    prev.map((item) =>
                                      item.id === r.id
                                        ? { ...item, checkedIn: !item.checkedIn }
                                        : item
                                    )
                                  )
                                }
                                className={`flex items-center gap-1.5 px-2.5 py-1 border text-[10px] font-bold uppercase cursor-pointer ${
                                  r.checkedIn
                                    ? 'bg-[#00E5FF] text-[#050505] border-[#00E5FF]'
                                    : 'border-white/25 text-white/65 hover:border-white'
                                }`}
                              >
                                {r.checkedIn ? (
                                  <CheckSquare className="w-3.5 h-3.5" />
                                ) : (
                                  <Square className="w-3.5 h-3.5" />
                                )}
                                {r.checkedIn ? 'IN' : 'CHECK IN'}
                              </button>
                            </td>
                            <td className="p-3 font-bold text-[#00E5FF]">{r.id}</td>
                            <td className="p-3">
                              <div>{r.name}</div>
                              <div className="text-[10px] text-white/55">{r.email}</div>
                            </td>
                            <td className="p-3 text-[#FF007A]">{r.vibe}</td>
                            <td className="p-3 max-w-[180px] truncate">{r.eventTitle}</td>
                            <td className="p-3">{r.partySize}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {cmsTab === 'email' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-[#0B0B0D] border border-white/20 p-6 space-y-4">
                    <div className="font-display font-bold text-xl uppercase">
                      AUTOMATED RSVP EMAIL (LOCKED TO {OFFICIAL_EMAIL})
                    </div>
                    <input
                      type="text"
                      value={emailTemplate.subject}
                      onChange={(e) => setEmailTemplate({ ...emailTemplate, subject: e.target.value })}
                      className="w-full bg-[#050505] border border-white/25 px-3 py-2.5 font-mono-tech text-xs"
                    />
                    <input
                      type="text"
                      value={emailTemplate.headline}
                      onChange={(e) => setEmailTemplate({ ...emailTemplate, headline: e.target.value })}
                      className="w-full bg-[#050505] border border-white/25 px-3 py-2.5 text-xs"
                    />
                    <textarea
                      rows={3}
                      value={emailTemplate.body}
                      onChange={(e) => setEmailTemplate({ ...emailTemplate, body: e.target.value })}
                      className="w-full bg-[#050505] border border-white/25 px-3 py-2.5 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={emailTemplate.doorNote}
                      onChange={(e) => setEmailTemplate({ ...emailTemplate, doorNote: e.target.value })}
                      className="w-full bg-[#050505] border border-white/25 px-3 py-2.5 text-xs"
                    />
                  </div>

                  <div className="bg-[#0B0B0D] border-2 border-white/25 p-6 space-y-4">
                    <div className="border-b border-white/15 pb-3 font-mono-tech text-[11px] text-white/65">
                      <div>
                        <strong className="text-white">FROM:</strong> OFFLIST PRESENTS &lt;{OFFICIAL_EMAIL}&gt;
                      </div>
                      <div>
                        <strong className="text-white">SUBJECT:</strong>{' '}
                        {emailTemplate.subject.replace('{{PASS_CODE}}', 'OFL-26-8841')}
                      </div>
                    </div>
                    <div className="bg-[#050505] border border-white/20 p-6 space-y-4">
                      <div className="flex items-center justify-between border-b border-white/15 pb-4">
                        <span className="font-display font-extrabold text-xl uppercase">
                          OFFLIST PRESENTS
                        </span>
                        <span className="px-2 py-0.5 bg-[#FF2E54] text-white font-mono-tech text-[10px] font-bold">
                          OFL-26-8841
                        </span>
                      </div>
                      <h4 className="font-display font-extrabold text-2xl uppercase">
                        {emailTemplate.headline}
                      </h4>
                      <p className="text-sm text-white/75 leading-relaxed">{emailTemplate.body}</p>
                      <div className="p-4 border border-white/20 bg-[#0B0B0D] font-mono-tech text-xs text-white/80">
                        {emailTemplate.doorNote}
                      </div>
                      <div className="font-mono-tech text-[10px] text-white/50">
                        {emailTemplate.footerNote}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {cmsTab === 'seo' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-8 bg-[#0B0B0D] border border-white/20 p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-xs text-[#00E5FF] uppercase">
                          LIVE OG BANNER PREVIEW (1200 × 630)
                        </span>
                        <button
                          onClick={() =>
                            downloadCanvasPng(ogCanvasRef.current, 'og-banner-1200x630.png')
                          }
                          className="px-4 py-2 bg-[#00E5FF] text-[#050505] font-mono-tech text-[11px] font-bold uppercase flex items-center gap-1.5 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" /> DOWNLOAD OG PNG
                        </button>
                      </div>
                      <canvas
                        ref={ogCanvasRef}
                        width="1200"
                        height="630"
                        className="w-full h-auto border border-white/20"
                      />
                    </div>

                    <div className="lg:col-span-4 bg-[#0B0B0D] border border-white/20 p-6 space-y-4 flex flex-col justify-between">
                      <div>
                        <div className="font-mono-tech text-xs text-[#FFB800] uppercase mb-3">
                          ICON, LOGO &amp; QR EXPORTS
                        </div>
                        <canvas
                          ref={iconCanvasRef}
                          width="512"
                          height="512"
                          className="w-28 h-28 border border-white/20 mb-4"
                        />
                        <div className="grid grid-cols-1 gap-2">
                          <button
                            onClick={() =>
                              downloadBlob(getLogoSvgString(true), 'favicon.svg', 'image/svg+xml')
                            }
                            className="py-2 px-3 border border-white/25 hover:border-[#00E5FF] font-mono-tech text-[11px] text-left flex justify-between cursor-pointer"
                          >
                            <span>favicon.svg</span> <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              downloadCanvasPng(iconCanvasRef.current, 'favicon-512x512.png')
                            }
                            className="py-2 px-3 border border-white/25 hover:border-[#00E5FF] font-mono-tech text-[11px] text-left flex justify-between cursor-pointer"
                          >
                            <span>favicon-512x512.png</span> <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              downloadCanvasPng(iconCanvasRef.current, 'apple-touch-icon.png', 180)
                            }
                            className="py-2 px-3 border border-white/25 hover:border-[#00E5FF] font-mono-tech text-[11px] text-left flex justify-between cursor-pointer"
                          >
                            <span>apple-touch-icon.png (180px)</span> <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              downloadBlob(getLogoSvgString(true), 'offlist-logo-dark.svg', 'image/svg+xml')
                            }
                            className="py-2 px-3 border border-white/25 hover:border-[#00E5FF] font-mono-tech text-[11px] text-left flex justify-between cursor-pointer"
                          >
                            <span>offlist-logo-dark.svg</span> <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              downloadBlob(getLogoSvgString(false), 'offlist-logo-light.svg', 'image/svg+xml')
                            }
                            className="py-2 px-3 border border-white/25 hover:border-[#00E5FF] font-mono-tech text-[11px] text-left flex justify-between cursor-pointer"
                          >
                            <span>offlist-logo-light.svg</span> <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => downloadQrPng(SITE_URL, 'offlist-website-qr.png')}
                            className="py-2 px-3 bg-white text-[#050505] hover:bg-[#00E5FF] font-mono-tech text-[11px] font-bold text-left flex justify-between cursor-pointer"
                          >
                            <span>offlist-website-qr.png (1000px)</span> <Download className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-[#0B0B0D] border border-white/20 p-6 space-y-4">
                      <div className="font-display font-bold text-lg uppercase">
                        SEO METADATA &amp; DEPLOY FILES
                      </div>
                      <input
                        type="text"
                        value={seoConfig.title}
                        onChange={(e) => setSeoConfig({ ...seoConfig, title: e.target.value })}
                        className="w-full bg-[#050505] border border-white/25 px-3 py-2 text-xs"
                      />
                      <textarea
                        rows={2}
                        value={seoConfig.description}
                        onChange={(e) => setSeoConfig({ ...seoConfig, description: e.target.value })}
                        className="w-full bg-[#050505] border border-white/25 px-3 py-2 text-xs"
                      />
                      <textarea
                        rows={2}
                        value={seoConfig.keywords}
                        onChange={(e) => setSeoConfig({ ...seoConfig, keywords: e.target.value })}
                        className="w-full bg-[#050505] border border-white/25 px-3 py-2 font-mono-tech text-xs"
                      />

                      <div className="grid grid-cols-3 gap-2 pt-2">
                        <button
                          onClick={() =>
                            downloadBlob(
                              `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`,
                              'robots.txt',
                              'text/plain'
                            )
                          }
                          className="py-2.5 border border-white/25 hover:border-[#00E5FF] font-mono-tech text-[10px] uppercase cursor-pointer"
                        >
                          robots.txt
                        </button>
                        <button
                          onClick={() =>
                            downloadBlob(
                              `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE_URL}/</loc><priority>1.0</priority></url>\n</urlset>`,
                              'sitemap.xml',
                              'application/xml'
                            )
                          }
                          className="py-2.5 border border-white/25 hover:border-[#00E5FF] font-mono-tech text-[10px] uppercase cursor-pointer"
                        >
                          sitemap.xml
                        </button>
                        <button
                          onClick={() =>
                            downloadBlob(
                              JSON.stringify(
                                {
                                  name: 'OFFLIST PRESENTS',
                                  short_name: 'OFFLIST',
                                  start_url: '/',
                                  display: 'standalone',
                                  background_color: '#050505',
                                  theme_color: '#050505',
                                  icons: [
                                    { src: '/favicon-512x512.png', sizes: '512x512', type: 'image/png' }
                                  ]
                                },
                                null,
                                2
                              ),
                              'site.webmanifest',
                              'application/manifest+json'
                            )
                          }
                          className="py-2.5 border border-white/25 hover:border-[#00E5FF] font-mono-tech text-[10px] uppercase cursor-pointer"
                        >
                          site.webmanifest
                        </button>
                      </div>

                      <div className="pt-4 border-t border-white/15 flex gap-2">
                        <input
                          type="password"
                          placeholder="NEW ADMIN PIN"
                          value={newPinDraft}
                          onChange={(e) => setNewPinDraft(e.target.value)}
                          className="flex-1 bg-[#050505] border border-white/25 px-3 py-2 font-mono-tech text-xs"
                        />
                        <button
                          onClick={() => {
                            if (newPinDraft.trim().length < 4) {
                              showToast('MIN 4 CHARACTERS', '#FF2E54');
                              return;
                            }
                            setAdminPin(newPinDraft.trim());
                            setNewPinDraft('');
                            showToast('ADMIN PIN UPDATED', '#00E5FF');
                          }}
                          className="px-4 py-2 bg-white text-[#050505] hover:bg-[#00E5FF] font-mono-tech text-xs font-bold uppercase cursor-pointer"
                        >
                          SAVE PIN
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#0B0B0D] border border-white/20 p-6 flex flex-col">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono-tech text-xs text-[#00E5FF] uppercase flex items-center gap-2">
                          <Code className="w-4 h-4" /> INDEX.HTML SEO &lt;HEAD&gt; SNIPPET
                        </span>
                        <button
                          onClick={() => copyText(seoHeadSnippet, 'SEO HEAD SNIPPET COPIED', '#00E5FF')}
                          className="px-3 py-1 border border-white/25 hover:border-[#00E5FF] font-mono-tech text-[10px] uppercase cursor-pointer"
                        >
                          COPY
                        </button>
                      </div>
                      <pre className="flex-1 bg-[#050505] border border-white/15 p-4 font-mono-tech text-[11px] text-white/80 overflow-auto max-h-[300px]">
                        {seoHeadSnippet}
                      </pre>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ====================================================================
          TOAST NOTIFICATION
      ==================================================================== */}
      {toast.msg && (
        <div
          className="fixed bottom-16 sm:bottom-6 left-1/2 -translate-x-1/2 z-[70] px-5 py-3 bg-[#050505] border-2 font-mono-tech text-xs font-bold tracking-widest uppercase shadow-2xl flex items-center gap-2"
          style={{ borderColor: toast.color, color: toast.color }}
          role="status"
          aria-live="polite"
        >
          <Sparkles className="w-4 h-4" />
          {toast.msg}
        </div>
      )}
    </div>
  );
}