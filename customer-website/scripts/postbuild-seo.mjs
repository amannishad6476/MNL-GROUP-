import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  initialCompanyInfo,
  initialServices,
  initialSocialLinks,
  initialFaqs,
  initialSeo,
} from '../src/data/initialData.js';
import { lucknowPageData, upCitiesData } from '../src/data/locationsData.js';
import {
  SITE_BASE_URL,
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildLocalBusinessSchema,
  buildServiceSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '../src/utils/schema.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');

const today = new Date().toISOString().split('T')[0];

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteEntries() {
  const entries = [
    {
      path: '/',
      priority: '1.0',
      changefreq: 'weekly',
      title: initialSeo.metaTitle,
      description: initialSeo.metaDescription,
      keywords: initialSeo.keywords,
      ogImage: initialSeo.ogImage,
      schemas: [
        buildOrganizationSchema(initialCompanyInfo, initialSocialLinks),
        buildWebSiteSchema(initialCompanyInfo),
        buildLocalBusinessSchema(initialCompanyInfo, ['Lucknow', 'Kanpur', 'Barabanki', 'Ayodhya', 'Uttar Pradesh']),
        buildFaqSchema(initialFaqs),
      ],
    },
    {
      path: '/lucknow',
      priority: '0.9',
      changefreq: 'weekly',
      title: lucknowPageData.seoTitle,
      description: lucknowPageData.seoDescription,
      keywords: lucknowPageData.keywords,
      ogImage: initialSeo.ogImage,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Lucknow Services', url: '/lucknow' },
        ]),
        buildLocalBusinessSchema(initialCompanyInfo, ['Lucknow', 'Uttar Pradesh']),
        buildFaqSchema(lucknowPageData.faqs),
      ],
    },
    {
      path: '/services',
      priority: '0.9',
      changefreq: 'weekly',
      title: `13 Home Construction, Design & Renovation Services in Lucknow, UP | ${initialCompanyInfo.name}`,
      description:
        'Explore complete home solutions in Lucknow & Uttar Pradesh: House Construction, 2D/3D Architecture, Interior Design, Modular Kitchen, Painting, Waterproofing, Flooring & Renovation.',
      keywords:
        'House Construction in Lucknow, Interior Designer in Lucknow, Modular Kitchen in Lucknow, 3D House Design in Lucknow, Home Renovation in Lucknow',
      ogImage: initialSeo.ogImage,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
        ]),
      ],
    },
    {
      path: '/locations',
      priority: '0.8',
      changefreq: 'weekly',
      title: 'Service Areas in Lucknow & Uttar Pradesh | MNL GROUP Construction & Interiors',
      description:
        'Explore active MNL GROUP house construction, architectural 2D/3D design, interior design, and renovation service coverage across Lucknow, Kanpur, Barabanki, Ayodhya, Unnao, Sitapur, Rae Bareli, Sultanpur & Hardoi.',
      keywords:
        'Home Construction Uttar Pradesh, Builders in Lucknow, House Construction Kanpur Barabanki Ayodhya, MNL GROUP Service Areas',
      ogImage: initialSeo.ogImage,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Uttar Pradesh Service Areas', url: '/locations' },
        ]),
        buildLocalBusinessSchema(initialCompanyInfo, [
          'Lucknow',
          ...upCitiesData.filter((c) => c.published).map((c) => c.city),
          'Uttar Pradesh',
        ]),
      ],
    },
    {
      path: '/about',
      priority: '0.7',
      changefreq: 'monthly',
      title: 'About MNL GROUP | Home Construction & Architecture in Lucknow, UP',
      description:
        'Learn about MNL GROUP — a multidisciplinary architecture, civil construction, interior design, and home renovation company serving Lucknow and Uttar Pradesh.',
      keywords:
        'About MNL GROUP, Home Construction Company in Lucknow, Architecture Firm Lucknow, Builders Uttar Pradesh',
      ogImage: initialSeo.ogImage,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'About', url: '/about' },
        ]),
        buildOrganizationSchema(initialCompanyInfo, initialSocialLinks),
      ],
    },
    {
      path: '/gallery',
      priority: '0.7',
      changefreq: 'weekly',
      title: 'Home Architecture, 3D Design & Interior Gallery | MNL GROUP',
      description:
        'Browse curated sample concepts across modern houses, luxury villas, 3D designs, house elevations, modular kitchens, living rooms, false ceilings & renovations.',
      keywords:
        '3D House Design Gallery Lucknow, Modern House Elevation, Interior Design Ideas, Modular Kitchen Designs',
      ogImage: initialSeo.ogImage,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Design Gallery', url: '/gallery' },
        ]),
      ],
    },
    {
      path: '/projects',
      priority: '0.7',
      changefreq: 'weekly',
      title: 'Construction & Interior Project Showcase | MNL GROUP Lucknow',
      description:
        'Explore sample architectural blueprints, residential villa concepts, and turnkey home construction workflows designed by MNL GROUP for Lucknow & Uttar Pradesh.',
      keywords:
        'Turnkey Construction Projects Lucknow, Residential Architecture Portfolio, Home Renovation Showcase',
      ogImage: initialSeo.ogImage,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Projects', url: '/projects' },
        ]),
      ],
    },
    {
      path: '/contact',
      priority: '0.8',
      changefreq: 'monthly',
      title: 'Contact MNL GROUP | Free Construction & Design Consultation in Lucknow, UP',
      description:
        'Contact MNL GROUP in Lucknow, Uttar Pradesh. Call +91 76684 15684, WhatsApp +91 83037 19864, or email amannishad6476@gmail.com for house construction, 3D design & interiors.',
      keywords:
        'Contact MNL GROUP, House Construction Consultation Lucknow, Interior Designer Contact Lucknow, Builders Email Lucknow',
      ogImage: initialSeo.ogImage,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Contact', url: '/contact' },
        ]),
        buildLocalBusinessSchema(initialCompanyInfo, ['Lucknow', 'Kanpur', 'Barabanki', 'Ayodhya', 'Uttar Pradesh']),
      ],
    },
  ];

  // Dynamic Service Detail Pages
  for (const service of initialServices) {
    const routePath = `/services/${service.slug}`;
    entries.push({
      path: routePath,
      priority: '0.8',
      changefreq: 'monthly',
      title: `${service.title} in Lucknow & Uttar Pradesh | ${initialCompanyInfo.name}`,
      description: `${service.shortDesc} Serving Lucknow (Gomti Nagar, Indira Nagar, Aliganj, Hazratganj) and serviceable Uttar Pradesh cities.`,
      keywords: `${service.title} in Lucknow, ${service.categoryName} Lucknow, MNL GROUP ${service.title}, Builders Uttar Pradesh`,
      ogImage: service.image || initialSeo.ogImage,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: service.title, url: routePath },
        ]),
        buildServiceSchema(service, initialCompanyInfo, `${SITE_BASE_URL}${routePath}`),
        buildLocalBusinessSchema(initialCompanyInfo, ['Lucknow', 'Uttar Pradesh']),
      ],
    });
  }

  // Published UP City Pages ONLY (drafts are strictly excluded)
  for (const city of upCitiesData.filter((c) => c.published)) {
    const routePath = `/locations/${city.slug}`;
    entries.push({
      path: routePath,
      priority: '0.7',
      changefreq: 'monthly',
      title: city.seoTitle,
      description: city.seoDescription,
      keywords: city.keywords,
      ogImage: initialSeo.ogImage,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'UP Service Areas', url: '/locations' },
          { name: city.city, url: routePath },
        ]),
        buildLocalBusinessSchema(initialCompanyInfo, [city.city, 'Lucknow', 'Uttar Pradesh']),
        buildFaqSchema(city.faqs),
      ],
    });
  }

  return entries;
}

function generateRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_BASE_URL}/sitemap.xml
`;
}

function generateSitemapXml(entries) {
  const urls = entries
    .map((entry) => {
      const loc = `${SITE_BASE_URL}${entry.path === '/' ? '/' : entry.path}`;
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function injectRouteHead(templateHtml, entry) {
  const fullUrl = `${SITE_BASE_URL}${entry.path === '/' ? '/' : entry.path}`;
  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(entry.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(entry.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${escapeHtml(entry.keywords)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(fullUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(entry.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(entry.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(fullUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(entry.ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(entry.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(entry.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(entry.ogImage)}" />`
  );

  const schemaScripts = (entry.schemas || [])
    .filter(Boolean)
    .map(
      (schema) =>
        `    <script type="application/ld+json" data-mnl-schema="true">${JSON.stringify(schema)}</script>`
    )
    .join('\n');

  if (schemaScripts) {
    html = html.replace('</head>', `${schemaScripts}\n  </head>`);
  }

  return html;
}

function run() {
  const entries = buildRouteEntries();
  const robotsTxt = generateRobotsTxt();
  const sitemapXml = generateSitemapXml(entries);

  fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

  if (!fs.existsSync(distDir)) {
    console.warn('[postbuild-seo] dist/ not found; wrote public/robots.txt and public/sitemap.xml only.');
    return;
  }

  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  const baseIndexPath = path.join(distDir, 'index.html');
  const templateHtml = fs.readFileSync(baseIndexPath, 'utf8');

  for (const entry of entries) {
    const renderedHtml = injectRouteHead(templateHtml, entry);
    if (entry.path === '/') {
      fs.writeFileSync(baseIndexPath, renderedHtml, 'utf8');
    } else {
      const routeDir = path.join(distDir, entry.path.replace(/^\//, ''));
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), renderedHtml, 'utf8');
    }
  }

  console.log(
    `[postbuild-seo] Generated sitemap.xml (${entries.length} indexable URLs), robots.txt, and pre-rendered head metadata shells for all ${entries.length} routes.`
  );
}

run();
