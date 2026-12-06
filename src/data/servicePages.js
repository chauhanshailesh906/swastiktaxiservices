const commonBenefits = [
  {
    title: 'Choose your vehicle',
    text: 'Book a Dzire (4-seater) or Ertiga (6-seater), subject to availability.',
  },
  {
    title: 'One-way or round trip',
    text: 'Select the trip type that suits your journey in the booking form.',
  },
  {
    title: 'Confirm before travel',
    text: 'Check the estimated fare online, then call to confirm availability and the final fare.',
  },
];

const createRouteFaqs = (from, to) => [
  {
    question: `Can I book a one-way taxi from ${from} to ${to}?`,
    answer: `Yes. Select ${from} as pickup, ${to} as drop, and choose One Way in the booking form. Call us to confirm availability and the final fare.`,
  },
  {
    question: 'Can I book a round-trip taxi?',
    answer: 'Yes. Choose Round Trip in the booking form to see the configured fare estimate for your selected vehicle.',
  },
  {
    question: 'How do I confirm the fare and vehicle?',
    answer: 'Use the booking form to view the estimated fare, then call Swastik Taxi Services to confirm vehicle availability and the final fare before travel.',
  },
];

export const servicePages = [
  {
    path: '/joshimath-taxi-service',
    title: 'Joshimath Taxi Service',
    metaTitle: 'Joshimath Taxi Service | Swastik Taxi Services',
    description:
      'Book a taxi in Joshimath for local rides and trips to Auli, Badrinath, Govindghat and nearby destinations with Swastik Taxi Services.',
    pickup: 'Joshimath',
    drop: '',
    fromLabel: 'Joshimath',
    toLabel: 'Local trips',
    cardLabel: 'Local and outstation taxi',
    cardDescription: 'Book local rides and cabs from Joshimath to nearby destinations.',
    intro:
      'Need a taxi in Joshimath? Book local transfers or plan a trip to Auli, Badrinath, Govindghat and Rishikesh. Choose your vehicle and trip type, check the estimated fare, then call us to confirm availability and the final fare.',
    detailsHeading: 'Local and outstation taxi bookings from Joshimath',
    details:
      'Joshimath can be the starting point for local transfers and onward journeys to nearby destinations. When requesting a local ride, share the exact pickup landmark, destination and whether you need a return pickup or waiting time.',
    journeyPlanning: {
      title: 'Plan a local taxi ride from Joshimath',
      intro:
        'A clear pickup and return arrangement helps the driver plan your local trip and confirm availability.',
      points: [
        'Name the exact pickup point and destination, rather than only the town.',
        'Tell us if you need a one-way drop, a return ride or waiting time.',
        'For Auli or Badrinath travel, confirm current access and road information for your date.',
      ],
    },
    highlights: [
      'Local and outstation trips from Joshimath',
      'Dzire and Ertiga vehicle options',
      'One-way and round-trip bookings',
    ],
    benefits: commonBenefits,
    faqs: [
      {
        question: 'Can I book a taxi from Joshimath to Auli or Badrinath?',
        answer:
          'Yes. Choose Joshimath as your pickup and select Auli or Badrinath as your destination in the booking form.',
      },
      {
        question: 'Can I book a local taxi in Joshimath?',
        answer:
          'Yes. Contact Swastik Taxi Services to discuss local travel requirements, availability and the fare before your journey.',
      },
      {
        question: 'How can I check an estimated fare?',
        answer:
          'Select your pickup, destination, trip type and vehicle in the booking form to view the configured estimate. Call us to confirm the final fare.',
      },
    ],
  },
  {
    path: '/joshimath-to-badrinath-taxi',
    title: 'Joshimath to Badrinath Taxi',
    metaTitle: 'Joshimath to Badrinath Taxi | Swastik Taxi Services',
    description:
      'Book a one-way or round-trip taxi from Joshimath to Badrinath. Compare Dzire and Ertiga fare estimates with Swastik Taxi Services.',
    pickup: 'Joshimath',
    drop: 'Badrinath',
    fromLabel: 'Joshimath',
    toLabel: 'Badrinath',
    cardLabel: 'One-way and round trips',
    cardDescription: 'Plan a taxi trip between Joshimath and Badrinath.',
    intro:
      'Plan your journey from Joshimath to Badrinath with Swastik Taxi Services. Choose a one-way or round-trip booking and select a Dzire or Ertiga to see the configured fare estimate.',
    detailsHeading: 'Plan your Joshimath to Badrinath taxi trip',
    details:
      'Set your Joshimath pickup point and Badrinath drop-off before requesting a quote. If you plan to return the same day or need a later pickup, discuss the timing with the operator before confirming.',
    journeyPlanning: {
      title: 'Before travelling from Joshimath to Badrinath',
      intro:
        'Pilgrimage schedules and mountain-road conditions can change, so plan around current information for your travel date.',
      points: [
        'Check current temple schedules and official road or weather advisories.',
        'Confirm whether your booking is one-way, includes waiting or has a return pickup.',
        'Agree on the final fare and vehicle availability before departure.',
      ],
    },
    highlights: [
      'Pickup from Joshimath',
      'Dzire and Ertiga fare estimates',
      'One-way and round-trip options',
    ],
    benefits: commonBenefits,
    faqs: createRouteFaqs('Joshimath', 'Badrinath'),
  },
  {
    path: '/joshimath-to-auli-taxi',
    title: 'Joshimath to Auli Taxi',
    metaTitle: 'Joshimath to Auli Taxi | Swastik Taxi Services',
    description:
      'Book a taxi from Joshimath to Auli with one-way and round-trip options. Check Dzire and Ertiga estimates and confirm your ride.',
    pickup: 'Joshimath',
    drop: 'Auli',
    fromLabel: 'Joshimath',
    toLabel: 'Auli',
    cardLabel: 'One-way and round trips',
    cardDescription: 'Book a cab between Joshimath and Auli.',
    intro:
      'Looking for a taxi from Joshimath to Auli? Choose your trip type and vehicle in the Swastik Taxi Services booking form to view an estimated fare for your journey.',
    detailsHeading: 'Book your Joshimath to Auli cab',
    details:
      'Share the exact Joshimath pickup and intended Auli drop-off point. For a return ride, agree on a clear meeting point and pickup time before the driver leaves.',
    journeyPlanning: {
      title: 'Coordinate your Joshimath to Auli ride',
      intro:
        'Local access and weather may affect plans. Check current conditions and make the drop-off and return arrangements clear before you set out.',
      points: [
        'Confirm the Auli drop-off point and where you will meet for a return ride.',
        'Tell the operator whether the vehicle should wait or return later.',
        'Check any ropeway or activity schedule separately; tickets are not part of the taxi fare.',
      ],
    },
    highlights: [
      'Pickup from Joshimath',
      'Dzire and Ertiga fare estimates',
      'One-way and round-trip options',
    ],
    benefits: commonBenefits,
    faqs: createRouteFaqs('Joshimath', 'Auli'),
  },
  {
    path: '/haridwar-to-badrinath-taxi',
    title: 'Haridwar to Badrinath Taxi',
    metaTitle: 'Haridwar to Badrinath Taxi | Swastik Taxi Services',
    description:
      'Book a one-way or round-trip taxi from Haridwar to Badrinath. Compare Dzire and Ertiga fare estimates with Swastik Taxi Services.',
    pickup: 'Haridwar',
    drop: 'Badrinath',
    fromLabel: 'Haridwar',
    toLabel: 'Badrinath',
    cardLabel: 'One-way and round trips',
    cardDescription: 'Book a taxi from Haridwar to Badrinath.',
    intro:
      'Plan your journey from Haridwar to Badrinath with Swastik Taxi Services. Choose a one-way or round-trip booking and select a Dzire or Ertiga to see the configured fare estimate.',
    detailsHeading: 'Plan your Haridwar to Badrinath taxi trip',
    details:
      'Haridwar pickups can be arranged from an agreed location such as a hotel or station. Share the precise meeting point, travel date and passenger details, then discuss planned breaks and any overnight or return arrangements.',
    journeyPlanning: {
      title: 'Prepare for a Haridwar to Badrinath journey',
      intro:
        'Confirm the full itinerary with the operator instead of relying on an assumed arrival time or an old road update.',
      points: [
        'Provide the exact Haridwar pickup point and a working contact number.',
        'Discuss breaks, return dates and any overnight plan before booking.',
        'Check current pilgrimage and road information from official sources.',
      ],
    },
    highlights: [
      'Pickup from Haridwar',
      'Dzire and Ertiga fare estimates',
      'One-way and round-trip options',
    ],
    benefits: commonBenefits,
    faqs: createRouteFaqs('Haridwar', 'Badrinath'),
  },
  {
    path: '/haridwar-to-joshimath-taxi',
    title: 'Haridwar to Joshimath Taxi',
    metaTitle: 'Haridwar to Joshimath Taxi | Swastik Taxi Services',
    description:
      'Book a one-way or round-trip taxi from Haridwar to Joshimath. Check vehicle fare estimates and confirm your trip with Swastik Taxi Services.',
    pickup: 'Haridwar',
    drop: 'Joshimath',
    fromLabel: 'Haridwar',
    toLabel: 'Joshimath',
    cardLabel: 'One-way and round trips',
    cardDescription: 'Book a taxi from Haridwar to Joshimath.',
    intro:
      'Book a taxi from Haridwar to Joshimath with Swastik Taxi Services. Choose a one-way or round-trip journey, compare the configured fare estimates for Dzire and Ertiga, and contact us to confirm your ride.',
    detailsHeading: 'Plan your Haridwar to Joshimath journey',
    details:
      'Provide the exact Haridwar pickup and Joshimath drop-off details. If your schedule includes a return on another day, share that date as well so the operator can confirm the trip arrangement.',
    journeyPlanning: {
      title: 'Arrange your Haridwar to Joshimath taxi',
      intro:
        'Clear pickup, break and return details help set practical expectations for this hill journey.',
      points: [
        'Share your hotel, station or other agreed pickup location in Haridwar.',
        'Discuss preferred breaks and keep your arrival plans flexible.',
        'Check current weather and road advisories before departure.',
      ],
    },
    highlights: [
      'Pickup from Haridwar',
      'Dzire and Ertiga fare estimates',
      'One-way and round-trip options',
    ],
    benefits: commonBenefits,
    faqs: createRouteFaqs('Haridwar', 'Joshimath'),
  },
  {
    path: '/dehradun-to-joshimath-taxi',
    title: 'Dehradun to Joshimath Taxi',
    metaTitle: 'Dehradun to Joshimath Taxi | Swastik Taxi Services',
    description:
      'Book a one-way or round-trip taxi from Dehradun to Joshimath. Check vehicle fare estimates and confirm your trip with Swastik Taxi Services.',
    pickup: 'Dehradun',
    drop: 'Joshimath',
    fromLabel: 'Dehradun',
    toLabel: 'Joshimath',
    cardLabel: 'One-way and round trips',
    cardDescription: 'Arrange a taxi from Dehradun to Joshimath.',
    intro:
      'Arrange a taxi from Dehradun to Joshimath with Swastik Taxi Services. Select one-way or round-trip travel and your preferred vehicle to see the configured fare estimate.',
    detailsHeading: 'Book a Dehradun to Joshimath cab',
    details:
      'If your Dehradun pickup is at an airport, station or hotel, provide the exact meeting point and expected arrival time. Discuss the preferred breaks and your return date, if applicable, before confirming the booking.',
    journeyPlanning: {
      title: 'Coordinate your Dehradun to Joshimath booking',
      intro:
        'A precise pickup plan and flexible travel schedule make it easier to coordinate a longer hill-route booking.',
      points: [
        'Send the exact Dehradun pickup point and a reachable phone number.',
        'Tell the operator your passenger and luggage count and discuss planned breaks.',
        'Reconfirm the final fare, vehicle and current road information for your date.',
      ],
    },
    highlights: [
      'Pickup from Dehradun',
      'Dzire and Ertiga fare estimates',
      'One-way and round-trip options',
    ],
    benefits: commonBenefits,
    faqs: createRouteFaqs('Dehradun', 'Joshimath'),
  },
];
