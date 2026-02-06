import Header from './sections/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import WhyUs from './sections/WhyUs';
import Partners from './sections/Partners';
import CTA from './sections/CTA';
import Testimonials from './sections/Testimonials';
import Blog from './sections/Blog';
import FAQ from './sections/FAQ';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Partners />
        <CTA />
        <Testimonials />
        <Blog />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
