import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Technology from '../components/Technology';
import Industry from '../components/Industry';
import Strategy from '../components/Strategy';
import Longevity from '../components/Longevity';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen antialiased bg-navy-900" style={{ backgroundColor: '#0a0f1e' }}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Technology />
        <Industry />
        <Strategy />
        <Longevity />
      </main>
      <Footer />
    </div>
  );
}
