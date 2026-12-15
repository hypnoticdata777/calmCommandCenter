import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const distDir = path.join(projectRoot, "dist");
const siteUrl = "https://h777.dev";
const siteName = "h777";
const defaultImage = "/og.png";
const defaultImageAlt =
  "h777 remote operations software, workflow tools, and field notes";

const personSchema = {
  "@type": "Person",
  name: "Carlos Sanchez",
  alternateName: "hypnoticdata777",
  url: `${siteUrl}/about`,
  sameAs: ["https://github.com/hypnoticdata777"],
  knowsAbout: [
    "Remote operations",
    "Workflow software",
    "Service operations",
    "High-stakes handoffs",
    "Maintenance workflows",
    "PropTech tools",
    "Property management operations",
  ],
};

const websiteSchema = {
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  description:
    "Remote operations software, workflow tools, field notes, and practical systems.",
};

let routes = [];

async function loadAppData() {
  const vite = await createServer({
    appType: "custom",
    logLevel: "error",
    server: { middlewareMode: true },
  });

  try {
    const [
      { journalEntries },
      { workCaseStudies },
      { spanishSiteCopy },
      { spanishJournalEntries },
      { labThreads },
      { labProcessSteps },
    ] = await Promise.all([
      vite.ssrLoadModule("/src/app/pages/Journal.tsx"),
      vite.ssrLoadModule("/src/app/data/workCaseStudies.ts"),
      vite.ssrLoadModule("/src/app/data/spanishSiteCopy.ts"),
      vite.ssrLoadModule("/src/app/data/spanishJournal.ts"),
      vite.ssrLoadModule("/src/app/data/labThreads.ts"),
      vite.ssrLoadModule("/src/app/data/labProcess.ts"),
    ]);

    return { journalEntries, workCaseStudies, spanishSiteCopy, spanishJournalEntries, labThreads, labProcessSteps };
  } finally {
    await vite.close();
  }
}

function buildJournalRoutes(journalEntries) {
  return journalEntries
    .filter((entry) => !entry.comingSoon)
    .map((entry) => ({
      label: entry.label,
      path: `/journal/${entry.slug}`,
      title: `${entry.label}: ${entry.title} | h777 Journal`,
      headline: entry.title,
      description: entry.excerpt,
      section: entry.type,
      date: entry.dateISO,
      related: (entry.relatedLinks ?? []).map((link) => link.href),
    }));
}

function buildSpanishJournalRoutes(spanishJournalEntries) {
  return spanishJournalEntries.map((entry) => ({
    label: entry.label,
    path: `/es/notas/${entry.slug}`,
    title: `${entry.label}: ${entry.title} | h777 Notas`,
    headline: entry.title,
    description: entry.excerpt,
    section: entry.type,
    date: entry.dateISO,
    related: (entry.relatedLinks ?? []).map((link) => link.href),
    locale: "es_MX",
  }));
}

function buildWorkRoutes(workCaseStudies) {
  return workCaseStudies.map((study) => {
    const heroImage = study.images?.[0];

    return {
      path: `/work/${study.slug}`,
      title: `${study.seoTitle} | h777 Work`,
      headline: study.title,
      description: study.description,
      type: study.type,
      audience: study.audience,
      image: heroImage?.src,
      imageAlt: heroImage?.alt,
      imageWidth: heroImage?.width,
      imageHeight: heroImage?.height,
      dateModified: study.dateModified,
      related: (study.relatedLinks ?? []).map((link) => link.href),
    };
  });
}

function buildRoutes(journalEntries, workStudies, spanishSiteCopy, spanishJournalEntries, labThreads, labProcessSteps) {
  return [
  {
    path: "/",
    title: "h777 | Remote Operations Software and Workflow Tools",
    headline: "Transforming messy operations into controlled, manageable routines.",
    description:
      "h777 is a public portfolio for remote operations software, workflow tools, field notes, and practical systems by Carlos Sanchez.",
    type: "website",
    section: "Home",
    paragraphs: [
      "Creating software and systems to support remote operations, service workflows, and high-risk handoffs.",
      "The journal contains the thoughts. The lab tests the experiment. Work holds the tools that have earned a clearer case study.",
    ],
    links: ["/journal", "/lab", "/work", "/contact"],
    alternates: {
      en: "/",
      esMx: "/es",
    },
  },
  {
    path: "/es",
    title: spanishSiteCopy.home.seoTitle,
    headline: spanishSiteCopy.home.headline,
    description: spanishSiteCopy.home.seoDescription,
    type: "website",
    section: "Español",
    locale: "es_MX",
    paragraphs: [spanishSiteCopy.home.intro, spanishSiteCopy.home.proof],
    links: ["/es/contacto", "/work"],
    alternates: {
      en: "/",
      esMx: "/es",
    },
    schema: [
      {
        "@type": "WebPage",
        name: spanishSiteCopy.home.seoTitle,
        description: spanishSiteCopy.home.seoDescription,
        url: `${siteUrl}/es`,
        inLanguage: "es-MX",
      },
    ],
  },
  {
    path: "/journal",
    title: "Journal | Remote Operations, Software Builds, and Field Notes",
    headline: "Build notes and field notes.",
    description:
      "Field notes from h777 on remote operations, workflow software, PropTech builds, handoffs, proof, and lessons from the messy middle.",
    type: "website",
    section: "Journal",
    paragraphs: [
      "Build notes trace changes to the software. Field notes examine patterns from operations. Essays connect lessons across work and engineering.",
    ],
    links: journalEntries.map((entry) => entry.path),
    schema: [
      {
        "@type": "Blog",
        name: "h777 Journal",
        description:
          "Field notes on remote operations, workflow software, PropTech builds, handoffs, proof, and lessons from the messy middle.",
        url: `${siteUrl}/journal`,
        author: personSchema,
        blogPost: journalEntries.map((entry) => ({
          "@type": "BlogPosting",
          headline: entry.headline,
          url: `${siteUrl}${entry.path}`,
          datePublished: entry.date,
          dateModified: entry.date,
          articleSection: entry.section,
          author: personSchema,
        })),
      },
    ],
  },
  ...journalEntries.map((entry) => ({
    ...entry,
    type: "article",
    paragraphs: [entry.description],
    links: entry.related,
    image: defaultImage,
    imageAlt: defaultImageAlt,
    publishedTime: entry.date,
    modifiedTime: entry.date,
    schema: [
      {
        "@type": "BlogPosting",
        headline: entry.headline,
        description: entry.description,
        url: `${siteUrl}${entry.path}`,
        datePublished: entry.date,
        dateModified: entry.date,
        articleSection: entry.section,
        author: personSchema,
        publisher: {
          "@type": "Organization",
          name: siteName,
          url: siteUrl,
        },
        isRelatedTo: entry.related.map((href) => ({
          "@type": "WebPage",
          url: `${siteUrl}${href}`,
        })),
      },
    ],
  })),
  {
    path: "/es/notas",
    title: "Notas | Operaciones inmobiliarias, PropTech y sistemas",
    headline: "Notas para ordenar el caos operativo.",
    description:
      "Notas en espanol sobre operaciones inmobiliarias, mantenimiento, postventa, software interno, PropTech y equipos remotos.",
    type: "website",
    section: "Notas",
    locale: "es_MX",
    paragraphs: [
      "Ideas sobre inmobiliarias, mantenimiento, postventa, sistemas internos y equipos remotos que ya no pueden depender de memoria, WhatsApp y suerte.",
    ],
    links: spanishJournalEntries.map((entry) => entry.path),
    alternates: {
      en: "/journal",
      esMx: "/es/notas",
    },
    schema: [
      {
        "@type": "Blog",
        name: "h777 Notas",
        description:
          "Notas en espanol sobre operaciones inmobiliarias, mantenimiento, postventa, software interno, PropTech y equipos remotos.",
        url: `${siteUrl}/es/notas`,
        inLanguage: "es-MX",
        author: personSchema,
        blogPost: spanishJournalEntries.map((entry) => ({
          "@type": "BlogPosting",
          headline: entry.headline,
          url: `${siteUrl}${entry.path}`,
          datePublished: entry.date,
          dateModified: entry.date,
          articleSection: entry.section,
          author: personSchema,
        })),
      },
    ],
  },
  ...spanishJournalEntries.map((entry) => ({
    ...entry,
    type: "article",
    paragraphs: [entry.description],
    links: entry.related,
    image: defaultImage,
    imageAlt: defaultImageAlt,
    publishedTime: entry.date,
    modifiedTime: entry.date,
    schema: [
      {
        "@type": "BlogPosting",
        headline: entry.headline,
        description: entry.description,
        url: `${siteUrl}${entry.path}`,
        datePublished: entry.date,
        dateModified: entry.date,
        articleSection: entry.section,
        inLanguage: "es-MX",
        author: personSchema,
        publisher: {
          "@type": "Organization",
          name: siteName,
          url: siteUrl,
        },
        isRelatedTo: entry.related.map((href) => ({
          "@type": "WebPage",
          url: `${siteUrl}${href}`,
        })),
      },
    ],
  })),
  {
    path: "/lab",
    title: "Systems Lab | h777 Algorithms and Build Thinking",
    headline: "How the idea becomes a system.",
    description:
      "The h777 Systems Lab explains how product ideas move from problem to algorithm, pseudocode, flowchart, code, and Work case study.",
    type: "website",
    section: "Systems Lab",
    paragraphs: [
      "Journal thoughts, remote operations patterns, product hunches, and half-built tools get stress-tested against reality here.",
      "Not everything here needs to ship. The point is to capture the experiment, test whether it still stands, and decide whether it belongs in Work later.",
    ],
    links: [
      ...labProcessSteps.map((step) => `/lab/process/${step.slug}`),
      ...labThreads.map((thread) => `/lab/${thread.slug}`),
      "/journal/the-silent-killer-of-property-management-operations",
      "/work/pm-ops-map",
      "/work",
    ],
    schema: [
      {
        "@type": "CollectionPage",
        name: "Systems Lab | h777 Algorithms and Build Thinking",
        description:
          "Remote operations experiments, early PropTech ideas, m3ldSync, VendorRadar, and tools being tested before case-study readiness.",
        url: `${siteUrl}/lab`,
      },
    ],
  },
  ...labProcessSteps.map((step, index) => ({
    path: `/lab/process/${step.slug}`,
    title: `${step.label} | h777 Systems Lab`,
    headline: step.label,
    description: step.intro,
    type: "website",
    section: "Systems Lab",
    paragraphs: [step.title, step.audiencePromise, ...step.examples.map((example) => example.takeaway)],
    links: [
      "/lab",
      ...labProcessSteps
        .filter((_, i) => Math.abs(i - index) === 1)
        .map((neighbor) => `/lab/process/${neighbor.slug}`),
    ],
    schema: [
      {
        "@type": "WebPage",
        name: step.label,
        description: step.intro,
        url: `${siteUrl}/lab/process/${step.slug}`,
      },
    ],
  })),
  ...labThreads.map((thread) => ({
    path: `/lab/${thread.slug}`,
    title: `${thread.title} | h777 Systems Lab`,
    headline: thread.title,
    description: thread.fit,
    type: "website",
    section: "Systems Lab",
    paragraphs: [thread.plainProblem, thread.outcome],
    links: thread.workHref ? ["/lab", thread.workHref] : ["/lab"],
    schema: [
      {
        "@type": "WebPage",
        name: thread.title,
        description: thread.fit,
        url: `${siteUrl}/lab/${thread.slug}`,
      },
    ],
  })),
  {
    path: "/work",
    title: "Work | PM Ops Map, TechSync Ops, and TurnFlow Home",
    headline: "Products that prove operations do not have to stay chaotic.",
    description:
      "Case studies for PM Ops Map, TechSync Ops, and TurnFlow Home: property management tools for maintenance proof, operations clarity, and better handoffs.",
    type: "website",
    section: "Work",
    paragraphs: [
      "Tools that have graduated from the lab into clearer case studies, stronger proof, or public-ready direction.",
    ],
    links: workStudies.map((study) => study.path),
    schema: [
      {
        "@type": "CollectionPage",
        name: "Work | PM Ops Map, TechSync Ops, and TurnFlow Home",
        description:
          "Case studies for property management tools focused on operations clarity, maintenance proof, and better handoffs.",
        url: `${siteUrl}/work`,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: workStudies.map((study, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: study.headline,
            url: `${siteUrl}${study.path}`,
          })),
        },
      },
    ],
  },
  ...workStudies.map((study) => ({
    ...study,
    type: "article",
    section: "Work case study",
    paragraphs: [study.description],
    links: study.related,
    modifiedTime: study.dateModified,
    imageType: "image/png",
    schema: [
      {
        "@type": "Article",
        headline: study.headline,
        description: study.description,
        url: `${siteUrl}${study.path}`,
        dateModified: study.dateModified,
        author: personSchema,
        publisher: {
          "@type": "Organization",
          name: siteName,
          url: siteUrl,
        },
        image: [`${siteUrl}${study.image}`],
        about: {
          "@type": "SoftwareApplication",
          name: study.headline.split(":")[0],
          applicationCategory: study.type,
          description: study.description,
          audience: {
            "@type": "Audience",
            audienceType: study.audience,
          },
        },
        isRelatedTo: study.related.map((href) => ({
          "@type": "WebPage",
          url: `${siteUrl}${href}`,
        })),
      },
    ],
  })),
  {
    path: "/about",
    title: "About | Carlos Sanchez and h777",
    headline: "An opinionated operator with a systems brain.",
    description:
      "About Carlos Sanchez, the operator and builder behind h777: remote operations, workflow software, service systems, and practical tools.",
    type: "profile",
    section: "About",
    paragraphs: [
      "Carlos Sanchez has worked remotely since 2013 across service, operations, leadership, systems, project coordination, and client-facing work.",
    ],
    links: ["/work", "/journal", "/contact"],
    schema: [
      {
        "@type": "ProfilePage",
        name: "About Carlos Sanchez and h777",
        description:
          "Remote operations experience, workflow software, service systems, consulting, and tool-building philosophy.",
        url: `${siteUrl}/about`,
        mainEntity: personSchema,
      },
    ],
  },
  {
    path: "/contact",
    title: "Contact | Remote Operations, Workflow Tools, and Software Scoping",
    headline: "Bring me the messy part.",
    description:
      "Contact Carlos Sanchez for remote operations cleanup, workflow design, software scoping, team systems, and practical tool-building.",
    type: "website",
    section: "Contact",
    paragraphs: [
      "Email Carlos Sanchez for help clarifying a messy operation, designing a workflow, scoping an internal tool, improving remote handoffs, or turning repeated operational pain into practical software.",
    ],
    links: ["/about", "/work", "/journal"],
    alternates: {
      en: "/contact",
      esMx: "/es/contacto",
    },
    schema: [
      {
        "@type": "ContactPage",
        name: "Contact Carlos Sanchez",
        description:
          "Contact page for remote operations cleanup, workflow design, software scoping, and practical tool-building.",
        url: `${siteUrl}/contact`,
        mainEntity: personSchema,
      },
    ],
  },
  {
    path: "/es/contacto",
    title: spanishSiteCopy.contact.seoTitle,
    headline: spanishSiteCopy.contact.headline,
    description: spanishSiteCopy.contact.seoDescription,
    type: "website",
    section: "Contacto",
    locale: "es_MX",
    paragraphs: [spanishSiteCopy.contact.intro, spanishSiteCopy.contact.context],
    links: ["/es", "/work"],
    alternates: {
      en: "/contact",
      esMx: "/es/contacto",
    },
    schema: [
      {
        "@type": "ContactPage",
        name: spanishSiteCopy.contact.seoTitle,
        description: spanishSiteCopy.contact.seoDescription,
        url: `${siteUrl}/es/contacto`,
        inLanguage: "es-MX",
        mainEntity: personSchema,
      },
    ],
  },
  ];
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function absoluteUrl(value) {
  return new URL(value, siteUrl).toString();
}

function buildBreadcrumbs(route) {
  if (route.path === "/") {
    return [];
  }

  if (route.path.startsWith("/journal/")) {
    return [
      { name: siteName, path: "/" },
      { name: "Journal", path: "/journal" },
      { name: route.headline, path: route.path },
    ];
  }

  if (route.path.startsWith("/es/notas/")) {
    return [
      { name: siteName, path: "/" },
      { name: "Notas", path: "/es/notas" },
      { name: route.headline, path: route.path },
    ];
  }

  if (route.path.startsWith("/lab/")) {
    return [
      { name: siteName, path: "/" },
      { name: "Systems Lab", path: "/lab" },
      { name: route.headline, path: route.path },
    ];
  }

  if (route.path.startsWith("/work/")) {
    return [
      { name: siteName, path: "/" },
      { name: "Work", path: "/work" },
      { name: route.headline.split(":")[0], path: route.path },
    ];
  }

  const sectionNames = {
    "/journal": "Journal",
    "/lab": "Systems Lab",
    "/work": "Work",
    "/about": "About",
    "/contact": "Contact",
    "/es": "Español",
    "/es/notas": "Notas",
    "/es/contacto": "Contacto",
  };

  return [
    { name: siteName, path: "/" },
    { name: sectionNames[route.path] ?? route.section ?? route.headline, path: route.path },
  ];
}

function breadcrumbSchemaForRoute(route) {
  const breadcrumbs = buildBreadcrumbs(route);

  if (breadcrumbs.length < 2) {
    return null;
  }

  return {
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((breadcrumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: breadcrumb.name,
      item: absoluteUrl(breadcrumb.path),
    })),
  };
}

function extractAssetHead(template) {
  const head = template.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? "";
  const assetTags = [
    ...head.matchAll(/<link[^>]+href="\/assets\/[^"]+"[^>]*>/g),
    ...head.matchAll(/<script[^>]+src="\/assets\/[^"]+"[^>]*><\/script>/g),
  ].map((match) => match[0]);

  return [...new Set(assetTags)].join("\n");
}

function routeToOutputFile(routePath) {
  if (routePath === "/") {
    return path.join(distDir, "index.html");
  }

  return path.join(distDir, routePath.replace(/^\//, ""), "index.html");
}

function renderHead(route, assetHead) {
  const url = absoluteUrl(route.path);
  const image = absoluteUrl(route.image ?? defaultImage);
  const imageAlt = route.imageAlt ?? defaultImageAlt;
  const imageWidth = route.imageWidth ?? (route.image ? undefined : 1200);
  const imageHeight = route.imageHeight ?? (route.image ? undefined : 630);
  const imageType = route.imageType ?? "image/png";
  const locale = route.locale ?? "en_US";
  const alternateTags = route.alternates
    ? `
    ${
      route.alternates.en
        ? `<link rel="alternate" href="${absoluteUrl(route.alternates.en)}" hreflang="en" />
    <link rel="alternate" href="${absoluteUrl(route.alternates.en)}" hreflang="x-default" />`
        : ""
    }
    ${
      route.alternates.esMx
        ? `<link rel="alternate" href="${absoluteUrl(route.alternates.esMx)}" hreflang="es-MX" />`
        : ""
    }`
    : "";
  const breadcrumbSchema = breadcrumbSchemaForRoute(route);
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      websiteSchema,
      personSchema,
      ...(route.schema ?? []),
      ...(breadcrumbSchema ? [breadcrumbSchema] : []),
    ],
  };

  const optionalImageDimensions =
    imageWidth && imageHeight
      ? `
    <meta property="og:image:width" content="${imageWidth}" />
    <meta property="og:image:height" content="${imageHeight}" />`
      : "";
  const optionalArticleMeta =
    route.type === "article"
      ? `
    ${
      route.publishedTime
        ? `<meta property="article:published_time" content="${route.publishedTime}" />`
        : ""
    }
    ${
      route.modifiedTime
        ? `<meta property="article:modified_time" content="${route.modifiedTime}" />`
        : ""
    }
    <meta property="article:section" content="${escapeHtml(route.section)}" />
    <meta property="article:author" content="Carlos Sanchez" />`
      : "";

  return `
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${escapeHtml(route.description)}" />
    <meta name="robots" content="index, follow" />
    <meta name="theme-color" content="#0f0f0f" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="icon" type="image/png" sizes="64x64" href="/favicon-v2-64.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-v2-32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-v2-16.png" />
    <link rel="shortcut icon" href="/favicon.ico?v=2" />
    <link rel="canonical" href="${url}" />${alternateTags}
    <meta property="og:type" content="${route.type ?? "website"}" />
    <meta property="og:title" content="${escapeHtml(route.title)}" />
    <meta property="og:description" content="${escapeHtml(route.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:secure_url" content="${image}" />
    <meta property="og:image:type" content="${imageType}" />${optionalImageDimensions}
    <meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />
    <meta property="og:site_name" content="${siteName}" />
    <meta property="og:locale" content="${locale}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(route.title)}" />
    <meta name="twitter:description" content="${escapeHtml(route.description)}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />${optionalArticleMeta}
    <script type="application/ld+json">${escapeJsonLd(graph)}</script>
    <style data-seo-fallback>
      .seo-fallback {
        max-width: 760px;
        margin: 0 auto;
        padding: 7rem 1.5rem;
        color: #f6f1ea;
        font-family: Georgia, "Times New Roman", serif;
        line-height: 1.7;
      }
      .seo-fallback__eyebrow {
        color: #ff2d2d;
        font-size: 0.8rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
      }
      .seo-fallback h1 {
        margin: 1rem 0;
        font-size: clamp(2.5rem, 8vw, 4.75rem);
        line-height: 1.05;
      }
      .seo-fallback p {
        color: rgba(246, 241, 234, 0.72);
        font-size: 1.125rem;
      }
      .seo-fallback nav {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        margin-top: 2rem;
      }
      .seo-fallback a {
        border: 1px solid rgba(255, 45, 45, 0.35);
        color: #ff4a4a;
        padding: 0.55rem 0.8rem;
        text-decoration: none;
      }
    </style>
    ${assetHead}
    <title>${escapeHtml(route.title)}</title>`;
}

function renderFallback(route) {
  const links = (route.links ?? []).map((href) => {
    const linkedRoute = routes.find((candidate) => candidate.path === href);
    const label = linkedRoute?.headline ?? linkedRoute?.title ?? href;

    return `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
  });

  return `<main class="seo-fallback" aria-label="${escapeHtml(route.headline)}">
    <p class="seo-fallback__eyebrow">${escapeHtml(route.section ?? siteName)}</p>
    <h1>${escapeHtml(route.headline)}</h1>
    ${(route.paragraphs ?? [])
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join("\n")}
    ${links.length ? `<nav aria-label="Related pages">${links.join("\n")}</nav>` : ""}
  </main>`;
}

function renderRouteHtml(template, route, assetHead) {
  const head = renderHead(route, assetHead);
  const fallback = renderFallback(route);

  return template
    .replace(
      /<html([^>]*)lang="[^"]*"/,
      `<html$1lang="${route.locale === "es_MX" ? "es-MX" : "en"}"`
    )
    .replace(/<head>[\s\S]*?<\/head>/, `<head>${head}\n  </head>`)
    .replace(/<div id="root"><\/div>/, `<div id="root">${fallback}</div>`);
}

async function main() {
  const { journalEntries, workCaseStudies, spanishSiteCopy, spanishJournalEntries, labThreads, labProcessSteps } =
    await loadAppData();
  routes = buildRoutes(
    buildJournalRoutes(journalEntries),
    buildWorkRoutes(workCaseStudies),
    spanishSiteCopy,
    buildSpanishJournalRoutes(spanishJournalEntries),
    labThreads,
    labProcessSteps
  );

  const templatePath = path.join(distDir, "index.html");
  const template = await readFile(templatePath, "utf8");
  const assetHead = extractAssetHead(template);

  await Promise.all(
    routes.map(async (route) => {
      const outputFile = routeToOutputFile(route.path);
      await mkdir(path.dirname(outputFile), { recursive: true });
      await writeFile(outputFile, renderRouteHtml(template, route, assetHead));
    })
  );

  console.log(`Prerendered ${routes.length} SEO route files.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
