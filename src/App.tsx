import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { ScrollProgress } from './components/ui/scroll-progress';
import Hero from './sections/Hero';
import About from './sections/About';
import Events from './sections/Events';
import PastEvents from './sections/PastEvents';
import Sponsors from './sections/Sponsors';
import PastSpeakers from './sections/PastSpeakers';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import ESummitPage from './pages/ESummit';
import EgnitionPage from './pages/Egnition';
import LumoraPage from './pages/Lumora';

function App() {
  useEffect(() => {
    // Apply saved theme on load, defaulting to light
    const saved = localStorage.getItem('theme') ?? 'light';
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <main>
              <Hero />
              <About />
              <Events />
              <PastEvents />
              <Sponsors />
              <PastSpeakers />
              <Contact />
            </main>
          }
        />
        <Route path="/events/e-summit" element={<ESummitPage />} />
        <Route path="/events/egnition" element={<EgnitionPage />} />
        <Route path="/events/lumora" element={<LumoraPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
