import React from 'react';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import WhyUs from './components/WhyUs';
import TargetAudience from './components/TargetAudience';
import Benefits from './components/Benefits';
import FAQ from './components/FAQ';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-brand-primary selection:text-white">
      <main>
        <Hero />
        <HowItWorks />
        <WhyUs />
        <TargetAudience />
        <Benefits />
        <FAQ />
        <Contact />
      </main>
      
      {/* Simple Copyright Footer (No links requested) */}
      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Foukaná Izolace. Všechna práva vyhrazena.</p>
      </footer>
    </div>
  );
};

export default App;