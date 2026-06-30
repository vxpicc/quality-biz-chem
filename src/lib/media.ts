// Curated royalty-free media. Hero video is progressive enhancement over a
// high-quality poster; all imagery has a CSS gradient fallback (see SmartImage),
// so the design never breaks if a CDN is slow or an asset 404s.

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const media = {
  hero: {
    // Self-hosted agricultural drone footage (aerial tractor working a field) is
    // tried first for a fast, CDN-independent load; royalty-free Pexels mirrors
    // follow as fallbacks. On total failure the poster + gradient carry the hero.
    videos: [
      '/videos/hero-farmland.mp4',
      'https://videos.pexels.com/video-files/10015940/10015940-hd_1366_720_24fps.mp4',
      'https://videos.pexels.com/video-files/10776622/10776622-hd_1280_720_30fps.mp4',
    ],
    // Exact first frame of the farmland clip — self-hosted so it always matches.
    poster: '/images/hero-farmland-poster.jpg',
  },

  images: {
    aboutPrimary: u('1625246333195-78d9c38ad449', 1400), // aerial farmland
    aboutSecondary: u('1523741543316-beb7fc7023d8', 1000), // wheat close
    mission: u('1416879595882-3373a0480b5b', 1600), // crop rows
    export: u('1494412574643-ff11b0a5c1c3', 1800), // port containers
    lab: u('1532187863486-abf9dbad1b69', 1400), // laboratory glassware
    warehouse: u('1586528116311-ad8dd3c8310d', 1400), // warehouse logistics
    field: u('1500382017468-9049fed747ef', 1800),
    harvest: u('1574943320219-553eb213f72d', 1400),
  },

  categoryImages: {
    insecticides: u('1592982537447-7440770cbfc9', 1200),
    fungicides: u('1416879595882-3373a0480b5b', 1200),
    herbicides: u('1523741543316-beb7fc7023d8', 1200),
    fumigants: u('1586528116311-ad8dd3c8310d', 1200),
    intermediates: u('1532187863486-abf9dbad1b69', 1200),
    rodenticide: u('1625246333195-78d9c38ad449', 1200),
    surfactants: u('1581093588401-fbb62a02f120', 1200),
  } as Record<string, string>,
}

// Accent → gradient + solid, used both for tinting and as image fallbacks.
export const accentGradients: Record<string, string> = {
  teal: 'linear-gradient(135deg, #0E7C7B 0%, #0A1A2F 100%)',
  leaf: 'linear-gradient(135deg, #2E7D52 0%, #102844 100%)',
  gold: 'linear-gradient(135deg, #B68A3E 0%, #16395E 100%)',
  navy: 'linear-gradient(135deg, #16395E 0%, #060f1c 100%)',
}

export const accentSolid: Record<string, string> = {
  teal: '#0E7C7B',
  leaf: '#2E7D52',
  gold: '#B68A3E',
  navy: '#16395E',
}
