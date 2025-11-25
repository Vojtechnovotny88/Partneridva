import React from 'react';
import { ShieldCheck, FileCheck, Layers } from 'lucide-react';

const WhyUs: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="order-2 lg:order-1">
                <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6">
                    Proč spolupracovat právě s námi?
                </h2>
                <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                    <p>
                        Foukaná izolace je trendem v zateplování domů a stropních konstrukcí. Poptávka roste, ale mnoho lidí stále neví, jak rychlé a efektivní toto řešení je.
                    </p>
                    <p>
                        Pokud se pohybujete ve stavebnictví nebo máte síť kontaktů, máte v rukou příležitost. <span className="font-semibold text-brand-dark">Vy máte důvěru klienta, my máme technologii.</span>
                    </p>
                </div>

                <div className="mt-8 space-y-4">
                    <div className="flex gap-4">
                        <div className="shrink-0 bg-blue-50 p-2 rounded-lg text-brand-secondary h-fit">
                            <ShieldCheck size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-brand-dark">Odbornost na naší straně</h4>
                            <p className="text-slate-600 text-sm">Vysvětlení, zaměření i realizaci řešíme my.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="shrink-0 bg-blue-50 p-2 rounded-lg text-brand-secondary h-fit">
                            <FileCheck size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-brand-dark">Nulová administrativa pro vás</h4>
                            <p className="text-slate-600 text-sm">Nemusíte nic sepisovat ani fakturovat klientovi.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="shrink-0 bg-blue-50 p-2 rounded-lg text-brand-secondary h-fit">
                            <Layers size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-brand-dark">Transparentnost</h4>
                            <p className="text-slate-600 text-sm">O každém kroku zakázky máte přehled.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="order-1 lg:order-2">
                <img 
                    src="https://picsum.photos/600/500" 
                    alt="Insulation worker" 
                    className="rounded-2xl shadow-2xl w-full object-cover h-[400px] lg:h-[500px]"
                />
            </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;