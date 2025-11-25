import React from 'react';
import { Wallet, Handshake, TrendingUp, Zap, ChevronDown, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale" 
          alt="Construction background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-brand-dark"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20 flex flex-col items-center text-center max-w-5xl">
        
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
          Získejte další zdroj příjmů <br className="hidden md:block" />
          <span className="text-brand-primary">ke své současné práci</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed">
          Nepotřebujete měnit profesi ani hledat nové klienty. My zajistíme realizaci i papírování – 
          <span className="font-bold text-white"> vy získáte provizi 10 %.</span>
        </p>

        {/* Example Earning Box */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 md:p-8 mb-12 w-full max-w-3xl transform transition-all hover:scale-[1.01] shadow-2xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-left">
                    <div className="text-brand-primary font-bold uppercase text-sm tracking-wider mb-1 flex items-center gap-2">
                        <Zap size={16} /> Příklad z praxe
                    </div>
                    <div className="text-white text-lg">
                        Klient na zateplení <span className="text-slate-400">→</span> Zateplíme 100 m² půdy
                    </div>
                </div>
                <div className="bg-brand-primary text-slate-900 px-6 py-4 rounded-xl font-bold text-2xl md:text-3xl shadow-lg whitespace-nowrap">
                    Vaše provize: 7 000 Kč
                </div>
            </div>
        </div>

        {/* Benefits Icons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 text-white/90">
            <div className="flex flex-col items-center gap-2">
                <div className="bg-slate-800/50 p-3 rounded-full text-brand-primary">
                    <Wallet size={28} />
                </div>
                <span className="font-medium text-sm">Vedlejší příjem</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <div className="bg-slate-800/50 p-3 rounded-full text-brand-primary">
                    <Handshake size={28} />
                </div>
                <span className="font-medium text-sm">Férová spolupráce</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <div className="bg-slate-800/50 p-3 rounded-full text-brand-primary">
                    <TrendingUp size={28} />
                </div>
                <span className="font-medium text-sm">Žádaný produkt</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <div className="bg-slate-800/50 p-3 rounded-full text-brand-primary">
                    <CheckCircle2 size={28} />
                </div>
                <span className="font-medium text-sm">Stačí jen základ</span>
            </div>
        </div>

        {/* CTA Button */}
        <a 
          href="#contact-form" 
          className="group bg-brand-primary hover:bg-amber-400 text-slate-900 text-lg md:text-xl font-bold py-4 px-10 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:shadow-[0_0_30px_rgba(245,158,11,0.7)] transition-all duration-300 flex items-center gap-2"
        >
          Chci více informací a provizi
          <ChevronDown className="group-hover:translate-y-1 transition-transform" />
        </a>

      </div>
    </section>
  );
};

export default Hero;