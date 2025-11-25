import React from 'react';
import { Hammer, Briefcase, Building2, Users } from 'lucide-react';

const TargetAudience: React.FC = () => {
    const cards = [
        {
            icon: <Hammer size={32} />,
            title: "Řemeslníci",
            desc: "Topenáři, elektrikáři, sádrokartonáři, truhláři, pokrývači..."
        },
        {
            icon: <Briefcase size={32} />,
            title: "Obchodní zástupci",
            desc: "A finanční poradci, kteří navštěvují klienty doma."
        },
        {
            icon: <Building2 size={32} />,
            title: "Stavební firmy",
            desc: "Menší firmy hledající subdodavatele na zateplení."
        },
        {
            icon: <Users size={32} />,
            title: "Správci nemovitostí",
            desc: "A všichni lidé s širokými kontakty v regionech."
        }
    ];

  return (
    <section className="py-20 bg-brand-dark text-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Pro koho je spolupráce ideální?</h2>
            <p className="text-slate-300">
                Tato spolupráce je vhodná pro každého, kdo je spolehlivý, komunikativní a pohybuje se mezi lidmi, kteří bydlí v rodinných domech.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, index) => (
                <div key={index} className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-brand-primary transition-colors group">
                    <div className="text-brand-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                        {card.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                    <p className="text-slate-400 text-sm">
                        {card.desc}
                    </p>
                </div>
            ))}
        </div>
        
        <p className="text-center mt-12 text-slate-400 text-sm italic">
            *Nevadí, pokud neznáte detaily o izolaci – vše vás naučíme na krátkém školení.*
        </p>
      </div>
    </section>
  );
};

export default TargetAudience;