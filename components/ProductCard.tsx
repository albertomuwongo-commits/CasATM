
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, UserLocation } from '../types';
import { Plus, Tag, ShieldCheck, Eye, MapPin } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  farmName?: string;
  userLocation?: UserLocation | null;
  farmLocation?: { lat: number; lng: number };
}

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

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, farmName, userLocation, farmLocation }) => {
  const navigate = useNavigate();

  const distance = userLocation && farmLocation 
    ? getDistance(userLocation.lat, userLocation.lng, farmLocation.lat, farmLocation.lng)
    : null;

  return (
    <div 
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-white rounded-2xl border border-slate-100 overflow-hidden group hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-300 flex flex-col h-full cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg text-[10px] font-bold text-emerald-700 border border-emerald-100 flex items-center gap-1">
            <Tag size={12} />
            {product.category.toUpperCase()}
          </span>
          {distance !== null && (
            <span className="bg-emerald-600 px-2 py-1 rounded-lg text-[10px] font-bold text-white shadow-lg flex items-center gap-1">
              <MapPin size={10} />
              {distance.toFixed(1)} km
            </span>
          )}
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-slate-900 text-lg leading-tight group-hover:text-emerald-600 transition-colors">{product.name}</h3>
        </div>
        
        {farmName && (
          <p className="text-slate-400 text-xs mb-2 flex items-center gap-1">
            <ShieldCheck size={12} className="text-emerald-500" />
            {farmName}
          </p>
        )}
        
        <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/product/${product.id}`);
          }}
          className="mb-4 w-full py-2 bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-600 text-xs font-bold rounded-xl border border-slate-100 hover:border-emerald-100 flex items-center justify-center gap-2 transition-all"
        >
          <Eye size={14} />
          Ver Detalhes
        </button>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider">Preço por {product.unit}</span>
            <span className="text-xl font-bold text-emerald-600">
              {new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(product.price)}
            </span>
          </div>
          
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-xl shadow-lg shadow-emerald-100 transition-all active:scale-95"
            title="Adicionar ao carrinho"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
