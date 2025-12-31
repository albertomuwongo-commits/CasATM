
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartItem, UserProfile, UserLocation, PaymentMethodType } from '../types';
import { 
  ArrowLeft, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  AlertCircle,
  Phone,
  Info,
  ChevronRight
} from 'lucide-react';

interface CheckoutViewProps {
  cart: CartItem[];
  user: UserProfile | null;
  userLocation: UserLocation | null;
  onFinishOrder: (paymentMethod: PaymentMethodType, details: any) => void;
}

const CheckoutView: React.FC<CheckoutViewProps> = ({ cart, user, userLocation, onFinishOrder }) => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('mcx_express');
  const [phoneMCX, setPhoneMCX] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);
  const shipping = 1500; // Valor fixo para simulação
  const total = subtotal + shipping;

  const handleConfirm = async () => {
    if (paymentMethod === 'mcx_express' && !phoneMCX) {
      alert('Por favor, insira o número de telefone do MCX Express.');
      return;
    }

    setIsProcessing(true);
    // Simulação de processamento de pagamento
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onFinishOrder(paymentMethod, { phone: phoneMCX });
    setIsProcessing(false);
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 animate-in fade-in slide-in-from-bottom-4">
        <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
          <ArrowLeft size={48} />
        </div>
        <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">Seu carrinho está vazio</h2>
        <p className="text-slate-500 mb-8">Adicione alguns produtos frescos antes de finalizar a compra.</p>
        <button onClick={() => navigate('/market')} className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all">Explorar Produtos</button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-emerald-600 font-medium mb-8">
        <ArrowLeft size={20} /> Voltar ao Carrinho
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Lado Esquerdo: Pagamento e Entrega */}
        <div className="lg:col-span-7 space-y-8">
          {/* Seção de Endereço */}
          <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <Truck className="text-emerald-600" size={24} /> 
              Informações de Entrega
            </h3>
            <div className="flex items-start gap-4 p-5 bg-emerald-50 rounded-3xl border border-emerald-100">
              <div className="bg-white p-3 rounded-2xl text-emerald-600 shadow-sm">
                <CheckCircle2 size={24} />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-1">Destino Selecionado</p>
                <p className="text-slate-700 font-medium">{userLocation?.address || 'Endereço não definido'}</p>
                <button onClick={() => navigate('/')} className="text-xs font-bold text-emerald-600 mt-2 hover:underline">Alterar endereço</button>
              </div>
            </div>
          </section>

          {/* Seção de Pagamento */}
          <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <CreditCard className="text-emerald-600" size={24} /> 
              Método de Pagamento
            </h3>
            <p className="text-slate-500 text-sm mb-8">Escolha como deseja pagar pelo seu pedido com segurança.</p>

            <div className="space-y-4">
              {/* Opção MCX Express */}
              <button 
                onClick={() => setPaymentMethod('mcx_express')}
                className={`w-full p-6 rounded-[32px] border-2 transition-all flex items-center justify-between text-left group ${
                  paymentMethod === 'mcx_express' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-50 hover:border-emerald-200'
                }`}
              >
                <div className="flex items-center gap-5">
                  <div className={`p-4 rounded-2xl ${paymentMethod === 'mcx_express' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:text-emerald-500'}`}>
                    <Smartphone size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Multicaixa Express</h4>
                    <p className="text-xs text-slate-500">Pague pelo seu telemóvel instantaneamente.</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  paymentMethod === 'mcx_express' ? 'border-emerald-500 bg-emerald-500' : 'border-slate-200'
                }`}>
                  {paymentMethod === 'mcx_express' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
              </button>

              {paymentMethod === 'mcx_express' && (
                <div className="px-6 pb-4 animate-in slide-in-from-top-2 duration-300">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Telefone vinculado ao MCX</label>
                  <div className="relative">
                    <input 
                      type="tel" 
                      placeholder="Ex: 923 000 000" 
                      value={phoneMCX}
                      onChange={(e) => setPhoneMCX(e.target.value)}
                      className="w-full bg-white border-2 border-emerald-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 font-bold focus:outline-none focus:ring-4 focus:ring-emerald-100 transition-all"
                    />
                    <Phone className="absolute left-4 top-4 text-emerald-600" size={20} />
                  </div>
                  <p className="mt-3 text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                    <Info size={12} /> Você receberá uma notificação para confirmar no seu telemóvel.
                  </p>
                </div>
              )}

              {/* Opção Transferência Bancária */}
              <button 
                onClick={() => setPaymentMethod('bank_transfer')}
                className={`w-full p-6 rounded-[32px] border-2 transition-all flex items-center justify-between text-left group ${
                  paymentMethod === 'bank_transfer' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-50 hover:border-emerald-200'
                }`}
              >
                <div className="flex items-center gap-5">
                  <div className={`p-4 rounded-2xl ${paymentMethod === 'bank_transfer' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:text-emerald-500'}`}>
                    <CreditCard size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">IBAN / Transferência</h4>
                    <p className="text-xs text-slate-500">BFA, BAI, BIC e outros bancos nacionais.</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  paymentMethod === 'bank_transfer' ? 'border-emerald-500 bg-emerald-500' : 'border-slate-200'
                }`}>
                  {paymentMethod === 'bank_transfer' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
              </button>

              {paymentMethod === 'bank_transfer' && (
                <div className="px-6 pb-4 animate-in slide-in-from-top-2 duration-300 bg-slate-50 p-6 rounded-3xl border border-slate-100">
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Banco:</span>
                      <p className="text-sm font-bold text-slate-900">BFA - Banco de Fomento Angola</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">IBAN:</span>
                      <p className="text-sm font-bold text-emerald-600 bg-white p-3 rounded-xl border border-emerald-100 select-all">AO06 0006 0000 1234 5678 9012 3</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Beneficiário:</span>
                      <p className="text-sm font-bold text-slate-900">CasATM Produções Agrícolas LDA</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[10px] text-slate-400 italic">O processamento pode levar até 24h conforme o banco.</p>
                </div>
              )}

              {/* Opção Pagamento na Entrega */}
              <button 
                onClick={() => setPaymentMethod('cash_on_delivery')}
                className={`w-full p-6 rounded-[32px] border-2 transition-all flex items-center justify-between text-left group ${
                  paymentMethod === 'cash_on_delivery' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-50 hover:border-emerald-200'
                }`}
              >
                <div className="flex items-center gap-5">
                  <div className={`p-4 rounded-2xl ${paymentMethod === 'cash_on_delivery' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:text-emerald-500'}`}>
                    <Banknote size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Pagamento na Entrega</h4>
                    <p className="text-xs text-slate-500">Pague em mãos (Dinheiro ou TPA) ao receber.</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  paymentMethod === 'cash_on_delivery' ? 'border-emerald-500 bg-emerald-500' : 'border-slate-200'
                }`}>
                  {paymentMethod === 'cash_on_delivery' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
              </button>
            </div>
          </section>
        </div>

        {/* Lado Direito: Resumo do Pedido */}
        <div className="lg:col-span-5">
          <div className="sticky top-32 space-y-6">
            <div className="bg-slate-900 text-white p-8 rounded-[40px] shadow-2xl">
              <h3 className="text-xl font-bold mb-8">Resumo do Pedido</h3>
              
              <div className="space-y-6 mb-8 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl overflow-hidden bg-white/10 p-1">
                        <img src={item.image} className="w-full h-full object-cover rounded-xl" alt=""/>
                      </div>
                      <div>
                        <p className="text-sm font-bold truncate max-w-[150px]">{item.name}</p>
                        <p className="text-[10px] text-white/50">{item.quantity}x de {new Intl.NumberFormat('pt-AO').format(item.price)} Kz</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold">
                      {new Intl.NumberFormat('pt-AO').format(item.price * item.quantity)} Kz
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-white/10">
                <div className="flex justify-between text-sm text-white/60">
                  <span>Subtotal</span>
                  <span>{new Intl.NumberFormat('pt-AO').format(subtotal)} Kz</span>
                </div>
                <div className="flex justify-between text-sm text-white/60">
                  <span>Taxa de Entrega</span>
                  <span>{new Intl.NumberFormat('pt-AO').format(shipping)} Kz</span>
                </div>
                <div className="flex justify-between text-xl font-bold pt-4 text-emerald-400">
                  <span>Total</span>
                  <span>{new Intl.NumberFormat('pt-AO').format(total)} Kz</span>
                </div>
              </div>

              <button 
                onClick={handleConfirm}
                disabled={isProcessing}
                className={`w-full mt-10 py-5 rounded-3xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
                  isProcessing 
                    ? 'bg-white/10 text-white/30 cursor-not-allowed' 
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-900 shadow-xl shadow-emerald-500/20 active:scale-95'
                }`}
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Processando...
                  </>
                ) : (
                  <>
                    <ShieldCheck size={24} />
                    Finalizar Compra
                  </>
                )}
              </button>
              
              <p className="text-center text-[10px] text-white/30 mt-6 flex items-center justify-center gap-2 uppercase tracking-widest font-bold">
                <CheckCircle2 size={12} /> Ambiente 100% Seguro
              </p>
            </div>

            <div className="bg-emerald-50 p-6 rounded-[32px] border border-emerald-100 flex items-center gap-4">
              <div className="bg-white p-3 rounded-2xl text-emerald-600"><AlertCircle size={20} /></div>
              <p className="text-xs text-emerald-900 font-medium leading-relaxed">Ao finalizar, você concorda com nossos termos de entrega direta do campo para sua mesa.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutView;
