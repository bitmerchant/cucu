import React from 'react';
import { PROMPTS_DATA, KAIROS_PACKAGE_DESCRIPTION } from '../constants';
import { KAIROS_PACKAGE_ID } from '../types';
import { BoltIcon, SparklesIcon, CheckCircleIcon, GiftIcon } from './Icons';
import { useAuth } from '../contexts/AuthContext';

interface PromptsSectionProps {
  onPurchasePackage: (packageDetailsConstant: typeof KAIROS_PACKAGE_DESCRIPTION) => void;
}

const PromptsSection: React.FC<PromptsSectionProps> = ({ onPurchasePackage }) => {
  const { isAuthenticated, showAuthModal } = useAuth();
  const {
    title,
    description,
    accentColor,
    bgColor,
    priceDisplay,
    benefits,
    uniqueSellingPoints
  } = KAIROS_PACKAGE_DESCRIPTION;

  const handleAcquireClick = () => {
    if (isAuthenticated) {
      onPurchasePackage(KAIROS_PACKAGE_DESCRIPTION);
    } else {
      showAuthModal('login');
    }
  };

  const activationPrompt = PROMPTS_DATA.find(p => p.type === 'base');
  const masterPrompt = PROMPTS_DATA.find(p => p.type === 'master');

  return (
    <section id="prompts" className="py-16 md:py-24 bg-slate-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12 md:mb-16 max-w-4xl mx-auto">
          <div className="inline-block p-4 bg-slate-800 rounded-full mb-4">
            <GiftIcon className={`w-12 h-12 ${accentColor}`} />
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${accentColor} mb-4`}>
            {title}
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            {description}
          </p>
        </header>

        <div className="max-w-4xl mx-auto bg-slate-800 rounded-2xl shadow-2xl overflow-hidden border border-slate-700 transform hover:scale-[1.02] transition-transform duration-500 ease-in-out">
          <div className="p-6 md:p-10">

            <div className="text-center mb-8">
                <h3 className="text-2xl font-semibold text-slate-100 mb-2">O que você recebe em uma única compra:</h3>
                <p className="text-slate-400">Os dois pilares para a sua experiência KAIROS completa.</p>
            </div>

            {/* Included Prompts */}
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {activationPrompt && (
                <div className="bg-slate-800/70 p-5 rounded-lg border border-slate-700 text-center">
                  <h4 className={`text-lg font-semibold ${activationPrompt.accentColor}`}>{activationPrompt.title}</h4>
                  <p className="text-sm text-slate-400">{activationPrompt.subtitle}</p>
                </div>
              )}
              {masterPrompt && (
                <div className="bg-slate-800/70 p-5 rounded-lg border border-slate-700 text-center">
                  <h4 className={`text-lg font-semibold ${masterPrompt.accentColor}`}>{masterPrompt.title}</h4>
                  <p className="text-sm text-slate-400">{masterPrompt.subtitle}</p>
                </div>
              )}
            </div>

            {/* Benefits & USPs */}
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-8 mb-10">
              <div>
                <h4 className="text-xl font-semibold text-slate-200 mb-4 flex items-center">
                  <SparklesIcon className={`w-6 h-6 mr-2 ${accentColor}`} />
                  Benefícios Imediatos
                </h4>
                <ul className="space-y-2">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircleIcon className="w-5 h-5 mr-2 mt-0.5 text-green-400 shrink-0" />
                      <span className="text-slate-300">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-slate-200 mb-4 flex items-center">
                  <BoltIcon className={`w-6 h-6 mr-2 ${accentColor}`} />
                  Diferenciais Exclusivos
                </h4>
                <ul className="space-y-2">
                  {uniqueSellingPoints.map((usp, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircleIcon className="w-5 h-5 mr-2 mt-0.5 text-sky-400 shrink-0" />
                      <span className="text-slate-300">{usp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Call to Action Footer */}
          <div className="p-6 md:p-8 border-t border-slate-700/60 bg-slate-800/50 text-center">
            <p className={`my-2 text-4xl font-bold ${accentColor}`}>
              {priceDisplay}
            </p>
            <p className="text-sm text-slate-400 mb-6">Pagamento único. Acesso vitalício.</p>
            <button
              onClick={handleAcquireClick}
              className={`w-full max-w-sm mx-auto flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl
              ${bgColor} text-white
              transform hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-opacity-50 focus:ring-amber-400`}
            >
              Adquirir Pacote KAIROS ULTIMATE
              <SparklesIcon className="w-6 h-6 ml-3" />
            </button>
            <p className="mt-4 text-xs text-slate-500">
              Compra segura e acesso imediato aos prompts e benefícios.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromptsSection;