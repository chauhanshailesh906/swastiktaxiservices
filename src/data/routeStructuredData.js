export function createRouteStructuredData(page, siteUrl) {
  const businessId = `${siteUrl}/#business`;
  const pageUrl = `${siteUrl}${page.path}/`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TaxiService',
        '@id': businessId,
        name: 'Swastik Taxi Services',
        url: `${siteUrl}/`,
        image: `${siteUrl}/logo.webp`,
        telephone: '+91-94561-03026',
      },
      {
        '@type': 'Service',
        name: page.title,
        serviceType: 'Taxi service',
        description: page.description,
        url: pageUrl,
        provider: { '@id': businessId },
        areaServed: [page.pickup, ...(page.drop ? [page.drop] : [])],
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
            name: page.title,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}