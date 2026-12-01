import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const distDir = path.resolve(__dirname, '../dist')
const templatePath = path.join(distDir, 'index.html')
const entryServerPath = path.join(distDir, 'server/entry-server.js')

const templateHtml = await fs.readFile(templatePath, 'utf-8')
const { render, pageJsonLd = {} } = await import(pathToFileURL(entryServerPath).href)

if (typeof render !== 'function') {
  throw new Error('Expected entry-server to export a render() function')
}

const frameworkLangs = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'Python',
  'Java',
  'PHP',
  'Go',
  'Rust',
  'Ruby',
  'Swift',
  'Kotlin',
  'C++',
  'C#',
  'R',
  'Dart',
  'Scala',
  'Lua',
  'Elixir',
  'Assembly',
  'Shell',
  'C',
  'SQL',
  'MATLAB',
  'Perl',
  'Haskell',
  'SASS',
  'LESS',
  'Zig',
  'Julia',
]

const baseRoutes = [
  '/',
  '/frameworks',
  '/TimeLine',
  '/business-timeline',
  '/ml-roadmap',
  '/ai-roadmap',
  '/swe-roadmap',
  '/developer-essential-skills',
  '/system-design',
  '/design-patterns',
  '/devops',
  '/project-checklist',
  '/design-principles',
  '/design-styles',
  '/motion-design',
  '/animations-guide',
  '/civic-sense',
  '/social-intelligence',
  '/handle-insults',
  '/rag',
  '/vibe-explorer',
  '/tech-stack',
  '/ui-elements',
  '/charts',
  '/diagrams',
  '/storage',
  '/business-software',
  '/company-types',
  '/preconstruction-software',
  '/cloud-platforms',
]

const frameworkLangRoutes = frameworkLangs.map(
  (lang) => `/frameworks?lang=${encodeURIComponent(lang)}`,
)

const routesToPrerender = [...baseRoutes, ...frameworkLangRoutes]

const routeMeta = {
  '/': {
    title: 'Programming Language & Framework Catalog — CodeSphere',
    description:
      'Explore programming languages and frameworks in one organized developer reference.',
  },
  '/frameworks': {
    title: 'All Frameworks by Language — CodeSphere',
    description: 'Browse popular frameworks organized by programming language.',
  },
  '/TimeLine': {
    title: 'History of Programming Languages — CodeSphere',
    description: 'Interactive timeline of major programming languages and their origins.',
  },
  '/business-timeline': {
    title: 'Business Timeline — CodeSphere',
    description: 'How major business models evolved from industrial manufacturing to AI-driven companies.',
  },
  '/ml-roadmap': {
    title: 'Machine Learning Roadmap — CodeSphere',
    description: 'Step-by-step learning roadmap for machine learning engineers.',
  },
  '/ai-roadmap': {
    title: 'AI Engineer Roadmap — CodeSphere',
    description: 'A practical roadmap to become an AI engineer from fundamentals to deployment.',
  },
  '/swe-roadmap': {
    title: 'Software Engineer Roadmap — CodeSphere',
    description: 'Guided path through core software engineering skills and topics.',
  },
  '/developer-essential-skills': {
    title: 'Developer Essential Skills — CodeSphere',
    description: 'Key skills every modern developer should build for long-term growth.',
  },
  '/system-design': {
    title: 'System Design Reference — CodeSphere',
    description: 'Core system design concepts: scalability, caching, and distributed systems.',
  },
  '/design-patterns': {
    title: 'Software Design Patterns — CodeSphere',
    description: 'Reference for creational, structural, and behavioral design patterns.',
  },
  '/devops': {
    title: 'DevOps & Infrastructure Guide — CodeSphere',
    description: 'DevOps tools, CI/CD workflows, and infrastructure best practices.',
  },
  '/project-checklist': {
    title: 'Project Checklist — CodeSphere',
    description: 'Comprehensive checklist to plan, build, and ship software projects.',
  },
  '/design-principles': {
    title: 'Design Principles — CodeSphere',
    description: 'Essential software design principles for maintainable and scalable systems.',
  },
  '/design-styles': {
    title: 'Design Styles Guide — CodeSphere',
    description: 'Explore modern design styles and their practical use cases.',
  },
  '/motion-design': {
    title: 'Motion Design Guide — CodeSphere',
    description: 'Motion design principles, techniques, and implementation ideas.',
  },
  '/animations-guide': {
    title: 'Animations Guide — CodeSphere',
    description: 'Practical guide to UI and web animations for developers.',
  },
  '/civic-sense': {
    title: 'Civic Sense Guide — CodeSphere',
    description: 'Civic awareness and practical social responsibility insights.',
  },
  '/social-intelligence': {
    title: 'Social Intelligence Guide — CodeSphere',
    description: 'Develop communication, empathy, and interpersonal effectiveness.',
  },
  '/handle-insults': {
    title: 'Handle Insults & Bullies Like a Pro — CodeSphere',
    description: 'Exact scripts and composure techniques for handling insults, interruptions, and disrespect.',
  },
  '/rag': {
    title: 'RAG Architecture Guide: Retrieval-Augmented Generation — CodeSphere',
    description: 'Interactive visual architecture guide to Retrieval-Augmented Generation (RAG): document chunking, vector embeddings, hybrid search, cross-encoder reranking, and grounded LLM generation.',
  },
  '/tech-stack': {
    title: 'Tech Stack A–Z: Libraries, Frameworks & Dev Tools — CodeSphere',
    description: 'An A–Z index of 550+ libraries, frameworks and developer tools, each with a one-line summary.',
  },
  '/storage': {
    title: 'Storage Devices: HDD, SSD, NAS, SAN, Cloud & More, Explained — CodeSphere',
    description: 'A visual guide to 22 storage devices and services, from hard drives and NVMe SSDs to NAS, SAN, RAID and cloud storage, with what each is best for.',
  },
  '/business-software': {
    title: 'Business Software by Company Size: CRM, ERP, HR & More — CodeSphere',
    description: '38 kinds of software companies run on, from CRM and ERP to HR, finance and security, with the tools small, medium and large companies usually pick.',
  },
  '/company-types': {
    title: 'Types of Companies: MNC, Startup, Lala Company, Software House & More — CodeSphere',
    description: '34 types of companies, from MNCs, startups and unicorns to Lala companies, software houses, BPOs and NGOs, with what working at each is like.',
  },
  '/preconstruction-software': {
    title: 'Preconstruction Software: Estimating, Takeoff, BIM & Scheduling Tools — CodeSphere',
    description: 'Software used in construction preconstruction across 28 categories, from Revit and Bluebeam to Primavera P6, Sage Estimating and BuildingConnected, with who uses each.',
  },
  '/cloud-platforms': {
    title: 'Cloud Platforms List: AWS, Azure, Google Cloud, Vercel, GPU Clouds & More — CodeSphere',
    description: '62 cloud platforms, from AWS, Azure and Google Cloud to DigitalOcean, Hetzner, Vercel, Supabase and GPU clouds like CoreWeave, with what each is best for.',
  },
  '/ui-elements': {
    title: 'UI Elements Gallery: Every Common UI Component — CodeSphere',
    description: 'A visual gallery of 57 UI elements, from accordion to tooltip, each with a preview and a one-line explanation.',
  },
  '/charts': {
    title: 'Chart Types: Every Common Chart & Graph, and When to Use It — CodeSphere',
    description: 'A visual guide to 28 chart and graph types, from line and bar to sankey and candlestick, with when to use each.',
  },
  '/diagrams': {
    title: 'Diagram Types: Diagrams That Explain Concepts, and When to Use Each — CodeSphere',
    description: 'A visual guide to 26 diagram types, from flowcharts and sequence diagrams to mind maps and fishbone diagrams, with when to use each.',
  },
  '/vibe-explorer': {
    title: 'Vibe Explorer — CodeSphere',
    description: 'Explore and discover coding vibes, genres, and creative themes.',
  },
}

const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

const frameworkLangSlugMap = {
  'c++': 'cpp',
  'c#': 'csharp',
}

function toFrameworkSlug(lang) {
  const normalized = lang.trim().toLowerCase()
  return frameworkLangSlugMap[normalized] ?? normalized.replace(/[^a-z0-9]+/g, '-')
}

function routeToOutputPath(route) {
  const [pathname, query] = route.split('?')
  if (pathname === '/frameworks' && query?.startsWith('lang=')) {
    const lang = decodeURIComponent(query.slice(5))
    return path.join(distDir, 'frameworks', toFrameworkSlug(lang), 'index.html')
  }

  if (pathname === '/') {
    return templatePath
  }

  return path.join(distDir, pathname.replace(/^\//, ''), 'index.html')
}

function buildMetaTags(route) {
  const [pathname, query] = route.split('?')
  const baseMeta = routeMeta[pathname] ?? {
    title: 'CodeSphere',
    description: 'A developer reference for programming languages, frameworks, and architecture.',
  }

  if (pathname === '/frameworks' && query?.startsWith('lang=')) {
    const lang = decodeURIComponent(query.slice(5))
    const escapedLang = escapeHtml(lang)
    return {
      title: `${escapedLang} Frameworks — CodeSphere`,
      description: `Browse popular ${escapedLang} frameworks and libraries in a structured reference.`,
      canonicalPath: `/frameworks/${toFrameworkSlug(lang)}`,
    }
  }

  return {
    ...baseMeta,
    canonicalPath: pathname,
  }
}

const OG_IMAGE = 'https://codes-sphere.vercel.app/og-image.jpg'

function buildHtmlWithMeta({ template, appHtml, title, description, canonicalPath, jsonLd }) {
  const escapedTitle = escapeHtml(title)
  const escapedDescription = escapeHtml(description)
  const canonicalUrl = `https://codes-sphere.vercel.app${canonicalPath}`

  const isHome = canonicalPath === '/'
  const breadcrumbJsonLd = isHome ? '' : JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://codes-sphere.vercel.app/' },
      { '@type': 'ListItem', position: 2, name: escapedTitle.replace(' — CodeSphere', ''), item: canonicalUrl },
    ],
  })

  const metaTags = [
    `<title>${escapedTitle}</title>`,
    `<meta name="description" content="${escapedDescription}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:title" content="${escapedTitle}" />`,
    `<meta property="og:description" content="${escapedDescription}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapedTitle}" />`,
    `<meta name="twitter:description" content="${escapedDescription}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    breadcrumbJsonLd ? `<script type="application/ld+json">${breadcrumbJsonLd}</script>` : '',
    jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : '',
  ].filter(Boolean).join('\n    ')

  return template
    .replace('<title>CodeSphere</title>', () => metaTags)
    .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)
}

for (const route of routesToPrerender) {
  const appHtml = await render(route)
  const meta = buildMetaTags(route)
  const renderedHtml = buildHtmlWithMeta({
    template: templateHtml,
    appHtml,
    title: meta.title,
    description: meta.description,
    canonicalPath: meta.canonicalPath,
    jsonLd: pageJsonLd[meta.canonicalPath],
  })

  if (renderedHtml === templateHtml) {
    throw new Error(`Failed to inject prerendered HTML into template for ${route}`)
  }

  const outputPath = routeToOutputPath(route)
  await fs.mkdir(path.dirname(outputPath), { recursive: true })
  await fs.writeFile(outputPath, renderedHtml, 'utf-8')

  console.log(`Pre-rendered ${route} -> ${path.relative(distDir, outputPath)}`)
}

async function generateSitemap(routes) {
  const base = 'https://codes-sphere.vercel.app'
  const today = new Date().toISOString().split('T')[0]

  const canonicalPaths = new Set(
    routes.map((route) => buildMetaTags(route).canonicalPath).filter(Boolean),
  )

  const urls = [...canonicalPaths]
    .map(
      (urlPath) => `\n  <url>\n    <loc>${base}${urlPath}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${urlPath === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${urlPath === '/' ? '1.0' : '0.8'}</priority>\n  </url>`,
    )
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}\n</urlset>\n`

  await fs.writeFile(path.join(distDir, 'sitemap.xml'), xml, 'utf-8')
  console.log('Generated sitemap.xml')
}

await generateSitemap(routesToPrerender)
