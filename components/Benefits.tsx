import React from 'react';
import { Check, Dot, X } from 'lucide-react';

const Benefits: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left Column - Benefits */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-2xl font-bold text-brand-dark mb-6 flex items-center gap-3">
                    <span className="bg-green-100 text-green-600 p-1.5 rounded-full">
                        <Check size={20} />
                    </span>
                    Co vám to přinese?
                </h3>
                <ul className="space-y-4">
                    {[
                        "Neměníte svoji práci, jen ji zhodnotíte",
                        "Provize v řádech tisíců za minutu hovoru",
                        "Jednoduché a rychlé zaškolení",
                        "Transparentní systém odměn"
                    ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                            <Check className="text-green-500 shrink-0 mt-1" size={18} />
                            <span className="text-slate-700">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right Column - Requirements */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-2xl font-bold text-brand-dark mb-6 flex items-center gap-3">
                    <span className="bg-blue-100 text-blue-600 p-1.5 rounded-full">
                        <Dot size={24} />
                    </span>
                    Co požadujeme my?
                </h3>
                <ul className="space-y-4">
                    {[
                        "Základní technické povědomí",
                        "Schopnost vysvětlit výhodu služby",
                        "Spolehlivost a férové jednání",
                        "Chuť přivydělat si bez byrokracie"
                    ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                            <span className="text-blue-500 shrink-0 text-xl leading-none">•</span>
                            <span className="text-slate-700">{item}</span>
                        </li>
                    ))}
                    <li className="flex items-start gap-3 pt-2 border-t border-slate-100 mt-2">
                         <X className="text-red-500 shrink-0 mt-1" size={18} />
                         <span className="text-slate-900 font-semibold">Není potřeba žádný kapitál ani nářadí</span>
                    </li>
                </ul>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Benefits;