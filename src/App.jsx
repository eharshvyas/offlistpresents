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
  Layers,
  Plus
} from 'lucide-react';

const Instagram = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><circle cx="12" cy="12" r="5"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.51"/>
  </svg>
);

// ============================================================================
// BRAND CONSTANTS & INITIAL DATA — OFFLIST PRESENTS (CHICAGO)
// ============================================================================

const SITE_URL = 'https://offlistpresents.com';
const OFFICIAL_EMAIL = 'info@offlistpresents.com';
const INSTAGRAM_URL = 'https://www.instagram.com/offlist.presents';
const INSTAGRAM_HANDLE = '@offlist.presents';

const BRAND_RED = '#E11D2E';
const BRAND_OFFWHITE = '#F4EFE6';

const MARQUEE_ITEMS = [
  'BEYOND THE ORDINARY',
  'OUTSIDE THE EXPECTED',
  'EXCLUSIVE PARTIES',
  'BOLLYWOOD NIGHTS',
  'HOUSE & AFRO-HOUSE',
  'CITYWIDE BAR CRAWLS',
  'VENUE TAKEOVERS',
  'RIVER NORTH',
  'WEST LOOP',
  'GOLD COAST',
  'CHICAGO'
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

const CHICAGO_PARTNER_VENUES = [
  'ĒLA',
  'Hubbard Inn',
  'Gold Coast Social',
  'Hideaway',
  'Rocbar',
  'Tunnel',
  'Tree House',
  'Esco',
  'Bodega',
  'Bandit',
  'Good Night John Boy',
  'PB&J',
  'Victory and Vice',
  'Fame',
  'Lore'
];

const WHAT_WE_DO_ITEMS = [
  {
    title: 'ONE-OFF',
    desc: 'Single events, launches and special nights, planned from start to finish.'
  },
  {
    title: 'MONTHLY',
    desc: 'Recurring series with a consistent crowd, sound and home.'
  },
  {
    title: 'BAR CRAWLS',
    desc: 'Multi-venue nights with a route, a pass and a theme.'
  },
  {
    title: 'NETWORKING',
    desc: 'Curated rooms for people who want to meet the right people.'
  },
  {
    title: 'DAY PARTIES',
    desc: 'Daytime sets, outdoor spaces and good company.'
  },
  {
    title: 'WELLNESS & BRUNCH',
    desc: 'Slower mornings and restorative afternoons, done with care.'
  }
];

const SERVICE_PACKAGES = [
  {
    id: 'venue-rental',
    title: 'VENUE RENTAL',
    desc: 'Book one of our partner venues for your own event, with us handling the setup and the night.',
    includes: 'Venue booking · setup · sound & staffing'
  },
  {
    id: 'private-planning',
    title: 'PRIVATE PLANNING',
    desc: 'We plan and produce your own event, from concept and vendors to the day itself.',
    includes: 'Concept · vendors · production · on-site team'
  },
  {
    id: 'nightlife-access',
    title: 'NIGHTLIFE ACCESS',
    desc: 'Guest lists, VIP tables and wristbands for the nights you want to get into.',
    includes: 'Guest lists · VIP tables · wristbands'
  },
  {
    id: 'yacht-charter',
    title: 'YACHT CHARTER',
    desc: 'A private skyline cruise for your group, with the city lit up around you.',
    includes: 'Private charter · skyline route · crew'
  },
  {
    id: 'exotic-luxury-rentals',
    title: 'EXOTIC & LUXURY RENTALS',
    desc: 'Exotic and luxury vehicles for your night, arranged in-house.',
    includes: 'Vehicle selection · delivery · insurance'
  }
];

const ADD_ON_ITEMS = [
  {
    id: 'photographer',
    title: 'PHOTOGRAPHER',
    desc: 'Event photos delivered after the night.'
  },
  {
    id: 'videographer',
    title: 'VIDEOGRAPHER',
    desc: 'Short-form video for your socials.'
  },
  {
    id: 'party-bus',
    title: 'PARTY BUS',
    desc: 'Group transport for your crew.'
  },
  {
    id: 'sprinter-van',
    title: 'SPRINTER VAN',
    desc: 'Mid-size group transport for smaller crews.'
  },
  {
    id: 'additional-venue',
    title: 'ADDITIONAL VENUE',
    desc: 'Add more than one venue to any package for a multi-stop night.'
  },
  {
    id: 'dinner',
    title: 'DINNER',
    desc: 'Dinner reservations arranged through our connections, added to any package.'
  }
];

const INITIAL_EVENTS = [
  {
    id: 'this-is-house-ela',
    title: 'THIS IS HOUSE',
    genre: 'HOUSE',
    genreLabel: 'House · Afro-House · Late Night',
    district: 'River North',
    date: 'Fri, Dec 18, 2026',
    isoDate: '2026-12-18T22:00:00-06:00',
    time: '10:00 PM – 3:00 AM',
    venue: 'ĒLA Lounge',
    address: '222 W Ontario St, River North, Chicago',
    lineup: 'FEATURING DJ CALEEB · OFFLIST RESIDENTS',
    dressCode: 'Upscale Nightlife / Sharp Monochrome & Evening Attire',
    capacity: 91,
    status: 'ALMOST FULL',
    featured: true,
    ticketUrl: 'https://www.eventbrite.com/e/offlist-presents-this-is-house-tickets-2005419300111',
    bannerUrl:
      'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=85',
    description:
      'Pure Chicago House and late-night grooves inside ĒLA Lounge featuring DJ Caleeb. High-output sound, curated room energy, and seamless priority entry until 3 AM.'
  },
  {
    id: 'bollywood-noir-midnight',
    title: 'BOLLYWOOD NOIR: MIDNIGHT EDITION',
    genre: 'BOLLYWOOD',
    genreLabel: 'Bollywood · Punjabi · Desi House',
    district: 'River North',
    date: 'Sat, Dec 19, 2026',
    isoDate: '2026-12-19T22:00:00-06:00',
    time: '10:00 PM – 3:00 AM',
    venue: 'ĒLA Nightclub',
    address: '222 W Ontario St, River North, Chicago',
    lineup: 'DJ AARYA · KABIR B2B RHEA · OFFLIST RESIDENTS',
    dressCode: 'Upscale Nightlife / Monochrome & Evening Attire',
    capacity: 88,
    status: 'SELLING FAST',
    featured: false,
    ticketUrl: 'https://www.eventbrite.com/o/offlist-122015469086',
    bannerUrl:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85',
    description:
      'One of our signature Chicago attractions—high-energy Bollywood remixes, Punjabi anthems, and Desi House edits in an elevated River North club room.'
  },
  {
    id: 'santas-blacklist-crawl',
    title: "SANTA'S BLACKLIST: BAR CRAWL",
    genre: 'BAR CRAWLS',
    genreLabel: 'The Christmas Bar Crawl · Multi-Venue',
    district: 'West Loop & River North',
    date: 'Sat, Dec 20, 2026',
    isoDate: '2026-12-20T14:00:00-06:00',
    time: '2:00 PM – LATE',
    venue: 'Fame · Lore · Victory and Vice & More',
    address: 'River North & West Loop Route, Chicago',
    lineup: 'MULTI-VENUE ROUTE · DRINK SPECIALS · WRISTBAND ACCESS',
    dressCode: 'Festive Red, Black & White / Holiday Crawl Attire',
    capacity: 82,
    status: 'LIMITED',
    featured: false,
    ticketUrl: 'https://www.eventbrite.com/o/offlist-122015469086',
    bannerUrl:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
    description:
      'Citywide holiday bar crawl connecting Fame, Lore, Victory and Vice, and top partner rooms across Chicago with curated routes, drink specials, and priority entry.'
  },
  {
    id: 'desi-x-hiphop-gold-coast',
    title: 'GOLD COAST AFTER DARK',
    genre: 'HIP-HOP',
    genreLabel: 'Hip-Hop · Open Format · Bollywood Edits',
    district: 'Gold Coast',
    date: 'Fri, Dec 25, 2026',
    isoDate: '2026-12-25T22:00:00-06:00',
    time: '10:00 PM – 3:00 AM',
    venue: 'Gold Coast Social',
    address: 'Division & Rush Corridor, Gold Coast, Chicago',
    lineup: 'DJ VEXX · DEVON · SPECIAL GUEST SELECTOR',
    dressCode: 'Elevated Nightlife / No Athletic Wear',
    capacity: 68,
    status: 'OPEN',
    featured: false,
    ticketUrl: 'https://www.eventbrite.com/o/offlist-122015469086',
    bannerUrl:
      'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=1200&q=85',
    description:
      'Late-night Gold Coast venue takeover blending chart-topping Hip-Hop, R&B, and custom Bollywood club edits designed for packed dancefloors.'
  }
];

const INITIAL_ARCHIVE = [
  {
    id: 'arc-1',
    url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1000&q=85',
    caption: 'MAIN ROOM TAKEOVER // ĒLA LOUNGE',
    category: 'NIGHTLIFE',
    date: 'NOV 2026 · RIVER NORTH',
    span: 'md:col-span-2 md:row-span-2'
  },
  {
    id: 'arc-2',
    url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85',
    caption: 'PACKED FLOOR AT 2:15 AM',
    category: 'BOLLYWOOD',
    date: 'NOV 2026 · RIVER NORTH',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'arc-3',
    url: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=900&q=85',
    caption: 'BLACKOUT WEDNESDAY BAR CRAWL',
    category: 'BAR CRAWL',
    date: 'NOV 2026 · WEST LOOP',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'arc-4',
    url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=900&q=85',
    caption: 'RESIDENT BOOTH // GOLD COAST',
    category: 'HOUSE',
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
    eventDate: 'Sat, Dec 19, 2026',
    venue: 'ĒLA Nightclub',
    partySize: '+2',
    checkedIn: true,
    createdAt: '2026-12-08 19:20'
  },
  {
    id: 'OFL-26-7319',
    name: 'Dev Patel',
    email: 'dev.patel@example.com',
    phone: '312-555-0192',
    vibe: 'House',
    eventTitle: 'THIS IS HOUSE',
    eventDate: 'Fri, Dec 18, 2026',
    venue: 'ĒLA Lounge',
    partySize: '+1',
    checkedIn: false,
    createdAt: '2026-12-08 20:05'
  },
  {
    id: 'OFL-26-5092',
    name: 'Maya Chen',
    email: 'maya.chen@example.com',
    phone: '773-555-0164',
    vibe: 'Bar Crawl',
    eventTitle: "SANTA'S BLACKLIST: BAR CRAWL",
    eventDate: 'Sat, Dec 20, 2026',
    venue: 'Fame · Lore · Victory and Vice & More',
    partySize: '+3',
    checkedIn: false,
    createdAt: '2026-12-08 21:14'
  }
];

const INITIAL_SUBSCRIBERS = [
  { id: 'SUB-101', email: 'aanya.sharma@example.com', source: 'Priority RSVP', createdAt: '2026-12-08' },
  { id: 'SUB-102', email: 'rohan.k@example.com', source: 'Get On The List', createdAt: '2026-12-07' },
  { id: 'SUB-103', email: 'nina.m@example.com', source: 'Get On The List', createdAt: '2026-12-06' }
];

const INITIAL_EMAIL_TEMPLATE = {
  subject: 'OFFLIST PASS CONFIRMED // {{PASS_CODE}} — Chicago Priority Entry',
  headline: 'YOU ARE ON THE LIST.',
  body: 'Your digital OFFLIST PRESENTS pass is active. Present your scannable QR code at priority check-in for expedited entry.',
  doorNote: '21+ with valid government-issued physical ID. Upscale nightlife attire enforced by venue security.',
  footerNote: 'Dispatched by OFFLIST PRESENTS · info@offlistpresents.com · @offlist.presents'
};

const INITIAL_SEO = {
  title: 'OFFLIST PRESENTS | Chicago Nightlife, Exclusive Parties, Bar Crawls & Event Production',
  description:
    'OFFLIST is a Chicago-based nightlife, entertainment, and event production brand. Exclusive parties, Bollywood nights, House sessions, citywide bar crawls, venue rentals, private planning & VIP access across River North, West Loop & Gold Coast.',
  keywords:
    'OFFLIST PRESENTS, Chicago nightlife, Chicago events, River North clubs, West Loop bar crawl, Chicago Bollywood parties, Chicago house music, private event planning Chicago, VIP tables Chicago, yacht charter Chicago'
};

const INITIAL_FAQS = [
  {
    q: 'How does the OFFLIST PRESENTS Priority RSVP pass work?',
    a: 'Registering generates an instant scannable QR pass and confirmation details from info@offlistpresents.com. Show your pass at priority check-in for faster door access.'
  },
  {
    q: 'What types of events does OFFLIST produce in Chicago?',
    a: 'We curate every kind of night across Chicago—from exclusive one-off launches, monthly House and Bollywood series, and citywide bar crawls to networking rooms, day parties, and wellness & brunch gatherings.'
  },
  {
    q: 'How do I inquire about VIP tables, venue rentals, or private planning?',
    a: 'Select any package in our Celebrate With Us section, toggle any add-ons like photographers, sprinter vans, party buses, or dinner reservations, and send your custom inquiry directly to info@offlistpresents.com for tailored pricing.'
  },
  {
    q: 'Which Chicago neighborhoods and venues do you partner with?',
    a: 'We work across River North, West Loop, Gold Coast, Fulton Market, Streeterville, Wicker Park, and Downtown Loop—hosting at rooms like ĒLA, Hubbard Inn, Gold Coast Social, Fame, Lore, Bandit, Bodega, Esco, and Victory and Vice.'
  },
  {
    q: 'What is the age requirement and dress code?',
    a: 'All OFFLIST nightlife events and bar crawls are strictly 21+ with valid physical government ID. Upscale evening or monochrome nightlife attire is recommended unless a themed event notes otherwise.'
  }
];

// ============================================================================
// SIGNATURE OFFLIST LOGO — OFF-WHITE CONDENSED WORDMARK + TILTED RED SLASH
// ============================================================================

function getLogoSvgString(dark = true) {
  const bg = dark ? '#050505' : '#F4EFE6';
  const fg = dark ? '#F4EFE6' : '#050505';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" fill="none">
  <rect width="512" height="512" fill="${bg}"/>
  <g fill="${fg}">
    <path fill-rule="evenodd" d="M36 168 H96 V336 H36 Z M53 188 V316 H79 V188 Z"/>
    <path d="M108 168 H162 V190 H126 V236 H156 V258 H126 V336 H108 Z"/>
    <path d="M174 168 H228 V190 H192 V236 H222 V258 H192 V336 H174 Z"/>
    <path d="M240 168 H258 V314 H296 V336 H240 Z"/>
    <path d="M308 168 H328 V336 H308 Z"/>
    <path d="M342 168 H402 V190 H360 V238 H402 V336 H342 V314 H384 V260 H342 Z"/>
    <path d="M414 168 H476 V190 H454 V336 H436 V190 H414 Z"/>
  </g>
  <line x1="22" y1="322" x2="490" y2="182" stroke="${BRAND_RED}" stroke-width="24"/>
</svg>`;
}

function OfflistLogoMark({ className = 'w-9 h-9', dark = true }) {
  const bg = dark ? '#050505' : '#F4EFE6';
  const fg = dark ? '#F4EFE6' : '#050505';
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <rect width="120" height="120" fill={bg} />
      <rect x="3" y="3" width="114" height="114" stroke={fg} strokeOpacity="0.22" strokeWidth="2.5" />
      <g fill={fg}>
        <path fillRule="evenodd" d="M12 38 H26 V82 H12 Z M16 44 V76 H22 V44 Z" />
        <path d="M29 38 H41 V44 H33 V56 H40 V62 H33 V82 H29 Z" />
        <path d="M44 38 H56 V44 H48 V56 H55 V62 H48 V82 H44 Z" />
        <path d="M59 38 H64 V76 H72 V82 H59 Z" />
        <path d="M75 38 H80 V82 H75 Z" />
        <path d="M83 38 H96 V44 H88 V57 H96 V82 H83 V76 H91 V63 H83 Z" />
        <path d="M99 38 H111 V44 H107 V82 H103 V44 H99 Z" />
      </g>
      <line x1="8" y1="90" x2="112" y2="30" stroke={BRAND_RED} strokeWidth="6.5" />
    </svg>
  );
}

function OfflistWordmark({ className = 'h-9 w-auto', showPresents = true, dark = true }) {
  const fg = dark ? BRAND_OFFWHITE : '#050505';
  const subFg = dark ? 'rgba(244,239,230,0.68)' : 'rgba(5,5,5,0.68)';
  return (
    <div className="inline-flex items-baseline gap-2.5 select-none">
      <svg
        viewBox="0 0 264 78"
        fill="none"
        className={className}
        role="img"
        aria-label="OFFLIST"
      >
        <g fill={fg}>
          <path fillRule="evenodd" d="M12 10 H44 V68 H12 Z M21 19 V59 H35 V19 Z" />
          <path d="M51 10 H80 V19 H60 V34 H76 V43 H60 V68 H51 Z" />
          <path d="M87 10 H116 V19 H96 V34 H112 V43 H96 V68 H87 Z" />
          <path d="M123 10 H132 V59 H152 V68 H123 Z" />
          <path d="M159 10 H169 V68 H159 Z" />
          <path d="M177 10 H209 V19 H186 V34 H209 V68 H177 V59 H200 V43 H177 Z" />
          <path d="M216 10 H252 V19 H239 V68 H229 V19 H216 Z" />
        </g>
        <line x1="6" y1="62" x2="258" y2="16" stroke={BRAND_RED} strokeWidth="7.5" />
      </svg>
      {showPresents && (
        <span
          className="font-mono-tech text-[10px] sm:text-[11px] font-bold tracking-[0.26em] uppercase"
          style={{ color: subFg }}
        >
          presents
        </span>
      )}
    </div>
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
// GPU-OPTIMIZED VOLUMETRIC CLUB LIGHTING CANVAS (RED & WHITE OVER OBSIDIAN)
// ============================================================================

function AmbientClubLightingCanvas() {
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

    const motes = Array.from({ length: 30 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 0.24,
      vy: -0.1 - Math.random() * 0.3,
      a: 0.14 + Math.random() * 0.3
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
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);

      // Subtle overhead architectural spotlights (Crimson + White)
      const anchors = [width * 0.18, width * 0.5, width * 0.82];
      anchors.forEach((ax, idx) => {
        const sweep = prefersReduced
          ? (idx - 1) * 0.22
          : Math.sin(t * (0.42 + idx * 0.12) + idx * 2.1) * 0.45;
        const spread = 155;
        const endX = ax + Math.sin(sweep) * height * 0.8;
        const endY = height * 1.05;

        const isRed = idx === 1;
        const col = isRed ? BRAND_RED : '#FFFFFF';
        const grad = ctx.createLinearGradient(ax, 0, endX, endY);
        grad.addColorStop(0, `${col}${isRed ? '24' : '14'}`);
        grad.addColorStop(0.55, `${col}${isRed ? '0B' : '06'}`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.save();
        ctx.globalAlpha = 0.62;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(ax - 10, 0);
        ctx.lineTo(ax + 10, 0);
        ctx.lineTo(endX + spread, endY);
        ctx.lineTo(endX - spread, endY);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      // Crisp diagonal architectural red & white laser hairlines
      ctx.save();
      ctx.lineWidth = 1.1;
      for (let i = 0; i < 4; i++) {
        const originX = (width / 5) * (i + 1);
        const angle = prefersReduced
          ? (i - 1.5) * 0.28
          : Math.sin(t * (0.65 + i * 0.18) + i) * 0.65;
        const targetX = originX + Math.sin(angle) * height * 1.05;
        ctx.strokeStyle = i % 2 === 0 ? BRAND_RED : '#FFFFFF';
        ctx.globalAlpha = 0.09 + pulse * 0.08;
        ctx.beginPath();
        ctx.moveTo(originX, 0);
        ctx.lineTo(targetX, height);
        ctx.stroke();
      }
      ctx.restore();

      // Subtle pointer glow
      if (pointerRef.current.x > 0 && pointerRef.current.y > 0) {
        const { x, y } = pointerRef.current;
        const pGrad = ctx.createRadialGradient(x, y, 0, x, y, 220);
        pGrad.addColorStop(0, 'rgba(225,29,46,0.11)');
        pGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = pGrad;
        ctx.fillRect(x - 220, y - 220, 440, 440);
      }

      if (!prefersReduced) {
        ctx.fillStyle = BRAND_OFFWHITE;
        motes.forEach((m) => {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -10) {
            m.y = height + 10;
            m.x = Math.random() * width;
          }
          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;
          ctx.globalAlpha = m.a * (0.65 + pulse * 0.35);
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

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

function SplitFlapDigit({ val, label, accent = '#E11D2E' }) {
  return (
    <div className="rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 py-2.5 text-center relative overflow-hidden">
      <div
        key={val}
        className="flap-tick font-mono-tech text-base sm:text-lg font-bold text-[#F4EFE6] leading-none"
      >
        {val}
      </div>
      <div
        className="font-mono-tech text-[9px] tracking-[0.2em] mt-1 opacity-85"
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
  accent = '#E11D2E',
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
      rx: enableTilt ? (py - 0.5) * -6 : 0,
      ry: enableTilt ? (px - 0.5) * 6 : 0,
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
          ? `perspective(1100px) rotateX(${state.rx}deg) rotateY(${state.ry}deg)`
          : undefined,
        transition: state.active
          ? 'transform 90ms linear'
          : 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      className={`relative ${className}`}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: state.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${state.gx}% ${state.gy}%, ${accent}24, rgba(255,255,255,0.06) 35%, transparent 72%)`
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
  { id: 'main-content', color: BRAND_RED },
  { id: 'drops', color: BRAND_RED },
  { id: 'what-we-do', color: '#050505' },
  { id: 'packages', color: BRAND_RED },
  { id: 'archive', color: BRAND_OFFWHITE },
  { id: 'about', color: BRAND_RED },
  { id: 'drop-list', color: BRAND_RED }
];

function ScrollAccentLaser() {
  const [progress, setProgress] = useState(0);
  const [accent, setAccent] = useState(BRAND_RED);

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
      className="fixed top-0 inset-x-0 z-50 h-[2px] bg-white/5 pointer-events-none"
    >
      <div
        className="h-full transition-colors duration-500 rounded-r-full"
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
        height: label ? '28px' : '14px',
        padding: label ? '0 12px' : '0',
        borderRadius: '9999px',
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
      const saved = localStorage.getItem('offlist_events_v5');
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
      const saved = localStorage.getItem('offlist_archive_v5');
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
      const saved = localStorage.getItem('offlist_rsvps_v5');
      return saved ? JSON.parse(saved) : INITIAL_RSVPS;
    } catch {
      return INITIAL_RSVPS;
    }
  });

  const [subscribers, setSubscribers] = useState(() => {
    try {
      const saved = localStorage.getItem('offlist_subs_v5');
      return saved ? JSON.parse(saved) : INITIAL_SUBSCRIBERS;
    } catch {
      return INITIAL_SUBSCRIBERS;
    }
  });

  const [emailTemplate, setEmailTemplate] = useState(() => {
    try {
      const saved = localStorage.getItem('offlist_email_v5');
      return saved ? JSON.parse(saved) : INITIAL_EMAIL_TEMPLATE;
    } catch {
      return INITIAL_EMAIL_TEMPLATE;
    }
  });

  const [seoConfig, setSeoConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('offlist_seo_v5');
      return saved ? JSON.parse(saved) : INITIAL_SEO;
    } catch {
      return INITIAL_SEO;
    }
  });

  const [adminPin, setAdminPin] = useState(() => {
    try {
      return localStorage.getItem('offlist_admin_pin_v5') || '2026';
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
  const [toast, setToast] = useState({ msg: '', color: BRAND_RED });
  const [copiedId, setCopiedId] = useState(null);

  const [rsvpModalOpen, setRsvpModalOpen] = useState(false);
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [showEmailPreview, setShowEmailPreview] = useState(false);
  const [rsvpForm, setRsvpForm] = useState({
    eventTitle: INITIAL_EVENTS[0].title,
    name: '',
    email: '',
    phone: '',
    vibe: 'House',
    partySize: '+1'
  });
  const [generatedPass, setGeneratedPass] = useState(null);
  const [passTilt, setPassTilt] = useState({ x: 0, y: 0 });

  // Bespoke Package & VIP Concierge Inquiry (Strictly Inquire For Pricing — Zero Table Prices)
  const [conciergeForm, setConciergeForm] = useState({
    packageName: 'NIGHTLIFE ACCESS',
    addOns: [],
    district: 'River North',
    guests: 8,
    eventDate: '',
    name: '',
    contact: '',
    notes: ''
  });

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
    genre: 'HOUSE',
    genreLabel: 'House · Late Night',
    district: 'River North',
    date: 'Sat, Jan 16, 2027',
    time: '10:00 PM – 3:00 AM',
    venue: 'ĒLA Lounge',
    address: '222 W Ontario St, River North, Chicago',
    lineup: 'OFFLIST RESIDENT SELECTORS',
    dressCode: 'Upscale Nightlife / Monochrome',
    capacity: 50,
    status: 'OPEN',
    ticketUrl: '',
    bannerUrl: '',
    description: ''
  });
  const [newArchiveCaption, setNewArchiveCaption] = useState('');
  const [newArchiveCategory, setNewArchiveCategory] = useState('NIGHTLIFE');

  const ogCanvasRef = useRef(null);
  const iconCanvasRef = useRef(null);

  const footerTapCountRef = useRef(0);
  const footerTapTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('offlist_events_v5', JSON.stringify(events));
      localStorage.setItem('offlist_archive_v5', JSON.stringify(archive));
      localStorage.setItem('offlist_rsvps_v5', JSON.stringify(rsvps));
      localStorage.setItem('offlist_subs_v5', JSON.stringify(subscribers));
      localStorage.setItem('offlist_email_v5', JSON.stringify(emailTemplate));
      localStorage.setItem('offlist_seo_v5', JSON.stringify(seoConfig));
      localStorage.setItem('offlist_admin_pin_v5', adminPin);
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
          areaServed: CHICAGO_DISTRICTS.map((name) => ({
            '@type': 'Place',
            name: `${name}, Chicago, IL`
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

      // Clean Red Accent Bar Top
      ctx.fillStyle = BRAND_RED;
      ctx.fillRect(0, 0, 1200, 10);

      ctx.strokeStyle = 'rgba(244,239,230,0.22)';
      ctx.lineWidth = 2;
      ctx.strokeRect(42, 42, 1116, 546);

      // Signature Off-White OFFLIST Wordmark + Tilted Red Slash
      ctx.fillStyle = BRAND_OFFWHITE;
      ctx.font = '800 116px Syne, sans-serif';
      ctx.fillText('OFFLIST', 84, 240);

      ctx.strokeStyle = BRAND_RED;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(74, 232);
      ctx.lineTo(665, 134);
      ctx.stroke();

      ctx.fillStyle = 'rgba(244,239,230,0.7)';
      ctx.font = '700 26px monospace';
      ctx.fillText('PRESENTS  ·  CHICAGO', 88, 294);

      ctx.fillStyle = BRAND_RED;
      ctx.font = '700 24px monospace';
      ctx.fillText('BEYOND THE ORDINARY. OUTSIDE THE EXPECTED.', 88, 370);

      ctx.fillStyle = 'rgba(255,255,255,0.72)';
      ctx.font = '500 22px sans-serif';
      ctx.fillText('PARTIES · BOLLYWOOD · HOUSE · BAR CRAWLS · PRIVATE PLANNING · CHICAGO', 88, 420);

      ctx.fillStyle = BRAND_OFFWHITE;
      ctx.font = '700 20px monospace';
      ctx.fillText('OFFLISTPRESENTS.COM', 88, 530);

      ctx.fillStyle = BRAND_RED;
      ctx.fillText('@OFFLIST.PRESENTS', 440, 530);

      ctx.fillStyle = BRAND_OFFWHITE;
      ctx.fillText('INFO@OFFLISTPRESENTS.COM', 760, 530);
    }

    const iconCanvas = iconCanvasRef.current;
    if (iconCanvas) {
      const ctx = iconCanvas.getContext('2d');
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = 'rgba(244,239,230,0.25)';
      ctx.lineWidth = 14;
      ctx.strokeRect(20, 20, 472, 472);

      ctx.fillStyle = BRAND_OFFWHITE;
      ctx.font = '900 112px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('OFFLIST', 256, 260);

      ctx.strokeStyle = BRAND_RED;
      ctx.lineWidth = 24;
      ctx.beginPath();
      ctx.moveTo(34, 342);
      ctx.lineTo(478, 170);
      ctx.stroke();
    }
  }, [cmsOpen, cmsUnlocked, cmsTab]);

  const showToast = (msg, color = BRAND_RED) => {
    setToast({ msg, color });
    setTimeout(() => {
      setToast((prev) => (prev.msg === msg ? { msg: '', color: BRAND_RED } : prev));
    }, 3200);
  };

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyText = async (text, toastMsg, color = BRAND_RED) => {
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
    showToast(`DOWNLOADED ${filename}`, BRAND_OFFWHITE);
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
    showToast(`DOWNLOADED ${filename}`, BRAND_RED);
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
    showToast(`DOWNLOADED ${filename}`, BRAND_OFFWHITE);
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
    const text = `OFFLIST PRESENTS: ${ev.title} — ${ev.date} (${ev.time}) @ ${ev.venue} (${ev.district}, Chicago). Priority RSVP: ${SITE_URL}`;
    copyText(text, 'GROUP CHAT INVITE COPIED', BRAND_RED);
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
    showToast(`PRIORITY PASS ${passCode} GENERATED`, BRAND_RED);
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
    showToast('ADDED TO THE LIST', BRAND_RED);
  };

  const handleSelectPackage = (pkgTitle) => {
    setConciergeForm((prev) => ({ ...prev, packageName: pkgTitle }));
    showToast(`SELECTED: ${pkgTitle}`, BRAND_RED);
    scrollTo('inquire');
  };

  const handleToggleAddOn = (addOnTitle) => {
    setConciergeForm((prev) => {
      const exists = prev.addOns.includes(addOnTitle);
      const next = exists
        ? prev.addOns.filter((item) => item !== addOnTitle)
        : [...prev.addOns, addOnTitle];
      return { ...prev, addOns: next };
    });
  };

  const buildConciergeSummary = () =>
    [
      `OFFLIST PRESENTS — CHICAGO INQUIRY`,
      `Package / Service: ${conciergeForm.packageName}`,
      `Add-Ons: ${conciergeForm.addOns.length ? conciergeForm.addOns.join(', ') : 'None selected'}`,
      `Chicago District: ${conciergeForm.district}`,
      `Estimated Group Size: ${conciergeForm.guests} Guests`,
      `Target Date: ${conciergeForm.eventDate || 'Flexible'}`,
      `Name: ${conciergeForm.name || 'Guest'}`,
      `Contact: ${conciergeForm.contact || 'Provided on reply'}`,
      `Notes: ${conciergeForm.notes || 'Requesting custom availability & pricing.'}`
    ].join('\n');

  const handleConciergeEmail = () => {
    const subject = encodeURIComponent(
      `OFFLIST Inquiry — ${conciergeForm.packageName} (${conciergeForm.district}, Chicago)`
    );
    const body = encodeURIComponent(buildConciergeSummary());
    window.location.href = `mailto:${OFFICIAL_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleBannerUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setEventDraft((prev) => ({ ...prev, bannerUrl: ev.target.result }));
      showToast('BANNER LOADED', BRAND_RED);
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
    showToast(`ADDED ${files.length} PHOTO(S) TO ARCHIVE`, BRAND_RED);
  };

  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (!eventDraft.title.trim()) return;

    if (editingEventId) {
      setEvents((prev) =>
        prev.map((ev) => (ev.id === editingEventId ? { ...ev, ...eventDraft } : ev))
      );
      setEditingEventId(null);
      showToast('EVENT UPDATED', BRAND_RED);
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
      showToast('NEW EVENT PUBLISHED', BRAND_RED);
    }

    setEventDraft({
      title: '',
      genre: 'HOUSE',
      genreLabel: 'House · Late Night',
      district: 'River North',
      date: 'Sat, Jan 16, 2027',
      time: '10:00 PM – 3:00 AM',
      venue: 'ĒLA Lounge',
      address: '222 W Ontario St, River North, Chicago',
      lineup: 'OFFLIST RESIDENT SELECTORS',
      dressCode: 'Upscale Nightlife / Monochrome',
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
    <div className="min-h-screen bg-[#050505] text-[#F4EFE6] selection:bg-[#E11D2E] selection:text-white overflow-x-hidden relative font-body pb-24 sm:pb-0">
      {/* GPU-Optimized Volumetric Red & White Club Lighting Canvas */}
      <AmbientClubLightingCanvas />

      {/* Global Luxury Layers: 35mm Club Film Grain + Top Progress Laser + Reticle Cursor */}
      <div className="film-grain-overlay" aria-hidden="true" />
      <ScrollAccentLaser />
      <CustomClubCursor />

      {/* ====================================================================
          TYPOGRAPHY, FLUID GLASSMORPHISM & MOBILE-FIRST MOTION STYLES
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

        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        .glass-panel {
          background: linear-gradient(155deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.015) 100%);
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.1), 0 24px 60px rgba(0,0,0,0.45);
        }

        .film-grain-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 60;
          opacity: 0.03;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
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
          inset: -1.5px;
          border-radius: inherit;
          z-index: -1;
          background: conic-gradient(
            from var(--beam-angle),
            transparent 0deg 275deg,
            var(--beam-color, #E11D2E) 320deg,
            #F4EFE6 348deg,
            transparent 360deg
          );
          animation: spinBeam 5.4s linear infinite;
          opacity: 0.85;
        }

        @keyframes sheetUp {
          0% {
            opacity: 0;
            transform: translate3d(0, 32px, 0) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .modal-sheet {
          animation: sheetUp 420ms var(--ease-expo-out) forwards;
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
          animation: marqueeRun 32s linear infinite;
        }
        .animate-marquee-slow {
          display: flex;
          width: max-content;
          animation: marqueeRun 42s linear infinite;
        }
        .animate-marquee:hover,
        .animate-marquee-slow:hover { animation-play-state: paused; }

        @keyframes holoSheen {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .holo-border {
          background: linear-gradient(125deg, #E11D2E, #F4EFE6, #050505, #E11D2E, #FFFFFF);
          background-size: 300% 300%;
          animation: holoSheen 5s ease infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee, .animate-marquee-slow, .holo-border, .animate-ping,
          .border-beam-card::before, .modal-sheet, .flap-tick {
            animation: none !important;
          }
          html { scroll-behavior: auto; }
        }
      `}</style>

      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#F4EFE6] focus:text-[#050505] focus:font-mono-tech focus:text-xs focus:font-bold"
      >
        SKIP TO MAIN CONTENT
      </a>

      {/* ====================================================================
          FLOATING DYNAMIC-ISLAND GLASS HEADER (MOBILE-FIRST PILL DOCK)
      ==================================================================== */}
      <header className="fixed top-3 sm:top-4 inset-x-3 sm:inset-x-6 z-40 pointer-events-none">
        <div className="max-w-6xl mx-auto pointer-events-auto">
          <div className="rounded-full bg-[#0A0A0D]/75 backdrop-blur-2xl border border-white/[0.12] px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-3 shadow-[0_18px_50px_rgba(0,0,0,0.65)]">
            <a
              href="#main-content"
              className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2E] rounded-full pl-1"
              aria-label="OFFLIST PRESENTS Home"
            >
              <OfflistWordmark className="h-6 sm:h-7 w-auto transition-transform group-hover:scale-[1.02]" />
            </a>

            <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
              {[
                { label: 'EVENTS', id: 'drops' },
                { label: 'WHAT WE DO', id: 'what-we-do' },
                { label: 'PACKAGES', id: 'packages' },
                { label: 'ARCHIVE', id: 'archive' },
                { label: 'ABOUT', id: 'about' },
                { label: 'LIST', id: 'drop-list' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="px-3.5 py-2 rounded-full font-mono-tech text-[11px] tracking-[0.16em] text-[#F4EFE6]/75 hover:text-[#F4EFE6] hover:bg-white/[0.08] transition-colors cursor-pointer focus-visible:outline-none"
                >
                  <ScrambleText text={link.label} />
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setQrModalOpen(true)}
                data-cursor="SCAN QR"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-[#F4EFE6] font-mono-tech text-[11px] tracking-wider transition-colors cursor-pointer"
                aria-label="Open Website QR Pass"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span className="hidden md:inline">QR</span>
              </button>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="FOLLOW"
                className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-[#F4EFE6]/85 hover:text-[#E11D2E] font-mono-tech text-[11px] tracking-wider transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                {INSTAGRAM_HANDLE}
              </a>

              <MagneticButton
                onClick={() => openRsvp(featuredEvent?.title)}
                data-cursor="RSVP"
                className="px-4 sm:px-5 py-2 rounded-full bg-[#E11D2E] text-white hover:bg-[#F4EFE6] hover:text-[#050505] font-mono-tech text-[11px] font-bold tracking-[0.16em] uppercase transition-colors cursor-pointer shadow-[0_6px_24px_rgba(225,29,46,0.4)]"
              >
                RSVP
              </MagneticButton>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="lg:hidden w-9 h-9 rounded-full bg-white/[0.08] border border-white/[0.12] flex items-center justify-center text-[#F4EFE6] cursor-pointer"
                aria-label="Toggle Navigation Menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav
              aria-label="Mobile"
              className="lg:hidden mt-2.5 rounded-[28px] bg-[#0B0B0F]/95 backdrop-blur-2xl border border-white/[0.12] p-4 space-y-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] modal-sheet"
            >
              {[
                { label: 'UPCOMING EVENTS', id: 'drops' },
                { label: 'WHAT WE DO', id: 'what-we-do' },
                { label: 'PACKAGES & ADD-ONS', id: 'packages' },
                { label: 'PAST EVENTS ARCHIVE', id: 'archive' },
                { label: 'WHO WE ARE', id: 'about' },
                { label: 'GET ON THE LIST', id: 'drop-list' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="w-full text-left px-4 py-3 rounded-2xl font-mono-tech text-xs tracking-widest uppercase text-[#F4EFE6]/90 hover:bg-white/[0.08] transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#E11D2E]" />
                </button>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setQrModalOpen(true);
                  }}
                  className="py-3 rounded-full bg-white/[0.07] border border-white/[0.12] font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-1.5"
                >
                  <QrCode className="w-3.5 h-3.5" /> QR PASS
                </button>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 rounded-full bg-[#E11D2E] text-white font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-1.5"
                >
                  <Instagram className="w-3.5 h-3.5" /> INSTAGRAM
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* ====================================================================
          MAIN CONTENT — FLUID EDGE-TO-EDGE MOBILE-FIRST FLOW
      ==================================================================== */}
      <main id="main-content" className="pt-20 sm:pt-24 relative z-10">
        {/* ==================================================================
            SECTION 1: UNBOXED ATMOSPHERIC HERO (MOBILE-FIRST)
        ================================================================== */}
        <section
          aria-labelledby="hero-heading"
          className="relative min-h-[88vh] bg-transparent flex flex-col justify-between overflow-x-clip"
        >
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-6 sm:pt-12 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            <div className="lg:col-span-7 relative z-10">
              <div className="flex flex-wrap items-center gap-2 mb-5 sm:mb-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E11D2E]/15 border border-[#E11D2E]/40 text-[#F4EFE6] font-mono-tech text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E11D2E] opacity-85" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E11D2E]" />
                  </span>
                  CHICAGO NIGHTLIFE &amp; PRODUCTION
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 font-mono-tech text-[10px] tracking-[0.16em] text-[#F4EFE6]/65 uppercase">
                  41.8781° N · 21+
                </div>
              </div>

              <h1 id="hero-heading" className="sr-only">
                OFFLIST PRESENTS — Chicago Nightlife, Entertainment &amp; Event Production
              </h1>

              {/* Monumental Edge-to-Edge Signature Tilted-Slash OFFLIST Display */}
              <div className="relative inline-block max-w-full pr-1">
                <div className="font-display font-extrabold text-[clamp(3.6rem,17vw,7.4rem)] leading-[0.92] tracking-[-0.045em] uppercase text-[#F4EFE6]">
                  OFFLIST
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[-2%] right-[-2%] top-[44%] h-[6px] sm:h-[10px] rounded-full bg-[#E11D2E] -rotate-[9deg] shadow-[0_0_28px_rgba(225,29,46,0.6)]"
                />
              </div>
              <div className="mt-2 font-display font-extrabold text-[clamp(1.75rem,7.5vw,3.9rem)] leading-[0.95] tracking-[-0.03em] uppercase text-transparent [-webkit-text-stroke:1.4px_rgba(244,239,230,0.85)]">
                PRESENTS · CHICAGO
              </div>

              <p className="mt-5 sm:mt-6 max-w-xl text-[#F4EFE6]/78 text-[15px] sm:text-lg leading-relaxed">
                Beyond the ordinary. Outside the expected. We curate unforgettable Chicago
                experiences—from exclusive parties, Bollywood nights, and House sessions to
                citywide bar crawls and private venue takeovers.
              </p>

              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3">
                <MagneticButton
                  onClick={() => openRsvp(featuredEvent?.title)}
                  data-cursor="LOCK PASS"
                  className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#E11D2E] text-white hover:bg-[#F4EFE6] hover:text-[#050505] font-mono-tech text-xs sm:text-sm font-bold tracking-[0.16em] uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-[0_12px_34px_rgba(225,29,46,0.38)]"
                >
                  RSVP PRIORITY LIST <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
                <MagneticButton
                  onClick={() => scrollTo('packages')}
                  data-cursor="BOOK"
                  className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/[0.06] hover:bg-[#F4EFE6] text-[#F4EFE6] hover:text-[#050505] border border-white/15 backdrop-blur-md font-mono-tech text-xs sm:text-sm font-bold tracking-[0.16em] uppercase transition-colors cursor-pointer"
                >
                  CELEBRATE WITH US
                </MagneticButton>
              </div>
            </div>

            {/* Frameless Floating Glass Featured Event Poster */}
            {featuredEvent && (
              <div className="lg:col-span-5">
                <SpecularCard
                  accent={BRAND_RED}
                  data-cursor="FEATURED"
                  className="border-beam-card rounded-[32px]"
                  style={{ '--beam-color': BRAND_RED }}
                >
                  <article className="rounded-[32px] bg-[#0A0A0D] overflow-hidden group relative shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
                    <div className="relative aspect-[16/11] sm:aspect-[16/10] overflow-hidden bg-[#050507]">
                      <ClubImage
                        src={featuredEvent.bannerUrl}
                        alt={featuredEvent.title}
                        fallbackIndex={0}
                        accent={BRAND_RED}
                        width="1200"
                        height="750"
                        fetchpriority="high"
                        className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0D] via-[#0A0A0D]/35 to-transparent" />
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#E11D2E] text-white font-mono-tech text-[10px] font-bold tracking-widest uppercase shadow-lg">
                          {featuredEvent.status}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] tracking-widest uppercase text-[#F4EFE6]">
                          {featuredEvent.district}
                        </span>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 pb-6 -mt-8 relative z-10">
                      <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#E11D2E] uppercase">
                        {featuredEvent.date} · {featuredEvent.time} · 21+
                      </div>
                      <h2 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-[#F4EFE6]">
                        {featuredEvent.title}
                      </h2>
                      <div className="mt-1.5 flex items-center gap-2 font-mono-tech text-xs text-[#F4EFE6]/75">
                        <MapPin className="w-3.5 h-3.5 text-[#E11D2E] shrink-0" />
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
                          <SplitFlapDigit key={u.label} val={u.val} label={u.label} accent={BRAND_RED} />
                        ))}
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-2.5">
                        <button
                          onClick={() => openRsvp(featuredEvent.title)}
                          className="py-3.5 px-3 rounded-full bg-[#E11D2E] text-white hover:bg-[#F4EFE6] hover:text-[#050505] active:scale-[0.97] font-mono-tech text-[11px] font-bold tracking-widest uppercase transition-all cursor-pointer"
                        >
                          PRIORITY RSVP
                        </button>
                        <button
                          onClick={() => setDetailEvent(featuredEvent)}
                          className="py-3.5 px-3 rounded-full bg-white/[0.07] hover:bg-[#F4EFE6] text-[#F4EFE6] hover:text-[#050505] border border-white/[0.12] active:scale-[0.97] font-mono-tech text-[11px] font-bold tracking-widest uppercase transition-all cursor-pointer"
                        >
                          DETAILS
                        </button>
                      </div>
                    </div>
                  </article>
                </SpecularCard>
              </div>
            )}
          </div>

          {/* Seamless Floating Pill Marquee Ribbon (No Hard Box Bar) */}
          <div className="w-full py-5 overflow-hidden select-none">
            <div className="animate-marquee flex items-center gap-3">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-3 shrink-0 pr-3">
                  {MARQUEE_ITEMS.map((item, i) => (
                    <span
                      key={`${dup}-${i}`}
                      className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 font-mono-tech text-[11px] tracking-[0.2em] text-[#F4EFE6]/80 uppercase"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E11D2E]" />
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 2: UPCOMING EVENTS — MOBILE SNAP CAROUSEL + FRAMELESS POSTERS
        ================================================================== */}
        <section
          id="drops"
          aria-labelledby="drops-heading"
          className="py-16 sm:py-24 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.25em] text-[#E11D2E] uppercase mb-2">
                  CHICAGO CALENDAR
                </p>
                <MaskedReveal>
                  <h2
                    id="drops-heading"
                    className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight uppercase text-[#F4EFE6]"
                  >
                    UPCOMING EVENTS
                  </h2>
                </MaskedReveal>
              </div>

              {/* Mobile-First Horizontally Scrollable Pill Filter Tabs */}
              <div
                className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-1"
                role="tablist"
                aria-label="Filter events by vibe"
              >
                {['ALL', 'HOUSE', 'BOLLYWOOD', 'BAR CRAWLS', 'HIP-HOP'].map((tab) => {
                  const active = activeFilter === tab;
                  return (
                    <button
                      key={tab}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(tab)}
                      className={`shrink-0 px-4 py-2 rounded-full font-mono-tech text-[11px] font-bold tracking-[0.16em] uppercase transition-all cursor-pointer ${
                        active
                          ? 'bg-[#E11D2E] text-white shadow-[0_6px_20px_rgba(225,29,46,0.4)]'
                          : 'bg-white/[0.05] text-[#F4EFE6]/80 border border-white/10 hover:bg-white/[0.12]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="md:hidden flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#F4EFE6]/45 uppercase mb-3">
              <span>{filteredEvents.length} CHICAGO NIGHTS</span>
              <span>SWIPE TO EXPLORE →</span>
            </div>

            {/* Mobile: Native Snap-Scroll Deck | Desktop: Fluid 2-Col Editorial Grid */}
            <div className="flex md:grid md:grid-cols-2 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-4 md:pb-0 no-scrollbar">
              {filteredEvents.map((ev, evIdx) => (
                <article
                  key={ev.id}
                  data-cursor="EVENT"
                  className="w-[86vw] sm:w-[70vw] md:w-auto shrink-0 snap-center group relative rounded-[30px] glass-panel border border-white/10 hover:border-[#E11D2E]/60 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#050507]">
                      <ClubImage
                        src={ev.bannerUrl}
                        alt={ev.title}
                        fallbackIndex={evIdx}
                        accent={BRAND_RED}
                        width="1200"
                        height="750"
                        decoding="async"
                        className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0D] via-[#0A0A0D]/30 to-transparent" />
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          <span className="px-3 py-1 rounded-full bg-[#E11D2E] text-white font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                            {ev.genre}
                          </span>
                          <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] tracking-widest uppercase text-[#F4EFE6]">
                            {ev.district}
                          </span>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-[#F4EFE6] text-[#050505] font-mono-tech text-[10px] font-bold tracking-widest uppercase shrink-0">
                          {ev.status}
                        </span>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 pt-1 pb-5 -mt-6 relative z-10">
                      <div className="font-mono-tech text-[11px] tracking-[0.16em] text-[#E11D2E] uppercase">
                        {ev.date} · {ev.time} · 21+
                      </div>
                      <h3 className="mt-1.5 font-display font-extrabold text-2xl sm:text-[1.7rem] uppercase tracking-tight text-[#F4EFE6] leading-tight">
                        {ev.title}
                      </h3>
                      <div className="mt-2 font-mono-tech text-xs text-[#F4EFE6]/75 flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#E11D2E] shrink-0" />
                        <span>{ev.venue}</span>
                      </div>
                      <p className="mt-3 text-sm text-[#F4EFE6]/68 leading-relaxed">{ev.description}</p>

                      <div className="mt-5">
                        <div className="flex justify-between font-mono-tech text-[10px] tracking-widest text-[#F4EFE6]/55 uppercase mb-1.5">
                          <span>ROOM DEMAND</span>
                          <span className="text-[#E11D2E]">{ev.capacity || 80}% CLAIMED</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#E11D2E] to-[#FF5E6C]"
                            style={{ width: `${ev.capacity || 80}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-6 pt-2 flex items-center gap-2">
                    <button
                      onClick={() => openRsvp(ev.title)}
                      className="flex-1 py-3.5 px-4 rounded-full bg-[#E11D2E] text-white hover:bg-[#F4EFE6] hover:text-[#050505] font-mono-tech text-[11px] font-bold tracking-widest uppercase transition-colors cursor-pointer"
                    >
                      PRIORITY RSVP
                    </button>
                    <button
                      onClick={() => setDetailEvent(ev)}
                      className="py-3.5 px-4 rounded-full bg-white/[0.07] hover:bg-[#F4EFE6] text-[#F4EFE6] hover:text-[#050505] font-mono-tech text-[11px] font-bold tracking-widest uppercase transition-colors cursor-pointer"
                    >
                      DETAILS
                    </button>
                    <button
                      onClick={() => handleShareEvent(ev)}
                      className="w-11 h-11 rounded-full bg-white/[0.06] border border-white/10 hover:border-[#E11D2E] hover:text-[#E11D2E] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      aria-label={`Copy group chat invite for ${ev.title}`}
                    >
                      {copiedId === ev.id ? (
                        <Check className="w-4 h-4 text-[#E11D2E]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 3: WHAT WE DO — SCULPTED FLOATING OFF-WHITE EDITORIAL SHEET
        ================================================================== */}
        <section
          id="what-we-do"
          aria-labelledby="what-we-do-heading"
          className="px-2 sm:px-4 lg:px-6 py-4 scroll-mt-20"
        >
          <div className="max-w-[1440px] mx-auto rounded-[36px] sm:rounded-[52px] bg-[#F4EFE6] text-[#050505] py-16 sm:py-24 px-5 sm:px-10 lg:px-14 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
                <div>
                  <p className="font-mono-tech text-xs font-bold tracking-[0.25em] text-[#E11D2E] uppercase mb-2">
                    WHAT WE DO
                  </p>
                  <MaskedReveal>
                    <h2
                      id="what-we-do-heading"
                      className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight uppercase leading-[0.9]"
                    >
                      EVERY KIND OF NIGHT
                    </h2>
                  </MaskedReveal>
                </div>
                <p className="max-w-sm text-sm sm:text-base text-black/65 leading-relaxed">
                  Curated formats across Chicago—designed for crowds who want more than a standard
                  weekend plan.
                </p>
              </div>

              {/* Fluid Unboxed Editorial Bento Strips (No Hard Black Wireframe Boxes) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {WHAT_WE_DO_ITEMS.map((item) => (
                  <article
                    key={item.title}
                    className="group rounded-[28px] bg-white/80 hover:bg-[#050505] hover:text-[#F4EFE6] p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between min-h-[185px] sm:min-h-[215px] shadow-[0_8px_30px_rgba(5,5,5,0.05)] hover:shadow-[0_24px_50px_rgba(5,5,5,0.22)] hover:-translate-y-1"
                  >
                    <div>
                      <div className="w-8 h-1 rounded-full bg-[#E11D2E] mb-5 transition-all duration-300 group-hover:w-14" />
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight leading-none">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-[15px] text-black/68 group-hover:text-[#F4EFE6]/72 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 4: CELEBRATE WITH US — MOBILE SNAP DECK + TACTILE ADD-ON PILLS
            (STRICTLY "INQUIRE FOR PRICING" — ZERO TABLE PRICES)
        ================================================================== */}
        <section
          id="packages"
          aria-labelledby="packages-heading"
          className="py-16 sm:py-24 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14 sm:space-y-20">
            {/* Core Service Packages */}
            <div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
                <div>
                  <p className="font-mono-tech text-[11px] tracking-[0.25em] text-[#E11D2E] uppercase mb-2">
                    PACKAGES &amp; SERVICES
                  </p>
                  <MaskedReveal>
                    <h2
                      id="packages-heading"
                      className="font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tight leading-[0.92] text-[#F4EFE6]"
                    >
                      CELEBRATE WITH US
                    </h2>
                  </MaskedReveal>
                </div>
                <span className="md:hidden font-mono-tech text-[10px] tracking-[0.2em] text-[#F4EFE6]/45 uppercase">
                  SWIPE PACKAGES →
                </span>
              </div>

              <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-4 md:pb-0 no-scrollbar">
                {SERVICE_PACKAGES.map((pkg) => {
                  const selected = conciergeForm.packageName === pkg.title;
                  return (
                    <article
                      key={pkg.id}
                      data-cursor="INQUIRE"
                      className={`w-[84vw] sm:w-[66vw] md:w-auto shrink-0 snap-center rounded-[30px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
                        selected
                          ? 'bg-gradient-to-b from-[#E11D2E]/20 to-[#0C0C10] border border-[#E11D2E]/75 shadow-[0_20px_50px_rgba(225,29,46,0.2)]'
                          : 'glass-panel border border-white/10 hover:border-white/30'
                      }`}
                    >
                      <div>
                        <span className="inline-flex px-3 py-1 rounded-full bg-[#E11D2E]/15 border border-[#E11D2E]/35 font-mono-tech text-[10px] font-bold tracking-[0.18em] text-[#E11D2E] uppercase mb-4">
                          INQUIRE FOR PRICING
                        </span>
                        <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight leading-[0.96] text-[#F4EFE6]">
                          {pkg.title}
                        </h3>
                        <p className="mt-3 text-sm text-[#F4EFE6]/72 leading-relaxed">
                          {pkg.desc}
                        </p>
                        <div className="mt-4 pt-3.5 border-t border-white/10 font-mono-tech text-[11px] text-[#F4EFE6]/55">
                          {pkg.includes}
                        </div>
                      </div>

                      <div className="mt-6">
                        <MagneticButton
                          type="button"
                          onClick={() => handleSelectPackage(pkg.title)}
                          className={`w-full py-3.5 px-4 rounded-full font-mono-tech text-[11px] font-bold tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#F4EFE6] text-[#050505]'
                              : 'bg-[#E11D2E] text-white hover:bg-[#F4EFE6] hover:text-[#050505]'
                          }`}
                        >
                          {selected ? 'SELECTED — CUSTOMIZE BELOW' : 'ASK ABOUT THIS'}
                        </MagneticButton>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Tactile Pill-Based Add-Ons Selector (Mobile-First, Zero Box Grid Fatigue) */}
            <div className="rounded-[32px] glass-panel border border-white/10 p-6 sm:p-9">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <p className="font-mono-tech text-[11px] tracking-[0.25em] text-[#E11D2E] uppercase mb-1">
                    ADD-ONS · INQUIRE FOR PRICING
                  </p>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-[#F4EFE6]">
                    ELEVATE ANY PACKAGE
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#F4EFE6]/60">
                  Tap any add-on to attach it directly to your brief.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ADD_ON_ITEMS.map((addon) => {
                  const active = conciergeForm.addOns.includes(addon.title);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => handleToggleAddOn(addon.title)}
                      className={`text-left p-4 sm:p-5 rounded-2xl transition-all cursor-pointer flex items-start justify-between gap-3 ${
                        active
                          ? 'bg-[#E11D2E]/20 border border-[#E11D2E] shadow-[0_8px_28px_rgba(225,29,46,0.2)]'
                          : 'bg-white/[0.04] border border-white/10 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div>
                        <div className="font-display font-extrabold text-lg uppercase tracking-tight text-[#F4EFE6]">
                          {addon.title}
                        </div>
                        <p className="mt-1 text-xs sm:text-sm text-[#F4EFE6]/65 leading-snug">
                          {addon.desc}
                        </p>
                        <div className="mt-2 font-mono-tech text-[9px] font-bold tracking-[0.18em] text-[#E11D2E] uppercase">
                          {active ? 'ATTACHED TO BRIEF' : 'INQUIRE FOR PRICING'}
                        </div>
                      </div>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors mt-0.5 ${
                          active
                            ? 'bg-[#E11D2E] text-white'
                            : 'bg-white/[0.08] text-white/60'
                        }`}
                      >
                        {active ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fluid Concierge Inquiry Builder (No Prices Displayed) */}
            <div id="inquire" className="scroll-mt-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <p className="font-mono-tech text-[11px] tracking-[0.25em] text-[#E11D2E] uppercase">
                    DIRECT CONCIERGE
                  </p>
                  <MaskedReveal>
                    <h3 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight leading-[0.94] text-[#F4EFE6]">
                      BUILD YOUR CHICAGO NIGHT.
                    </h3>
                  </MaskedReveal>
                  <p className="text-[#F4EFE6]/70 text-sm sm:text-base leading-relaxed">
                    Every VIP table, venue rental, yacht charter, and private production is quoted
                    directly around your date, guest count, and room preferences.
                  </p>

                  <div className="rounded-[26px] p-5 sm:p-6 bg-gradient-to-br from-[#E11D2E]/15 via-white/[0.04] to-transparent border border-[#E11D2E]/30 space-y-2.5">
                    <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[#E11D2E] uppercase">
                      LIVE BRIEF SUMMARY
                    </div>
                    <div className="font-display font-extrabold text-2xl text-[#F4EFE6] uppercase">
                      {conciergeForm.packageName}
                    </div>
                    <div className="font-mono-tech text-[11px] text-[#F4EFE6]/70">
                      {conciergeForm.guests} GUESTS · {conciergeForm.district.toUpperCase()}, CHICAGO
                    </div>
                    {conciergeForm.addOns.length > 0 && (
                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {conciergeForm.addOns.map((a) => (
                          <span
                            key={a}
                            className="px-2.5 py-1 rounded-full bg-[#E11D2E]/20 border border-[#E11D2E]/40 font-mono-tech text-[10px] text-[#F4EFE6]"
                          >
                            + {a}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="pt-1 font-mono-tech text-[10px] tracking-widest text-[#F4EFE6]/50 uppercase">
                      CUSTOM QUOTE · INQUIRE FOR PRICING
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <SpecularCard
                    accent={BRAND_RED}
                    enableTilt={false}
                    className="border-beam-card rounded-[32px]"
                    style={{ '--beam-color': BRAND_RED }}
                  >
                    <div className="rounded-[32px] bg-[#0B0B0F] p-5 sm:p-8 space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="concierge-pkg"
                            className="block font-mono-tech text-[10px] tracking-widest text-[#F4EFE6]/55 uppercase mb-1.5 pl-1"
                          >
                            SERVICE / PACKAGE
                          </label>
                          <select
                            id="concierge-pkg"
                            value={conciergeForm.packageName}
                            onChange={(e) =>
                              setConciergeForm({ ...conciergeForm, packageName: e.target.value })
                            }
                            className="w-full rounded-2xl bg-white/[0.06] border border-white/[0.12] px-4 py-3.5 font-mono-tech text-xs text-[#F4EFE6] focus:border-[#E11D2E] focus:outline-none"
                          >
                            {SERVICE_PACKAGES.map((p) => (
                              <option key={p.id} value={p.title} className="bg-[#0A0A0D]">
                                {p.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="concierge-district"
                            className="block font-mono-tech text-[10px] tracking-widest text-[#F4EFE6]/55 uppercase mb-1.5 pl-1"
                          >
                            CHICAGO NEIGHBORHOOD
                          </label>
                          <select
                            id="concierge-district"
                            value={conciergeForm.district}
                            onChange={(e) =>
                              setConciergeForm({ ...conciergeForm, district: e.target.value })
                            }
                            className="w-full rounded-2xl bg-white/[0.06] border border-white/[0.12] px-4 py-3.5 font-mono-tech text-xs text-[#F4EFE6] focus:border-[#E11D2E] focus:outline-none"
                          >
                            {CHICAGO_DISTRICTS.map((d) => (
                              <option key={d} value={d} className="bg-[#0A0A0D]">
                                {d}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                        <div className="flex justify-between font-mono-tech text-xs mb-2">
                          <label htmlFor="concierge-guests" className="text-[#F4EFE6]/65">
                            ESTIMATED GROUP SIZE
                          </label>
                          <span className="text-[#E11D2E] font-bold">
                            {conciergeForm.guests} GUESTS
                          </span>
                        </div>
                        <input
                          id="concierge-guests"
                          type="range"
                          min="4"
                          max="100"
                          value={conciergeForm.guests}
                          onChange={(e) =>
                            setConciergeForm({ ...conciergeForm, guests: Number(e.target.value) })
                          }
                          className="w-full accent-[#E11D2E]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          aria-label="Your Name"
                          placeholder="YOUR NAME"
                          value={conciergeForm.name}
                          onChange={(e) =>
                            setConciergeForm({ ...conciergeForm, name: e.target.value })
                          }
                          className="rounded-2xl bg-white/[0.06] border border-white/[0.12] px-4 py-3.5 text-xs font-mono-tech text-[#F4EFE6] placeholder:text-white/40 focus:border-[#E11D2E] focus:outline-none"
                        />
                        <input
                          type="text"
                          aria-label="Phone or Instagram Handle"
                          placeholder="PHONE OR @IG"
                          value={conciergeForm.contact}
                          onChange={(e) =>
                            setConciergeForm({ ...conciergeForm, contact: e.target.value })
                          }
                          className="rounded-2xl bg-white/[0.06] border border-white/[0.12] px-4 py-3.5 text-xs font-mono-tech text-[#F4EFE6] placeholder:text-white/40 focus:border-[#E11D2E] focus:outline-none"
                        />
                        <input
                          type="text"
                          aria-label="Target Date"
                          placeholder="DATE (OPTIONAL)"
                          value={conciergeForm.eventDate}
                          onChange={(e) =>
                            setConciergeForm({ ...conciergeForm, eventDate: e.target.value })
                          }
                          className="rounded-2xl bg-white/[0.06] border border-white/[0.12] px-4 py-3.5 text-xs font-mono-tech text-[#F4EFE6] placeholder:text-white/40 focus:border-[#E11D2E] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <MagneticButton
                          type="button"
                          onClick={handleConciergeEmail}
                          data-cursor="SEND BRIEF"
                          className="py-4 px-5 rounded-full bg-[#E11D2E] text-white hover:bg-[#F4EFE6] hover:text-[#050505] font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <Mail className="w-4 h-4" /> SEND INQUIRY
                        </MagneticButton>
                        <button
                          type="button"
                          onClick={() =>
                            copyText(
                              buildConciergeSummary(),
                              'INQUIRY BRIEF COPIED TO CLIPBOARD',
                              BRAND_RED
                            )
                          }
                          className="py-4 px-5 rounded-full bg-white/[0.06] border border-white/15 text-[#F4EFE6] hover:bg-[#F4EFE6] hover:text-[#050505] active:scale-[0.97] font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all cursor-pointer"
                        >
                          <Copy className="w-4 h-4" /> COPY BRIEF
                        </button>
                      </div>
                    </div>
                  </SpecularCard>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 5: PAST EVENTS VISUAL ARCHIVE — EDGE-TO-EDGE FILMSTRIP
        ================================================================== */}
        <section
          id="archive"
          aria-labelledby="archive-heading"
          className="py-16 sm:py-24 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.25em] text-[#E11D2E] uppercase mb-2">
                  PAST EVENTS
                </p>
                <MaskedReveal>
                  <h2
                    id="archive-heading"
                    className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight uppercase text-[#F4EFE6]"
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
                className="self-start sm:self-auto px-5 py-3 rounded-full bg-white/[0.07] hover:bg-[#E11D2E] text-[#F4EFE6] border border-white/[0.12] font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center gap-2 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                {INSTAGRAM_HANDLE}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="sm:hidden font-mono-tech text-[10px] tracking-[0.2em] text-[#F4EFE6]/45 uppercase mb-3">
              SWIPE ARCHIVE · TAP FOR FULL COLOR →
            </div>

            {/* Mobile: Swipeable Rounded Filmstrip | Desktop: Fluid Asymmetric Collage */}
            <VelocitySkewGrid className="flex sm:grid sm:grid-cols-2 md:grid-cols-4 gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 sm:pb-0 no-scrollbar sm:auto-rows-[245px]">
              {archive.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  data-cursor="FULL COLOR"
                  onClick={() => setLightboxIdx(idx)}
                  className={`w-[78vw] h-[340px] sm:w-full sm:h-full shrink-0 snap-center group block relative min-h-[245px] rounded-[26px] overflow-hidden bg-[#0B0B0D] text-left cursor-pointer transition-all hover:shadow-[0_18px_48px_rgba(225,29,46,0.28)] ${
                    photo.span || 'md:col-span-1 md:row-span-1'
                  }`}
                  aria-label={`Open full color photo: ${photo.caption}`}
                >
                  <RadialColorClubPhoto
                    src={photo.url}
                    alt={photo.caption}
                    fallbackIndex={idx + 1}
                    accent={BRAND_RED}
                  />
                  <span className="relative z-10 inline-block m-3.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[#F4EFE6] font-mono-tech text-[9px] font-bold tracking-widest uppercase">
                    {photo.category}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 z-10 p-4 bg-gradient-to-t from-black/95 via-black/65 to-transparent">
                    <div className="font-mono-tech text-[10px] tracking-widest text-[#E11D2E]">
                      {photo.date}
                    </div>
                    <div className="font-display font-bold text-sm sm:text-base uppercase tracking-tight text-[#F4EFE6]">
                      {photo.caption}
                    </div>
                  </div>
                </button>
              ))}
            </VelocitySkewGrid>
          </div>
        </section>

        {/* ==================================================================
            SECTION 6: WHO WE ARE — OPEN EDITORIAL MANIFESTO IN NEGATIVE SPACE
        ================================================================== */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="py-16 sm:py-28 scroll-mt-20 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="font-mono-tech text-[11px] tracking-[0.25em] text-[#E11D2E] uppercase">
                WHO WE ARE
              </p>
              <MaskedReveal>
                <h2
                  id="about-heading"
                  className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-tight leading-[0.94] text-[#F4EFE6]"
                >
                  MORE THAN JUST A NIGHT OUT.
                </h2>
              </MaskedReveal>

              <div className="pl-5 border-l-2 border-[#E11D2E] space-y-1.5">
                <p className="font-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight text-[#F4EFE6]">
                  Beyond the ordinary. Outside the expected.
                </p>
                <p className="font-mono-tech text-xs tracking-[0.22em] text-[#E11D2E] uppercase">
                  WELCOME TO OFFLIST.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-[#F4EFE6]/78 text-[15px] sm:text-lg leading-relaxed">
              <p className="text-[#F4EFE6] text-lg sm:text-xl font-medium leading-relaxed">
                OFFLIST is a Chicago-based nightlife, entertainment, and event production brand
                built for those who want more than just a night out.
              </p>
              <p>
                We curate unforgettable experiences that bring people together through music,
                culture, and nightlife. From exclusive parties and immersive themed events to
                citywide bar crawls and venue takeovers, we’re redefining how Chicago goes out.
              </p>
              <p>
                At our core, OFFLIST is about connection, creativity, and creating moments worth
                remembering. We bring together passionate people, exceptional talent, and some of
                the city’s most exciting destinations to deliver experiences that go beyond the
                ordinary.
              </p>
              <p>
                We’re not just throwing events. We’re building a community, shaping nightlife
                culture, and creating a lifestyle around unforgettable experiences.
              </p>
            </div>
          </div>

          {/* Flowing Unboxed Partner Venue Ribbon */}
          <div className="mt-14 pt-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-4 font-mono-tech text-[10px] tracking-[0.24em] text-[#F4EFE6]/45 uppercase">
              CHICAGO ROOMS &amp; PARTNER VENUES
            </div>
            <div className="overflow-hidden select-none">
              <div className="animate-marquee-slow flex items-center gap-3">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-3 shrink-0 pr-3">
                    {CHICAGO_PARTNER_VENUES.map((v) => (
                      <span
                        key={`${dup}-${v}`}
                        className="px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/10 font-mono-tech text-xs tracking-wider text-[#F4EFE6]/85 uppercase"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 7: GET ON THE LIST & WEBSITE QR — SCULPTED OFF-WHITE SHEET
        ================================================================== */}
        <section
          id="drop-list"
          aria-labelledby="droplist-heading"
          className="px-2 sm:px-4 lg:px-6 py-4 scroll-mt-20"
        >
          <div className="max-w-[1440px] mx-auto rounded-[36px] sm:rounded-[52px] bg-[#F4EFE6] text-[#050505] py-14 sm:py-20 px-5 sm:px-10 lg:px-14">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-tech text-xs font-bold tracking-[0.25em] text-[#E11D2E] uppercase">
                    GET ON THE LIST
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#050505] text-[#F4EFE6] font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                    FIRST ACCESS
                  </span>
                </div>
                <MaskedReveal>
                  <h2
                    id="droplist-heading"
                    className="font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tight leading-[0.9]"
                  >
                    NEVER MISS THE DROP.
                  </h2>
                </MaskedReveal>
                <p className="text-black/70 text-[15px] sm:text-base leading-relaxed max-w-xl">
                  Get early access to Chicago parties, Bollywood nights, House sessions, citywide
                  bar crawls, and secret venue announcements directly from {OFFICIAL_EMAIL}.
                </p>

                {/* Unified Floating Pill Input + Submit Bar */}
                <form
                  onSubmit={handleSubscribe}
                  className="pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-2 sm:p-2 sm:rounded-full sm:bg-white sm:shadow-[0_14px_40px_rgba(5,5,5,0.08)] max-w-xl"
                >
                  <input
                    type="email"
                    required
                    aria-label="Email address to Get On The List"
                    placeholder="ENTER YOUR EMAIL *"
                    value={subEmail}
                    onChange={(e) => setSubEmail(e.target.value)}
                    className="flex-1 px-5 py-4 sm:py-3.5 rounded-full bg-white sm:bg-transparent font-mono-tech text-xs text-[#050505] placeholder:text-black/45 focus:outline-none shadow-sm sm:shadow-none"
                  />
                  <MagneticButton
                    type="submit"
                    data-cursor="JOIN"
                    className="px-7 py-4 sm:py-3.5 rounded-full bg-[#E11D2E] text-white hover:bg-[#050505] font-mono-tech text-xs font-bold tracking-[0.16em] uppercase transition-colors cursor-pointer shrink-0"
                  >
                    JOIN LIST →
                  </MagneticButton>
                </form>

                {subConfirmed && (
                  <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#050505] text-[#F4EFE6] font-mono-tech text-xs">
                    <CheckCircle2 className="w-4 h-4 text-[#E11D2E] shrink-0" />
                    <span>Confirmed. Watch for dispatches from {OFFICIAL_EMAIL}.</span>
                  </div>
                )}
              </div>

              {/* Sleek Sculpted Dark QR Pass Card */}
              <div
                data-cursor="SCAN QR"
                className="lg:col-span-5 rounded-[32px] bg-[#050505] text-[#F4EFE6] p-6 sm:p-8 shadow-[0_24px_60px_rgba(5,5,5,0.22)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#E11D2E] uppercase">
                      OFFICIAL SITE PASS
                    </span>
                    <QrCode className="w-4 h-4 text-white/55" />
                  </div>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight">
                    SCAN FOR INSTANT ACCESS
                  </h3>
                  <p className="mt-1.5 font-mono-tech text-[11px] text-[#F4EFE6]/60 leading-relaxed">
                    Share on flyers, club screens, or group chats to open {SITE_URL.replace('https://', '')}.
                  </p>

                  <div className="mt-5 flex justify-center">
                    <div className="rounded-2xl bg-white p-3.5 shadow-[0_12px_36px_rgba(225,29,46,0.22)]">
                      <ScannableQR value={SITE_URL} size={156} />
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => downloadQrPng(SITE_URL, 'offlist-website-qr.png')}
                    className="py-3 px-3 rounded-full bg-[#F4EFE6] text-[#050505] hover:bg-[#E11D2E] hover:text-white font-mono-tech text-[11px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> SAVE PNG
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText(SITE_URL, 'WEBSITE LINK COPIED', BRAND_RED)}
                    className="py-3 px-3 rounded-full bg-white/[0.08] hover:bg-[#F4EFE6] hover:text-[#050505] font-mono-tech text-[11px] font-bold tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" /> COPY LINK
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SECTION 8: AIRY BORDERLESS FAQ ACCORDION
        ================================================================== */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="py-16 sm:py-24"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <p className="font-mono-tech text-[11px] tracking-[0.25em] text-[#E11D2E] uppercase mb-2">
              FREQUENTLY ASKED
            </p>
            <MaskedReveal>
              <h2
                id="faq-heading"
                className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight mb-8 text-[#F4EFE6]"
              >
                CHICAGO NIGHTLIFE &amp; DOOR FAQ
              </h2>
            </MaskedReveal>

            <div className="space-y-3">
              {INITIAL_FAQS.map((item, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-3xl transition-colors ${
                      open
                        ? 'bg-white/[0.06] border border-white/15'
                        : 'bg-white/[0.025] border border-white/[0.06] hover:bg-white/[0.045]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                      aria-expanded={open}
                      className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="font-display font-bold text-base sm:text-lg uppercase text-[#F4EFE6] group-hover:text-[#E11D2E] transition-colors">
                        {item.q}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          open
                            ? 'bg-[#E11D2E] text-white rotate-180'
                            : 'bg-white/[0.08] text-white/60'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                    {open && (
                      <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-[#F4EFE6]/72 leading-relaxed">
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
          FOOTER (CLEAN VOLUMETRIC BG + PILL LINKS + MADE WITH ♥ IN CHICAGO)
      ==================================================================== */}
      <footer className="bg-transparent pt-12 pb-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <OfflistWordmark className="h-8 sm:h-9 w-auto" />
            <div className="font-mono-tech text-[11px] text-[#F4EFE6]/50 mt-2">
              RIVER NORTH · WEST LOOP · GOLD COAST · FULTON MARKET · CHICAGO
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setQrModalOpen(true)}
              className="px-4 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.12] hover:bg-white/[0.12] font-mono-tech text-xs tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5" /> WEBSITE QR
            </button>
            <a
              href={`mailto:${OFFICIAL_EMAIL}`}
              className="px-4 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.12] hover:border-[#E11D2E] hover:text-[#E11D2E] font-mono-tech text-xs tracking-wider flex items-center gap-2 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" /> {OFFICIAL_EMAIL}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-[#F4EFE6] text-[#050505] hover:bg-[#E11D2E] hover:text-white font-mono-tech text-xs font-bold tracking-wider flex items-center gap-2 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" /> {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-tech text-[11px] text-[#F4EFE6]/45">
          <span onClick={handleFooterSecretTap} className="select-none cursor-default">
            © 2026 OFFLIST PRESENTS. ALL RIGHTS RESERVED.
          </span>
          <span className="tracking-[0.2em] uppercase text-[#F4EFE6]/80">
            MADE WITH <span className="text-[#E11D2E]">♥</span> IN CHICAGO
          </span>
          <span>21+ WITH VALID GOVERNMENT ID</span>
        </div>
      </footer>

      {/* ====================================================================
          FLOATING NATIVE-APP MOBILE PILL DOCK
      ==================================================================== */}
      <div className="sm:hidden fixed bottom-4 inset-x-4 z-40 rounded-full bg-[#0C0C10]/85 backdrop-blur-2xl border border-white/15 p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.85)] grid grid-cols-3 gap-1.5">
        <button
          onClick={() => openRsvp(featuredEvent?.title)}
          className="py-3 rounded-full bg-[#E11D2E] text-white font-mono-tech text-[11px] font-bold tracking-widest uppercase cursor-pointer"
        >
          RSVP
        </button>
        <button
          onClick={() => scrollTo('drops')}
          className="py-3 rounded-full bg-white/[0.06] text-[#F4EFE6] font-mono-tech text-[11px] font-bold tracking-widest uppercase cursor-pointer"
        >
          EVENTS
        </button>
        <button
          onClick={() => scrollTo('packages')}
          className="py-3 rounded-full bg-white/[0.06] text-[#F4EFE6] font-mono-tech text-[11px] font-bold tracking-widest uppercase cursor-pointer"
        >
          INQUIRE
        </button>
      </div>

      {/* ====================================================================
          WEBSITE QR PASS BOTTOM SHEET / MODAL
      ==================================================================== */}
      {qrModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-end sm:items-center justify-center sm:p-4"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="modal-sheet w-full sm:max-w-sm rounded-t-[32px] sm:rounded-[32px] bg-[#0B0B0F] border-t sm:border border-white/15 p-6 pb-8 sm:pb-6 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:hidden w-10 h-1 rounded-full bg-white/25 mx-auto mb-5" />
            <button
              onClick={() => setQrModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/[0.08] hover:bg-[#F4EFE6] hover:text-[#050505] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Close Website QR Modal"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex justify-center mb-3">
              <OfflistWordmark className="h-7 w-auto" showPresents={false} />
            </div>
            <p className="font-mono-tech text-[11px] text-[#F4EFE6]/60 mt-1 mb-5">
              SCAN TO OPEN OFFLISTPRESENTS.COM
            </p>
            <div className="rounded-2xl bg-white p-4 inline-block shadow-[0_12px_36px_rgba(225,29,46,0.22)]">
              <ScannableQR value={SITE_URL} size={200} />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              <button
                onClick={() => downloadQrPng(SITE_URL, 'offlist-website-qr.png')}
                className="py-3.5 rounded-full bg-[#F4EFE6] text-[#050505] hover:bg-[#E11D2E] hover:text-white font-mono-tech text-xs font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> PNG
              </button>
              <button
                onClick={() => copyText(SITE_URL, 'SITE URL COPIED', BRAND_RED)}
                className="py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] font-mono-tech text-xs font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Copy className="w-3.5 h-3.5" /> COPY LINK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          EVENT DETAILS BOTTOM SHEET / MODAL
      ==================================================================== */}
      {detailEvent && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-end sm:items-center justify-center sm:p-4 overflow-y-auto"
          onClick={() => setDetailEvent(null)}
        >
          <div
            className="modal-sheet w-full sm:max-w-xl rounded-t-[32px] sm:rounded-[32px] bg-[#0B0B0F] border-t sm:border border-white/15 overflow-hidden sm:my-8 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#050507]">
              <ClubImage
                src={detailEvent.bannerUrl}
                alt={detailEvent.title}
                fallbackIndex={0}
                accent={BRAND_RED}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-transparent to-black/30" />
              <button
                onClick={() => setDetailEvent(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white hover:bg-[#F4EFE6] hover:text-[#050505] flex items-center justify-center cursor-pointer"
                aria-label="Close Event Details"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3 left-5 px-3 py-1 rounded-full bg-[#E11D2E] text-white font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                {detailEvent.genreLabel || detailEvent.genre}
              </span>
            </div>

            <div className="p-6 pb-8 sm:pb-6 space-y-4">
              <div>
                <div className="font-mono-tech text-[11px] text-[#E11D2E] uppercase">
                  {detailEvent.date} · {detailEvent.time} · 21+
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase mt-1 text-[#F4EFE6]">
                  {detailEvent.title}
                </h3>
              </div>

              <div className="space-y-2 font-mono-tech text-xs text-[#F4EFE6]/85">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E11D2E] shrink-0" />
                  <span>
                    {detailEvent.venue} — {detailEvent.address}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-[#E11D2E] shrink-0" />
                  <span>LINEUP: {detailEvent.lineup}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F4EFE6] shrink-0" />
                  <span>DRESS CODE: {detailEvent.dressCode}</span>
                </div>
              </div>

              <p className="text-sm text-[#F4EFE6]/72 leading-relaxed">{detailEvent.description}</p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  onClick={() => openRsvp(detailEvent.title)}
                  className="py-3.5 px-4 rounded-full bg-[#E11D2E] text-white hover:bg-[#F4EFE6] hover:text-[#050505] font-mono-tech text-xs font-bold tracking-widest uppercase cursor-pointer transition-colors"
                >
                  PRIORITY RSVP
                </button>
                <button
                  onClick={() => handleShareEvent(detailEvent)}
                  className="py-3.5 px-4 rounded-full bg-white/[0.08] hover:bg-white/[0.16] font-mono-tech text-xs font-bold tracking-widest uppercase cursor-pointer transition-colors"
                >
                  COPY INVITE
                </button>
                {detailEvent.ticketUrl && (
                  <a
                    href={detailEvent.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-4 rounded-full bg-[#F4EFE6] text-[#050505] hover:bg-[#E11D2E] hover:text-white font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-1 transition-colors"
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
          PRIORITY RSVP BOTTOM SHEET + 3D SCANNABLE QR PASS
      ==================================================================== */}
      {rsvpModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-end sm:items-center justify-center sm:p-4 overflow-y-auto"
          onClick={() => setRsvpModalOpen(false)}
        >
          <div
            className="modal-sheet w-full sm:max-w-lg rounded-t-[32px] sm:rounded-[32px] bg-[#0B0B0F] border-t sm:border border-white/15 p-6 sm:p-8 pb-8 relative sm:my-8 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:hidden w-10 h-1 rounded-full bg-white/25 mx-auto mb-5" />
            <button
              onClick={() => setRsvpModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/[0.08] hover:bg-[#F4EFE6] hover:text-[#050505] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Close RSVP Modal"
            >
              <X className="w-4 h-4" />
            </button>

            {!generatedPass ? (
              <form onSubmit={handleRsvpSubmit} className="space-y-4">
                <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#E11D2E] uppercase">
                  PRIORITY REGISTRATION
                </p>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase text-[#F4EFE6]">
                  LOCK YOUR OFFLIST PASS
                </h3>

                <div>
                  <label
                    htmlFor="rsvp-event"
                    className="block font-mono-tech text-[10px] tracking-widest text-[#F4EFE6]/55 uppercase mb-1.5 pl-1"
                  >
                    SELECT EVENT
                  </label>
                  <select
                    id="rsvp-event"
                    value={rsvpForm.eventTitle}
                    onChange={(e) => setRsvpForm({ ...rsvpForm, eventTitle: e.target.value })}
                    className="w-full rounded-2xl bg-white/[0.06] border border-white/[0.12] px-4 py-3.5 font-mono-tech text-xs text-[#F4EFE6] focus:border-[#E11D2E] focus:outline-none"
                  >
                    {events.map((ev) => (
                      <option key={ev.id} value={ev.title} className="bg-[#0A0A0D]">
                        {ev.title} ({ev.date})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block font-mono-tech text-[10px] tracking-widest text-[#F4EFE6]/55 uppercase mb-1.5 pl-1"
                    >
                      FULL NAME *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      required
                      placeholder="Aanya Sharma"
                      value={rsvpForm.name}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, name: e.target.value })}
                      className="w-full rounded-2xl bg-white/[0.06] border border-white/[0.12] px-4 py-3 text-sm text-[#F4EFE6] placeholder:text-white/35 focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rsvp-email"
                      className="block font-mono-tech text-[10px] tracking-widest text-[#F4EFE6]/55 uppercase mb-1.5 pl-1"
                    >
                      EMAIL *
                    </label>
                    <input
                      id="rsvp-email"
                      type="email"
                      required
                      placeholder="you@domain.com"
                      value={rsvpForm.email}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, email: e.target.value })}
                      className="w-full rounded-2xl bg-white/[0.06] border border-white/[0.12] px-4 py-3 text-sm text-[#F4EFE6] placeholder:text-white/35 focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="rsvp-phone"
                      className="block font-mono-tech text-[10px] tracking-widest text-[#F4EFE6]/55 uppercase mb-1.5 pl-1"
                    >
                      PHONE (OPTIONAL)
                    </label>
                    <input
                      id="rsvp-phone"
                      type="tel"
                      placeholder="312-555-0199"
                      value={rsvpForm.phone}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, phone: e.target.value })}
                      className="w-full rounded-2xl bg-white/[0.06] border border-white/[0.12] px-4 py-3 text-sm text-[#F4EFE6] placeholder:text-white/35 focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rsvp-vibe"
                      className="block font-mono-tech text-[10px] tracking-widest text-[#F4EFE6]/55 uppercase mb-1.5 pl-1"
                    >
                      FAVORITE NIGHT
                    </label>
                    <select
                      id="rsvp-vibe"
                      value={rsvpForm.vibe}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, vibe: e.target.value })}
                      className="w-full rounded-2xl bg-white/[0.06] border border-white/[0.12] px-4 py-3.5 font-mono-tech text-xs text-[#F4EFE6] focus:border-[#E11D2E] focus:outline-none"
                    >
                      {['House', 'Bollywood', 'Bar Crawl', 'Hip-Hop', 'Day Party'].map((v) => (
                        <option key={v} value={v} className="bg-[#0A0A0D]">
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block font-mono-tech text-[10px] tracking-widest text-[#F4EFE6]/55 uppercase mb-1.5 pl-1">
                    ADDITIONAL GUESTS
                  </span>
                  <div className="grid grid-cols-5 gap-2">
                    {['+0', '+1', '+2', '+3', '+4'].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setRsvpForm({ ...rsvpForm, partySize: sz })}
                        className={`py-2.5 rounded-full font-mono-tech text-xs font-bold transition-colors cursor-pointer ${
                          rsvpForm.partySize === sz
                            ? 'bg-[#E11D2E] text-white'
                            : 'bg-white/[0.06] text-[#F4EFE6] border border-white/10 hover:bg-white/[0.12]'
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
                  className="w-full py-4 rounded-full bg-[#E11D2E] text-white hover:bg-[#F4EFE6] hover:text-[#050505] font-mono-tech text-xs font-bold tracking-[0.2em] uppercase transition-colors cursor-pointer"
                >
                  {rsvpSubmitting ? 'GENERATING SCANNABLE PASS...' : 'CONFIRM PRIORITY RSVP'}
                </button>
              </form>
            ) : (
              <div className="space-y-5">
                <div className="text-center">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E11D2E] text-white font-mono-tech text-[10px] font-bold tracking-widest uppercase">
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
                  className="p-[2px] rounded-[26px] holo-border transition-transform duration-150"
                >
                  <div className="rounded-[24px] bg-[#050505] p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3 border-b border-white/15 pb-4">
                      <div>
                        <OfflistWordmark className="h-6 w-auto" showPresents={false} />
                        <div className="font-mono-tech text-[10px] text-[#F4EFE6]/60 uppercase mt-1.5">
                          {generatedPass.eventTitle}
                        </div>
                      </div>
                      <span className="font-mono-tech text-xs font-bold px-3 py-1 rounded-full bg-[#F4EFE6] text-[#050505] shrink-0">
                        {generatedPass.id}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4">
                      <div className="space-y-2 font-mono-tech text-xs">
                        <div>
                          <span className="text-white/45 block text-[9px]">GUEST</span>
                          <span className="font-bold text-base uppercase text-[#F4EFE6]">
                            {generatedPass.name}
                          </span>
                        </div>
                        <div>
                          <span className="text-white/45 block text-[9px]">DATE &amp; VENUE</span>
                          <span className="text-[#F4EFE6]/90">
                            {generatedPass.eventDate} · {generatedPass.venue}
                          </span>
                        </div>
                        <div>
                          <span className="text-white/45 block text-[9px]">PARTY / VIBE</span>
                          <span className="text-[#E11D2E]">
                            {generatedPass.partySize} · {generatedPass.vibe.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="rounded-xl bg-white p-1.5 shrink-0">
                        <ScannableQR value={`${SITE_URL}/?pass=${generatedPass.id}`} size={96} />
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
                    className="flex-1 py-3 rounded-full bg-[#F4EFE6] text-[#050505] hover:bg-[#E11D2E] hover:text-white font-mono-tech text-[11px] font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" /> SAVE QR PNG
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowEmailPreview((v) => !v)}
                    className="flex-1 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.15] font-mono-tech text-[11px] font-bold uppercase cursor-pointer transition-colors"
                  >
                    {showEmailPreview ? 'HIDE EMAIL PREVIEW' : 'VIEW AUTO-EMAIL'}
                  </button>
                </div>

                {showEmailPreview && (
                  <div className="rounded-2xl bg-white/[0.04] border border-white/[0.12] p-4 font-mono-tech text-[11px] space-y-2 text-[#F4EFE6]/80">
                    <div>
                      <strong className="text-[#F4EFE6]">FROM:</strong> {OFFICIAL_EMAIL}
                    </div>
                    <div>
                      <strong className="text-[#F4EFE6]">SUBJECT:</strong>{' '}
                      {emailTemplate.subject.replace('{{PASS_CODE}}', generatedPass.id)}
                    </div>
                    <p className="text-[#F4EFE6]/70 pt-2 border-t border-white/10 leading-relaxed">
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
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="modal-sheet max-w-4xl w-full rounded-[28px] bg-[#08080B] border border-white/15 overflow-hidden relative shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxIdx(null)}
              className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white hover:bg-[#F4EFE6] hover:text-[#050505] flex items-center justify-center cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={() => setLightboxIdx((lightboxIdx - 1 + archive.length) % archive.length)}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-white/20 hover:border-[#E11D2E] text-white flex items-center justify-center cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setLightboxIdx((lightboxIdx + 1) % archive.length)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-white/20 hover:border-[#E11D2E] text-white flex items-center justify-center cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <ClubImage
              src={archive[lightboxIdx].url}
              alt={archive[lightboxIdx].caption}
              fallbackIndex={lightboxIdx + 1}
              accent={BRAND_RED}
              className="w-full max-h-[72vh] object-contain bg-black"
            />
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-display font-bold text-base sm:text-lg uppercase text-[#F4EFE6]">
                  {archive[lightboxIdx].caption}
                </div>
                <div className="font-mono-tech text-xs text-[#F4EFE6]/55">
                  {archive[lightboxIdx].date} · {lightboxIdx + 1} / {archive.length}
                </div>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-[#E11D2E] text-white font-mono-tech text-xs font-bold uppercase flex items-center justify-center gap-1.5 shrink-0"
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
              <Shield className="w-5 h-5 text-[#E11D2E]" />
              <span className="font-display font-extrabold text-lg uppercase text-[#F4EFE6]">
                OFFLIST INTERNAL STUDIO
              </span>
            </div>
            <button
              onClick={() => {
                setCmsOpen(false);
                setPinInput('');
                setPinError(false);
              }}
              className="px-3.5 py-1.5 border border-white/30 hover:bg-[#F4EFE6] hover:text-[#050505] font-mono-tech text-xs uppercase flex items-center gap-1.5 cursor-pointer"
            >
              CLOSE <X className="w-4 h-4" />
            </button>
          </div>

          {!cmsUnlocked ? (
            <div className="max-w-sm mx-auto px-4 py-28">
              <div className="border-2 border-[#F4EFE6] bg-[#050505] p-8 text-center space-y-6">
                <Lock className="w-8 h-8 mx-auto text-[#F4EFE6]" />
                <div className="font-mono-tech text-xs tracking-[0.25em] uppercase text-[#F4EFE6]/70">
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
                      pinError
                        ? 'border-[#E11D2E] text-[#E11D2E]'
                        : 'border-white/40 focus:border-[#E11D2E]'
                    }`}
                  />
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#F4EFE6] text-[#050505] hover:bg-[#E11D2E] hover:text-white font-mono-tech text-xs font-bold tracking-widest uppercase cursor-pointer"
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
                  { id: 'drops', label: 'EVENTS', icon: Calendar },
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
                          ? 'bg-[#E11D2E] text-white border-[#E11D2E]'
                          : 'bg-[#050505] text-[#F4EFE6]/75 border-white/20 hover:border-white'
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
                      <span>{editingEventId ? 'EDIT EVENT' : 'CREATE EVENT'}</span>
                      {editingEventId && (
                        <button
                          type="button"
                          onClick={() => setEditingEventId(null)}
                          className="font-mono-tech text-[10px] text-[#E11D2E] cursor-pointer"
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
                        <option value="HOUSE">HOUSE</option>
                        <option value="BOLLYWOOD">BOLLYWOOD</option>
                        <option value="BAR CRAWLS">BAR CRAWLS</option>
                        <option value="HIP-HOP">HIP-HOP</option>
                      </select>
                      <input
                        type="text"
                        placeholder="CHICAGO DISTRICT"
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
                      <div className="font-mono-tech text-[10px] text-[#E11D2E] uppercase">
                        UPLOAD BANNER IMAGE
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleBannerUpload(e.target.files?.[0])}
                        className="w-full font-mono-tech text-[11px] text-[#F4EFE6]/75"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-[#E11D2E] text-white font-mono-tech text-xs font-bold tracking-widest uppercase cursor-pointer"
                    >
                      {editingEventId ? 'SAVE CHANGES' : '+ PUBLISH EVENT'}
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
                            accent={BRAND_RED}
                            className="w-16 h-16 object-cover border border-white/20 shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-display font-bold text-base uppercase">
                                {ev.title}
                              </span>
                              {ev.featured && (
                                <span className="px-2 py-0.5 bg-[#E11D2E] text-white font-mono-tech text-[9px] font-bold">
                                  HERO
                                </span>
                              )}
                            </div>
                            <div className="font-mono-tech text-[11px] text-[#F4EFE6]/60">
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
                            className="p-2 border border-white/20 hover:border-[#F4EFE6] cursor-pointer"
                            title="Set Featured Hero"
                          >
                            <Star className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setEditingEventId(ev.id);
                              setEventDraft({ ...ev });
                            }}
                            className="p-2 border border-white/20 hover:border-[#F4EFE6] cursor-pointer"
                            title="Edit"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setEvents((prev) => prev.filter((i) => i.id !== ev.id))}
                            className="p-2 border border-white/20 hover:border-[#E11D2E] hover:text-[#E11D2E] cursor-pointer"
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
                        <option value="NIGHTLIFE">NIGHTLIFE</option>
                        <option value="BOLLYWOOD">BOLLYWOOD</option>
                        <option value="HOUSE">HOUSE</option>
                        <option value="BAR CRAWL">BAR CRAWL</option>
                        <option value="PRODUCTION">PRODUCTION</option>
                      </select>
                    </div>
                    <label className="px-5 py-3 bg-[#E11D2E] text-white font-mono-tech text-xs font-bold tracking-widest uppercase cursor-pointer flex items-center gap-2 shrink-0">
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
                          accent={BRAND_RED}
                          className="w-full h-44 object-cover grayscale hover:grayscale-0 transition-all"
                        />
                        <div className="p-2.5 flex items-center justify-between gap-2">
                          <div className="truncate">
                            <div className="font-mono-tech text-[10px] truncate">{photo.caption}</div>
                            <div className="font-mono-tech text-[9px] text-white/50">{photo.category}</div>
                          </div>
                          <button
                            onClick={() => setArchive((prev) => prev.filter((p) => p.id !== photo.id))}
                            className="text-white/50 hover:text-[#E11D2E] cursor-pointer"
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
                      <div className="font-display font-extrabold text-3xl text-[#F4EFE6]">
                        {rsvps.length}
                      </div>
                    </div>
                    <div className="bg-[#0B0B0D] border border-white/20 p-4">
                      <div className="font-mono-tech text-[10px] text-white/50">CHECKED IN</div>
                      <div className="font-display font-extrabold text-3xl text-[#E11D2E]">
                        {rsvps.filter((r) => r.checkedIn).length}
                      </div>
                    </div>
                    <div className="bg-[#0B0B0D] border border-white/20 p-4">
                      <div className="font-mono-tech text-[10px] text-white/50">LIST SUBSCRIBERS</div>
                      <div className="font-display font-extrabold text-3xl text-[#F4EFE6]">
                        {subscribers.length}
                      </div>
                    </div>
                    <div className="bg-[#0B0B0D] border border-white/20 p-4 flex items-center justify-center">
                      <button
                        onClick={handleExportCsv}
                        className="w-full py-3 bg-[#E11D2E] text-white font-mono-tech text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer"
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
                      <thead className="bg-[#F4EFE6] text-[#050505] uppercase text-[10px]">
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
                                    ? 'bg-[#E11D2E] text-white border-[#E11D2E]'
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
                            <td className="p-3 font-bold text-[#E11D2E]">{r.id}</td>
                            <td className="p-3">
                              <div>{r.name}</div>
                              <div className="text-[10px] text-white/55">{r.email}</div>
                            </td>
                            <td className="p-3 text-[#F4EFE6]/85">{r.vibe}</td>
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
                        <strong className="text-[#F4EFE6]">FROM:</strong> OFFLIST PRESENTS &lt;{OFFICIAL_EMAIL}&gt;
                      </div>
                      <div>
                        <strong className="text-[#F4EFE6]">SUBJECT:</strong>{' '}
                        {emailTemplate.subject.replace('{{PASS_CODE}}', 'OFL-26-8841')}
                      </div>
                    </div>
                    <div className="bg-[#050505] border border-white/20 p-6 space-y-4">
                      <div className="flex items-center justify-between border-b border-white/15 pb-4">
                        <OfflistWordmark className="h-6 w-auto" showPresents={false} />
                        <span className="px-2 py-0.5 bg-[#E11D2E] text-white font-mono-tech text-[10px] font-bold">
                          OFL-26-8841
                        </span>
                      </div>
                      <h4 className="font-display font-extrabold text-2xl uppercase">
                        {emailTemplate.headline}
                      </h4>
                      <p className="text-sm text-[#F4EFE6]/75 leading-relaxed">{emailTemplate.body}</p>
                      <div className="p-4 border border-white/20 bg-[#0B0B0D] font-mono-tech text-xs text-[#F4EFE6]/80">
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
                        <span className="font-mono-tech text-xs text-[#E11D2E] uppercase">
                          LIVE OG BANNER PREVIEW (1200 × 630)
                        </span>
                        <button
                          onClick={() =>
                            downloadCanvasPng(ogCanvasRef.current, 'og-banner-1200x630.png')
                          }
                          className="px-4 py-2 bg-[#E11D2E] text-white font-mono-tech text-[11px] font-bold uppercase flex items-center gap-1.5 cursor-pointer"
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
                        <div className="font-mono-tech text-xs text-[#E11D2E] uppercase mb-3">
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
                            className="py-2 px-3 border border-white/25 hover:border-[#E11D2E] font-mono-tech text-[11px] text-left flex justify-between cursor-pointer"
                          >
                            <span>favicon.svg</span> <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              downloadCanvasPng(iconCanvasRef.current, 'favicon-512x512.png')
                            }
                            className="py-2 px-3 border border-white/25 hover:border-[#E11D2E] font-mono-tech text-[11px] text-left flex justify-between cursor-pointer"
                          >
                            <span>favicon-512x512.png</span> <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              downloadCanvasPng(iconCanvasRef.current, 'apple-touch-icon.png', 180)
                            }
                            className="py-2 px-3 border border-white/25 hover:border-[#E11D2E] font-mono-tech text-[11px] text-left flex justify-between cursor-pointer"
                          >
                            <span>apple-touch-icon.png (180px)</span> <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              downloadBlob(getLogoSvgString(true), 'offlist-logo-dark.svg', 'image/svg+xml')
                            }
                            className="py-2 px-3 border border-white/25 hover:border-[#E11D2E] font-mono-tech text-[11px] text-left flex justify-between cursor-pointer"
                          >
                            <span>offlist-logo-dark.svg</span> <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() =>
                              downloadBlob(getLogoSvgString(false), 'offlist-logo-light.svg', 'image/svg+xml')
                            }
                            className="py-2 px-3 border border-white/25 hover:border-[#E11D2E] font-mono-tech text-[11px] text-left flex justify-between cursor-pointer"
                          >
                            <span>offlist-logo-light.svg</span> <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => downloadQrPng(SITE_URL, 'offlist-website-qr.png')}
                            className="py-2 px-3 bg-[#F4EFE6] text-[#050505] hover:bg-[#E11D2E] hover:text-white font-mono-tech text-[11px] font-bold text-left flex justify-between cursor-pointer"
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
                          className="py-2.5 border border-white/25 hover:border-[#E11D2E] font-mono-tech text-[10px] uppercase cursor-pointer"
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
                          className="py-2.5 border border-white/25 hover:border-[#E11D2E] font-mono-tech text-[10px] uppercase cursor-pointer"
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
                          className="py-2.5 border border-white/25 hover:border-[#E11D2E] font-mono-tech text-[10px] uppercase cursor-pointer"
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
                              showToast('MIN 4 CHARACTERS', BRAND_RED);
                              return;
                            }
                            setAdminPin(newPinDraft.trim());
                            setNewPinDraft('');
                            showToast('ADMIN PIN UPDATED', BRAND_OFFWHITE);
                          }}
                          className="px-4 py-2 bg-[#F4EFE6] text-[#050505] hover:bg-[#E11D2E] hover:text-white font-mono-tech text-xs font-bold uppercase cursor-pointer"
                        >
                          SAVE PIN
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#0B0B0D] border border-white/20 p-6 flex flex-col">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono-tech text-xs text-[#E11D2E] uppercase flex items-center gap-2">
                          <Code className="w-4 h-4" /> INDEX.HTML SEO &lt;HEAD&gt; SNIPPET
                        </span>
                        <button
                          onClick={() => copyText(seoHeadSnippet, 'SEO HEAD SNIPPET COPIED', BRAND_RED)}
                          className="px-3 py-1 border border-white/25 hover:border-[#E11D2E] font-mono-tech text-[10px] uppercase cursor-pointer"
                        >
                          COPY
                        </button>
                      </div>
                      <pre className="flex-1 bg-[#050505] border border-white/15 p-4 font-mono-tech text-[11px] text-[#F4EFE6]/80 overflow-auto max-h-[300px]">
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
          FLOATING PILL TOAST NOTIFICATION
      ==================================================================== */}
      {toast.msg && (
        <div
          className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-[70] px-5 py-3 rounded-full bg-[#0C0C10]/95 backdrop-blur-xl border font-mono-tech text-xs font-bold tracking-widest uppercase shadow-2xl flex items-center gap-2 whitespace-nowrap"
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