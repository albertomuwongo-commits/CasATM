
import { Product, Farm } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  // Cereais e Grãos
  {
    id: 'p1',
    name: 'Milho Amarelo Premium',
    category: 'Grãos',
    price: 350,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1596733430284-f742e00ae91a?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1596733430284-f742e00ae91a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1551727041-5b347d65b633?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1601648764658-cf37e8c89b70?auto=format&fit=crop&q=80&w=1200'
    ],
    description: 'Grãos amarelos selecionados de alta qualidade. Preço direto do produtor (equivalente a 17.500 Kz por saca de 50kg).',
    farmId: 'f10',
    stock: 1200,
    nutrition: { calories: 86, protein: 3.2, carbs: 19, fat: 1.2, fiber: 2.7 }
  },
  {
    id: 'p_milho_branco',
    name: 'Milho Branco Nacional',
    category: 'Grãos',
    price: 320,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1536633310979-b864bad0f297?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1613728913123-97d18ce92645?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Milho branco puro, ideal para a produção de fuba de primeira. Preço de atacado direto das fazendas do centro-sul.',
    farmId: 'f8',
    stock: 2500,
    nutrition: { calories: 91, protein: 3.4, carbs: 20, fat: 1.1, fiber: 2.4 }
  },
  {
    id: 'p_feijao_manteiga',
    name: 'Feijão Manteiga Nacional',
    category: 'Grãos',
    price: 1650,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1585914924626-45adac9e6242?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1585914924626-45adac9e6242?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1528750955923-30c7143644a4?auto=format&fit=crop&q=80&w=1200'
    ],
    description: 'Feijão manteiga de textura cremosa e cozedura rápida. Produzido nas terras férteis de Malanje.',
    farmId: 'f11',
    stock: 500,
    nutrition: { calories: 333, protein: 23, carbs: 60, fat: 0.8, fiber: 15 }
  },
  {
    id: 'p_feijao_macunde',
    name: 'Feijão Macunde Selecionado',
    category: 'Grãos',
    price: 1400,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=1200',
    description: 'Feijão Macunde (nhemba) fresco, rico em ferro e proteínas. Ideal para acompanhamentos tradicionais.',
    farmId: 'f5',
    stock: 800,
    nutrition: { calories: 340, protein: 24, carbs: 60, fat: 1.2, fiber: 11 }
  },
  {
    id: 'p_feijao_catarino',
    name: 'Feijão Catarino Premium',
    category: 'Grãos',
    price: 1800,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1551462147-37885abb3e4a?auto=format&fit=crop&q=80&w=1200',
    description: 'Feijão Catarino rajado de alta qualidade. Conhecido pelo seu sabor intenso e caldo grosso.',
    farmId: 'f8',
    stock: 450,
    nutrition: { calories: 335, protein: 22, carbs: 61, fat: 0.9, fiber: 14 }
  },
  {
    id: 'p_feijao_cutelinho',
    name: 'Feijão Cutelinho',
    category: 'Grãos',
    price: 1550,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=1200',
    description: 'Variedade Cutelinho de pequena dimensão mas grande valor nutricional. Produzido por cooperativas locais.',
    farmId: 'f6',
    stock: 350,
    nutrition: { calories: 330, protein: 21, carbs: 62, fat: 1.0, fiber: 16 }
  },
  {
    id: 'p_feijao_frade',
    name: 'Feijão Frade Nacional',
    category: 'Grãos',
    price: 1300,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1528750955923-30c7143644a4?auto=format&fit=crop&q=80&w=1200',
    description: 'Feijão frade limpo e seco. Essencial na culinária nacional, versátil e muito nutritivo.',
    farmId: 'f1',
    stock: 600,
    nutrition: { calories: 336, protein: 23, carbs: 58, fat: 1.1, fiber: 10 }
  },
  {
    id: 'p2',
    name: 'Soja em Grão',
    category: 'Grãos',
    price: 850,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1582284540020-8321d52b9170?auto=format&fit=crop&q=80&w=600',
    description: 'Soja rica em nutrientes (600-900 Kz/kg). Ideal para óleos ou ração animal, com opção de venda combinada com milho.',
    farmId: 'f11',
    stock: 800,
    nutrition: { calories: 446, protein: 36, carbs: 30, fat: 20, fiber: 9 }
  },
  {
    id: 'p3',
    name: 'Arroz Nacional Camaiangala',
    category: 'Grãos',
    price: 980,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=600',
    description: 'Arroz de alta qualidade cultivado nas planícies do Moxico. Preço adjusted ao mercado nacional.',
    farmId: 'f7',
    stock: 450,
    nutrition: { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4 }
  },

  // Tubérculos e Vegetais
  {
    id: 'p_tomate',
    name: 'Tomate de Mesa Premium',
    category: 'Vegetais',
    price: 650,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1607305382229-089d11795464?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Tomate fresco e firme. Preço de época (caixa a 3.000 Kz em períodos de alta oferta).',
    farmId: 'f5',
    stock: 800,
    nutrition: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2 }
  },
  {
    id: 'p_cenoura',
    name: 'Cenouras do Huambo',
    category: 'Vegetais',
    price: 1200,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=600',
    description: 'Cenouras crocantes e doces cultivadas no solo fértil do Huambo.',
    farmId: 'f6',
    stock: 200,
    nutrition: { calories: 41, protein: 0.9, carbs: 10, fat: 0.2, fiber: 2.8 }
  },
  {
    id: 'p6',
    name: 'Batata Rena Selecionada',
    category: 'Vegetais',
    price: 1200,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f02ac6d31?auto=format&fit=crop&q=80&w=600',
    description: 'Batata rena de Benguela. Preço de mercado por bacia ronda os 17.000 Kz.',
    farmId: 'f12',
    stock: 900,
    nutrition: { calories: 77, protein: 2, carbs: 17, fat: 0.1, fiber: 2.2 }
  },
  {
    id: 'p5',
    name: 'Batata-Doce Alaranjada',
    category: 'Vegetais',
    price: 450,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1594910411244-64417a86f1e3?auto=format&fit=crop&q=80&w=600',
    description: 'Batata-doce bio-fortificada. Preço competitivo de mercado provincial.',
    farmId: 'f1',
    stock: 300,
    nutrition: { calories: 86, protein: 1.6, carbs: 20, fat: 0.1, fiber: 3 }
  },

  // Frutas
  {
    id: 'p_maca',
    name: 'Maçã da Huíla',
    category: 'Frutas',
    price: 2500,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6bcd6?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1560806887-1e4cd0b6bcd6?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1576673442511-7e39b7ca8951?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Maçãs nacionais suculentas e crocantes, produzidas nos pomares da Huíla.',
    farmId: 'f9',
    stock: 150,
    nutrition: { calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4 }
  },
  {
    id: 'p8',
    name: 'Banana Pão Dombe Grande',
    category: 'Frutas',
    price: 500,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1571771894821-ad9962417b4b?auto=format&fit=crop&q=80&w=600',
    description: 'Famosa banana de Dombe Grande, conhecida pelo seu tamanho e sabor incomparável.',
    farmId: 'f2',
    stock: 500,
    nutrition: { calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6 }
  },
  {
    id: 'p9',
    name: 'Manga de Benguela',
    category: 'Frutas',
    price: 1200,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=600',
    description: 'Mangas doces e sumarentas colhidas na Fazenda Vale Verde.',
    farmId: 'f1',
    stock: 200,
    nutrition: { calories: 60, protein: 0.8, carbs: 15, fat: 0.4, fiber: 1.6 }
  },

  // Proteína Animal
  {
    id: 'p_frango',
    name: 'Frango do Campo (Abatido)',
    category: 'Proteína',
    price: 4500,
    unit: 'Unid.',
    image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Frango criado de forma natural, carne firme e saborosa. Produção em escala da Fazenda Santo António.',
    farmId: 'f10',
    stock: 300,
    nutrition: { calories: 239, protein: 27, carbs: 0, fat: 14 }
  },
  {
    id: 'p_cabrito',
    name: 'Cabrito do Sul (Corte)',
    category: 'Proteína',
    price: 6500,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&q=80&w=600',
    description: 'Carne de cabrito tenra e saudável, originária das pastagens naturais da Huíla.',
    farmId: 'f9',
    stock: 80,
    nutrition: { calories: 143, protein: 27, carbs: 0, fat: 3 }
  },
  {
    id: 'p_carne_osso',
    name: 'Carne Bovina com Osso',
    category: 'Proteína',
    price: 3000,
    unit: '1kg',
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&q=80&w=600',
    description: 'Carne bovina fresca de procedência garantida da Fazenda Mumba.',
    farmId: 'f9',
    stock: 1000,
    nutrition: { calories: 250, protein: 26, carbs: 0, fat: 15 }
  },
  {
    id: 'p15',
    name: 'Ovos Caipira Frescos',
    category: 'Proteína',
    price: 3800,
    unit: '30 Unid.',
    image: 'https://images.unsplash.com/photo-1582722472766-d1a84797a06f?auto=format&fit=crop&q=80&w=600',
    description: 'Ovos de galinha feliz, criadas soltas com alimentação balanceada.',
    farmId: 'f10',
    stock: 100,
    nutrition: { calories: 155, protein: 13, carbs: 1.1, fat: 11 }
  },

  // Culturais Tradicionais
  {
    id: 'p16',
    name: 'Café Arábica Mandumbe',
    category: 'Culturais',
    price: 8500,
    unit: '500g',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Café gourmet colhido manualmente nas serras do Huambo. Aroma intenso e sabor equilibrado.',
    farmId: 'f6',
    stock: 120,
    nutrition: { calories: 2, protein: 0.1, carbs: 0, fat: 0 }
  }
];

export const FARMS: Farm[] = [
  {
    id: 'f1',
    name: 'Fazenda Vale Verde',
    location: { lat: -12.5783, lng: 13.4072, address: 'Benguela, Angola' },
    contact: { phone: '+244 923 000 001', email: 'vendas@valeverde.ao', whatsapp: '+244923000001' },
    rating: 4.7,
    products: ['p5', 'p9', 'p_feijao_frade']
  },
  {
    id: 'f2',
    name: 'Fazenda Dombe Grande',
    location: { lat: -13.0642, lng: 13.1233, address: 'Baía Farta, Benguela' },
    contact: { phone: '+244 912 000 002', email: 'geral@dombegrande.ao' },
    rating: 4.9,
    products: ['p8']
  },
  {
    id: 'f3',
    name: 'Fazenda Ramos de Milho',
    location: { lat: -12.4500, lng: 13.6000, address: 'Benguela, Angola' },
    contact: { phone: '+244 944 000 003', email: 'contato@ramosmilho.ao' },
    rating: 4.5,
    products: []
  },
  {
    id: 'f4',
    name: 'Fazenda Santa Filomena',
    location: { lat: -12.6000, lng: 13.5000, address: 'Benguela, Angola' },
    contact: { phone: '+244 933 000 004', email: 'filomena@santa.ao' },
    rating: 4.6,
    products: ['p10']
  },
  {
    id: 'f5',
    name: 'Fazenda Catito & Vista Alegre',
    location: { lat: -12.3000, lng: 13.4500, address: 'Benguela, Angola' },
    contact: { phone: '+244 922 000 005', email: 'vista.alegre@catito.ao' },
    rating: 4.8,
    products: ['p_tomate', 'p_feijao_macunde']
  },
  {
    id: 'f6',
    name: 'Fazenda Mandumbe',
    location: { lat: -12.7761, lng: 15.7333, address: 'Huambo, Angola' },
    contact: { phone: '+244 931 000 006', email: 'cafe@mandumbe.ao', whatsapp: '+244931000006' },
    rating: 4.7,
    products: ['p16', 'p_cenoura', 'p_feijao_cutelinho']
  },
  {
    id: 'f7',
    name: 'Fazenda Camaiangala',
    location: { lat: -11.7833, lng: 19.9167, address: 'Luena, Moxico' },
    contact: { phone: '+244 911 000 007', email: 'arroz@camaiangala.ao' },
    rating: 4.4,
    products: ['p3']
  },
  {
    id: 'f8',
    name: 'Fazenda Vinevala',
    location: { lat: -12.3833, lng: 16.9333, address: 'Bié, Angola' },
    contact: { phone: '+244 929 000 008', email: 'vendas@vinevala.ao' },
    rating: 4.6,
    products: ['p_milho_branco', 'p_feijao_catarino']
  },
  {
    id: 'f9',
    name: 'Fazenda Mumba',
    location: { lat: -14.4750, lng: 16.2917, address: 'Kuvango, Huíla' },
    contact: { phone: '+244 919 000 009', email: 'comercial@mumba.ao', whatsapp: '+244919000009' },
    rating: 5.0,
    products: ['p_carne_osso', 'p_cabrito', 'p_maca']
  },
  {
    id: 'f10',
    name: 'Fazenda Santo António',
    location: { lat: -11.3500, lng: 15.1167, address: 'Waku Kungo, Kwanza Sul' },
    contact: { phone: '+244 927 000 010', email: 'geral@santoantonio.ao' },
    rating: 4.9,
    products: ['p1', 'p_frango', 'p15']
  },
  {
    id: 'f11',
    name: 'Fazenda Pipe',
    location: { lat: -9.5402, lng: 16.3417, address: 'Malanje, Angola' },
    contact: { phone: '+244 925 000 011', email: 'vendas@pipe.ao' },
    rating: 4.8,
    products: ['p2', 'p_feijao_manteiga']
  },
  {
    id: 'f12',
    name: 'Fazenda Utalala',
    location: { lat: -12.8000, lng: 13.7000, address: 'Benguela, Angola' },
    contact: { phone: '+244 924 000 012', email: 'contato@utalala.ao' },
    rating: 4.9,
    products: ['p6']
  }
];
