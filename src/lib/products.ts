// Full Quality Biz Chem catalogue — 55 products across 5 live categories.
// Rodenticide & Surfactants are referenced as categories (enquiry form / footer)
// but have no live product list yet ("catalogue coming soon" — no fabricated SKUs).

export type CategoryId =
  | 'insecticides'
  | 'fungicides'
  | 'herbicides'
  | 'fumigants'
  | 'intermediates'
  | 'rodenticide'
  | 'surfactants'

export type Accent = 'teal' | 'leaf' | 'gold' | 'navy'

export interface Product {
  name: string
  slug: string
  /** Chemical class — standard, factual agrochemical classification. */
  chemClass: string
  /** Short functional descriptor. */
  use: string
  category: CategoryId
}

export interface Category {
  id: CategoryId
  name: string
  short: string
  intro: string
  accent: Accent
  available: boolean
}

const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[(),.]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')

function build(category: CategoryId, rows: [string, string, string][]): Product[] {
  return rows.map(([name, chemClass, use]) => ({ name, slug: slug(name), chemClass, use, category }))
}

export const insecticides = build('insecticides', [
  ['Alpha Cypermethrin', 'Synthetic pyrethroid', 'Broad-spectrum contact & stomach insecticide'],
  ['Azadirachtin', 'Botanical (neem)', 'Insect growth regulator & antifeedant'],
  ['Bifenthrin', 'Synthetic pyrethroid', 'Contact insecticide and miticide'],
  ['Chlorantraniliprole (CTPR)', 'Anthranilic diamide', 'Controls lepidopteran larvae'],
  ['Chlorfenapyr', 'Pyrrole', 'Controls mites and resistant insects'],
  ['Chlorpyriphos', 'Organophosphate', 'Broad-spectrum soil & foliar insecticide'],
  ['Clothianidin', 'Neonicotinoid', 'Systemic control of sucking & chewing pests'],
  ['Cypermethrin', 'Synthetic pyrethroid', 'Fast knockdown across a wide pest range'],
  ['Deltamethrin', 'Synthetic pyrethroid', 'Potent broad-spectrum contact insecticide'],
  ['Ethion', 'Organophosphate', 'Controls mites, aphids & scale insects'],
  ['Fipronil', 'Phenylpyrazole', 'Systemic control of soil & foliar pests'],
  ['Fenvalerate', 'Synthetic pyrethroid', 'Contact & stomach insecticide'],
  ['Indoxacarb', 'Oxadiazine', 'Controls lepidopteran pests'],
  ['Lambda Cyhalothrin', 'Synthetic pyrethroid', 'Broad-spectrum contact & stomach action'],
  ['Malathion', 'Organophosphate', 'Broad-spectrum insecticide & acaricide'],
  ['Permethrin', 'Synthetic pyrethroid', 'Contact insecticide for diverse crops'],
  ['Phenthoate', 'Organophosphate', 'Controls sucking & chewing pests'],
  ['Profenofos', 'Organophosphate', 'Contact & stomach action on mites & insects'],
  ['Pyriproxyfen', 'Juvenile hormone analogue', 'Insect growth regulator'],
  ['Quinalphos', 'Organophosphate', 'Broad-spectrum contact & stomach insecticide'],
  ['Temephos', 'Organophosphate', 'Larvicide for vector & stored-grain control'],
  ['Thiamethoxam', 'Neonicotinoid', 'Systemic control of sucking pests'],
  ['Transfluthrin', 'Synthetic pyrethroid', 'Fast-acting volatile insecticide'],
])

export const fungicides = build('fungicides', [
  ['Copper Oxychloride', 'Inorganic copper', 'Protective contact fungicide & bactericide'],
  ['Difenoconazole', 'Triazole', 'Systemic broad-spectrum disease control'],
  ['Hexaconazole', 'Triazole', 'Systemic control of powdery mildew & rust'],
  ['Mancozeb', 'Dithiocarbamate', 'Multi-site protective fungicide'],
  ['Metalaxyl', 'Acylalanine', 'Systemic control of downy mildew & blight'],
  ['Metalaxyl-M', 'Acylalanine (R-isomer)', 'Systemic oomycete disease control'],
  ['Paclobutrazol', 'Triazole (PGR)', 'Plant growth regulator with disease control'],
  ['Propiconazole', 'Triazole', 'Systemic control of leaf & stem diseases'],
  ['Sulphur', 'Inorganic', 'Protective fungicide, miticide & micronutrient'],
  ['Tebuconazole', 'Triazole', 'Broad-spectrum systemic fungicide'],
  ['Thiabendazole', 'Benzimidazole', 'Systemic & post-harvest disease control'],
  ['Thiophanate Methyl', 'Benzimidazole precursor', 'Systemic broad-spectrum fungicide'],
  ['Tricyclazole', 'Triazolobenzothiazole', 'Specific control of rice blast'],
])

export const herbicides = build('herbicides', [
  ['2,4-D Acid', 'Phenoxy', 'Selective post-emergent broadleaf herbicide'],
  ['2,4-D Ester', 'Phenoxy ester', 'Selective broadleaf weed control'],
  ['Diuron', 'Substituted urea', 'Pre- & post-emergent weed control'],
  ['Propanil', 'Anilide', 'Post-emergent weed control in rice'],
  ['Prosulfocarb', 'Thiocarbamate', 'Selective pre-emergent weed control'],
  ['Sulfentrazone', 'Triazolinone', 'Pre-emergent broadleaf & sedge control'],
  ['Triclopyr Acid', 'Pyridine', 'Selective control of woody & broadleaf weeds'],
  ['Triclopyr BEE', 'Pyridine ester', 'Brush & broadleaf weed control'],
])

export const fumigants = build('fumigants', [
  ['Aluminium Phosphide', 'Metal phosphide', 'Stored-grain & burrow fumigant'],
  ['Zinc Phosphide', 'Metal phosphide', 'Rodent control bait & fumigant'],
])

export const intermediates = build('intermediates', [
  ['1 R Trans CMAC', 'Cyclopropane acid chloride', 'Pyrethroid synthesis building block'],
  ['Bromobenzene', 'Aromatic halide', 'Versatile organic synthesis intermediate'],
  ['Cypermethric Acid Chloride', 'Acid chloride', 'Pyrethroid manufacturing intermediate'],
  ['High Cis CMA', 'Cyclopropane carboxylic acid', 'Pyrethroid intermediate (high-cis)'],
  ['High Cis CMAC', 'Acid chloride', 'Pyrethroid intermediate (high-cis)'],
  ['High Trans CMA', 'Cyclopropane carboxylic acid', 'Pyrethroid intermediate (high-trans)'],
  ['High Trans CMAC', 'Acid chloride', 'Pyrethroid intermediate (high-trans)'],
  ['Meta Phenoxy Benzaldehyde', 'Aromatic aldehyde', 'Key pyrethroid intermediate (MPB)'],
  ['MPB Alcohol', 'Benzyl alcohol derivative', 'Pyrethroid synthesis intermediate'],
])

export const allProducts: Product[] = [
  ...insecticides,
  ...fungicides,
  ...herbicides,
  ...fumigants,
  ...intermediates,
]

export const categories: Category[] = [
  {
    id: 'insecticides',
    name: 'Insecticides',
    short: 'Knockdown & systemic pest control',
    intro:
      'Quality Biz Chem offers synthetic insecticides valued for their knockdown effect in keeping pests away from crops. They control a wide range of pests — mites, aphids, whiteflies and beetles — and act quickly to protect yield. Always follow the product label instructions.',
    accent: 'teal',
    available: true,
  },
  {
    id: 'fungicides',
    name: 'Fungicides',
    short: 'Protective & systemic disease control',
    intro:
      'A complete fungicide range to fight plant diseases, available in different formulations for different disease types. They help control powdery mildew by preventing spores from germinating, and are equally effective against black spot, rust and scab.',
    accent: 'leaf',
    available: true,
  },
  {
    id: 'herbicides',
    name: 'Herbicides',
    short: 'Selective & non-selective weed control',
    intro:
      'A wide range of selective and non-selective herbicides to control weeds. Selective herbicides are safe and will not damage the crop, while non-selective herbicides can clear weeds and crops alike and must be applied with care.',
    accent: 'gold',
    available: true,
  },
  {
    id: 'fumigants',
    name: 'Fumigants',
    short: 'Stored-grain & structural fumigation',
    intro:
      'Fumigants effective at controlling stored-grain pest populations — used to fumigate warehouses and silos without damaging stored grain. A fumigant controls pests in enclosed spaces for long-term protection. Aluminium Phosphide is our most popular fumigant. We supply only from recognized manufacturers.',
    accent: 'navy',
    available: true,
  },
  {
    id: 'intermediates',
    name: 'Intermediates',
    short: 'Building blocks for active ingredients',
    intro:
      'Chemical intermediates used in the manufacture of agrochemicals, available in different grades and specifications and meeting international standards. These are used to manufacture active agrochemical ingredients.',
    accent: 'teal',
    available: true,
  },
  {
    id: 'rodenticide',
    name: 'Rodenticide',
    short: 'Rodent management solutions',
    intro:
      'Our rodenticide range is supplied to order from recognized manufacturers. A dedicated catalogue is coming soon — please enquire for current availability and specifications.',
    accent: 'leaf',
    available: false,
  },
  {
    id: 'surfactants',
    name: 'Surfactants',
    short: 'Adjuvants & formulation aids',
    intro:
      'Surfactants and adjuvants that improve spray coverage, wetting and the performance of agrochemical formulations. A dedicated catalogue is coming soon — please enquire for current availability.',
    accent: 'gold',
    available: false,
  },
]

export const specializations = [
  {
    title: 'Technical Grade Products',
    body: 'High-purity technical grade actives sourced from recognized manufacturers, ready for formulation or direct export.',
  },
  {
    title: 'Custom Formulations',
    body: 'Branded formulations in a variety of packs and sizes, tailored precisely to each market and customer requirement.',
  },
  {
    title: 'Combination Products',
    body: 'Multi-active combination products engineered to customer-specific specifications and target pests.',
  },
  {
    title: 'Spray Pumps',
    body: 'Application equipment and spray pumps supplied alongside product to complete the solution for our buyers.',
  },
  {
    title: 'Packing Materials',
    body: 'Tins, PET bottles and aluminium bottles — durable, export-grade packaging with local-language labelling.',
  },
  {
    title: 'Bio Products',
    body: 'A growing line of bio-based products supporting sustainable crop protection and integrated programmes.',
  },
]

/** Enquiry-form category options (mirrors the live site dropdown). */
export const enquiryCategories = [
  'Insecticides',
  'Fungicides',
  'Herbicides',
  'Fumigant',
  'Rodenticide',
  'Intermediates',
  'Surfactants',
]

export const getProductsByCategory = (id: CategoryId) =>
  allProducts.filter((p) => p.category === id)

export const liveCategories = categories.filter((c) => c.available)

export const productCount = allProducts.length // 55
