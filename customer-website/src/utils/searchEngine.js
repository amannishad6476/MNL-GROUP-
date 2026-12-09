// Smart Client-Side Search Engine for MNL GROUP Customer Website
// Searches actual services, categories, sub-services, published Lucknow & UP locations, projects, gallery, and pages.

const SPELLING_NORMALIZATIONS = [
  [/moduler/g, 'modular'],
  [/kichen|kitchn/g, 'kitchen'],
  [/celling|celing|sealing/g, 'ceiling'],
  [/rennovation|rennovate|renovate/g, 'renovation'],
  [/constuction|constraction|constructon/g, 'construction'],
  [/interier|interrior/g, 'interior'],
  [/exterier|exterrior/g, 'exterior'],
  [/architech|architec|arkitect/g, 'architecture'],
  [/waterprofing|waterproff/g, 'waterproofing'],
  [/electical|eletrical/g, 'electrical'],
  [/pluming|plumbng/g, 'plumbing'],
  [/paintng|panting/g, 'painting'],
  [/floring|floorng/g, 'flooring'],
  [/gomtinagar/g, 'gomti nagar'],
  [/indranagar|indiranagar/g, 'indira nagar'],
  [/raebareli|raybareli/g, 'rae bareli'],
  [/barabnki/g, 'barabanki'],
  [/lucknw|lko/g, 'lucknow'],
  [/kanpr/g, 'kanpur'],
  [/ayodya/g, 'ayodhya'],
];

// Hindi / Hinglish / Trade aliases mapped to existing service slugs or category names
const SERVICE_ALIASES = {
  'residential-house-construction': [
    'house construction', 'residential construction', 'commercial construction', 'brickwork', 'masonry',
    'plastering', 'complete building construction', 'ghar', 'makan', 'makaan', 'nirman', 'nirmaan',
    'building contractor', 'thekedar', 'civil work', 'home builder', 'naya ghar'
  ],
  'turnkey-construction': [
    'turnkey construction', 'turnkey home', 'complete home solution', 'full house construction',
    'plot to key', 'end to end construction', 'poora ghar'
  ],
  'foundation-and-structural-work': [
    'foundation work', 'structural work', 'pillar', 'beam', 'slab', 'rcc', 'soil testing', 'neev', 'buniyaad'
  ],
  'architecture-and-design': [
    'architecture', '2d house plan', '2d floor plan', 'elevation design', 'architectural planning',
    'space planning', 'structural planning', 'naksha', 'map', 'blueprint', 'vastu', 'architect'
  ],
  '3d-house-design': [
    '3d house design', '3d design', '3d elevation', '3d walkthrough', 'front design', 'ghar ka naksha'
  ],
  'interior-design': [
    'interior design', 'bedroom interior', 'dining room interior', 'office interior',
    'luxury interior', 'space optimization', 'room design', 'sajavat', 'home decor'
  ],
  'living-room-interior': [
    'living room', 'drawing room', 'hall design', 'tv unit', 'sofa layout', 'lounge'
  ],
  'exterior-design': [
    'exterior design', 'facade design', 'modern house elevation', 'outdoor design',
    'front look', 'bahari design', 'cladding', 'louvers'
  ],
  'painting-and-finishing': [
    'painting', 'house painting', 'interior painting', 'exterior painting', 'texture painting',
    'wall putty', 'putty', 'wood polish', 'decorative finishing', 'rang', 'putai', 'paint', 'distemper', 'emulsion'
  ],
  'modular-kitchen': [
    'modular kitchen', 'kitchen', 'kitchen cabinets', 'kitchen renovation', 'kitchen interior',
    'rasoi', 'chimney', 'quartz counter', 'cabinets'
  ],
  'furniture-and-woodwork': [
    'furniture', 'woodwork', 'custom furniture', 'wardrobes', 'wardrobe', 'carpentry',
    'wooden doors', 'woodwork and polish', 'almari', 'almirah', 'lakdi', 'badhai', 'carpenter', 'darwaza'
  ],
  'ceiling-and-lighting': [
    'false ceiling', 'pop work', 'pop', 'gypsum ceiling', 'decorative ceiling', 'lighting installation',
    'cove light', 'chhat', 'chat', 'ceiling design'
  ],
  'electrical-work': [
    'electrical', 'electrical wiring', 'lighting installation', 'switches and fittings',
    'electrical maintenance', 'bijli', 'wiring', 'mcb', 'inverter', 'smart switches', 'fan', 'light'
  ],
  'plumbing-work': [
    'plumbing', 'water supply', 'pipe fitting', 'bathroom plumbing', 'plumbing maintenance',
    'nal', 'pani', 'pipe', 'sanitary', 'tap', 'bathroom fitting', 'tank'
  ],
  'waterproofing': [
    'waterproofing', 'roof waterproofing', 'bathroom waterproofing', 'terrace waterproofing',
    'wall dampness treatment', 'seelan', 'leakage', 'tapkana', 'moisture', 'dampness', 'damp wall'
  ],
  'flooring': [
    'flooring', 'tiles installation', 'marble flooring', 'granite flooring', 'flooring renovation',
    'tiles', 'tile', 'marble', 'granite', 'farsh', 'patthar', 'stone flooring'
  ],
  'home-renovation': [
    'renovation', 'home renovation', 'complete home renovation', 'kitchen renovation',
    'bathroom renovation', 'room renovation', 'exterior renovation', 'remodeling', 'repair', 'marammat', 'purana ghar'
  ]
};

export function normalizeSearchText(input = '') {
  let out = String(input).toLowerCase().trim();
  for (const [pattern, replacement] of SPELLING_NORMALIZATIONS) {
    out = out.replace(pattern, replacement);
  }
  return out.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function levenshtein(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

function scoreMatch(normalizedQuery, tokens, item) {
  const titleNorm = normalizeSearchText(item.title);
  const descNorm = normalizeSearchText(item.description || '');
  const keywordsNorm = normalizeSearchText((item.keywords || []).join(' '));
  const combinedWords = `${titleNorm} ${keywordsNorm}`.split(' ').filter(Boolean);

  let score = 0;

  if (titleNorm === normalizedQuery) score += 120;
  else if (titleNorm.startsWith(normalizedQuery)) score += 90;
  else if (titleNorm.includes(normalizedQuery)) score += 70;

  if (keywordsNorm.includes(normalizedQuery)) score += 55;
  if (descNorm.includes(normalizedQuery)) score += 25;

  // Multi-word / partial token scoring
  let matchedTokens = 0;
  for (const token of tokens) {
    if (token.length < 2) continue;
    let tokenMatched = false;

    if (titleNorm.includes(token)) {
      score += 24;
      tokenMatched = true;
    } else if (keywordsNorm.includes(token)) {
      score += 18;
      tokenMatched = true;
    } else if (descNorm.includes(token)) {
      score += 8;
      tokenMatched = true;
    } else if (token.length >= 4) {
      // Bounded fuzzy word check for minor typos
      for (const word of combinedWords) {
        if (word.length >= 4 && levenshtein(token, word) <= (token.length >= 7 ? 2 : 1)) {
          score += 12;
          tokenMatched = true;
          break;
        }
      }
    }

    if (tokenMatched) matchedTokens++;
  }

  // Require strong multi-token relevance when query has multiple words
  if (tokens.length > 1) {
    if (matchedTokens === 0) return 0;
    if (matchedTokens === tokens.length) score += 60;
    else score = Math.floor(score * 0.45);
  }

  return score;
}

const SUBSERVICE_SLUG_MAP = {
  'Residential House Construction': 'residential-house-construction',
  'Commercial Construction': 'residential-house-construction',
  'Turnkey Construction': 'turnkey-construction',
  'Foundation and Structural Work': 'foundation-and-structural-work',
  'Brickwork and Masonry': 'residential-house-construction',
  'Plastering': 'residential-house-construction',
  'Complete Building Construction': 'turnkey-construction',
  '2D Floor Plans': 'architecture-and-design',
  '3D House Design': '3d-house-design',
  'Front Elevation Design': 'architecture-and-design',
  'Architectural Planning': 'architecture-and-design',
  'Space Planning': 'architecture-and-design',
  'Structural Planning': 'architecture-and-design',
  'Living Room Interior': 'living-room-interior',
  'Bedroom Interior': 'interior-design',
  'Dining Room Interior': 'interior-design',
  'Office Interior': 'interior-design',
  'Luxury Interior Design': 'interior-design',
  'Space Optimization': 'interior-design',
  'Exterior Painting': 'painting-and-finishing',
  'Modern House Elevation': 'exterior-design',
  'Facade Design': 'exterior-design',
  'Outdoor Design': 'exterior-design',
  'Interior Painting': 'painting-and-finishing',
  'Texture Painting': 'painting-and-finishing',
  'Wall Putty': 'painting-and-finishing',
  'Wood Polish': 'painting-and-finishing',
  'Decorative Finishing': 'painting-and-finishing',
  'Modular Kitchen': 'modular-kitchen',
  'Kitchen Cabinets': 'modular-kitchen',
  'Kitchen Renovation': 'home-renovation',
  'Kitchen Interior': 'modular-kitchen',
  'Custom Furniture': 'furniture-and-woodwork',
  'Wardrobes': 'furniture-and-woodwork',
  'Carpentry': 'furniture-and-woodwork',
  'Wooden Doors': 'furniture-and-woodwork',
  'Woodwork and Polish': 'furniture-and-woodwork',
  'POP Work': 'ceiling-and-lighting',
  'False Ceiling': 'ceiling-and-lighting',
  'Gypsum Ceiling': 'ceiling-and-lighting',
  'Decorative Ceiling': 'ceiling-and-lighting',
  'Lighting Installation': 'ceiling-and-lighting',
  'Electrical Wiring': 'electrical-work',
  'Switches and Fittings': 'electrical-work',
  'Electrical Maintenance': 'electrical-work',
  'Water Supply Installation': 'plumbing-work',
  'Pipe Fitting': 'plumbing-work',
  'Bathroom Plumbing': 'plumbing-work',
  'Plumbing Maintenance': 'plumbing-work',
  'Roof Waterproofing': 'waterproofing',
  'Bathroom Waterproofing': 'waterproofing',
  'Terrace Waterproofing': 'waterproofing',
  'Wall Dampness Treatment': 'waterproofing',
  'Tiles Installation': 'flooring',
  'Marble Flooring': 'flooring',
  'Granite Flooring': 'flooring',
  'Flooring Renovation': 'flooring',
  'Complete Home Renovation': 'home-renovation',
  'Bathroom Renovation': 'home-renovation',
  'Room Renovation': 'home-renovation',
  'Exterior Renovation': 'home-renovation',
};

export function buildSearchIndex({
  services = [],
  serviceCategories = [],
  projects = [],
  gallery = [],
  categories = [],
  lucknowInfo,
  upCities = [],
}) {
  const index = [];

  // 1. Primary Services (/services/:slug)
  for (const srv of services) {
    index.push({
      id: `srv-${srv.id}`,
      type: 'Service',
      title: srv.title,
      subtitle: `Category ${srv.categoryCode} • ${srv.categoryName}`,
      description: srv.shortDesc,
      url: `/services/${srv.slug}`,
      image: srv.image,
      icon: srv.icon,
      keywords: [
        srv.title,
        srv.categoryName,
        ...(srv.features || []),
        ...(srv.deliverables || []),
        ...(SERVICE_ALIASES[srv.slug] || []),
      ],
    });
  }

  // 2. Service Categories & Sub-services (linked to real detail pages/category filters)
  for (const cat of serviceCategories) {
    index.push({
      id: `cat-${cat.id}`,
      type: 'Service Category',
      title: cat.title || cat.name,
      subtitle: `Category ${cat.code} • Complete Solutions`,
      description: cat.shortDesc,
      url: `/services?cat=${encodeURIComponent(cat.name)}`,
      image: cat.image,
      icon: cat.icon,
      keywords: [cat.name, cat.title, ...(cat.subServices || [])],
    });

    for (const subName of cat.subServices || []) {
      const targetSlug = SUBSERVICE_SLUG_MAP[subName];
      // Avoid duplicating exact service titles already indexed above
      if (services.some((s) => s.title.toLowerCase() === subName.toLowerCase())) continue;
      const parentService = services.find((s) => s.slug === targetSlug);
      index.push({
        id: `sub-${cat.id}-${subName.toLowerCase().replace(/\s+/g, '-')}`,
        type: 'Service',
        title: subName,
        subtitle: `${cat.name} • MNL GROUP`,
        description: parentService?.shortDesc || cat.shortDesc,
        url: targetSlug ? `/services/${targetSlug}` : `/services?cat=${encodeURIComponent(cat.name)}`,
        image: parentService?.image || cat.image,
        icon: cat.icon,
        keywords: [subName, cat.name, ...(SERVICE_ALIASES[targetSlug] || [])],
      });
    }
  }

  // 3. Lucknow Primary Hub & Corridors/Localities
  if (lucknowInfo) {
    const allLocalities = lucknowInfo.corridors.flatMap((c) => c.localities);
    index.push({
      id: 'loc-lucknow-hub',
      type: 'Location',
      title: 'Lucknow — Complete Home Construction & Design',
      subtitle: 'Primary Operational Hub • Uttar Pradesh',
      description: lucknowInfo.heroSubtitle,
      url: '/lucknow',
      localityName: 'Lucknow',
      keywords: ['lucknow', 'lko', 'uttar pradesh', ...allLocalities],
    });

    for (const corridor of lucknowInfo.corridors) {
      for (const locality of corridor.localities) {
        index.push({
          id: `loc-lko-${locality.toLowerCase().replace(/\s+/g, '-')}`,
          type: 'Location',
          title: `Services in ${locality}, Lucknow`,
          subtitle: `${corridor.title} • Lucknow`,
          description: corridor.guidance,
          url: `/lucknow#${corridor.id}`,
          localityName: locality,
          keywords: [locality, `${locality} lucknow`, corridor.title],
        });
      }
    }
  }

  // 4. Published Uttar Pradesh Cities ONLY (Strictly excludes draft/unconfirmed cities)
  for (const city of upCities.filter((c) => c.published)) {
    index.push({
      id: `loc-up-${city.slug}`,
      type: 'Location',
      title: `${city.city}, Uttar Pradesh`,
      subtitle: `${city.region} • Active Regional Service Area`,
      description: city.seoDescription,
      url: `/locations/${city.slug}`,
      localityName: city.city,
      keywords: [city.city, city.district, city.region],
    });
  }

  // 5. Projects (Sample showcases)
  for (const proj of projects) {
    index.push({
      id: `proj-${proj.id}`,
      type: 'Project',
      title: proj.title,
      subtitle: `${proj.category} • ${proj.status}`,
      description: proj.description,
      url: '/projects',
      image: proj.image,
      keywords: [proj.title, proj.category, proj.location, ...(proj.scope || [])],
    });
  }

  // 6. Gallery Categories
  for (const gCat of categories) {
    index.push({
      id: `gal-cat-${gCat.slug}`,
      type: 'Gallery',
      title: `${gCat.name} Gallery`,
      subtitle: 'Design Portfolio Collection',
      description: `Browse sample designs and visualizations in ${gCat.name}.`,
      url: `/gallery?cat=${encodeURIComponent(gCat.name)}`,
      keywords: [gCat.name, 'gallery', 'designs', 'photos', 'images'],
    });
  }

  // 7. Gallery Items
  for (const item of gallery) {
    index.push({
      id: `gal-item-${item.id}`,
      type: 'Gallery',
      title: item.title,
      subtitle: `${item.category} • Visual Concept`,
      description: item.description,
      url: `/gallery?cat=${encodeURIComponent(item.category)}`,
      image: item.image,
      keywords: [item.title, item.category, item.description],
    });
  }

  // 8. Useful Utility Pages
  index.push(
    {
      id: 'page-build-home',
      type: 'Tool',
      title: 'Build Your Home With MNL GROUP',
      subtitle: 'Select Single or Multiple Services',
      description: 'Interactive multi-service configurator for choosing construction, architecture, interiors, or full turnkey packages.',
      url: '/#build-your-home',
      keywords: ['build your home', 'package', 'calculator', 'custom services', 'multi service', 'quote', 'estimate'],
    },
    {
      id: 'page-locations',
      type: 'Location',
      title: 'Uttar Pradesh Service Areas Directory',
      subtitle: 'Lucknow & Surrounding Districts',
      description: 'View active Uttar Pradesh cities covered by MNL GROUP.',
      url: '/locations',
      keywords: ['uttar pradesh', 'up', 'service areas', 'cities', 'locations'],
    },
    {
      id: 'page-contact',
      type: 'Page',
      title: 'Contact & Free Consultation',
      subtitle: 'Call, WhatsApp or Email MNL GROUP',
      description: 'Request a consultation, BOQ estimate, or site review in Lucknow & UP.',
      url: '/contact',
      keywords: ['contact', 'phone', 'whatsapp', 'email', 'consultation', 'estimate', 'inquiry', 'enquiry'],
    },
    {
      id: 'page-about',
      type: 'Page',
      title: 'About MNL GROUP',
      subtitle: 'Company Mission, Vision & Standards',
      description: 'Learn about MNL GROUP turnkey construction and architecture philosophy.',
      url: '/about',
      keywords: ['about', 'company', 'mission', 'vision', 'team'],
    }
  );

  return index;
}

export function searchWebsite(rawQuery, siteData, limit = 30) {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery || normalizedQuery.length < 2) return [];

  const tokens = normalizedQuery.split(' ').filter(Boolean);
  const index = buildSearchIndex(siteData);

  const scored = [];
  for (const item of index) {
    const score = scoreMatch(normalizedQuery, tokens, item);
    if (score >= 22) {
      scored.push({ ...item, score });
    }
  }

  // Sort descending by score; prefer Service/Location over generic items on ties
  const typeWeight = { Service: 3, Location: 2, 'Service Category': 2, Tool: 2, Project: 1, Gallery: 1, Page: 0 };
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (typeWeight[b.type] || 0) - (typeWeight[a.type] || 0);
  });

  // Deduplicate by URL + Title
  const seen = new Set();
  const finalResults = [];
  for (const res of scored) {
    const key = `${res.url}::${res.title.toLowerCase()}`;
    if (!seen.has(key)) {
      seen.add(key);
      finalResults.push(res);
    }
  }

  // Locality Companion Enrichment: If top result is a Lucknow locality or UP city,
  // place top matching location(s) followed immediately by core services available there.
  if (finalResults.length > 0 && finalResults[0].type === 'Location' && finalResults[0].localityName) {
    const area = finalResults[0].localityName;
    const coreSlugs = ['residential-house-construction', 'interior-design', 'painting-and-finishing'];
    const companionServices = (siteData.services || [])
      .filter((s) => coreSlugs.includes(s.slug))
      .map((s) => ({
        id: `companion-${s.id}`,
        type: 'Service',
        title: s.title,
        subtitle: `Available in ${area}`,
        description: s.shortDesc,
        url: `/services/${s.slug}`,
        image: s.image,
        icon: s.icon,
        score: 15,
      }));

    const topLocations = finalResults.filter((r) => r.type === 'Location').slice(0, 3);
    const others = finalResults.filter((r) => !topLocations.includes(r) && !companionServices.some((c) => c.url === r.url));
    return [...topLocations, ...companionServices, ...others].slice(0, limit);
  }

  return finalResults.slice(0, limit);
}
