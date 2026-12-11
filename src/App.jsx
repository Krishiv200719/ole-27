import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Theme from './components/Theme.jsx';
import Editions from './components/Editions.jsx';
import Gallery from './components/Gallery.jsx';
import EventInfo from './components/EventInfo.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import useReveal from './hooks/useReveal.js';

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip-link" href="#about">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Theme />
        <Editions />
        <Gallery />
        <EventInfo />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
