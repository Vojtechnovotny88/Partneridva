import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
    question: string;
    answer: string;
}

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const questions: FAQItem[] = [
        {
            question: "Musím něco platit nebo investovat?",
            answer: "Ne. Spolupráce je zcela bez poplatků a bez závazků."
        },
        {
            question: "Je školení povinné?",
            answer: "Ano, krátké osobní školení je nutné. Chceme, abyste rozuměli tomu, co nabízíte, a dokázali klientovi správně vysvětlit výhody. Díky tomu uzavřete více obchodů."
        },
        {
            question: "Kolik si mohu vydělat?",
            answer: "Průměrná provize je okolo 7 000 Kč za jednu zakázku. Horní limit neexistuje."
        },
        {
            question: "Co když klient nakonec zateplení nebude chtít?",
            answer: "Nic se neděje. Klient má dobu na případně odstoupení od smlouvy a pokud bychom museli smlouvu upravit aby byla možná realizace, není to problém."
        }
    ];

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-bold text-center text-brand-dark mb-12">Často kladené otázky</h2>
        
        <div className="space-y-4">
            {questions.map((item, index) => (
                <div key={index} className="border border-slate-200 rounded-lg overflow-hidden">
                    <button 
                        onClick={() => toggle(index)}
                        className="w-full flex items-center justify-between p-5 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                    >
                        <span className="font-semibold text-brand-dark">{item.question}</span>
                        {openIndex === index ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                    </button>
                    {openIndex === index && (
                        <div className="p-5 text-slate-600 bg-white border-t border-slate-100">
                            {item.answer}
                        </div>
                    )}
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;