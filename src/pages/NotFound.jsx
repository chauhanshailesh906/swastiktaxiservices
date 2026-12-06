import { Link } from 'react-router-dom';
import SEO from '../SEO';

function NotFound() {
  return (
    <div className="home-page">
      <SEO
        title="Page not found | Swastik Taxi Services"
        description="This Swastik Taxi Services page could not be found."
        noindex
      />
      <main className="not-found container">
        <h1>Page not found</h1>
        <p>The page may have moved. Return home to find a taxi service or route.</p>
        <Link className="cta-btn primary" to="/">Go to homepage</Link>
      </main>
    </div>
  );
}

export default NotFound;
