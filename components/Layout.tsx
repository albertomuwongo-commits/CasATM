
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppRoute, UserProfile, UserLocation } from '../types';
import { 
  Sprout, 
  Store, 
  MapPin, 
  ShoppingCart, 
  Settings, 
  User,
  Search,
  Menu,
  X,
  LogOut,
  ChevronDown,
  Package,
  LocateFixed,
  Search as SearchIcon,
  Navigation,
  Tractor
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  cartCount: number;
  user: UserProfile | null;
  onLogout: () => void;
  onOpenLogin: () => void;
  userLocation: UserLocation | null;
  onUpdateLocation: (loc: UserLocation) => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  cartCount, 
  user, 
  onLogout, 
  onOpenLogin,
  userLocation,
  onUpdateLocation
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = React.useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [addressInput, setAddressInput] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: '/', label: 'Início', icon: Store },
    { id: '/market', label: 'Produtos', icon: Sprout },
    { id: '/farms', label: 'Fazendas', icon: MapPin },
    { id: '/admin', label: 'Painel', icon: Settings },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const handleGetGPSLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        onUpdateLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          address: 'Localização Atual'
        });
        setIsLocationModalOpen(false);
      }, (error) => {
        alert('Não foi possível obter sua localização. Verifique as permissões.');
      });
    }
  };

  const handleManualLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressInput) return;
    
    // Simulação de geocoding simplificada para Angola
    const coords: Record<string, {lat: number, lng: number}> = {
      'luanda': { lat: -8.839, lng: 13.289 },
      'benguela': { lat: -12.578, lng: 13.407 },
      'huambo': { lat: -12.776, lng: 15.733 },
      'luena': { lat: -11.783, lng: 19.917 },
      'malanje': { lat: -9.540, lng: 16.341 },
      'huila': { lat: -14.917, lng: 13.500 },
      'lubango': { lat: -14.917, lng: 13.500 },
    };

    const key = addressInput.toLowerCase().trim();
    const result = coords[key] || { lat: -12.35, lng: 17.5 }; // Default to center of Angola if unknown
    
    onUpdateLocation({
      ...result,
      address: addressInput
    });
    setIsLocationModalOpen(false);
    setAddressInput('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Location Bar */}
      <div className="bg-emerald-950 text-white px-4 md:px-8 py-2 flex items-center justify-center gap-4 text-[10px] md:text-xs font-medium">
        <div className="flex items-center gap-2">
          <Navigation size={12} className="text-emerald-400" />
          <span>{userLocation ? `Entregando em: ${userLocation.address}` : 'Defina sua localização para ver fazendas próximas'}</span>
        </div>
        <button 
          onClick={() => setIsLocationModalOpen(true)}
          className="text-emerald-400 hover:text-white underline transition-colors"
        >
          {userLocation ? 'Mudar' : 'Definir Agora'}
        </button>
        <span className="hidden md:inline text-emerald-800">|</span>
        <button onClick={() => onOpenLogin()} className="hidden md:flex items-center gap-1.5 text-emerald-400 hover:text-white transition-colors">
          <Tractor size={12} />
          Seja um Produtor Parceiro
        </button>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-emerald-100 px-4 md:px-8 py-4 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => navigate('/')}
        >
          <div className="bg-emerald-600 p-2 rounded-xl text-white group-hover:bg-emerald-500 transition-colors">
            <Sprout size={24} />
          </div>
          <span className="text-xl font-bold font-display text-emerald-900 tracking-tight">
            Cas<span className="text-emerald-600">ATM</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`flex items-center gap-2 text-sm font-medium transition-colors relative ${
                isActive(item.id) ? 'text-emerald-600' : 'text-slate-600 hover:text-emerald-600'
              }`}
            >
              <item.icon size={18} />
              {item.label}
              {isActive(item.id) && (
                <span className="absolute -bottom-5 left-0 right-0 h-0.5 bg-emerald-600 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <button 
            onClick={() => navigate('/cart')}
            className="relative p-2 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-all"
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Auth Section */}
          <div className="relative">
            {user ? (
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-1 pl-2 bg-white border border-slate-200 rounded-full hover:shadow-md transition-all group"
              >
                <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover border border-emerald-100" />
                <div className="hidden md:block text-left mr-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Olá,</p>
                  <p className="text-xs font-bold text-slate-700 truncate max-w-[80px]">{user.name.split(' ')[0]}</p>
                </div>
                <ChevronDown size={14} className={`text-slate-400 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
              </button>
            ) : (
              <button 
                onClick={onOpenLogin}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-full text-sm font-bold transition-all shadow-lg shadow-emerald-100 active:scale-95"
              >
                <User size={18} />
                <span className="hidden md:inline">Entrar</span>
              </button>
            )}

            {/* User Dropdown Menu */}
            {isUserMenuOpen && user && (
              <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-4 bg-emerald-50/50 border-b border-emerald-50">
                  <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
                  <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                </div>
                <div className="p-2">
                  <button onClick={() => { setIsUserMenuOpen(false); navigate('/admin'); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                    <Package size={18} className="text-emerald-600" />
                    Meus Pedidos
                  </button>
                  <div className="h-px bg-slate-50 my-1" />
                  <button 
                    onClick={() => { setIsUserMenuOpen(false); onLogout(); }} 
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                  >
                    <LogOut size={18} />
                    Sair da Conta
                  </button>
                </div>
              </div>
            )}
          </div>

          <button className="md:hidden text-slate-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Location Modal */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-slate-900">Onde você está?</h3>
              <button onClick={() => setIsLocationModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24}/></button>
            </div>
            
            <p className="text-slate-500 text-sm mb-8">Defina sua localização para calcularmos as rotas e fazendas mais próximas de você.</p>
            
            <button 
              onClick={handleGetGPSLocation}
              className="w-full bg-emerald-50 text-emerald-600 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 mb-6 hover:bg-emerald-100 transition-all"
            >
              <LocateFixed size={20} />
              Usar minha localização atual (GPS)
            </button>
            
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
              <div className="relative flex justify-center text-xs uppercase font-bold text-slate-300"><span className="bg-white px-2 tracking-widest">ou digite sua cidade</span></div>
            </div>

            <form onSubmit={handleManualLocation} className="space-y-4">
              <div className="relative">
                <input 
                  type="text" 
                  value={addressInput}
                  onChange={(e) => setAddressInput(e.target.value)}
                  placeholder="Ex: Benguela, Luanda, Huambo..." 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
                <SearchIcon className="absolute left-4 top-4 text-slate-400" size={18} />
              </div>
              <button 
                type="submit"
                className="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all"
              >
                Confirmar Localidade
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-emerald-900 text-emerald-50 py-16 px-8 rounded-t-[48px] mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Sprout className="text-emerald-400" size={32} />
              <span className="text-2xl font-bold font-display">CasATM</span>
            </div>
            <p className="text-emerald-200/60 text-sm leading-relaxed mb-6">
              Revolucionando o comércio agrícola nacional, conectando o campo diretamente à sua mesa em toda Angola.
            </p>
            <div className="flex gap-4">
               {/* Social Icons would go here */}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-white">Negócios</h4>
            <ul className="space-y-4 text-sm text-emerald-200/70">
              <li><button onClick={onOpenLogin} className="hover:text-emerald-400 transition-colors">Seja um Produtor</button></li>
              <li><button onClick={onOpenLogin} className="hover:text-emerald-400 transition-colors">Venda em Atacado</button></li>
              <li><button onClick={() => navigate('/farms')} className="hover:text-emerald-400 transition-colors">Mapa de Produção</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-white">Ajuda</h4>
            <ul className="space-y-4 text-sm text-emerald-200/70">
              <li className="hover:text-emerald-400 cursor-pointer transition-colors">Prazos de Entrega</li>
              <li className="hover:text-emerald-400 cursor-pointer transition-colors">Política de Qualidade</li>
              <li className="hover:text-emerald-400 cursor-pointer transition-colors">Suporte ao Cliente</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-white">Escritório</h4>
            <ul className="space-y-4 text-sm text-emerald-200/70">
              <li className="flex items-center gap-2"><MapPin size={16} /> Luena, Angola</li>
              <li className="flex items-center gap-2"><Store size={16} /> Benguela Hub</li>
              <li className="text-emerald-400 font-bold">contato@casatm.com.ao</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-emerald-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-emerald-400">
          <p>© 2024 CasATM Angola. Alimentando o futuro.</p>
          <div className="flex gap-6 opacity-60">
            <span>Privacidade</span>
            <span>Termos</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
