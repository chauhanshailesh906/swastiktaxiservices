import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { createServer } from 'vite';

const distDirectory = resolve('dist');
const siteUrl = 'https://chauhanshailesh906.github.io/swastiktaxiservices';
const basename =
  process.env.GITHUB_ACTIONS === 'true' ? '/swastiktaxiservices' : '/';

function replaceRequired(html, pattern, replacement, description) {
  const found =
    typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html);
  if (!found) {
    throw new Error(`Could not update ${description} in generated HTML.`);
  }
  return html.replace(pattern, replacement);
}

function escapeAttribute(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function setMetadata(html, { title, description, canonicalUrl, noindex = false }) {
  const escapedTitle = escapeAttribute(title);
  const escapedDescription = escapeAttribute(description);
  const metadataTags = [
    [
      /<meta\s+property="og:title"[^>]*\/>/,
      canonicalUrl === null
        ? ''
        : `<meta property="og:title" content="${escapedTitle}" />`,
      'Open Graph title',
    ],
    [
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      canonicalUrl === null
        ? ''
        : `<meta property="og:description" content="${escapedDescription}" />`,
      'Open Graph description',
    ],
    [
      /<meta\s+property="og:url"[^>]*\/>/,
      canonicalUrl === null
        ? ''
        : `<meta property="og:url" content="${escapeAttribute(canonicalUrl)}" />`,
      'Open Graph URL',
    ],
    [
      /<meta\s+name="twitter:title"[^>]*\/>/,
      canonicalUrl === null
        ? ''
        : `<meta name="twitter:title" content="${escapedTitle}" />`,
      'Twitter title',
    ],
    [
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      canonicalUrl === null
        ? ''
        : `<meta name="twitter:description" content="${escapedDescription}" />`,
      'Twitter description',
    ],
  ];

  html = replaceRequired(
    html,
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapedTitle}</title>`,
    'title',
  );
  html = replaceRequired(
    html,
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapedDescription}" />`,
    'description',
  );
  html = replaceRequired(
    html,
    /<meta\s+name="robots"[^>]*\/>/,
    `<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}" />`,
    'robots directive',
  );

  for (const [pattern, replacement, name] of metadataTags) {
    html = replaceRequired(html, pattern, replacement, name);
  }

  if (canonicalUrl === null) {
    html = html.replace(/<link\s+rel="canonical"[^>]*\/>/, '');
    html = html.replace(
      /<script id="business-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/,
      '',
    );
    return html;
  }

  return replaceRequired(
    html,
    /<link\s+rel="canonical"[^>]*\/>/,
    `<link rel="canonical" href="${escapeAttribute(canonicalUrl)}" />`,
    'canonical URL',
  );
}

function replaceStructuredData(html, structuredData) {
  const serialized = JSON.stringify(structuredData).replace(/</g, '\\u003c');
  return replaceRequired(
    html,
    /<script id="business-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="business-structured-data" type="application/ld+json">${serialized}</script>`,
    'structured data',
  );
}

function render(Component, props = {}) {
  return renderToString(
    React.createElement(
      StaticRouter,
      { basename, location: basename === '/' ? '/' : `${basename}/` },
      React.createElement(Component, props),
    ),
  );
}

function addRenderedRoot(html, renderedMarkup) {
  return replaceRequired(
    html,
    '<div id="root"></div>',
    `<div id="root" data-prerendered="true">${renderedMarkup}</div>`,
    'root application markup',
  );
}

const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  ssr: { resolve: { externalConditions: ['node', 'module-sync'] } },
  server: { middlewareMode: true },
});

try {
  const [
    { default: Home },
    { default: RouteLanding },
    { default: TravelGuides },
    { default: TravelGuide },
    { servicePages },
    { travelGuides, travelGuidesIndex },
    { createRouteStructuredData },
    { createTravelGuideStructuredData, createTravelGuidesIndexStructuredData },
  ] = await Promise.all([
    vite.ssrLoadModule('/src/pages/Home.jsx'),
    vite.ssrLoadModule('/src/pages/RouteLanding.jsx'),
    vite.ssrLoadModule('/src/pages/TravelGuides.jsx'),
    vite.ssrLoadModule('/src/pages/TravelGuide.jsx'),
    vite.ssrLoadModule('/src/data/servicePages.js'),
    vite.ssrLoadModule('/src/data/travelGuides.js'),
    vite.ssrLoadModule('/src/data/routeStructuredData.js'),
    vite.ssrLoadModule('/src/data/travelGuideStructuredData.js'),
  ]);
  const template = await readFile(resolve(distDirectory, 'index.html'), 'utf8');

  const notFoundHtml = setMetadata(template, {
    title: 'Page not found | Swastik Taxi Services',
    description: 'This Swastik Taxi Services page could not be found.',
    canonicalUrl: null,
    noindex: true,
  });
  await writeFile(resolve(distDirectory, '404.html'), notFoundHtml, 'utf8');

  await writeFile(
    resolve(distDirectory, 'index.html'),
    addRenderedRoot(template, render(Home)),
    'utf8',
  );

  const guidesIndexPath = '/travel-guides';
  const guidesIndexCanonical = `${siteUrl}${guidesIndexPath}/`;
  let guidesIndexHtml = setMetadata(template, {
    title: travelGuidesIndex.metaTitle,
    description: travelGuidesIndex.description,
    canonicalUrl: guidesIndexCanonical,
  });
  guidesIndexHtml = replaceStructuredData(
    guidesIndexHtml,
    createTravelGuidesIndexStructuredData(siteUrl, travelGuides),
  );
  guidesIndexHtml = addRenderedRoot(guidesIndexHtml, render(TravelGuides));
  const guidesIndexDirectory = resolve(distDirectory, guidesIndexPath.slice(1));
  await mkdir(guidesIndexDirectory, { recursive: true });
  await writeFile(resolve(guidesIndexDirectory, 'index.html'), guidesIndexHtml, 'utf8');

  for (const page of servicePages) {
    if (!/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(page.path)) {
      throw new Error(`Invalid static route path: ${page.path}`);
    }

    const canonicalUrl = `${siteUrl}${page.path}/`;
    const structuredData = createRouteStructuredData(page, siteUrl);
    let routeHtml = setMetadata(template, {
      title: page.metaTitle,
      description: page.description,
      canonicalUrl,
    });
    routeHtml = replaceStructuredData(routeHtml, structuredData);
    routeHtml = addRenderedRoot(routeHtml, render(RouteLanding, { page }));

    const routeDirectory = resolve(distDirectory, page.path.slice(1));
    await mkdir(routeDirectory, { recursive: true });
    await writeFile(resolve(routeDirectory, 'index.html'), routeHtml, 'utf8');
  }

  for (const guide of travelGuides) {
    if (!/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(guide.path)) {
      throw new Error(`Invalid static route path: ${guide.path}`);
    }

    const canonicalUrl = `${siteUrl}${guide.path}/`;
    let guideHtml = setMetadata(template, {
      title: guide.metaTitle,
      description: guide.description,
      canonicalUrl,
    });
    guideHtml = replaceStructuredData(
      guideHtml,
      createTravelGuideStructuredData(guide, siteUrl),
    );
    guideHtml = addRenderedRoot(guideHtml, render(TravelGuide, { guide }));

    const guideDirectory = resolve(distDirectory, guide.path.slice(1));
    await mkdir(guideDirectory, { recursive: true });
    await writeFile(resolve(guideDirectory, 'index.html'), guideHtml, 'utf8');
  }

  console.log(
    `Pre-rendered homepage, ${servicePages.length} taxi service pages and ${travelGuides.length + 1} travel guide pages.`,
  );
} finally {
  await vite.close();
}