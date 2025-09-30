import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../constants';
import { CpuChipIcon } from './Icons'; // Using a more generic but representative icon for the header

const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12 md:mb-20">
          <CpuChipIcon className="w-16 h-16 text-sky-400 mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 mb-3">
            Como o KAIROS Funciona
          </h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            Em apenas 3 passos, você transforma seu potencial com IA de ponta. Simples, rápido e poderoso.
          </p>
        </header>

        <div className="relative max-w-2xl mx-auto">
          {/* The vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-10 bottom-10 w-0.5 bg-slate-700 hidden md:block" aria-hidden="true"></div>

          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <div key={step.id} className="relative md:grid md:grid-cols-2 md:gap-x-12 items-center mb-12">
              {/* Icon and Step Number - positioned on the timeline */}
              <div className={`flex items-center justify-center md:order-1 ${index % 2 === 0 ? 'md:col-start-1' : 'md:col-start-2'}`}>
                <div className="relative flex items-center justify-center">
                  {/* Timeline dot */}
                  <div className="absolute w-4 h-4 rounded-full bg-sky-400 border-2 border-slate-900 hidden md:block"></div>
                  {/* Icon circle */}
                  <div className={`w-20 h-20 rounded-full bg-slate-800 border-2 ${step.borderColor} flex items-center justify-center shadow-lg`}>
                    <step.icon className={`w-10 h-10 ${step.iconColor}`} />
                  </div>
                </div>
              </div>

              {/* Step Content */}
              <div className={`mt-6 md:mt-0 md:order-1 ${index % 2 === 0 ? 'md:col-start-2 text-left' : 'md:col-start-1 md:text-right'}`}>
                <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 shadow-md transform hover:scale-105 hover:border-sky-400 transition-all duration-300">
                  <p className="text-sm font-semibold text-sky-400 mb-1">{`PASSO ${step.id}`}</p>
                  <h3 className="text-xl font-bold text-slate-100 mb-3">{step.title}</h3>
                  <p className="text-slate-300 leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-16 text-center text-md text-amber-300/80 max-w-2xl mx-auto">
            <strong className="font-semibold text-amber-300">Nota Importante:</strong> O guia de ativação completo e detalhado fica disponível na sua área "Minhas Compras" imediatamente após a aquisição do pacote.
        </p>
      </div>
    </section>
  );
};

export default HowItWorksSection;