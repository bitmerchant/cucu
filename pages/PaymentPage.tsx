import React from 'react';
import { PIX_CODE_COPIA_COLA, PackageForPaymentDisplay } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { SparklesIcon, CheckIcon, CopyIcon, TicketIcon, ShieldCheckIcon, LockClosedIcon, ArrowLeftIcon } from '../components/Icons';

interface PaymentPageProps {
  packageToPurchase: PackageForPaymentDisplay; 
  onPaymentSuccess: () => void; 
  onBack: () => void;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ packageToPurchase, onPaymentSuccess, onBack }) => {
  const { user, isAuthenticated, showAuthModal } = useAuth();
  const [copied, setCopied] = React.useState(false);

  const handleConfirmPayment = () => {
    if (!isAuthenticated) {
        showAuthModal('login');
        return;
    }
    onPaymentSuccess(); 
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(PIX_CODE_COPIA_COLA)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(err => console.error('Erro ao copiar:', err));
  };
  
  const { accentColor } = packageToPurchase;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-6xl">
        <div className="bg-slate-800/50 shadow-2xl rounded-2xl grid grid-cols-1 lg:grid-cols-2 border border-slate-700">

          {/* Left Side: Order Summary & Trust */}
          <div className="p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-slate-700">
            <h2 className={`text-2xl font-bold ${accentColor} mb-2 flex items-center`}>
              <SparklesIcon className="w-7 h-7 mr-2" />
              Resumo da Compra
            </h2>
            <p className="text-slate-400 mb-6">Confirme os detalhes do seu pacote KAIROS.</p>
            
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <h3 className={`text-xl font-semibold ${accentColor}`}>{packageToPurchase.title}</h3>
              <p className="text-slate-400 text-sm mt-1">{packageToPurchase.description}</p>

              {packageToPurchase.discountApplied && packageToPurchase.originalPrice && (
                <div className="mt-4 pt-4 border-t border-slate-700/50">
                  <p className="text-sm text-slate-400 flex justify-between">
                    <span>Preço Original:</span>
                    <span className="line-through">R$ {packageToPurchase.originalPrice.toFixed(2).replace(".", ",")}</span>
                  </p>
                  <p className={`text-sm font-semibold text-green-400 flex justify-between items-center`}>
                    <span><TicketIcon className="w-4 h-4 mr-1.5 inline"/> Cupom de Desconto:</span>
                    <span>-{packageToPurchase.discountApplied.percentage}%</span>
                  </p>
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-slate-700/50">
                <p className="flex justify-between items-baseline">
                  <span className="text-lg text-slate-300">Total a Pagar:</span>
                  <span className={`text-3xl font-bold ${accentColor}`}>{packageToPurchase.priceDisplay}</span>
                </p>
              </div>
            </div>

            <div className="mt-8">
                <h4 className="text-lg font-semibold text-slate-100 mb-3 flex items-center">
                    <ShieldCheckIcon className="w-6 h-6 mr-2 text-green-400" />
                    Ambiente 100% Seguro
                </h4>
                <ul className="space-y-2 text-slate-400 text-sm">
                    <li className="flex items-center"><LockClosedIcon className="w-4 h-4 mr-2 text-green-400"/> Pagamento processado com segurança.</li>
                    <li className="flex items-center"><CheckIcon className="w-4 h-4 mr-2 text-green-400"/> Acesso vitalício com pagamento único.</li>
                    <li className="flex items-center"><SparklesIcon className="w-4 h-4 mr-2 text-green-400"/> Liberação imediata após confirmação.</li>
                </ul>
            </div>

            <button
                onClick={onBack}
                className="mt-8 w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md transition-colors
                border border-slate-600 text-slate-400 hover:border-slate-500 hover:text-slate-200"
            >
                <ArrowLeftIcon className="w-4 h-4 mr-2" />
                Voltar e Alterar Pedido
            </button>
          </div>

          {/* Right Side: Payment Method */}
          <div className="p-8 lg:p-10">
            <h2 className="text-2xl font-bold text-sky-400 mb-4">Efetuar Pagamento</h2>

            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
                <h3 className="text-xl font-semibold text-white mb-1">Pague com PIX</h3>
                <p className="text-slate-400 mb-4">Aponte a câmera do seu celular para o QR Code.</p>

                <div className="flex justify-center my-4">
                    <img
                    src="/assets/qr.png"
                    alt="PIX QR Code"
                    className="w-52 h-52 border-4 border-sky-400 rounded-lg shadow-lg bg-white p-1"
                    />
                </div>

                <div className="text-center text-slate-400 my-4">ou</div>

                <h4 className="text-lg font-semibold text-white mb-2">Use o PIX Copia e Cola:</h4>
                <div className="relative bg-slate-700 p-3 rounded-md border border-slate-600">
                    <p className="text-sky-300 text-xs break-all select-all pr-10 font-mono">{PIX_CODE_COPIA_COLA}</p>
                    <button
                        onClick={handleCopyToClipboard}
                        className="absolute top-1/2 right-2 transform -translate-y-1/2 text-slate-400 hover:text-sky-400 p-1 rounded-md bg-slate-600 hover:bg-slate-500 transition-colors"
                        aria-label="Copiar código PIX"
                    >
                        {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5" />}
                    </button>
                </div>
            </div>
            
            <div className="mt-8">
                 <p className="mt-3 text-sm text-amber-400/80 bg-amber-500/10 p-3 rounded-md border border-amber-500/20 text-center">
                    <span className="font-bold">Atenção:</span> Este é um processo de pagamento <span className="font-semibold">simulado</span>. Após clicar no botão abaixo, sua compra será confirmada automaticamente.
                </p>
                {!isAuthenticated && (
                    <p className="mt-4 text-sm text-yellow-400 font-semibold bg-yellow-500/10 p-3 rounded-md border border-yellow-500/20 text-center">
                        Você não está logado. Faça login ou cadastre-se para que sua compra fique salva em seu perfil.
                    </p>
                )}
            </div>

            <div className="mt-8">
                <button
                    onClick={handleConfirmPayment}
                    className={`w-full px-6 py-4 text-lg font-bold rounded-lg transition-all duration-150 shadow-lg hover:shadow-xl
                    ${packageToPurchase.bgColor} text-white 
                    transform hover:scale-105
                    focus:outline-none focus:ring-4 focus:ring-opacity-50 focus:ring-amber-400 flex items-center justify-center`}
                >
                    <ShieldCheckIcon className="w-6 h-6 mr-2.5" />
                    {isAuthenticated ? "Confirmar Pagamento e Ativar" : "Login / Cadastro para Ativar"}
                </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;