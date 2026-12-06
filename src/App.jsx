import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Booking from './pages/Booking';
import RouteLanding from './pages/RouteLanding';
import NotFound from './pages/NotFound';
import { servicePages } from './data/servicePages.js';
import './App.css';

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        {servicePages.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={<RouteLanding page={page} />}
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
