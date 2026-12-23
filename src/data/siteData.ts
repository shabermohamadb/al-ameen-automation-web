export type SolutionSlug =
  | 'rolling-shutters'
  | 'sliding-gate-automation'
  | 'boom-barriers'
  | 'retractable-gates'
  | 'access-control'
  | 'glass-door-fittings';

export type ProjectCategory = 'All' | 'Residential' | 'Commercial' | 'Industrial';

export interface SolutionItem {
  slug: SolutionSlug;
  title: string;
  shortTitle: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  secondaryImage: string;
  iconKey:
    | 'shutter'
    | 'sliding'
    | 'barrier'
    | 'retractable'
    | 'access'
    | 'glass';
  features: string[];
  applications: string[];
  specs: { label: string; value: string }[];
  whatsappMessage: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  category: Exclude<ProjectCategory, 'All'>;
  solution: string;
  solutionSlug: SolutionSlug;
  year: string;
  image: string;
  summary: string;
  highlights: string[];
}

export const COMPANY = {
  name: 'Al Ameen Automation',
  shortName: 'AL AMEEN',
  subName: 'AUTOMATION',
  tagline: 'Smart Access • Strong Security',
  heroEyebrow: 'SMART AUTOMATION • STRONG SECURITY',
  footerValues: ['Smart', 'Reliable', 'Secure'],
  phonePrimary: '96294 95874',
  phonePrimaryHref: 'tel:+919629495874',
  phoneSecondary: '63835 14898',
  phoneSecondaryHref: 'tel:+916383514898',
  whatsappNumber: '919629495874',
  email: 'info@alameenautomation.in',
  addressLine1: 'Danishpet Main Road, Santholupet,',
  addressLine2: 'Kadayampatti (Tk), Salem Dt., Tamil Nadu',
  hours: 'Mon – Sat: 9:00 AM – 7:30 PM',
  year: 2026,
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=78.0800%2C11.8600%2C78.1600%2C11.9300&layer=mapnik&marker=11.8940%2C78.1200',
};

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello Al Ameen Automation, I would like to enquire about your automation and security solutions.';
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}

export const SOLUTIONS: SolutionItem[] = [
  {
    slug: 'rolling-shutters',
    title: 'Rolling Shutters',
    shortTitle: 'Rolling Shutters',
    tagline: 'Durable & Reliable',
    shortDescription:
      'Automatic rolling shutter systems engineered for residential garages, retail storefronts, and industrial bays.',
    fullDescription:
      'Our motorized rolling shutters combine heavy-gauge galvanized steel or extruded aluminum slats with precision tubular and side-mount drives. Built for quiet, effortless daily operation, each shutter integrates manual override mechanisms, anti-lift security locking, and optional remote or smartphone control for total peace of mind.',
    image: '/images/hero-shutter.jpg',
    secondaryImage: '/images/industrial-shutters.jpg',
    iconKey: 'shutter',
    features: [
      'Heavy-duty galvanized steel & powder-coated aluminum slats',
      'Whisper-quiet motorized drives with thermal overload protection',
      'Emergency manual crank & battery backup options',
      'Anti-drop safety brakes & infrared obstacle sensors',
      'Remote control, wall switch & smart mobile integration',
      'Weather-resistant seals against dust, wind & rain',
    ],
    applications: [
      'Industrial Warehouses & Logistics Bays',
      'Commercial Showrooms & Retail Fronts',
      'Modern Villa Garages & Parking Spaces',
      'Factory Loading Docks & Cold Storage',
    ],
    specs: [
      { label: 'Slat Material', value: 'Galvanized Steel / Aluminum / Polycarbonate' },
      { label: 'Motor Drive', value: 'Tubular (AC/DC) or Heavy-Duty Side Motor' },
      { label: 'Operation', value: 'Remote, Wall Switch, RFID or Mobile App' },
      { label: 'Safety', value: 'Safety Edge, Photo-cell & Manual Override' },
      { label: 'Finish Options', value: 'Powder-coated Matte Black, Charcoal, Custom RAL' },
    ],
    whatsappMessage:
      'Hello Al Ameen Automation, I am interested in Automatic Rolling Shutters. Please share specifications and pricing.',
  },
  {
    slug: 'sliding-gate-automation',
    title: 'Sliding Gate Automation',
    shortTitle: 'Sliding Gate Automation',
    tagline: 'Smooth & Secure',
    shortDescription:
      'Convenient automated sliding gates delivering controlled, effortless property access for homes and campuses.',
    fullDescription:
      'Designed for smooth linear travel even on heavy architectural gates, our sliding gate automation systems pair precision steel racks with weatherproof gear motors. Features like soft start/stop control, auto-close timers, pedestrian partial opening, and dual safety photocells ensure dependable entry control every day.',
    image: '/images/proj-sliding.jpg',
    secondaryImage: '/images/sol-sliding-gate.jpg',
    iconKey: 'sliding',
    features: [
      'High-torque gear motors rated from 600 kg to 3,500 kg gates',
      'Soft start & gentle stop protects gate hardware',
      'Auto-close timer with adjustable hold duration',
      'Dual infrared safety beams prevent accidental closing',
      'Manual key-release clutch for power outages',
      'Compatible with video intercoms, RFID & GSM openers',
    ],
    applications: [
      'Gated Residential Villas & Estates',
      'Apartment Complexes & Townships',
      'Corporate Campuses & Warehouses',
      'Educational & Healthcare Institutions',
    ],
    specs: [
      { label: 'Gate Capacity', value: '600 kg – 3,500 kg (Residential to Heavy Industrial)' },
      { label: 'Opening Speed', value: '10 – 18 meters / minute' },
      { label: 'Ingress Rating', value: 'IP44 / IP55 Weatherproof Enclosure' },
      { label: 'Control Modes', value: 'RF Remote, Keypad, RFID, App & Intercom' },
      { label: 'Power Supply', value: '230V AC with Optional 24V DC Battery Backup' },
    ],
    whatsappMessage:
      'Hello Al Ameen Automation, I would like a quote for Sliding Gate Automation.',
  },
  {
    slug: 'boom-barriers',
    title: 'Boom Barriers',
    shortTitle: 'Boom Barriers',
    tagline: 'Smart Access',
    shortDescription:
      'Smart vehicle entry management for residential communities, parking areas, and commercial facilities.',
    fullDescription:
      'Engineered for high-frequency traffic lanes, our electromechanical boom barriers provide fast, dependable vehicle control. Paired with reflective aluminum arms, LED warning strips, loop detectors, and RFID/ANPR readiness, they streamline security checkpoints without creating queues.',
    image: '/images/about-barrier.jpg',
    secondaryImage: '/images/sol-boom-barrier.jpg',
    iconKey: 'barrier',
    features: [
      'Fast opening cycles from 1.5s to 6s depending on boom length',
      'Heavy-duty brushless or AC continuous-duty motor drive',
      'Anti-crush rebound & inductive loop detector compatibility',
      'High-visibility reflective boom arm with LED lighting option',
      'Powder-coated steel housing built for outdoor durability',
      'Seamless RFID, ticket dispenser & ANPR camera integration',
    ],
    applications: [
      'Commercial Parking Garages & Malls',
      'Gated Residential Societies',
      'IT Parks & Industrial Checkpoints',
      'Hospitals, Hotels & Toll Lanes',
    ],
    specs: [
      { label: 'Boom Length', value: '3m, 4m, 5m & 6m (Straight / Folding / Fence)' },
      { label: 'Opening Time', value: '1.5s – 6.0s Adjustable' },
      { label: 'Duty Cycle', value: 'Continuous / Up to 100% Heavy-Duty' },
      { label: 'Cabinet Rating', value: 'IP54 Powder-Coated Steel' },
      { label: 'Integration', value: 'Loop Detector, RFID, Push Button, ANPR' },
    ],
    whatsappMessage:
      'Hello Al Ameen Automation, I need details and quotation for Boom Barrier Automation.',
  },
  {
    slug: 'retractable-gates',
    title: 'Retractable Gates',
    shortTitle: 'Retractable Gates',
    tagline: 'Flexible Security',
    shortDescription:
      'Flexible motorized accordion security gates tailored for wide entrances and commercial properties.',
    fullDescription:
      'Our collapsible retractable gates expand cleanly across wide driveways and tuck compactly aside when open, preserving architectural space. Built from corrosion-resistant stainless steel or anodized aluminum alloys with optional trackless guidance, they deliver strong perimeter security with modern aesthetics.',
    image: '/images/proj-retractable.jpg',
    secondaryImage: '/images/sol-retractable-gate.jpg',
    iconKey: 'retractable',
    features: [
      'Compact stack-back footprint maximizes clear drive width',
      'SS 304 stainless steel & heavy-duty alloy frames',
      'Trackless magnetic navigation or single-rail options',
      'Infrared anti-collision protection & soft-stop motors',
      'Weather-sealed dual motor drive for smooth alignment',
      'Optional scrolling LED welcome display header',
    ],
    applications: [
      'Commercial Complexes & Office Parks',
      'Factories, Industrial Yards & Depots',
      'Schools, Colleges & Institutions',
      'Hotels & Convention Venues',
    ],
    specs: [
      { label: 'Frame Material', value: 'SS 304 Stainless Steel / Powder-Coated Alloy' },
      { label: 'Clear Width', value: 'Up to 24 meters (Single / Bi-Parting)' },
      { label: 'Standard Height', value: '1.5m – 2.2m Custom Fabricated' },
      { label: 'Guidance', value: 'Trackless Magnetic or Recessed Floor Rail' },
      { label: 'Controls', value: 'Wireless Remote, Guard Booth Switch & RFID' },
    ],
    whatsappMessage:
      'Hello Al Ameen Automation, I would like information on Motorized Retractable Gates.',
  },
  {
    slug: 'access-control',
    title: 'Access Control Systems',
    shortTitle: 'Access Control',
    tagline: 'Smart Entry',
    shortDescription:
      'Modern biometric, RFID, and keypad entry management systems for offices, apartments, and secure zones.',
    fullDescription:
      'Protect sensitive interiors and streamline entry logs with intelligent access control. We deploy biometric fingerprint terminals, face recognition readers, RFID card/fob systems, electromagnetic locks, and cloud-ready attendance controllers tailored to single doors or multi-floor commercial facilities.',
    image: '/images/sol-access-control.jpg',
    secondaryImage: '/images/sol-access-entrance.jpg',
    iconKey: 'access',
    features: [
      'Biometric fingerprint, facial recognition & RFID authentication',
      'Electromagnetic (EM) & drop-bolt heavy-duty electric locks',
      'Multi-door centralized control with audit trail reporting',
      'Visitor management & intercom release compatibility',
      'Backup battery support for uninterrupted security',
      'Weather-rated outdoor readers & sleek indoor terminals',
    ],
    applications: [
      'Corporate Offices & IT Workspaces',
      'Server Rooms, Labs & Restricted Zones',
      'Apartment Lobbies & Co-Living Buildings',
      'Warehouses & Manufacturing Facilities',
    ],
    specs: [
      { label: 'Verification', value: 'Fingerprint, Face, PIN, RFID Card / Mobile' },
      { label: 'Lock Types', value: 'EM Lock, Electric Strike, Drop-Bolt' },
      { label: 'Connectivity', value: 'TCP/IP, Wi-Fi, Wiegand, RS-485' },
      { label: 'Power Backup', value: '12V DC UPS Supply with Battery Support' },
      { label: 'Enclosure', value: 'Indoor Sleek / IP65 Weatherproof Outdoor' },
    ],
    whatsappMessage:
      'Hello Al Ameen Automation, I am looking for Smart Access Control Systems for my property.',
  },
  {
    slug: 'glass-door-fittings',
    title: 'Glass Door Fittings',
    shortTitle: 'Glass Door Fittings',
    tagline: 'Premium Design',
    shortDescription:
      'Frameless automatic sliding glass entrances and architectural patch fittings crafted for refined spaces.',
    fullDescription:
      'Elevate storefronts, offices, and showrooms with sleek tempered-glass door hardware and sensor-driven sliding operators. From brushed stainless steel and matte gold patch fittings to quiet hydraulic floor springs and microwave motion sensors, every detail combines clarity, strength, and smooth ergonomics.',
    image: '/images/proj-glass.jpg',
    secondaryImage: '/images/sol-glass-fittings.jpg',
    iconKey: 'glass',
    features: [
      'Automatic sensor-driven sliding glass door operators',
      'Precision stainless steel, matte black & brushed gold fittings',
      'Heavy-duty hydraulic floor springs & concealed closers',
      'Architectural patch fittings, pivot hinges & pull handles',
      'Smooth, quiet operation rated for high retail foot traffic',
      'Safety glass compatibility (10mm – 12mm toughened)',
    ],
    applications: [
      'Luxury Retail Showrooms & Boutiques',
      'Corporate Reception Lobbies & Boardrooms',
      'Hotels, Clinics & Commercial Towers',
      'Modern Residential Interiors & Partitions',
    ],
    specs: [
      { label: 'Glass Thickness', value: '10mm – 12mm Toughened Safety Glass' },
      { label: 'Load Capacity', value: 'Up to 150 kg per Sliding Leaf' },
      { label: 'Sensor Modes', value: 'Microwave Motion, Push-to-Open, Safety Beam' },
      { label: 'Finishes', value: 'Brushed SS, Matte Black, Satin Gold / Bronze' },
      { label: 'Door Style', value: 'Single / Bi-Parting Sliding, Swing & Pivot' },
    ],
    whatsappMessage:
      'Hello Al Ameen Automation, please share details about Glass Door Fittings and Automatic Glass Doors.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kadayampatti-commercial-shutter',
    title: 'Commercial Showroom Rolling Shutter',
    location: 'Salem District, TN',
    category: 'Commercial',
    solution: 'Rolling Shutters',
    solutionSlug: 'rolling-shutters',
    year: '2026',
    image: '/images/proj-shutter.jpg',
    summary:
      'Matte-anthracite motorized rolling shutter engineered for a flagship commercial frontage with recessed soffit illumination and remote security control.',
    highlights: [
      'Powder-coated matte steel slats',
      'Quiet tubular drive with manual override',
      'Integrated wall switch & RF remote',
    ],
  },
  {
    id: 'modern-villa-sliding-gate',
    title: 'Contemporary Villa Sliding Gate',
    location: 'Fairlands, Salem',
    category: 'Residential',
    solution: 'Sliding Gate Automation',
    solutionSlug: 'sliding-gate-automation',
    year: '2026',
    image: '/images/proj-sliding.jpg',
    summary:
      'Heavy-duty vertical-slat automated sliding entrance seamlessly paired with safety photocells and soft-close architectural motion control.',
    highlights: [
      '1,200 kg rated weatherproof motor',
      'Dual infrared safety beam sensors',
      'Battery backup for uninterrupted entry',
    ],
  },
  {
    id: 'corporate-retractable-entry',
    title: 'Executive Park Retractable Gate',
    location: 'Hasthampatti, Salem',
    category: 'Commercial',
    solution: 'Retractable Gates',
    solutionSlug: 'retractable-gates',
    year: '2025',
    image: '/images/proj-retractable.jpg',
    summary:
      'Wide-span motorized stainless-steel collapsible gate delivering high perimeter visibility, compact stacking, and rapid guard-house control.',
    highlights: [
      'SS 304 corrosion-resistant frame',
      'Trackless smooth-alignment drive',
      'Guard-booth switch & remote control',
    ],
  },
  {
    id: 'showroom-glass-entrance',
    title: 'Luxury Showroom Glass Entrance',
    location: 'Omalur Road, Salem',
    category: 'Commercial',
    solution: 'Glass Door Fittings',
    solutionSlug: 'glass-door-fittings',
    year: '2025',
    image: '/images/proj-glass.jpg',
    summary:
      'Frameless architectural storefront featuring warm-lit automatic sliding glass doors and dark anodized structural framing with precision fittings.',
    highlights: [
      'High-traffic sensor sliding operator',
      '12mm toughened safety glass panels',
      'Brushed metallic architectural hardware',
    ],
  },
  {
    id: 'industrial-logistics-bays',
    title: 'Multi-Bay Logistics Hub Shutters',
    location: 'Sankagiri Industrial Corridor',
    category: 'Industrial',
    solution: 'Rolling Shutters',
    solutionSlug: 'rolling-shutters',
    year: '2025',
    image: '/images/industrial-shutters.jpg',
    summary:
      'Six synchronized heavy-duty motorized industrial rolling shutters protecting loading bays for round-the-clock dispatch operations.',
    highlights: [
      'Continuous-duty side-mounted drives',
      'Anti-drop mechanical safety brakes',
      'Weatherproof perimeter sealing',
    ],
  },
  {
    id: 'tech-campus-boom-barrier',
    title: 'Gated Complex Boom Barrier System',
    location: 'Attur Main Road, Salem',
    category: 'Industrial',
    solution: 'Boom Barriers',
    solutionSlug: 'boom-barriers',
    year: '2026',
    image: '/images/about-barrier.jpg',
    summary:
      'Dual-lane automated vehicle barrier checkpoint equipped with high-visibility reflective arms and loop-detector anti-crush logic.',
    highlights: [
      '3-second rapid opening cycle',
      'Inductive vehicle loop protection',
      'Powder-coated IP54 steel pedestal',
    ],
  },
  {
    id: 'office-biometric-access',
    title: 'Corporate Biometric Access Suite',
    location: 'Meyyanur, Salem',
    category: 'Commercial',
    solution: 'Access Control Systems',
    solutionSlug: 'access-control',
    year: '2025',
    image: '/images/sol-access-control.jpg',
    summary:
      'Multi-zone biometric keypad and RFID access deployment integrating electromagnetic locking with clean attendance audit reporting.',
    highlights: [
      'Fingerprint, PIN & RFID authentication',
      '12V DC battery-backed power supply',
      'Centralized entry log management',
    ],
  },
  {
    id: 'residence-facade-automation',
    title: 'Automated Signature Residence',
    location: 'Yercaud Foothills, Salem',
    category: 'Residential',
    solution: 'Rolling Shutters',
    solutionSlug: 'rolling-shutters',
    year: '2026',
    image: '/images/hero-shutter.jpg',
    summary:
      'Integrated residential garage shutter crafted to harmonize with modern dark slate architecture and warm exterior soffit lighting.',
    highlights: [
      'Architectural matte-black finish',
      'Remote & wall-switch dual control',
      'Whisper-quiet insulated slats',
    ],
  },
];

export const ABOUT_ADVANTAGES = [
  {
    title: 'Enhanced Security',
    description: 'Strong physical protection engineered for round-the-clock safety.',
    iconKey: 'shield' as const,
  },
  {
    title: 'Smart Automation',
    description: 'Effortless control with remote, sensor, RFID, and app options.',
    iconKey: 'zap' as const,
  },
  {
    title: 'Professional Installation',
    description: 'Precision fitting by trained technicians with clean site finishing.',
    iconKey: 'settings' as const,
  },
  {
    title: 'Premium Quality',
    description: 'Weather-tested motors and durable hardware built to last.',
    iconKey: 'award' as const,
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'High Quality Products',
    iconKey: 'badge' as const,
  },
  {
    title: 'Expert Installation',
    iconKey: 'handshake' as const,
  },
  {
    title: 'On-Time Service',
    iconKey: 'clock' as const,
  },
  {
    title: 'After-Sales Support',
    iconKey: 'headphones' as const,
  },
];

export const COMPANY_STATS = [
  { value: '10+', label: 'Years of Experience' },
  { value: '500+', label: 'Projects Completed' },
  { value: '100%', label: 'Customer Satisfaction' },
];

export const COMPANY_VALUES = [
  {
    title: 'Quality',
    subtitle: 'Excellence in every detail',
    description:
      'We source robust motors, steel profiles, and architectural hardware tested for years of reliable operation.',
    iconKey: 'shield' as const,
  },
  {
    title: 'Innovation',
    subtitle: 'Always ahead with new solutions',
    description:
      'From smart access readers to smooth soft-start drives, we adopt proven modern automation technology.',
    iconKey: 'lightbulb' as const,
  },
  {
    title: 'Reliability',
    subtitle: 'Solutions you can count on',
    description:
      'Every installation is calibrated for safety, minimal downtime, and dependable manual fallback when needed.',
    iconKey: 'heart' as const,
  },
  {
    title: 'Customer Focus',
    subtitle: 'Your satisfaction our priority',
    description:
      'We tailor systems to each site’s architecture and provide responsive after-sales guidance and maintenance.',
    iconKey: 'users' as const,
  },
];
