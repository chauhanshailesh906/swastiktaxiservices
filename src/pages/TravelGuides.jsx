import { Link } from 'react-router-dom';
import SEO from '../SEO';
import { travelGuides, travelGuidesIndex } from '../data/travelGuides.js';
import { createTravelGuidesIndexStructuredData } from '../data/travelGuideStructuredData.js';

const SITE_URL = `https://chauhanshailesh906.github.io${import.meta.env.BASE_URL.replace(/\/$/, '')}`;
const publicAsset = (filename) => `${import.meta.env.BASE_URL}${filename}`;

function TravelGuides() {
  const structuredData = createTravelGuidesIndexStructuredData(SITE_URL, travelGuides);

  return (
    <div className="home-page guide-index-page">
      <SEO
        title={travelGuidesIndex.metaTitle}
        description={travelGuidesIndex.description}
        canonicalPath="/travel-guides/"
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
        </nav>
      </header>

      <nav className="service-breadcrumb container" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span>Travel Guides</span>
      </nav>

      <main>
        <section className="hero container guide-hero">
          <div className="hero-copy">
            <span className="eyebrow">Plan your Uttarakhand journey</span>
            <h1>{travelGuidesIndex.title}</h1>
            <p>{travelGuidesIndex.description}</p>
          </div>
        </section>

        <section className="popular container guide-index">
          <div className="section-heading">
            <span>Travel planning</span>
            <h2>Guides for popular taxi journeys</h2>
          </div>
          <div className="route-grid">
            {travelGuides.map((guide) => (
              <Link
                className="route-card route-card-link"
                key={guide.path}
                to={`${guide.path}/`}
              >
                <strong>{guide.title}</strong>
                <p>{guide.description}</p>
              </Link>
            ))}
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
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+919456103026">+91 94561 03026</a></li>
              <li><a href="mailto:chauhanshailesh906@gmail.com">chauhanshailesh906@gmail.com</a></li>
              <li><Link to="/#routes">Taxi routes</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default TravelGuides;
