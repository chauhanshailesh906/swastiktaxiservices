export function createTravelGuidesIndexStructuredData(siteUrl, guides) {
  const pageUrl = `${siteUrl}/travel-guides/`;

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Uttarakhand Taxi Travel Guides',
    url: pageUrl,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: guides.map((guide, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: guide.title,
        url: `${siteUrl}${guide.path}/`,
      })),
    },
  };
}

export function createTravelGuideStructuredData(guide, siteUrl) {
  const pageUrl = `${siteUrl}${guide.path}/`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: guide.title,
        description: guide.description,
        mainEntityOfPage: pageUrl,
        author: {
          '@type': 'Organization',
          name: 'Swastik Taxi Services',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Swastik Taxi Services',
          url: `${siteUrl}/`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${siteUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Travel Guides',
            item: `${siteUrl}/travel-guides/`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: guide.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
