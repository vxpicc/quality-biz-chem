// Recognition & certifications — verbatim facts from the reference document.
// `image` points at a photo the client drops into /public/awards/. SmartImage
// falls back to an accent gradient if a file is missing, so nothing ever breaks.

export interface Award {
  year: string
  title: string
  org: string
  /** 5–10 line narrative shown in the lightbox. */
  detail: string
  /** One-line teaser on the card face. */
  teaser: string
  recipient?: string
  image: string
  accent: 'gold' | 'teal' | 'leaf' | 'navy'
  kind: 'trophy' | 'certificate' | 'medal' | 'globe'
}

export const awards: Award[] = [
  {
    year: '2025',
    title: 'Top Exporter of the Year — Trade',
    org: 'ET MSME Awards · The Economic Times',
    teaser: 'National recognition for excellence and scale in agrochemical export trade.',
    detail:
      "Conferred on Quality Biz Chem India Pvt. Ltd. at the Economic Times MSME Awards — one of India's most respected platforms celebrating the enterprises that drive the country's small and medium business economy. The “Top Exporter of the Year — Trade” honour acknowledges sustained excellence in agrochemical export: the scale of our international shipments, the consistency of our quality assurance, and the trust placed in us by buyers across continents. For a company built on supplying only from recognised manufacturers, it validates the disciplined, compliance-first way we move product across borders — and places Quality Biz Chem among the country's most credible export houses.",
    image: '/awards/et-msme-top-exporter.jpg',
    accent: 'gold',
    kind: 'trophy',
  },
  {
    year: '2024',
    title: 'ISO 9001:2015 — Quality Management Systems',
    org: 'ICV Assessments Pvt. Ltd.',
    teaser: 'Quality Management Systems certified to the international standard.',
    detail:
      'An internationally recognised certification of our Quality Management System, issued after independent audit by ICV Assessments Pvt. Ltd. The scope covers the trading, export and import of organic and inorganic agro-chemicals, chemicals and intermediates — the full breadth of what we supply. ISO 9001:2015 is not a one-time award but a continuing commitment: documented processes, traceable sourcing and pre-shipment checks that are re-audited to remain valid. It is the framework that lets customers trust that every consignment is handled to the same exacting standard, shipment after shipment. Certificate No. IN/79003700/2607.',
    image: '/awards/iso-9001.jpg',
    accent: 'teal',
    kind: 'certificate',
  },
  {
    year: '2023',
    title: 'Fastest Growing Indian Company Excellence Award',
    org: 'International Achievers Awards · Dubai',
    teaser: 'Honoured on the international stage for rapid, principled growth.',
    detail:
      "Presented to our Director, Ms. Zenobia Shettigar, at the 16th International Business Conclave & Awards held in Dubai, U.A.E. on 24 June 2023, under the theme “New Emerging India — Atmanirbhar Bharat”. The Fastest Growing Indian Company Excellence Award recognises enterprises demonstrating exceptional, principled growth on the world stage. For Quality Biz Chem it reflects the four decades of relationship-led international business Ms. Shettigar has brought to the company — a worldwide customer network built on reliability, and an export operation steadily expanding into new markets while holding firm to quality.",
    recipient: 'Ms. Zenobia Shettigar, Director',
    image: '/awards/dubai-fastest-growing.jpg',
    accent: 'navy',
    kind: 'globe',
  },
  {
    year: '2023',
    title: "India's Innovative Emerging Company of the Year",
    org: 'All India Achievers Foundation',
    teaser: 'Recognised among India’s most promising emerging enterprises.',
    detail:
      "Presented to our Director, Mr. Vivek Patil, by the All India Achievers Foundation at a National Seminar in New Delhi on 16 December 2023. India's Innovative Emerging Company of the Year recognises businesses bringing fresh rigour and ambition to their industry. The honour reflects Mr. Patil's two decades of agrochemical expertise — a postgraduate chemist's command of quality control, domestic and international product registrations, and the technical depth that underpins everything Quality Biz Chem supplies. It marks the company as one of the most promising emerging names in India's agrochemical export sector.",
    recipient: 'Mr. Vivek Patil, Director',
    image: '/awards/aiaf-emerging-company.jpg',
    accent: 'leaf',
    kind: 'medal',
  },
]

export const achievementsBanner = 'Achieve the Highest Yields With Quality Biz Chem'
