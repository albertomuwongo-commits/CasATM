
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
  User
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
  const [isLoggingIn, setIsLoggingIn] = useState<UserRole | null>(null);
  const [selectedFarmId, setSelectedFarmId] = useState<string | null>(null);
  const [showSuccessOrder, setShowSuccessOrder] = useState(false);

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
        <Route path="/" element={<div className="space-y-12">
          <section className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt=""/>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/80 to-transparent flex flex-col justify-center px-8 md:px-16 text-white">
              <span className="text-emerald-400 font-bold tracking-widest text-sm mb-4 uppercase">Direto da Terra Angolana</span>
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 max-w-2xl leading-tight">Alimentos Frescos, <br/><span className="text-orange-400">Puros & Nacionais</span></h1>
              <div className="flex gap-4">
                <button onClick={() => navigate('/market')} className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 px-8 rounded-full w-fit flex items-center gap-2 transition-all hover:gap-4 shadow-xl">Explorar Produtos <ArrowRight size={20} /></button>
                <button onClick={() => navigate('/farms')} className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold py-3 px-8 rounded-full flex items-center gap-2 transition-all border border-white/30">Ver Fazendas no Mapa</button>
              </div>
            </div>
          </section>

          {userLocation && (
            <section className="bg-emerald-50 p-8 rounded-[40px] border border-emerald-100 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold font-display text-emerald-900 flex items-center gap-2"><Navigation className="text-emerald-600" /> Fazendas Próximas a Você</h2>
                  <p className="text-emerald-600 text-sm">Baseado na sua localização em {userLocation.address || 'Angola'}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {nearestFarms.map(farm => {
                  const dist = getDistance(userLocation.lat, userLocation.lng, farm.location.lat, farm.location.lng);
                  return (
                    <div key={farm.id} onClick={() => {setSelectedFarmId(farm.id); navigate('/farms');}} className="bg-white p-6 rounded-[32px] border border-emerald-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group">
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-colors"><Warehouse size={24}/></div>
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">{dist.toFixed(1)} km de distância</span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-lg mb-1">{farm.name}</h3>
                      <p className="text-slate-400 text-xs mb-4 flex items-center gap-1"><MapPin size={12}/> {farm.location.address}</p>
                      <div className="flex items-center gap-1 text-orange-400">
                        <Star size={14} fill="currentColor"/> <span className="text-slate-700 font-bold text-sm">{farm.rating}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold font-display text-slate-800 flex items-center gap-2"><Sparkles className="text-orange-400" /> Destaques da Semana</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
        <Route path="/farms" element={<div className="h-[600px] rounded-3xl overflow-hidden border border-slate-200 shadow-xl"><FarmMap farms={FARMS} selectedFarmId={selectedFarmId} onSelectFarm={setSelectedFarmId} userLocation={userLocation} /></div>} />
        <Route path="/admin" element={<Dashboard user={user} orders={orders} products={products} onRegisterStore={handleRegisterStore} userLocation={userLocation} />} />
        <Route path="/checkout" element={<CheckoutView cart={cart} user={user} userLocation={userLocation} onFinishOrder={handleFinishOrder} />} />
        <Route path="/cart" element={<div className="text-center py-20 flex flex-col items-center">
          <ShoppingBag size={64} className="text-slate-200 mb-4" />
          <h2 className="text-2xl font-bold">Resumo do Carrinho</h2>
          <p className="text-slate-500 mb-8">Você possui {cart.length} tipos de itens no seu carrinho.</p>
          <button onClick={() => navigate('/checkout')} className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all">Ir para Checkout</button>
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
          <div className="bg-white w-full max-w-4xl rounded-[40px] shadow-2xl overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                  <div className="bg-emerald-100 p-4 rounded-3xl text-emerald-600"><UserIcon size={32} /></div>
                  <div><h3 className="text-3xl font-bold text-slate-900 font-display">Bem-vindo à CasATM</h3><p className="text-slate-500 text-sm">Como deseja acessar a plataforma hoje?</p></div>
                </div>
                <button onClick={() => setIsLoginModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-all"><X size={24} /></button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <button onClick={() => handleLogin('customer')} className="group flex flex-col items-center p-8 rounded-[32px] border-2 border-slate-100 hover:border-emerald-500 bg-slate-50/30 hover:bg-white transition-all">
                  <div className="p-5 rounded-full mb-6 bg-white text-emerald-600 shadow-xl group-hover:scale-110 transition-transform"><User size={40} /></div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Cliente</h4>
                  <p className="text-[10px] text-slate-400 text-center uppercase font-bold tracking-widest">Consumidor Individual</p>
                </button>
                <button onClick={() => handleLogin('store')} className="group flex flex-col items-center p-8 rounded-[32px] border-2 border-slate-100 hover:border-blue-500 bg-slate-50/30 hover:bg-white transition-all">
                  <div className="p-5 rounded-full mb-6 bg-white text-blue-600 shadow-xl group-hover:scale-110 transition-transform"><StoreIcon size={40} /></div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Loja</h4>
                  <p className="text-[10px] text-slate-400 text-center uppercase font-bold tracking-widest">Estabelecimento / Revenda</p>
                </button>
                <button onClick={() => handleLogin('producer')} className="group flex flex-col items-center p-8 rounded-[32px] border-2 border-slate-100 hover:border-orange-500 bg-slate-50/30 hover:bg-white transition-all">
                  <div className="p-5 rounded-full mb-6 bg-white text-orange-600 shadow-xl group-hover:scale-110 transition-transform"><Warehouse size={40} /></div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Produtor</h4>
                  <p className="text-[10px] text-slate-400 text-center uppercase font-bold tracking-widest">Fazenda / Cooperativa</p>
                </button>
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
