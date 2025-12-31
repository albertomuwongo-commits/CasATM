
export type UserRole = 'store' | 'producer' | 'customer';

export type PaymentMethodType = 'mcx_express' | 'bank_transfer' | 'cash_on_delivery';

export interface StoreDetails {
  name: string;
  type: 'Restaurante' | 'Supermercado' | 'Mercado Local' | 'Revenda' | 'Outro';
  address: string;
  nif: string;
  phone: string;
  offersDelivery?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  farmId?: string; // ID da fazenda vinculada para produtores
  storeDetails?: StoreDetails; // Detalhes da loja para perfis comerciais
}

export interface UserLocation {
  lat: number;
  lng: number;
  address?: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ProductNutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
}

export interface Product {
  id: string;
  name: string;
  category: 'Vegetais' | 'Frutas' | 'Grãos' | 'Proteína' | 'Culturais' | 'Florestal' | 'Outros';
  price: number;
  unit: string;
  image: string;
  gallery?: string[];
  description: string;
  farmId: string;
  stock: number;
  reviews?: Review[];
  nutrition?: ProductNutrition;
}

export interface Farm {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  contact: {
    phone: string;
    email: string;
    whatsapp?: string;
  };
  rating: number;
  products: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Pendente' | 'Processando' | 'Em Entrega' | 'Entregue';
  timestamp: string;
  deliveryAddress: string;
  userId?: string; // ID do utilizador (Loja ou Cliente) que realizou o pedido
  paymentMethod: PaymentMethodType;
}

export enum AppRoute {
  HOME = 'home',
  MARKET = 'market',
  FARMS = 'farms',
  CART = 'cart',
  ADMIN = 'admin',
  CHECKOUT = 'checkout'
}
