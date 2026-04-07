import './App.css';
import { useScrollAnimation } from './hooks/useAnimations';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import Counters from './components/Counters';
import Experiences from './components/Experiences';
import FeaturedTrip from './components/FeaturedTrip';
import Testimonials from './components/Testimonials';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

function App() {
  useScrollAnimation();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Destinations />
        <Counters />
        <Experiences />
        <FeaturedTrip />
        <Testimonials />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
