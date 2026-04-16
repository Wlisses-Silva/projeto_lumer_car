import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import MobileNav from '../components/MobileNav';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

export default function Landing() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="min-h-screen bg-background text-gray-100 font-sans selection:bg-primary/30 selection:text-white"
    >
      <Navbar />

      <Hero />

      {/* Divisor Hero → Services */}
      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-1 bg-primary blur-md animate-pulse" />
      </div>

      <Services />

      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <Pricing />

      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <Testimonials />

      <Footer />
      <MobileNav />
    </motion.main>
  );
}
