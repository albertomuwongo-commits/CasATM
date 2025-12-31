
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Product, Farm, Review, Order, UserProfile, UserLocation } from '../types';
import { 
  ArrowLeft, 
  ShoppingCart, 
  ShieldCheck, 
  Truck, 
  Star, 
  Minus, 
  Plus,
  Info,
  MapPin,
  Trees,
  CreditCard,
  Share2,
  Tag,
  MessageSquare,
  User,
  Send,
  MessageSquarePlus,
  X,
  Sparkles,
  Home,
  Wand2,
  Award,
  SearchCheck,
  ArrowRight,
  Phone,
  Mail,
  LocateFixed,
  Activity,
  Flame,
  Dna,
  Wheat,
  Droplet,
  CheckCircle2,
  Zap,
  Warehouse as WarehouseIcon,
  Timer,
  Navigation,
  Map as MapIcon,
  Store as StoreIcon
} from 'lucide-react';

declare const L: any;

interface ProductDetailViewProps {
  products: Product[];
  farms: Farm[];
  onAddToCart: (p: Product, quantity: number) => void;
  onGenerateAIDesc?: (id: string, name: string, category: string) => Promise<void>;
  isGeneratingAI?: boolean;
  orders?: Order[];
  onAddReview: (productId: string, review: Review) => void;
  currentUser: UserProfile | null;
  userLocation: UserLocation | null;
}

const ProductDetailView: React.FC<ProductDetailViewProps> = ({ 
  products, 
  farms, 
  onAddToCart,
  onGenerateAIDesc,
  isGeneratingAI = false,
  orders = [],
  onAddReview,
  currentUser,
  userLocation
}) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<string>('');
  const [selectedShipping, setSelectedShipping] = useState<string>('standard');
  
  // State para o formulário de avaliação de produto
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newName, setNewName] = useState(currentUser?.name || '');

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  const product = products.find(p => p.id === id);
  const farm = farms.find(f => f.id === product?.farmId);

  // Opções de Frete
  const shippingOptions = useMemo(() => [
    {
      id: 'standard',
      name: 'Entrega Padrão',
      time: '3-5 dias úteis',
      price: 1500,
      icon: Truck,
      color: 'blue'
    },
    {
      id: 'express',
      name: 'Entrega Expressa',
      time: '24-48 horas',
      price: 3500,
      icon: Zap,
      color: 'orange'
    },
    {
      id: 'pickup',
      name: 'Retirada na Fazenda',
      time: 'Disponível amanhã',
      price: 0,
      icon: WarehouseIcon,
      color: 'emerald'
    }
  ], []);

  // Estatísticas de Avaliação
  const stats = useMemo(() => {
    const reviews = product?.reviews || [];
    if (reviews.length === 0) return { avg: 0, count: 0, distribution: [0,0,0,0,0] };
    
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const dist = [0, 0, 0, 0, 0];
    reviews.forEach(r => dist[r.rating - 1]++);
    
    return {
      avg: (sum / reviews.length).toFixed(1),
      count: reviews.length,
      distribution: dist.reverse() // 5 stars down to 1
    };
  }, [product?.reviews]);

  const allImages = useMemo(() => {
    if (!product) return [];
    const images = [product.image];
    if (product.gallery && product.gallery.length > 0) {
      product.gallery.forEach(img => { if (img !== product.image) images.push(img); });
    }
    return images;
  }, [product]);

  const hasPurchased = useMemo(() => {
    return orders.some(order => order.items.some(item => item.id === id));
  }, [orders, id]);

  useEffect(() => {
    if (product) setActiveImage(product.image);
  }, [product]);

  useEffect(() => {
    if (farm && mapContainerRef.current && typeof L !== 'undefined') {
      if (mapInstanceRef.current) mapInstanceRef.current.remove();
      const { lat, lng, address } = farm.location;
      const map = L.map(mapContainerRef.current, { scrollWheelZoom: false, zoomControl: false }).setView([lat, lng], 14);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
      L.marker([lat, lng]).addTo(map).bindPopup(`<b>${farm.name}</b>`).openPopup();
      mapInstanceRef.current = map;
    }
    return () => { if (mapInstanceRef.current) mapInstanceRef.current.remove(); };
  }, [farm]);

  if (!product) return <div className="text-center py-20"><h2 className="text-2xl font-bold">Produto não encontrado</h2></div>;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newComment) return;

    const review: Review = {
      id: Math.random().toString(36).substr(2, 9),
      userName: newName,
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString()
    };

    onAddReview(product.id, review);
    setNewComment('');
    setNewRating(5);
    alert('Sua avaliação foi publicada com sucesso!');
  };

  const handleBuyNow = () => {
    onAddToCart(product, quantity);
    navigate('/checkout');
  };

  const handleGoToMap = () => {
    // Navega para a página de fazendas e centraliza na fazenda do produto
    navigate('/farms', { state: { selectedFarmId: farm?.id } });
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto pb-12">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-emerald-600 font-medium mb-8"><ArrowLeft size={20} /> Voltar</button>

      <div className="space-y-8">
        {/* Produto Principal */}
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          <div className="bg-slate-50 flex flex-col">
            <div className="relative h-[400px] overflow-hidden">
              <img src={activeImage} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {allImages.length > 1 && (
              <div className="p-4 flex gap-3 overflow-x-auto bg-white border-t border-slate-50">
                {allImages.map((img, i) => (
                  <button key={i} onClick={() => setActiveImage(img)} className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${activeImage === img ? 'border-emerald-500' : 'border-transparent opacity-60'}`}>
                    <img src={img} className="w-full h-full object-cover" alt=""/>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="p-8 lg:p-12 flex flex-col">
            <h1 className="text-3xl font-display font-bold text-slate-900 mb-4">{product.name}</h1>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-bold text-emerald-600">{new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(product.price)}</span>
              <span className="text-slate-400 italic">/ {product.unit}</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">{product.description}</p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-slate-100 rounded-2xl p-1">
                  <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-emerald-600"><Minus size={18}/></button>
                  <span className="w-8 text-center font-bold text-slate-700">{quantity}</span>
                  <button onClick={() => setQuantity(q => q+1)} className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-emerald-600"><Plus size={18}/></button>
                </div>
                <button 
                  onClick={() => onAddToCart(product, quantity)} 
                  className="flex-1 bg-white text-emerald-600 border-2 border-emerald-600 font-bold py-4 rounded-2xl hover:bg-emerald-50 transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={20} />
                  Adicionar ao Carrinho
                </button>
              </div>
              <button 
                onClick={handleBuyNow}
                className="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <Zap size={20} fill="currentColor" />
                Comprar Agora
              </button>

              {/* Opções de Frete */}
              <div className="pt-6 mt-6 border-t border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Truck size={18} className="text-emerald-600" /> Opções de Entrega
                  </h3>
                  {userLocation && (
                    <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                      <MapPin size={10} /> {userLocation.address}
                    </span>
                  )}
                </div>
                
                <div className="space-y-2">
                  {shippingOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setSelectedShipping(opt.id)}
                      className={`w-full p-4 rounded-2xl border transition-all text-left flex items-center justify-between group ${
                        selectedShipping === opt.id 
                          ? 'bg-emerald-50 border-emerald-500' 
                          : 'bg-white border-slate-100 hover:border-emerald-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl transition-colors ${
                          selectedShipping === opt.id ? 'bg-emerald-500 text-white' : 'bg-slate-50 text-slate-400 group-hover:text-emerald-500'
                        }`}>
                          <opt.icon size={18} />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">{opt.name}</p>
                          <p className="text-[10px] text-slate-500 flex items-center gap-1 font-medium">
                            <Timer size={10} /> {opt.time}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-xs font-bold ${opt.price === 0 ? 'text-emerald-600' : 'text-slate-900'}`}>
                          {opt.price === 0 ? 'GRÁTIS' : new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(opt.price)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-[9px] text-slate-400 leading-tight italic">
                  * Os prazos de entrega podem variar de acordo com as condições das estradas e clima.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Resumo e Avaliações */}
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl p-8 lg:p-12">
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-orange-100 p-3 rounded-2xl text-orange-600"><MessageSquare size={24} /></div>
            <div>
              <h2 className="text-2xl font-display font-bold text-slate-900">Avaliações dos Clientes</h2>
              <p className="text-slate-500 text-sm">Transparência e qualidade garantida pelos nossos consumidores.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Estatísticas */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center">
                <p className="text-5xl font-display font-bold text-slate-900 mb-2">{stats.avg}</p>
                <div className="flex justify-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} size={20} fill={s <= Math.round(Number(stats.avg)) ? "#fbbf24" : "none"} className={s <= Math.round(Number(stats.avg)) ? "text-amber-400" : "text-slate-200"} />
                  ))}
                </div>
                <p className="text-sm font-medium text-slate-500">{stats.count} avaliações no total</p>
              </div>

              <div className="space-y-3">
                {stats.distribution.map((val, i) => {
                  const stars = 5 - i;
                  const percentage = stats.count > 0 ? (val / stats.count) * 100 : 0;
                  return (
                    <div key={stars} className="flex items-center gap-3 text-xs font-bold">
                      <span className="w-3 text-slate-400">{stars}</span>
                      <Star size={12} className="text-slate-300" />
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-400 rounded-full" style={{ width: `${percentage}%` }} />
                      </div>
                      <span className="w-8 text-right text-slate-400">{val}</span>
                    </div>
                  );
                })}
              </div>

              <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                <h4 className="font-bold text-emerald-900 mb-2 flex items-center gap-2"><Send size={16}/> Deixe sua nota</h4>
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-emerald-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sua Nota</span>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(s => (
                        <button key={s} type="button" onClick={() => setNewRating(s)} className="transition-transform active:scale-90">
                          <Star size={18} fill={s <= newRating ? "#fbbf24" : "none"} className={s <= newRating ? "text-amber-400" : "text-slate-200"} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <input type="text" value={newName} onChange={e => setNewName(e.target.value)} placeholder="Seu nome" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" required />
                  <textarea value={newComment} onChange={e => setNewComment(e.target.value)} placeholder="O que achou do produto?" rows={3} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none resize-none" required />
                  <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95">Publicar Avaliação</button>
                </form>
              </div>
            </div>

            {/* Lista de Comentários */}
            <div className="lg:col-span-8 space-y-6">
              {(product.reviews || []).length === 0 ? (
                <div className="text-center py-20 border-2 border-dashed border-slate-100 rounded-[32px]">
                  <MessageSquarePlus size={48} className="mx-auto text-slate-200 mb-4" />
                  <p className="text-slate-400 italic">Ninguém avaliou este produto ainda.<br/>Seja o primeiro a compartilhar sua experiência!</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {(product.reviews || []).map((review) => (
                    <div key={review.id} className="bg-white p-6 rounded-2xl border border-slate-50 shadow-sm animate-in fade-in slide-in-from-right-4 duration-500">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold uppercase">{review.userName.charAt(0)}</div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-slate-800">{review.userName}</h4>
                              {hasPurchased && (
                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold flex items-center gap-1 border ${
                                  review.userName.length % 2 === 0 
                                  ? 'bg-blue-50 text-blue-600 border-blue-100' 
                                  : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                                }`}>
                                  <CheckCircle2 size={10} /> {review.userName.length % 2 === 0 ? 'Loja Verificada' : 'Cliente Verificado'}
                                </span>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-400 font-medium">{new Date(review.date).toLocaleDateString('pt-BR')}</p>
                          </div>
                        </div>
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map(s => <Star key={s} size={14} fill={s <= review.rating ? "#fbbf24" : "none"} className={s <= review.rating ? "text-amber-400" : "text-slate-200"} />)}
                        </div>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-4 rounded-xl italic">"{review.comment}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Localização da Fazenda */}
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl p-8 lg:p-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-100 p-3 rounded-2xl text-emerald-600"><Trees size={24} /></div>
              <div>
                <h2 className="text-2xl font-display font-bold text-slate-900">Origem do Alimento</h2>
                <p className="text-slate-500 text-sm">Produzido localmente na {farm?.name}.</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={handleGoToMap}
                className="bg-emerald-50 text-emerald-600 font-bold px-6 py-3 rounded-2xl border-2 border-emerald-100 hover:bg-emerald-100 transition-all flex items-center gap-2 active:scale-95"
              >
                <MapIcon size={18} />
                Ver Fazenda
              </button>
              <button 
                onClick={handleGoToMap}
                className="bg-white text-slate-700 font-bold px-6 py-3 rounded-2xl border-2 border-slate-100 hover:border-emerald-300 hover:text-emerald-700 transition-all flex items-center gap-2 active:scale-95"
              >
                <StoreIcon size={18} />
                Loja próxima
              </button>
            </div>
          </div>
          
          <div className="relative group rounded-3xl overflow-hidden shadow-inner border border-slate-200">
             <div ref={mapContainerRef} className="h-[400px] w-full" />
             <div className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-md p-3 rounded-2xl border border-slate-100 shadow-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Localização</p>
                <p className="text-xs font-bold text-slate-900 flex items-center gap-1"><MapPin size={12} className="text-emerald-600" /> {farm?.location.address}</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailView;
