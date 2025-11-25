import React from 'react';
import { Phone } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact-form" className="py-24 bg-brand-primary">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        
        <h2 className="text-3xl md:text-5xl font-extrabold text-brand-dark mb-6">
            Získejte nový zdroj příjmu – bez starostí.
        </h2>
        
        <p className="text-lg md:text-xl text-brand-dark/80 mb-12 max-w-2xl mx-auto">
            Nechte nám na sebe kontakt. Zavoláme vám, probereme detaily spolupráce a domluvíme termín krátkého zaškolení.
        </p>

        {/* JotForm Placeholder */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 mb-12 mx-auto max-w-2xl min-h-[400px] flex items-center justify-center border-4 border-white/20">
             {/* 
                INSTRUCTIONS FOR USER:
                Replace the div below with your actual JotForm Embed Code (IFrame).
                Example: <iframe id="JotFormIFrame-..." ... ></iframe>
             */}
             <div className="text-center space-y-4 w-full">
                <p className="text-slate-400 font-medium">Zde bude formulář JotForm</p>
                <div className="h-64 bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center">
                    <span className="text-slate-400 text-sm">Formulář se načte zde...</span>
                </div>
                {/* 
                   Simulating a submit button for visual completeness since iframe isn't real 
                   REMOVE THIS BUTTON when adding real JotForm
                */}
                <button className="w-full bg-brand-dark text-white py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors">
                    Mám zájem o spolupráci (Demo)
                </button>
             </div>
        </div>

        {/* Phone CTA */}
        <div className="flex flex-col items-center gap-4">
            <p className="text-brand-dark font-medium">Nebo raději voláte? Jsme tu pro vás:</p>
            <a 
                href="tel:+420608297469" 
                className="flex items-center gap-3 bg-white text-brand-dark px-8 py-4 rounded-full font-bold text-xl md:text-2xl shadow-lg hover:scale-105 transition-transform"
            >
                <Phone className="text-brand-primary fill-brand-primary" />
                +420 608 297 469
            </a>
        </div>

      </div>
    </section>
  );
};

export default Contact;