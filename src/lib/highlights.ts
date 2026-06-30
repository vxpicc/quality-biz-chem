// Stats, trust factors and the export-network map data.

export interface Stat {
  value: number | null
  display?: string
  prefix?: string
  suffix?: string
  label: string
  sub: string
}

export const stats: Stat[] = [
  // Established is a year, not a quantity — display it directly (counting it up
  // would tick through nonsense like "416" mid-animation).
  { value: null, display: '2010', label: 'Established', sub: 'Headquartered in Mumbai' },
  { value: 16, suffix: '+', label: 'Years of Expertise', sub: 'Reliable supply since 2010' },
  { value: 55, suffix: '+', label: 'Agrochemical Products', sub: 'Across five core verticals' },
  { value: null, display: 'Global', label: 'Export Footprint', sub: 'Trusted across continents' },
]

export interface Feature {
  title: string
  body: string
  icon: 'shield' | 'truck' | 'headset' | 'box'
  accent: 'teal' | 'leaf' | 'gold' | 'navy'
}

export const features: Feature[] = [
  {
    title: 'Quality Control',
    body: 'Every product is sourced from reputed manufacturers, and our QC team inspects each batch before it is packaged and shipped — so consistency is never left to chance.',
    icon: 'shield',
    accent: 'teal',
  },
  {
    title: 'On-Time Delivery',
    body: 'A dedicated logistics team tracks each order end to end, coordinating documentation and freight to ensure consignments arrive on schedule, anywhere in the world.',
    icon: 'truck',
    accent: 'leaf',
  },
  {
    title: 'Customer Support',
    body: 'Experienced support executives guide customers through ordering, specifications and registrations, and answer queries quickly across time zones.',
    icon: 'headset',
    accent: 'gold',
  },
  {
    title: 'Custom Packaging',
    body: 'Packaging and labelling tailored to each market — including local-language labels — to aid correct usage, compliance and brand recognition on the shelf.',
    icon: 'box',
    accent: 'navy',
  },
]

// Export network — real geographic coordinates [lng, lat] so destinations land
// on the actual world map. Origin is the Mumbai head office; markets are
// representative key destinations across the regions we serve (honest framing —
// regional coverage with major markets, no fabricated per-country claims).
export interface GeoPoint {
  id: string
  city?: string
  country: string
  region: string
  lng: number
  lat: number
}

export const exportOrigin: GeoPoint = {
  id: 'mumbai',
  city: 'Mumbai',
  country: 'India',
  region: 'Head Office',
  lng: 72.8777,
  lat: 19.076,
}

export const exportMarkets: GeoPoint[] = [
  { id: 'us', country: 'United States', region: 'North America', lng: -98.5, lat: 39.8 },
  { id: 'br', country: 'Brazil', region: 'Latin America', lng: -51.9, lat: -14.2 },
  { id: 'mx', country: 'Mexico', region: 'Latin America', lng: -102.5, lat: 23.6 },
  { id: 'de', country: 'Germany', region: 'Europe', lng: 10.45, lat: 51.16 },
  { id: 'nl', country: 'Netherlands', region: 'Europe', lng: 5.29, lat: 52.13 },
  { id: 'ng', country: 'Nigeria', region: 'Africa', lng: 8.0, lat: 9.5 },
  { id: 'ke', country: 'Kenya', region: 'Africa', lng: 37.9, lat: 0.5 },
  { id: 'za', country: 'South Africa', region: 'Africa', lng: 24.0, lat: -29.0 },
  { id: 'ae', country: 'U.A.E.', region: 'Middle East', lng: 54.0, lat: 24.0 },
  { id: 'sa', country: 'Saudi Arabia', region: 'Middle East', lng: 45.0, lat: 24.0 },
  { id: 'vn', country: 'Vietnam', region: 'Southeast Asia', lng: 106.0, lat: 16.0 },
  { id: 'id', country: 'Indonesia', region: 'Southeast Asia', lng: 113.9, lat: -2.0 },
  { id: 'cn', country: 'China', region: 'East Asia', lng: 104.2, lat: 35.9 },
  { id: 'au', country: 'Australia', region: 'Oceania', lng: 134.0, lat: -25.0 },
]

// Regions served, with the markets that sit under each (drives the legend + chips).
export const exportRegions: { name: string; markets: string[] }[] = [
  { name: 'North America', markets: ['United States'] },
  { name: 'Latin America', markets: ['Brazil', 'Mexico'] },
  { name: 'Europe', markets: ['Germany', 'Netherlands'] },
  { name: 'Africa', markets: ['Nigeria', 'Kenya', 'South Africa'] },
  { name: 'Middle East', markets: ['U.A.E.', 'Saudi Arabia'] },
  { name: 'Southeast Asia', markets: ['Vietnam', 'Indonesia'] },
  { name: 'East Asia', markets: ['China'] },
  { name: 'Oceania', markets: ['Australia'] },
]

export const exportCapabilities = [
  { label: 'International Trade', body: 'Seamless export & import documentation and compliance.' },
  { label: 'Global Distribution', body: 'A supply network reaching buyers across continents.' },
  { label: 'Shipping & Ports', body: 'Container freight coordinated through major Indian ports.' },
  { label: 'Recognized Sourcing', body: 'Product supplied only from recognized manufacturers.' },
]
