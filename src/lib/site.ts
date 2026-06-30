// Central company facts. Every section imports from here — change once, update everywhere.

export const site = {
  legalName: 'Quality Biz Chem India Pvt. Ltd.',
  brand: 'Quality Biz Chem',
  brandUpper: 'QUALITY BIZ CHEM',
  tagline: 'Your Most Reliable Agrochemical Products Supplier',
  supportingLine:
    'Quality Biz Chem supplies agrochemical products only from recognized manufacturers to its customers.',
  established: 2010,
  url: 'https://qualitybizchem.com',
  preloaderLine: 'EXPORTING QUALITY WORLDWIDE',
  motto: 'Quality Service to Quality Customers',

  phone: '+91-22-4295 4820',
  phoneHref: 'tel:+912242954820',
  email: 'info@qualitybizchem.com',
  emailHref: 'mailto:info@qualitybizchem.com',

  address: {
    line1: '81 & 82, Kalpataru Avenue, 8th Floor',
    line2: 'Akurli Road, Kandivali (East)',
    line3: 'Mumbai – 400101, India',
    landmark: 'Opp. ESIS Hospital',
    city: 'Mumbai',
    country: 'India',
    full: 'Quality Biz Chem India Pvt. Ltd., 81 & 82, Kalpataru Avenue, 8th Floor, Akurli Road, Kandivali (East), Mumbai – 400101, India',
  },

  // Google Maps embed for the Kandivali (East) head office
  mapEmbed:
    'https://www.google.com/maps?q=Kalpataru+Avenue+Akurli+Road+Kandivali+East+Mumbai+400101&output=embed',
  mapDirections:
    'https://www.google.com/maps/dir/?api=1&destination=Kalpataru+Avenue+Akurli+Road+Kandivali+East+Mumbai+400101',
} as const

export interface SalesContact {
  name: string
  role: string
  email: string
  emailHref: string
  phone: string
  phoneHref: string
}

export const salesContacts: SalesContact[] = [
  {
    name: 'Ms. Zenobia Shettigar',
    role: 'Director — Sales & International Business',
    email: 'zenobia@qualitybizchem.com',
    emailHref: 'mailto:zenobia@qualitybizchem.com',
    phone: '+91 98201 22698',
    phoneHref: 'tel:+919820122698',
  },
  {
    name: 'Mr. Vivek Patil',
    role: 'Director — Quality & Registrations',
    email: 'vivek@qualitybizchem.com',
    emailHref: 'mailto:vivek@qualitybizchem.com',
    phone: '+91 98201 22896',
    phoneHref: 'tel:+919820122896',
  },
]

export interface NavItem {
  label: string
  href: string
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Export', href: '#export' },
  { label: 'Contact', href: '#contact' },
]

export const seoKeywords = [
  'Agrochemical Exporter India',
  'Agrochemical Supplier Mumbai',
  'Insecticide Exporter',
  'Fungicide Exporter',
  'Herbicide Exporter',
  'Chemical Export Company India',
  'Agricultural Chemicals Exporter',
  'Agrochemical Manufacturer Network',
  'Quality Biz Chem',
  'Aluminium Phosphide supplier',
  'Cypermethrin exporter',
  'Mancozeb supplier India',
]
