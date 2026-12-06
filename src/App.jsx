import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Booking from './pages/Booking';
import RouteLanding from './pages/RouteLanding';
import TravelGuide from './pages/TravelGuide';
import TravelGuides from './pages/TravelGuides';
import NotFound from './pages/NotFound';
import { servicePages } from './data/servicePages.js';
import { travelGuides } from './data/travelGuides.js';
import './App.css';

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/travel-guides" element={<TravelGuides />} />
        {servicePages.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={<RouteLanding page={page} />}
          />
        ))}
        {travelGuides.map((guide) => (
          <Route
            key={guide.path}
            path={guide.path}
            element={<TravelGuide guide={guide} />}
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
