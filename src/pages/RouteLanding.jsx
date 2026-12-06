import { Link } from 'react-router-dom';
import SEO from '../SEO';
import { getBookingFare, vehicles } from '../data/bookingPricing.js';
import { createRouteStructuredData } from '../data/routeStructuredData.js';
import { servicePages } from '../data/servicePages.js';
import { travelGuides } from '../data/travelGuides.js';

const SITE_URL = `https://chauhanshailesh906.github.io${import.meta.env.BASE_URL.replace(/\/$/, '')}`;
const publicAsset = (filename) => `${import.meta.env.BASE_URL}${filename}`;
const canonicalPath = (path) => `${path.replace(/\/$/, '')}/`;
const formatFare = (fare) =>
  fare === null ? 'Call to confirm' : `₹${fare.toLocaleString('en-IN')}`;

function RouteLanding({ page }) {
  const bookingParams = new URLSearchParams({ pickup: page.pickup });
  if (page.drop) bookingParams.set('drop', page.drop);
  const bookingUrl = `/booking?${bookingParams.toString()}`;
  const routeFares = page.drop
    ? vehicles.map((vehicle) => ({
        ...vehicle,
        oneWay: getBookingFare({
          pickupLocation: page.pickup,
          dropLocation: page.drop,
          tripType: 'One Way',
          vehicle: vehicle.id,
        }),
        roundTrip: getBookingFare({
          pickupLocation: page.pickup,
          dropLocation: page.drop,
          tripType: 'Round Trip',
          vehicle: vehicle.id,
        }),
      }))
    : [];
  const structuredData = createRouteStructuredData(page, SITE_URL);

  return (
    <div className="home-page service-page">
      <SEO
        title={page.metaTitle}
        description={page.description}
        canonicalPath={canonicalPath(page.path)}
        structuredData={structuredData}
      />

      <header className="topbar container service-topbar">
        <Link to="/" className="brand-header" aria-label="Swastik Taxi Services home">
          <img src={publicAsset('logo.webp')} alt="Swastik Taxi Services" className="brand-logo" />
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/#routes">Taxi Routes</Link>
          <Link to="/#contact">Contact</Link>
          <Link to={bookingUrl} className="cta-btn primary">Book Now</Link>
        </nav>
      </header>

      <nav className="service-breadcrumb container" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span>{page.title}</span>
      </nav>

      <main>
        <section className="hero container service-hero">
          <div className="hero-copy">
            <span className="eyebrow">Swastik Taxi Services</span>
            <h1><span>{page.title}</span></h1>
            <p>{page.intro}</p>
            <div className="hero-actions">
              <Link to={bookingUrl} className="cta-btn primary">Book This {page.drop ? 'Route' : 'Service'}</Link>
              <a className="cta-btn call-now" href="tel:+919456103026">Call to Confirm</a>
              <a className="cta-btn whatsapp" href="https://wa.me/919456103026" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
          </div>

          <div className="hero-panel">
            <div className="trip-badge">{page.drop ? 'Taxi route' : 'Local taxi service'}</div>
            <h3>{page.drop ? `${page.fromLabel} → ${page.toLabel}` : page.title}</h3>
            <div className="route-box">
              <div>
                <span>Pickup</span>
                <strong>{page.fromLabel}</strong>
              </div>
              <div className="arrow" aria-hidden="true">→</div>
              <div>
                <span>{page.drop ? 'Drop' : 'Service area'}</span>
                <strong>{page.toLabel}</strong>
              </div>
            </div>
            <ul>
              {page.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </div>
        </section>

        <section className="destination-section container service-copy">
          <div className="section-heading">
            <span>Plan your journey</span>
            <h2>{page.detailsHeading}</h2>
          </div>
          <p className="service-description">{page.details}</p>
          <div className="hero-actions">
            <Link to={bookingUrl} className="cta-btn primary">Check Fare &amp; Book</Link>
            <a className="cta-btn secondary" href="tel:+919456103026">Call +91 94561 03026</a>
          </div>
        </section>

        <section className="destination-section container service-copy route-planning">
          <div className="section-heading">
            <span>Journey planning</span>
            <h2>{page.journeyPlanning.title}</h2>
          </div>
          <p className="service-description">{page.journeyPlanning.intro}</p>
          <ul className="planning-checklist">
            {page.journeyPlanning.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </section>

        {routeFares.length > 0 && (
          <section className="destination-section container service-pricing">
            <div className="section-heading">
              <span>Fare estimates</span>
              <h2>{page.fromLabel} to {page.toLabel} taxi fare</h2>
              <p>Configured estimates by vehicle and trip type. Call to confirm availability and the final fare.</p>
            </div>
            <div className="service-fare-grid">
              {routeFares.map((vehicle) => (
                <article className="service-fare-card" key={vehicle.id}>
                  <h3>{vehicle.name}</h3>
                  <div className="service-fare-row">
                    <span>One way</span>
                    <strong>{formatFare(vehicle.oneWay)}</strong>
                  </div>
                  <div className="service-fare-row">
                    <span>Round trip</span>
                    <strong>{formatFare(vehicle.roundTrip)}</strong>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="why-us container service-benefits">
          <div className="section-heading">
            <span>Why choose us</span>
            <h2>Make your taxi booking straightforward</h2>
          </div>
          <div className="feature-grid">
            {page.benefits.map((benefit) => (
              <article className="feature-card" key={benefit.title}>
                <div className="feature-icon" aria-hidden="true">✓</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="faq container service-faq">
          <div className="section-heading">
            <span>FAQs</span>
            <h2>Questions about {page.drop ? 'this route' : 'Joshimath taxi service'}</h2>
          </div>
          <div className="faq-list">
            {page.faqs.map((faq) => (
              <article className="faq-item" key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="popular container service-related">
          <div className="section-heading">
            <span>More taxi pages</span>
            <h2>Explore other Swastik routes</h2>
          </div>
          <div className="related-route-grid">
            {servicePages.filter((route) => route.path !== page.path).map((route) => (
              <Link className="route-card route-card-link" key={route.path} to={canonicalPath(route.path)}>
                <strong>{route.title}</strong>
                <p>{route.cardDescription}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="popular container service-related">
          <div className="section-heading">
            <span>Helpful travel guides</span>
            <h2>Read before you travel</h2>
          </div>
          <div className="related-route-grid">
            {travelGuides.map((guide) => (
              <Link className="route-card route-card-link" key={guide.path} to={`${guide.path}/`}>
                <strong>{guide.title}</strong>
                <p>{guide.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="contact container service-contact">
          <div className="contact-box">
            <div>
              <span>Ready to travel?</span>
              <h2>Book with Swastik Taxi Services</h2>
            </div>
            <div className="contact-actions">
              <Link to={bookingUrl} className="cta-btn secondary">Book Now</Link>
              <a className="cta-btn call-now" href="tel:+919456103026">Call Now</a>
              <a className="cta-btn whatsapp" href="https://wa.me/919456103026" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <div className="footer-inner">
          <div>
            <div className="logo-title footer-brand">SWASTIK</div>
            <p>Safe and comfortable taxi journeys across Uttarakhand.</p>
          </div>
          <div>
            <h4>Taxi pages</h4>
            <ul>
              {servicePages.map((route) => (
                <li key={route.path}><Link to={canonicalPath(route.path)}>{route.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+919456103026">+91 94561 03026</a></li>
              <li><a href="mailto:chauhanshailesh906@gmail.com">chauhanshailesh906@gmail.com</a></li>
              <li><Link to="/">Home</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default RouteLanding;
