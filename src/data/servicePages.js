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
      'Swastik Taxi Services arranges taxi bookings from Joshimath for local travel and journeys across Uttarakhand. Select your destination and preferred vehicle in the booking form to view an estimate.',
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
      'The booking form shows current configured estimates for both vehicle options and trip types. Please call before travel to confirm the final fare and vehicle availability.',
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
      'Select a Dzire or Ertiga and choose one-way or round-trip travel to view the configured estimate. Call us to confirm availability and the final fare before setting out.',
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
      'The booking form shows current configured estimates for both vehicle options and trip types. Please call before travel to confirm the final fare and vehicle availability.',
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
      'The booking form lets you select Haridwar pickup and Joshimath drop, choose a vehicle, and view an estimated fare. Call us before travel to confirm availability and the final fare.',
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
      'Enter Dehradun as pickup and Joshimath as drop in the booking form to view the current estimate for Dzire and Ertiga. Call us to confirm the final fare and vehicle availability.',
    highlights: [
      'Pickup from Dehradun',
      'Dzire and Ertiga fare estimates',
      'One-way and round-trip options',
    ],
    benefits: commonBenefits,
    faqs: createRouteFaqs('Dehradun', 'Joshimath'),
  },
];
