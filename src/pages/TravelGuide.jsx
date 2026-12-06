import { Link } from 'react-router-dom';
import SEO from '../SEO';
import { servicePages } from '../data/servicePages.js';
import { createTravelGuideStructuredData } from '../data/travelGuideStructuredData.js';

const SITE_URL = `https://chauhanshailesh906.github.io${import.meta.env.BASE_URL.replace(/\/$/, '')}`;
const publicAsset = (filename) => `${import.meta.env.BASE_URL}${filename}`;

function TravelGuide({ guide }) {
  const structuredData = createTravelGuideStructuredData(guide, SITE_URL);
  const relatedRoutes = guide.relatedRoutes
    .map((path) => servicePages.find((page) => page.path === path))
    .filter(Boolean);

  return (
    <div className="home-page guide-page">
      <SEO
        title={guide.metaTitle}
        description={guide.description}
        canonicalPath={`${guide.path}/`}
        structuredData={structuredData}
      />

      <header className="topbar container service-topbar">
        <Link to="/" className="brand-header" aria-label="Swastik Taxi Services home">
          <img src={publicAsset('logo.webp')} alt="Swastik Taxi Services" className="brand-logo" />
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/#routes">Taxi Routes</Link>
          <Link to="/travel-guides/">Travel Guides</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
      </header>

      <nav className="service-breadcrumb container" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/travel-guides/">Travel Guides</Link>
        <span aria-hidden="true">/</span>
        <span>{guide.title}</span>
      </nav>

      <main>
        <section className="hero container guide-hero">
          <div className="hero-copy">
            <span className="eyebrow">Swastik Taxi Services · Travel guide</span>
            <h1>{guide.title}</h1>
            <p>{guide.intro}</p>
          </div>
        </section>

        <article className="container guide-article">
          {guide.sections.map((section) => (
            <section className="guide-section" key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.points.length > 0 && (
                <ul>
                  {section.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              )}
            </section>
          ))}
        </article>

        <section className="popular container guide-related">
          <div className="section-heading">
            <span>Book a taxi</span>
            <h2>Explore the related routes</h2>
          </div>
          <div className="related-route-grid">
            {relatedRoutes.map((route) => (
              <Link
                className="route-card route-card-link"
                key={route.path}
                to={`${route.path}/`}
              >
                <strong>{route.title}</strong>
                <p>{route.cardDescription}</p>
              </Link>
            ))}
          </div>
          <div className="hero-actions">
            <Link to="/travel-guides/" className="cta-btn secondary">All travel guides</Link>
            <Link to="/booking" className="cta-btn primary">Check fare &amp; book</Link>
            <a className="cta-btn call-now" href="tel:+919456103026">Call to confirm</a>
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
            <h3>Contact</h3>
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

export default TravelGuide;
