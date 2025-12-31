
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserProfile, Order, Product, StoreDetails, UserLocation } from '../types';
import { FARMS } from '../constants';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  ShoppingBag, 
  TrendingUp, 
  Warehouse,
  ChevronRight,
  Receipt,
  AlertCircle,
  Calendar,
  CreditCard,
  History,
  Store,
  MapPin,
  Building,
  PlusCircle,
  X,
  User,
  Navigation,
  Map as MapIcon,
  Search,
  Star
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

interface DashboardProps {
  user: UserProfile | null;
  orders: Order[];
  products: Product[];
  onRegisterStore: (details: StoreDetails) => void;
  userLocation: UserLocation | null;
}

const Dashboard: React.FC<DashboardProps> = ({ user, orders, products, onRegisterStore, userLocation }) => {
  const navigate = useNavigate();
  const [isRegisteringStore, setIsRegisteringStore] = useState(false);
  const [storeForm, setStoreForm] = useState<StoreDetails>({
    name: '',
    type: 'Revenda',
    address: '',
    nif: '',
    phone: '',
    offersDelivery: false
  });

  const sortedFarmsWithDist = useMemo(() => {
    if (!userLocation) return [];
    return FARMS.map(f => ({
      ...f,
      distance: getDistance(userLocation.lat, userLocation.lng, f.location.lat, f.location.lng)
    })).sort((a, b) => a.distance - b.distance);
  }, [userLocation]);

  if (!user) {
    return (
      <div className="text-center py-20 animate-in fade-in slide-in-from-bottom-4">
        <div className="bg-emerald-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600">
          <AlertCircle size={40} />
        </div>
        <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">Acesso Restrito</h2>
        <p className="text-slate-500 mb-8">Por favor, faça login para acessar seu painel administrativo.</p>
      </div>
    );
  }

  const isProducer = user.role === 'producer';
  const isStore = user.role === 'store';
  const isCustomer = user.role === 'customer';

  const handleStoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRegisterStore(storeForm);
    setIsRegisteringStore(false);
    alert('Loja registada com sucesso!');
  };

  const producerOrders = orders.filter(order => 
    order.items.some(item => item.farmId === user.farmId)
  );

  const producerStats = {
    totalSales: producerOrders.reduce((acc, order) => {
      const myItems = order.items.filter(item => item.farmId === user.farmId);
      return acc + myItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }, 0),
    activeRequests: producerOrders.filter(o => o.status !== 'Entregue').length,
    completed: producerOrders.filter(o => o.status === 'Entregue').length
  };

  const salesData = [
    { name: 'Seg', v: 400 },
    { name: 'Ter', v: 300 },
    { name: 'Qua', v: 900 },
    { name: 'Qui', v: 800 },
    { name: 'Sex', v: 1100 },
    { name: 'Sab', v: 700 },
    { name: 'Dom', v: 1200 },
  ];

  const purchaseOrders = orders.filter(order => order.userId === user.id);

  const purchaseStats = {
    totalSpent: purchaseOrders.reduce((acc, order) => acc + order.total, 0),
    pending: purchaseOrders.filter(o => o.status !== 'Entregue').length,
    completed: purchaseOrders.filter(o => o.status === 'Entregue').length
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Entregue': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Em Entrega': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Processando': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">
            {isProducer ? 'Painel do Produtor' : isStore ? 'Painel da Loja' : 'Minha Área de Cliente'}
          </h1>
          <p className="text-slate-500 text-sm">Bem-vindo, {user.name.split(' ')[0]}. Gestão centralizada do seu perfil {isCustomer ? 'de Cliente' : isStore ? 'de Loja' : 'de Produtor'}.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 border border-slate-200 rounded-2xl flex items-center gap-2 shadow-sm">
            <Calendar size={16} className="text-slate-400 ml-2" />
            <span className="text-xs font-bold text-slate-700 pr-2">
              {new Date().toLocaleDateString('pt-AO', { day: '2-digit', month: 'long' })}
            </span>
          </div>
        </div>
      </div>

      {isStore && (
        <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
            <Store size={120} />
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="flex items-start gap-5">
              <div className="bg-blue-600 p-4 rounded-3xl text-white shadow-lg shadow-blue-100">
                <Store size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Configuração da Loja</h2>
                <p className="text-slate-500 text-sm max-w-md">
                  {user.storeDetails 
                    ? `Negócio registado: ${user.storeDetails.name}` 
                    : "Registe os dados da sua loja para receber faturas comerciais e aceder a preços de revenda."}
                </p>
              </div>
            </div>

            {!user.storeDetails ? (
              <button 
                onClick={() => setIsRegisteringStore(true)}
                className="bg-blue-50 text-blue-600 font-bold px-8 py-4 rounded-2xl border-2 border-blue-100 hover:bg-blue-100 transition-all flex items-center gap-2 active:scale-95"
              >
                <PlusCircle size={20} />
                Registar Loja
              </button>
            ) : (
              <div className="flex items-center gap-4">
                <div className="text-right hidden md:block">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estado</p>
                  <p className="text-sm font-bold text-blue-600">{user.storeDetails.type}</p>
                </div>
                <button 
                  onClick={() => {
                    setStoreForm(user.storeDetails!);
                    setIsRegisteringStore(true);
                  }}
                  className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-100 hover:text-slate-600 transition-all border border-slate-100"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            )}
          </div>

          {user.storeDetails && (
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mt-8 pt-8 border-t border-slate-50 animate-in fade-in duration-700">
              <div className="flex items-center gap-3">
                <div className="bg-slate-50 p-2 rounded-xl text-slate-400"><Building size={16}/></div>
                <div><p className="text-[10px] text-slate-400 font-bold uppercase">NIF</p><p className="text-sm font-bold text-slate-700">{user.storeDetails.nif}</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-slate-50 p-2 rounded-xl text-slate-400"><MapPin size={16}/></div>
                <div><p className="text-[10px] text-slate-400 font-bold uppercase">Endereço</p><p className="text-sm font-bold text-slate-700">{user.storeDetails.address}</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-slate-50 p-2 rounded-xl text-slate-400"><History size={16}/></div>
                <div><p className="text-[10px] text-slate-400 font-bold uppercase">Tipo</p><p className="text-sm font-bold text-slate-700">{user.storeDetails.type}</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${user.storeDetails.offersDelivery ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                  <Truck size={16}/>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Delivery</p>
                  <p className="text-sm font-bold text-slate-700">{user.storeDetails.offersDelivery ? 'Disponível' : 'Indisponível'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-slate-50 p-2 rounded-xl text-slate-400"><CreditCard size={16}/></div>
                <div><p className="text-[10px] text-slate-400 font-bold uppercase">Status</p><p className="text-sm font-bold text-blue-600">Histórico Ativo</p></div>
              </div>
            </div>
          )}
        </section>
      )}

      {isCustomer && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-emerald-600 p-8 rounded-[40px] text-white shadow-xl shadow-emerald-900/10 flex flex-col items-center justify-center text-center relative overflow-hidden h-full">
            <div className="absolute -right-8 -bottom-8 opacity-10 rotate-12">
                <ShoppingBag size={180} />
            </div>
            <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md relative z-10 mb-4">
                <User size={32} />
            </div>
            <div className="relative z-10">
                <h2 className="text-2xl font-bold font-display mb-2">Acesso de Cliente Final</h2>
                <p className="text-emerald-50 text-xs leading-relaxed opacity-90">Bem-vindo à sua área privada. Aqui pode gerir as suas compras diretas das nossas fazendas parceiras.</p>
            </div>
          </section>

          <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex flex-col justify-between group overflow-hidden relative">
            <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
                <MapPin size={120} />
            </div>
            <div className="relative z-10">
              <div className="bg-orange-100 p-4 rounded-3xl text-orange-600 w-fit mb-6 group-hover:bg-orange-500 group-hover:text-white transition-all">
                <Navigation size={32} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Lojas & Produtores</h2>
              <p className="text-slate-500 text-sm mb-6 max-w-xs">Encontre pontos de venda, mercados locais e fazendas próximas à sua localização atual.</p>
            </div>
            <button 
              onClick={() => navigate('/farms')}
              className="bg-emerald-50 text-emerald-600 font-bold px-8 py-5 rounded-3xl border-2 border-emerald-100 hover:bg-emerald-100 transition-all flex items-center justify-center gap-3 group-hover:shadow-lg group-hover:shadow-emerald-900/5 relative z-10"
            >
              <MapIcon size={20} />
              Apresentar Lojas Próximas
              <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </button>
          </section>
        </div>
      )}

      {isCustomer && userLocation && (
        <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm animate-in fade-in duration-500">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <MapPin size={24} className="text-emerald-600" /> Estabelecimentos Mais Próximos
            </h3>
            <span className="text-xs font-bold text-slate-400 uppercase">Ordenado por distância</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sortedFarmsWithDist.slice(0, 3).map(farm => (
              <div key={farm.id} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-emerald-200 transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-white p-3 rounded-2xl text-emerald-600 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <Store size={20} />
                  </div>
                  <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-[10px] font-bold">
                    {farm.distance.toFixed(1)} km
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 mb-1">{farm.name}</h4>
                <p className="text-[10px] text-slate-500 mb-4">{farm.location.address}</p>
                <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-1 text-orange-400">
                    <Star size={12} fill="currentColor" />
                    <span className="text-[10px] font-bold text-slate-700">{farm.rating}</span>
                  </div>
                  <button onClick={() => navigate('/farms', { state: { selectedFarmId: farm.id } })} className="text-[10px] font-bold text-emerald-600 hover:underline">Ver no Mapa</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {isProducer ? (
          <>
            <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-emerald-100 p-3 rounded-2xl text-emerald-600"><TrendingUp size={24}/></div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Vendas Totais</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">{new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(producerStats.totalSales)}</p>
            </div>
            <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-orange-100 p-3 rounded-2xl text-orange-600"><Receipt size={24}/></div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Solicitações Ativas</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">{producerStats.activeRequests}</p>
            </div>
            <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-blue-100 p-3 rounded-2xl text-blue-600"><CheckCircle size={24}/></div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Concluídos</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">{producerStats.completed}</p>
            </div>
          </>
        ) : (
          <>
            <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-emerald-100 p-3 rounded-2xl text-emerald-600"><CreditCard size={24}/></div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Investimento Total</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">{new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(purchaseStats.totalSpent)}</p>
            </div>
            <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-orange-100 p-3 rounded-2xl text-orange-600"><Truck size={24}/></div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Em Rota</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">{purchaseStats.pending}</p>
            </div>
            <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-blue-100 p-3 rounded-2xl text-blue-600"><History size={24}/></div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recebidos</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">{purchaseStats.completed}</p>
            </div>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {isProducer && (
          <div className="lg:col-span-12 bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp size={20} className="text-emerald-500" /> Rendimento de Produção Semanal
              </h3>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData}>
                  <defs>
                    <linearGradient id="colorV" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis hide />
                  <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="v" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorV)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <div className="lg:col-span-12 bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              {isProducer ? (
                <><Warehouse size={20} className="text-emerald-500" /> Vendas das Minhas Fazendas</>
              ) : (
                <><ShoppingBag size={20} className="text-emerald-500" /> Meus Pedidos Recentes</>
              )}
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cód. Pedido</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Data</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Produtos</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Estado</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Total</th>
                  <th className="px-8 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {(isProducer ? producerOrders : purchaseOrders).map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <span className="text-sm font-bold text-slate-900">#{order.id}</span>
                    </td>
                    <td className="px-8 py-6 text-xs text-slate-500 font-medium">
                      {new Date(order.timestamp).toLocaleDateString('pt-AO')}
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex -space-x-2">
                        {order.items.slice(0, 3).map((item, idx) => (
                          <img key={idx} src={item.image} className="w-8 h-8 rounded-full border-2 border-white object-cover" title={item.name} alt="" />
                        ))}
                        {order.items.length > 3 && (
                          <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[8px] font-bold text-slate-600">
                            +{order.items.length - 3}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusStyle(order.status)}`}>
                        {order.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right font-bold text-emerald-600 text-sm">
                      {new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(order.total)}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="p-2 text-slate-300 hover:text-emerald-600 transition-colors">
                        <ChevronRight size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {(isProducer ? producerOrders : purchaseOrders).length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-8 py-20 text-center">
                      <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                        <Package size={32} />
                      </div>
                      <p className="text-slate-400 text-sm italic">Sem registos de atividade para este perfil.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {isRegisteringStore && isStore && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden">
            <div className="p-8 md:p-10">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-4 rounded-3xl text-blue-600"><Store size={32} /></div>
                  <div><h3 className="text-2xl font-bold text-slate-900">{user.storeDetails ? 'Atualizar Dados da Loja' : 'Registo Comercial'}</h3><p className="text-slate-500 text-sm">Configure o perfil da sua empresa.</p></div>
                </div>
                <button onClick={() => setIsRegisteringStore(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-all"><X size={24} /></button>
              </div>

              <form onSubmit={handleStoreSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Nome da Entidade</label>
                    <input 
                      type="text" 
                      value={storeForm.name} 
                      onChange={e => setStoreForm({...storeForm, name: e.target.value})} 
                      placeholder="Ex: Cantinho do Pão Lda" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Tipo de Loja</label>
                    <select 
                      value={storeForm.type} 
                      onChange={e => setStoreForm({...storeForm, type: e.target.value as any})}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                      <option>Restaurante</option>
                      <option>Supermercado</option>
                      <option>Mercado Local</option>
                      <option>Revenda</option>
                      <option>Outro</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">NIF da Empresa</label>
                  <input 
                    type="text" 
                    value={storeForm.nif} 
                    onChange={e => setStoreForm({...storeForm, nif: e.target.value})} 
                    placeholder="Ex: 5401234567" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
                    required 
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Endereço Comercial</label>
                  <input 
                    type="text" 
                    value={storeForm.address} 
                    onChange={e => setStoreForm({...storeForm, address: e.target.value})} 
                    placeholder="Rua das Acácias, nº 12" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
                    required 
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Telemóvel Comercial</label>
                  <input 
                    type="tel" 
                    value={storeForm.phone} 
                    onChange={e => setStoreForm({...storeForm, phone: e.target.value})} 
                    placeholder="Ex: 923 111 222" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
                    required 
                  />
                </div>

                <div className="flex items-center justify-between p-5 bg-slate-50 rounded-[32px] border border-slate-100 group transition-all hover:bg-white hover:shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl transition-all ${storeForm.offersDelivery ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-100' : 'bg-slate-200 text-slate-400'}`}>
                      <Truck size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">Oferece Serviço de Delivery?</p>
                      <p className="text-[11px] text-slate-500">Marque se a sua loja faz entregas ao domicílio.</p>
                    </div>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setStoreForm({...storeForm, offersDelivery: !storeForm.offersDelivery})}
                    className={`w-14 h-7 rounded-full transition-all relative ${storeForm.offersDelivery ? 'bg-emerald-500' : 'bg-slate-300'}`}
                  >
                    <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${storeForm.offersDelivery ? 'left-8' : 'left-1'}`} />
                  </button>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-blue-600 text-white font-bold py-5 rounded-3xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
                >
                  Confirmar Dados Comerciais
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
