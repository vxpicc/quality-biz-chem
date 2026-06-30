// Board of Directors — facts from the reference document.

export interface Director {
  name: string
  initials: string
  role: string
  experience: string
  bio: string
  /** Phrases within `bio` to emphasise (rendered in the brand accent). */
  highlights: string[]
  expertise: string[]
  email: string
  emailHref: string
  phone: string
  phoneHref: string
  /** Optional photo path — drop into /public to enable, falls back to monogram. */
  photo?: string
}

export const directors: Director[] = [
  {
    name: 'Ms. Zenobia Shettigar',
    initials: 'ZS',
    role: 'Director',
    experience: '44 years in international agrochemical business',
    bio: 'With 44 years in the international agrochemical business, Ms. Zenobia Shettigar is the relationship-builder at the heart of Quality Biz Chem. Her career spans customer relationship management, sales and marketing, and the logistics of moving product reliably across borders. Over four decades she has cultivated a worldwide customer network — buyers who return not for the lowest price, but for the certainty that what they ordered will arrive, correctly documented and on time. A dedicated, client-first advisor, she pairs deep market instinct with a personal, trusted approach that has become the company’s signature in every region it serves.',
    highlights: [
      '44 years',
      'customer relationship management',
      'sales and marketing',
      'logistics',
      'worldwide customer network',
      'client-first',
      'trusted',
    ],
    expertise: [
      'Customer Relationship Management',
      'Sales & Marketing',
      'Logistics',
      'Global Network Development',
    ],
    email: 'zenobia@qualitybizchem.com',
    emailHref: 'mailto:zenobia@qualitybizchem.com',
    phone: '+91 98201 22698',
    phoneHref: 'tel:+919820122698',
  },
  {
    name: 'Mr. Vivek Patil',
    initials: 'VP',
    role: 'Director',
    experience: '20+ years in the agrochemical industry',
    bio: 'Mr. Vivek Patil brings over two decades of agrochemical expertise to the company, having worked with several of India’s leading agrochemical names before helping shape Quality Biz Chem. A postgraduate in Chemistry, he leads the technical backbone of the business — quality control, and the demanding work of domestic and international product registrations that determine which markets a product can legally enter. His command of marketing and international sales connects that scientific rigour to real-world demand. It is his insistence on specification and compliance, batch after batch, that lets the company promise consistency to buyers worldwide.',
    highlights: [
      'over two decades',
      'postgraduate in Chemistry',
      'quality control',
      'domestic and international product registrations',
      'marketing and international sales',
      'specification and compliance',
    ],
    expertise: [
      'Quality Control',
      'Domestic & International Registrations',
      'International Business',
      'Marketing & Sales',
    ],
    email: 'vivek@qualitybizchem.com',
    emailHref: 'mailto:vivek@qualitybizchem.com',
    phone: '+91 98201 22896',
    phoneHref: 'tel:+919820122896',
  },
]
