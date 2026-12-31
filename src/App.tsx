import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import PointerSpotlight from '@/components/PointerSpotlight';
import ScrollToTop from '@/components/ScrollToTop';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Doctor from '@/pages/Doctor';
import Gallery from '@/pages/Gallery';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import Treatments from '@/pages/Treatments';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <a className="fixed -top-[100px] left-4 z-[200] rounded-[var(--radius-sm)] bg-primary px-5 py-3 text-white focus:top-4" href="#main-content">
        Skip to main content
      </a>
      <Navbar />
      <PointerSpotlight />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/doctor" element={<Doctor />} />
        <Route path="/treatments" element={<Treatments />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
