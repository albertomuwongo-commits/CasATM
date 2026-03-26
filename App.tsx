
import React, { useState, useMemo, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, useParams, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import ProductCard from './components/ProductCard';
import ProductDetailView from './components/ProductDetailView';
import FarmMap from './components/FarmMap';
import Dashboard from './components/Dashboard';
import CheckoutView from './components/CheckoutView';
import { Product, CartItem, Order, UserProfile, UserRole, Review, UserLocation, PaymentMethodType, StoreDetails } from './types';
import { INITIAL_PRODUCTS, FARMS } from './constants';
import { 
  ShoppingBag, 
  ArrowRight,
  Sparkles,
  MapPin,
  Navigation,
  Warehouse,
  Star,
  User as UserIcon,
  X,
  CheckCircle2,
  Store as StoreIcon,
  User,
  Sprout,
  Tractor,
  TrendingUp,
  ShieldCheck,
  Globe,
  // Fix: Added missing ChevronRight import
  ChevronRight
} from 'lucide-react';
import { generateMarketingCopy } from './services/gemini';

// Helper to calculate distance in KM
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

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isUpdatingCopy, setIsUpdatingCopy] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterProducerOpen, setIsRegisterProducerOpen] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState<UserRole | null>(null);
  const [selectedFarmId, setSelectedFarmId] = useState<string | null>(null);
  const [showSuccessOrder, setShowSuccessOrder] = useState(false);

  // Form State para Novo Produtor
  const [producerForm, setProducerForm] = useState({
    farmName: '',
    ownerName: '',
    location: '',
    cultureType: 'Grãos'
  });

  useEffect(() => {
    const savedLocation = localStorage.getItem('casatm_location');
    if (savedLocation) setUserLocation(JSON.parse(savedLocation));
    
    const savedUser = localStorage.getItem('casatm_user');
    if (savedUser) setUser(JSON.parse(savedUser));
    
    const savedOrders = localStorage.getItem('casatm_orders');
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    
    const savedProducts = localStorage.getItem('casatm_products');
    if (savedProducts) setProducts(JSON.parse(savedProducts));
  }, []);

  const handleUpdateLocation = (loc: UserLocation) => {
    setUserLocation(loc);
    localStorage.setItem('casatm_location', JSON.stringify(loc));
  };

  const handleRegisterStore = (storeDetails: StoreDetails) => {
    if (!user) return;
    const updatedUser: UserProfile = { ...user, storeDetails };
    setUser(updatedUser);
    localStorage.setItem('casatm_user', JSON.stringify(updatedUser));
  };

  const sortedFarms = useMemo(() => {
    if (!userLocation) return FARMS;
    return [...FARMS].sort((a, b) => {
      const distA = getDistance(userLocation.lat, userLocation.lng, a.location.lat, a.location.lng);
      const distB = getDistance(userLocation.lat, userLocation.lng, b.location.lat, b.location.lng);
      return distA - distB;
    });
  }, [userLocation]);

  const nearestFarms = useMemo(() => sortedFarms.slice(0, 3), [sortedFarms]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('casatm_user');
    alert('Você saiu da sua conta.');
    navigate('/');
  };

  const handleProducerRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn('producer');
    // Simulando API Call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newUser: UserProfile = {
      id: `usr-new-${Math.random().toString(36).substr(2, 5)}`,
      name: producerForm.farmName,
      email: `${producerForm.ownerName.toLowerCase().replace(' ', '.')}@fazenda.ao`,
      avatar: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=256&h=256',
      role: 'producer',
      farmId: 'f_new'
    };

    setUser(newUser);
    localStorage.setItem('casatm_user', JSON.stringify(newUser));
    setIsRegisterProducerOpen(false);
    setIsLoggingIn(null);
    alert(`Bem-vindo à CasATM, ${producerForm.ownerName}! Sua fazenda está em análise.`);
    navigate('/admin');
  };

  const handleLogin = async (role: UserRole) => {
    setIsLoggingIn(role);
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    let mockUser: UserProfile;

    if (role === 'producer') {
      mockUser = {
        id: 'usr-farm10',
        name: 'Fazenda Santo António',
        email: 'geral@santoantonio.ao',
        avatar: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=256&h=256',
        role: 'producer',
        farmId: 'f10'
      };
    } else if (role === 'store') {
      mockUser = {
        id: 'usr-store-comercial',
        name: 'Restaurante Central',
        email: 'comercial@restcentral.ao',
        avatar: 'https://images.unsplash.com/photo-1517248135467-4c7ed9d42339?auto=format&fit=crop&q=80&w=256&h=256',
        role: 'store',
      };
    } else {
      mockUser = {
        id: 'usr-cliente-final',
        name: 'Ricardo Oliveira',
        email: 'ricardo.oliveira@gmail.com',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        role: 'customer',
      };
    }
    
    setUser(mockUser);
    localStorage.setItem('casatm_user', JSON.stringify(mockUser));
    setIsLoginModalOpen(false);
    setIsLoggingIn(null);
    
    navigate('/admin');
  };

  const handleFinishOrder = (paymentMethod: PaymentMethodType) => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 6).toUpperCase(),
      items: [...cart],
      total: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0) + 1500,
      status: 'Pendente',
      timestamp: new Date().toISOString(),
      deliveryAddress: userLocation?.address || 'Angola',
      userId: user?.id,
      paymentMethod: paymentMethod
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('casatm_orders', JSON.stringify(updatedOrders));
    setCart([]);
    setShowSuccessOrder(true);
    navigate('/');
    
    setTimeout(() => {
      setShowSuccessOrder(false);
    }, 5000);
  };

  const handleAddReview = (productId: string, review: Review) => {
    setProducts(prev => {
      const updated = prev.map(p => {
        if (p.id === productId) {
          return { ...p, reviews: [review, ...(p.reviews || [])] };
        }
        return p;
      });
      localStorage.setItem('casatm_products', JSON.stringify(updated));
      return updated;
    });
  };

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const handleAIGenerateDesc = async (id: string, name: string, cat: string) => {
    setIsUpdatingCopy(id);
    const newCopy = await generateMarketingCopy(name, cat);
    setProducts(prev => {
      const updated = prev.map(p => p.id === id ? { ...p, description: newCopy } : p);
      localStorage.setItem('casatm_products', JSON.stringify(updated));
      return updated;
    });
    setIsUpdatingCopy(null);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <Layout 
      cartCount={cartCount} 
      user={user} 
      onLogout={handleLogout} 
      onOpenLogin={() => setIsLoginModalOpen(true)}
      userLocation={userLocation}
      onUpdateLocation={handleUpdateLocation}
    >
      {showSuccessOrder && (
        <div className="fixed top-24 right-8 z-[200] animate-in slide-in-from-right-10 duration-500">
          <div className="bg-emerald-600 text-white px-8 py-5 rounded-[32px] shadow-2xl flex items-center gap-4 border-4 border-white">
            <div className="bg-white text-emerald-600 p-2 rounded-full">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="font-bold">Pedido Realizado!</p>
              <p className="text-xs text-emerald-100">Acompanhe no seu painel administrativo.</p>
            </div>
          </div>
        </div>
      )}

      <Routes>
        <Route path="/" element={<div className="space-y-20 pb-20">
          {/* Hero Section */}
          <section className="relative h-[550px] rounded-[48px] overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover scale-105" alt=""/>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/40 to-transparent flex flex-col justify-center px-8 md:px-20 text-white">
              <div className="bg-emerald-500/20 backdrop-blur-md w-fit px-4 py-1.5 rounded-full border border-emerald-400/30 text-emerald-400 font-bold tracking-widest text-[10px] mb-6 uppercase flex items-center gap-2">
                <Globe size={14} /> Direto da Terra Angolana
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 max-w-3xl leading-[1.1]">
                Alimentos Frescos, <br/>
                <span className="text-orange-400">Puros & Nacionais</span>
              </h1>
              <p className="text-emerald-100/80 max-w-lg mb-10 text-lg leading-relaxed">
                Conectamos os melhores produtores de Angola diretamente com restaurantes, lojas e famílias. Qualidade que vem da raiz.
              </p>
              <div className="flex flex-wrap gap-5">
                <button onClick={() => navigate('/market')} className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 px-10 rounded-full w-fit flex items-center gap-3 transition-all hover:gap-5 shadow-2xl shadow-emerald-500/20 active:scale-95">
                  Explorar Produtos <ArrowRight size={22} />
                </button>
                <button onClick={() => setIsRegisterProducerOpen(true)} className="bg-orange-500 hover:bg-orange-400 text-white font-bold py-4 px-10 rounded-full flex items-center gap-3 transition-all border border-orange-400/30 shadow-2xl shadow-orange-500/20 active:scale-95">
                  <Tractor size={22} /> Quero Vender Minha Produção
                </button>
              </div>
            </div>
          </section>

          {/* Featured Farms Section */}
          {userLocation && (
            <section className="bg-emerald-50 p-10 md:p-16 rounded-[60px] border border-emerald-100 animate-in fade-in slide-in-from-bottom-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div>
                  <div className="flex items-center gap-3 text-emerald-600 font-bold text-sm mb-3 uppercase tracking-tighter">
                    <Navigation size={18} /> Sua Região
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold font-display text-emerald-900 leading-tight">Fazendas Próximas</h2>
                  <p className="text-emerald-600/70 text-base mt-2">Baseado na sua localização em <span className="font-bold underline">{userLocation.address || 'Angola'}</span></p>
                </div>
                <button onClick={() => navigate('/farms')} className="text-emerald-700 font-bold flex items-center gap-2 hover:gap-3 transition-all group">
                  Ver todas no mapa <ChevronRight size={20} className="text-emerald-400 group-hover:text-emerald-700" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {nearestFarms.map(farm => {
                  const dist = getDistance(userLocation.lat, userLocation.lng, farm.location.lat, farm.location.lng);
                  return (
                    <div key={farm.id} onClick={() => {setSelectedFarmId(farm.id); navigate('/farms');}} className="bg-white p-8 rounded-[40px] border border-emerald-100 hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer group relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none group-hover:scale-125 transition-transform duration-700">
                        <Warehouse size={120} />
                      </div>
                      <div className="flex justify-between items-start mb-6 relative z-10">
                        <div className="p-4 bg-emerald-100 text-emerald-600 rounded-3xl group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm">
                          <Warehouse size={28}/>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200/50 uppercase tracking-widest">{dist.toFixed(1)} km</span>
                      </div>
                      <div className="relative z-10">
                        <h3 className="font-bold text-slate-900 text-xl mb-1 group-hover:text-emerald-600 transition-colors">{farm.name}</h3>
                        <p className="text-slate-400 text-xs mb-6 flex items-center gap-1.5"><MapPin size={14} className="text-emerald-400" /> {farm.location.address}</p>
                        <div className="flex items-center gap-1.5 text-orange-400 bg-orange-50 w-fit px-3 py-1 rounded-full border border-orange-100">
                          <Star size={14} fill="currentColor"/> <span className="text-slate-700 font-bold text-xs">{farm.rating}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Advantages for Producers Section */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-4">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-2xl text-xs font-bold uppercase tracking-widest mb-6">
                <Tractor size={16} /> Para Agricultores
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8 leading-tight">Seja um Parceiro <br/><span className="text-emerald-600">CasATM</span></h2>
              <div className="space-y-8 mb-10">
                <div className="flex gap-5 group">
                  <div className="bg-emerald-50 text-emerald-600 p-4 rounded-3xl group-hover:bg-emerald-600 group-hover:text-white transition-all"><TrendingUp size={28} /></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">Aumente suas Vendas</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">Aceda a uma rede nacional de compradores, desde restaurantes gourmet a famílias angolanas.</p>
                  </div>
                </div>
                <div className="flex gap-5 group">
                  <div className="bg-emerald-50 text-emerald-600 p-4 rounded-3xl group-hover:bg-emerald-600 group-hover:text-white transition-all"><ShieldCheck size={28} /></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">Pagamentos Seguros</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">Garantia de recebimento via MCX Express e transferências bancárias diretas para sua conta.</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsRegisterProducerOpen(true)}
                className="bg-slate-900 text-white font-bold py-5 px-10 rounded-[28px] hover:bg-emerald-600 transition-all shadow-xl active:scale-95 flex items-center gap-3"
              >
                Registar Minha Fazenda Agora
                <ArrowRight size={20} />
              </button>
            </div>
            <div className="order-1 lg:order-2 relative">
               <div className="absolute -inset-4 bg-emerald-100/50 rounded-[60px] blur-3xl opacity-30 animate-pulse"></div>
               <img 
                 src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800" 
                 className="relative w-full h-[500px] object-cover rounded-[60px] shadow-2xl border-4 border-white" 
                 alt="Farmer"
               />
               <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-[32px] shadow-2xl border border-slate-100 max-w-xs animate-in slide-in-from-left-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-orange-100 p-2 rounded-xl text-orange-600"><Sparkles size={18}/></div>
                    <span className="text-xs font-bold text-slate-900">Sucesso Nacional</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-medium">"Desde que entrei na CasATM, a minha produção de feijão no Huambo esgota em tempo recorde."</p>
                  <p className="text-[10px] font-bold text-emerald-600 mt-2">— Sr. António, Fazenda Mandumbe</p>
               </div>
            </div>
          </section>

          {/* Highlights Section */}
          <section>
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
              <div>
                <h2 className="text-3xl font-bold font-display text-slate-900 flex items-center gap-3">
                  <Sparkles className="text-orange-400" /> Destaques da Semana
                </h2>
                <p className="text-slate-500 mt-2">Produtos frescos colhidos hoje e prontos para entrega.</p>
              </div>
              <button onClick={() => navigate('/market')} className="bg-white border-2 border-slate-100 px-6 py-3 rounded-2xl font-bold text-slate-600 hover:border-emerald-200 hover:text-emerald-600 transition-all">Ver todos produtos</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.slice(0, 4).map(product => {
                const farm = FARMS.find(f => f.id === product.farmId);
                return (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={handleAddToCart} 
                    farmName={farm?.name} 
                    userLocation={userLocation}
                    farmLocation={farm?.location}
                  />
                );
              })}
            </div>
          </section>
        </div>} />
        <Route path="/market" element={<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(product => {
            const farm = FARMS.find(f => f.id === product.farmId);
            return (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={handleAddToCart} 
                farmName={farm?.name} 
                userLocation={userLocation}
                farmLocation={farm?.location}
              />
            );
          })}
        </div>} />
        <Route path="/farms" element={<div className="h-[650px] rounded-[48px] overflow-hidden border border-slate-200 shadow-2xl"><FarmMap farms={FARMS} selectedFarmId={selectedFarmId} onSelectFarm={setSelectedFarmId} userLocation={userLocation} /></div>} />
        <Route path="/admin" element={<Dashboard user={user} orders={orders} products={products} onRegisterStore={handleRegisterStore} userLocation={userLocation} />} />
        <Route path="/checkout" element={<CheckoutView cart={cart} user={user} userLocation={userLocation} onFinishOrder={handleFinishOrder} />} />
        <Route path="/cart" element={<div className="text-center py-32 flex flex-col items-center animate-in fade-in zoom-in-95">
          <div className="bg-emerald-50 p-8 rounded-full mb-8 text-emerald-600">
            <ShoppingBag size={80} />
          </div>
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">Resumo do Carrinho</h2>
          <p className="text-slate-500 mb-10 max-w-md">Você possui {cart.length} tipos de itens prontos para serem entregues diretamente na sua porta.</p>
          <div className="flex gap-4">
            <button onClick={() => navigate('/market')} className="bg-white border-2 border-slate-200 text-slate-600 px-8 py-4 rounded-[24px] font-bold hover:bg-slate-50 transition-all">Continuar Comprando</button>
            <button onClick={() => navigate('/checkout')} className="bg-emerald-600 text-white px-10 py-4 rounded-[24px] font-bold shadow-2xl shadow-emerald-600/20 hover:bg-emerald-700 transition-all active:scale-95">Ir para Checkout</button>
          </div>
        </div>} />
        <Route path="/tracking/:orderId" element={<div className="text-center py-20">Rastreamento em desenvolvimento...</div>} />
        <Route 
          path="/product/:id" 
          element={
            <ProductDetailView 
              products={products} 
              farms={FARMS} 
              onAddToCart={handleAddToCart} 
              onGenerateAIDesc={handleAIGenerateDesc}
              isGeneratingAI={!!isUpdatingCopy}
              orders={orders}
              onAddReview={handleAddReview}
              currentUser={user}
              userLocation={userLocation}
            />
          } 
        />
      </Routes>

      {/* Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-4xl rounded-[48px] shadow-2xl overflow-hidden relative">
            <button onClick={() => setIsLoginModalOpen(false)} className="absolute top-8 right-8 p-3 hover:bg-slate-100 rounded-full text-slate-400 transition-all z-10"><X size={24} /></button>
            <div className="p-8 md:p-16">
              <div className="text-center mb-12">
                <div className="bg-emerald-100 w-20 h-20 rounded-[28px] text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-sm"><UserIcon size={40} /></div>
                <h3 className="text-4xl font-bold text-slate-900 font-display mb-2">Bem-vindo à CasATM</h3>
                <p className="text-slate-500">Escolha como deseja aceder à nossa rede agrícola nacional.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                <button onClick={() => handleLogin('customer')} className="group flex flex-col items-center p-10 rounded-[40px] border-2 border-slate-100 hover:border-emerald-500 bg-slate-50/40 hover:bg-white transition-all shadow-sm hover:shadow-xl">
                  <div className="p-6 rounded-full mb-6 bg-white text-emerald-600 shadow-xl group-hover:scale-110 transition-transform"><User size={48} /></div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Cliente</h4>
                  <p className="text-[10px] text-slate-400 text-center uppercase font-bold tracking-widest leading-relaxed">Consumidor Individual <br/> & Famílias</p>
                </button>
                <button onClick={() => handleLogin('store')} className="group flex flex-col items-center p-10 rounded-[40px] border-2 border-slate-100 hover:border-blue-500 bg-slate-50/40 hover:bg-white transition-all shadow-sm hover:shadow-xl">
                  <div className="p-6 rounded-full mb-6 bg-white text-blue-600 shadow-xl group-hover:scale-110 transition-transform"><StoreIcon size={48} /></div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Comercial</h4>
                  <p className="text-[10px] text-slate-400 text-center uppercase font-bold tracking-widest leading-relaxed">Restaurantes, Lojas <br/> & Revenda</p>
                </button>
                <button onClick={() => handleLogin('producer')} className="group flex flex-col items-center p-10 rounded-[40px] border-2 border-slate-100 hover:border-orange-500 bg-slate-50/40 hover:bg-white transition-all shadow-sm hover:shadow-xl">
                  <div className="p-6 rounded-full mb-6 bg-white text-orange-600 shadow-xl group-hover:scale-110 transition-transform"><Warehouse size={48} /></div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Produtor</h4>
                  <p className="text-[10px] text-slate-400 text-center uppercase font-bold tracking-widest leading-relaxed">Fazenda / Cooperativa <br/> Agrícola</p>
                </button>
              </div>
              <div className="text-center pt-6 border-t border-slate-50">
                <p className="text-sm text-slate-500">Ainda não é um parceiro CasATM? <button onClick={() => {setIsLoginModalOpen(false); setIsRegisterProducerOpen(true);}} className="text-emerald-600 font-bold hover:underline ml-1">Registe sua fazenda aqui</button></p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Producer Registration Modal */}
      {isRegisterProducerOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-emerald-950/80 backdrop-blur-xl animate-in fade-in duration-500">
          <div className="bg-white w-full max-w-2xl rounded-[48px] shadow-2xl overflow-hidden relative">
            <button onClick={() => setIsRegisterProducerOpen(false)} className="absolute top-8 right-8 p-3 hover:bg-slate-100 rounded-full text-slate-400 transition-all z-10"><X size={24} /></button>
            
            <div className="grid grid-cols-1 md:grid-cols-12">
               <div className="md:col-span-12 p-8 md:p-16">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="bg-orange-100 p-4 rounded-3xl text-orange-600 shadow-sm"><Tractor size={36} /></div>
                    <div>
                      <h3 className="text-3xl font-bold text-slate-900 font-display leading-tight">Registe sua Fazenda</h3>
                      <p className="text-slate-500 text-sm">Junte-se à maior rede de produção nacional.</p>
                    </div>
                  </div>

                  <form onSubmit={handleProducerRegistration} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Nome da Fazenda</label>
                        <input 
                          type="text" 
                          required
                          value={producerForm.farmName}
                          onChange={e => setProducerForm({...producerForm, farmName: e.target.value})}
                          placeholder="Ex: Fazenda Santa Clara" 
                          className="w-full bg-slate-50 border border-slate-100 rounded-[20px] py-4 px-5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Responsável</label>
                        <input 
                          type="text" 
                          required
                          value={producerForm.ownerName}
                          onChange={e => setProducerForm({...producerForm, ownerName: e.target.value})}
                          placeholder="Seu nome completo" 
                          className="w-full bg-slate-50 border border-slate-100 rounded-[20px] py-4 px-5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all" 
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Localização (Província/Município)</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          required
                          value={producerForm.location}
                          onChange={e => setProducerForm({...producerForm, location: e.target.value})}
                          placeholder="Ex: Huambo, Cachiungo" 
                          className="w-full bg-slate-50 border border-slate-100 rounded-[20px] py-4 pl-12 pr-5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all" 
                        />
                        <MapPin className="absolute left-4 top-4 text-emerald-400" size={20} />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">O que você produz?</label>
                      <select 
                        className="w-full bg-slate-50 border border-slate-100 rounded-[20px] py-4 px-5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all appearance-none"
                        value={producerForm.cultureType}
                        onChange={e => setProducerForm({...producerForm, cultureType: e.target.value})}
                      >
                        <option>Grãos (Milho, Feijão, Soja)</option>
                        <option>Tubérculos (Batata, Mandioca)</option>
                        <option>Frutas Tropicais</option>
                        <option>Hortícolas</option>
                        <option>Proteína Animal (Gado, Aves)</option>
                      </select>
                    </div>

                    <div className="bg-emerald-50 p-6 rounded-[32px] border border-emerald-100 flex items-start gap-4">
                      <div className="bg-white p-2 rounded-xl text-emerald-600 shadow-sm"><ShieldCheck size={20} /></div>
                      <p className="text-[11px] text-emerald-800 leading-relaxed font-medium">Ao submeter, nossa equipe técnica entrará em contacto para verificar os padrões de qualidade da sua produção.</p>
                    </div>

                    <button 
                      type="submit"
                      disabled={!!isLoggingIn}
                      className="w-full bg-emerald-600 text-white font-bold py-5 rounded-[24px] shadow-2xl shadow-emerald-600/20 hover:bg-emerald-700 transition-all active:scale-95 flex items-center justify-center gap-3"
                    >
                      {isLoggingIn === 'producer' ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <>Finalizar Registo de Parceiro <ArrowRight size={20} /></>
                      )}
                    </button>
                  </form>
               </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

const App: React.FC = () => <HashRouter><AppContent /></HashRouter>;
export default App;
