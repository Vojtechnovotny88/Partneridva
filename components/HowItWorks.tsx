import React from 'react';
import { Eye, PhoneCall, Banknote, ArrowRight } from 'lucide-react';

const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">
                Jak to funguje?
            </h2>
            <p className="text-xl text-slate-600">
                Vydělávat s námi je snadné. Vy jen doporučíte, my pracujeme.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            {/* Step 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center text-center z-10 relative">
                <div className="w-16 h-16 bg-blue-50 text-brand-secondary rounded-full flex items-center justify-center mb-6">
                    <Eye size={32} />
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-3">1. Uvidíte příležitost</h3>
                <p className="text-slate-600 leading-relaxed">
                    Při své práci (např. oprava střechy, rozvody elektřiny) si všimnete, že by klientovi pomohlo zateplení. Zmíníte se o nás.
                </p>
            </div>

            {/* Connector Arrow Desktop */}
            <div className="hidden md:flex absolute top-1/2 left-[30%] -translate-y-1/2 z-0 text-slate-200">
                <ArrowRight size={48} />
            </div>

            {/* Step 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center text-center z-10 relative">
                <div className="w-16 h-16 bg-blue-50 text-brand-secondary rounded-full flex items-center justify-center mb-6">
                    <PhoneCall size={32} />
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-3">2. Zavoláte nám</h3>
                <p className="text-slate-600 leading-relaxed">
                    Pokud má klient zájem, vytočíte naši infolinku. To je vše. My připravíme smlouvu, vyřešíme zaměření i realizaci.
                </p>
            </div>

             {/* Connector Arrow Desktop */}
             <div className="hidden md:flex absolute top-1/2 right-[30%] -translate-y-1/2 z-0 text-slate-200">
                <ArrowRight size={48} />
            </div>

            {/* Step 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-brand-primary/20 flex flex-col items-center text-center z-10 relative">
                <div className="w-16 h-16 bg-amber-50 text-brand-primary rounded-full flex items-center justify-center mb-6">
                    <Banknote size={32} />
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-3">3. Inkasujete provizi</h3>
                <p className="text-slate-600 leading-relaxed">
                    Jakmile je hotovo a zaplaceno, posíláme vám <span className="font-bold text-brand-dark">10 % z ceny zakázky</span>. Žádné papírování navíc.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;