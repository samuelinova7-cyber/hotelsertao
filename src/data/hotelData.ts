export interface Room {
  id: string;
  name: string;
  category: 'solteiro' | 'casal' | 'triplo' | 'familia';
  tagline: string;
  description: string;
  priceFrom: number;
  maxGuests: number;
  bedType: string;
  sizeM2: number;
  image: string;
  gallery: string[];
  amenities: string[];
  highlight?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  origin: string;
  date: string;
  rating: number;
  comment: string;
  avatarText: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'todos' | 'fachada' | 'cafe' | 'quartos' | 'ambientes';
  image: string;
  caption: string;
}

export interface Attraction {
  name: string;
  distance: string;
  description: string;
}

export const HOTEL_MEDIA = {
  logo: 'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498610/WhatsApp_Image_2026-08-11_at_9.42.11_PM.jpg',
  heroVideo: 'https://res.cloudinary.com/xhuikt2k/video/upload/v1786498614/WhatsApp_Video_2026-08-11_at_9.41.25_PM.mp4',
  heroFeatureImage: 'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498581/WhatsApp_Image_2026-08-11_at_10.20.43_PM.jpg',
  essenciaSertanejaVideo: 'https://res.cloudinary.com/xhuikt2k/video/upload/v1786500534/WhatsApp_Video_2026-08-11_at_11.07.15_PM.mp4',
  aboutPhotos: [
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786501706/WhatsApp_Image_2026-08-11_at_11.26.02_PM_1.jpg',
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786501706/WhatsApp_Image_2026-08-11_at_11.26.02_PM.jpg',
  ],
  breakfastPhotos: [
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498610/WhatsApp_Image_2026-08-11_at_10.20.35_PM.jpg',
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498610/WhatsApp_Image_2026-08-11_at_10.20.36_PM.jpg',
  ],
  pointsOfInterestPhotos: [
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498610/WhatsApp_Image_2026-08-11_at_10.20.36_PM_1.jpg',
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498610/WhatsApp_Image_2026-08-11_at_10.20.37_PM.jpg',
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498581/WhatsApp_Image_2026-08-11_at_10.20.39_PM_1.jpg',
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498582/WhatsApp_Image_2026-08-11_at_10.20.39_PM.jpg',
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498582/WhatsApp_Image_2026-08-11_at_10.20.38_PM_1.jpg',
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498582/WhatsApp_Image_2026-08-11_at_10.20.38_PM.jpg',
  ],
  roomPhotos: [
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498581/WhatsApp_Image_2026-08-11_at_10.20.41_PM.jpg',
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498581/WhatsApp_Image_2026-08-11_at_10.20.41_PM_1.jpg',
    'https://res.cloudinary.com/xhuikt2k/image/upload/v1786498581/WhatsApp_Image_2026-08-11_at_10.20.40_PM_1.jpg',
  ],
  indigenousCultureVideos: [
    'https://res.cloudinary.com/xhuikt2k/video/upload/v1786498583/WhatsApp_Video_2026-08-11_at_10.22.23_PM.mp4',
    'https://res.cloudinary.com/xhuikt2k/video/upload/v1786498582/WhatsApp_Video_2026-08-11_at_10.22.39_PM.mp4',
  ],
};

export const HOTEL_INFO = {
  name: 'Hotel Sertão',
  slogan: 'Elegância e hospitalidade desde 2005',
  heroTitle: 'Elegância e hospitalidade no coração de Águas Belas.',
  heroSubtitle: 'Seu refúgio perfeito em Pernambuco desde 2005. Acolhimento sertanejo, conforto e conveniência para sua viagem.',
  city: 'Águas Belas - PE',
  state: 'Pernambuco',
  cep: '55340-000',
  address: 'Rua Josefina Gama Bezerra, 72 - Ipanema',
  fullAddress: 'Rua Josefina Gama Bezerra, 72 - Ipanema, Águas Belas - PE, CEP 55340-000',
  googleMapsUrl: 'https://maps.google.com/?q=Hotel+Sertao+Aguas+Belas+PE',
  phoneDisplay: '(87) 99808-1690',
  phoneRaw: '5587998081690',
  instagram: '@hotel_sertao',
  instagramUrl: 'https://instagram.com/hotel_sertao',
  googleRating: 4.1,
  googleReviewCount: 270,
  foundationYear: 2005,
  receptionHours: 'Atendimento 24 Horas',
};

export const DIFFERENTIALS = [
  {
    id: 'cafe',
    title: 'Café da Manhã Completo',
    subtitle: 'Sabores Regionais do Sertão',
    description: 'Frutas frescas, cuscuz quente, tapiocas feitas na hora, queijo coalho assado, bolo de rolo e opções variadas para começar bem o seu dia.',
    iconName: 'Coffee',
    highlight: 'Incluso na diária',
  },
  {
    id: 'clima',
    title: 'Apartamentos Climatizados',
    subtitle: 'Conforto Térmico Garantido',
    description: 'Ar-condicionado silencioso e higienizado em 100% das acomodações para o seu descanso renovador.',
    iconName: 'Snowflake',
    highlight: 'Ar Split Silencioso',
  },
  {
    id: 'wifi',
    title: 'Wi-Fi Gratuito & Rápido',
    subtitle: 'Conexão Fibra Óptica',
    description: 'Internet de alta velocidade disponível em todas as áreas sociais e quartos para lazer ou trabalho.',
    iconName: 'Wifi',
    highlight: 'Fibra Dedicada',
  },
  {
    id: 'localizacao',
    title: 'Localização Privilegiada',
    subtitle: 'No Centro de Águas Belas',
    description: 'Acesso rápido e fácil aos principais pontos comerciais, praças, restaurantes e eventos da cidade.',
    iconName: 'MapPin',
    highlight: 'Fácil Acesso',
  },
  {
    id: 'atendimento',
    title: 'Atendimento Acolhedor',
    subtitle: 'Hospitalidade Sertaneja',
    description: 'Equipe dedicada e prestativa, pronta para te fazer sentir em casa com a verdadeira atenção do Agreste e Sertão.',
    iconName: 'HeartHandshake',
    highlight: 'Tradição desde 2005',
  },
  {
    id: 'seguranca',
    title: 'Estacionamento & Recepção 24h',
    subtitle: 'Tranquilidade Total',
    description: 'Recepção com atendimento ininterrupto e espaço seguro para você estacionar seu veículo com paz de espírito.',
    iconName: 'ShieldCheck',
    highlight: 'Recepção 24/7',
  },
];

export const ROOMS: Room[] = [
  {
    id: 'single-standard',
    name: 'Apartamento Single Conforto',
    category: 'solteiro',
    tagline: 'Ideal para viajantes a trabalho ou estadias individuais rápidas',
    description: 'Quarto aconchegante projetado para quem busca praticidade, silêncio e um bom descanso em Águas Belas. Conta com cama individual confortável, bancada de trabalho e ambiente totalmente climatizado.',
    priceFrom: 130,
    maxGuests: 1,
    bedType: '1 Cama de Solteiro Premium',
    sizeM2: 14,
    image: HOTEL_MEDIA.roomPhotos[0],
    gallery: [
      HOTEL_MEDIA.roomPhotos[0],
      HOTEL_MEDIA.roomPhotos[1],
      HOTEL_MEDIA.roomPhotos[2],
    ],
    amenities: [
      'Ar-condicionado Split',
      'TV de Tela Plana',
      'Frigobar Abastecido',
      'Wi-Fi Fibra Gratuito',
      'Banheiro Privativo',
      'Ducha Quente',
      'Bancada de Trabalho',
      'Enxoval Macio',
    ],
  },
  {
    id: 'casal-conforto',
    name: 'Apartamento Casal Conforto',
    category: 'casal',
    tagline: 'Acolhimento perfeito para casais ou viajantes em dupla',
    description: 'Acomodação espaçosa com iluminação suave, cama ampla de casal, enxoval macio e banheiro impecável. O refúgio ideal para repor as energias após explorar o Sertão de Pernambuco.',
    priceFrom: 190,
    maxGuests: 2,
    bedType: '1 Cama Casal King / Queen',
    sizeM2: 20,
    highlight: 'Mais Reservado',
    image: HOTEL_MEDIA.roomPhotos[1],
    gallery: [
      HOTEL_MEDIA.roomPhotos[1],
      HOTEL_MEDIA.roomPhotos[0],
      HOTEL_MEDIA.roomPhotos[2],
    ],
    amenities: [
      'Ar-condicionado Split',
      'Smart TV HD',
      'Frigobar',
      'Wi-Fi de Alta Velocidade',
      'Banheiro Privativo',
      'Ducha de Alta Pressão',
      'Guarda-roupa com Cabides',
      'Mesa de Apoio',
    ],
  },
  {
    id: 'duplo-solteiro',
    name: 'Apartamento Duplo Solteiro',
    category: 'solteiro',
    tagline: 'Ideal para colegas de trabalho ou amigos',
    description: 'Projetado para oferecer privacidade e conforto a duas pessoas. Equipado com duas camas individuais confortáveis, ar-condicionado, frigobar e bancada.',
    priceFrom: 190,
    maxGuests: 2,
    bedType: '2 Camas de Solteiro',
    sizeM2: 18,
    image: HOTEL_MEDIA.roomPhotos[2],
    gallery: [
      HOTEL_MEDIA.roomPhotos[2],
      HOTEL_MEDIA.roomPhotos[1],
      HOTEL_MEDIA.roomPhotos[0],
    ],
    amenities: [
      'Ar-condicionado Split',
      'TV LCD',
      'Frigobar',
      'Wi-Fi Gratuito',
      'Banheiro Privativo',
      'Espelho e Bancada',
    ],
  },
  {
    id: 'suite-tripla',
    name: 'Suíte Tripla Sertão',
    category: 'triplo',
    tagline: 'Espaço e comodidade para pequenas famílias ou trios de amigos',
    description: 'Suíte ampla com combinação flexível de camas, excelente iluminação e ventilação. Garante conforto para três adultos com total comodidade.',
    priceFrom: 250,
    maxGuests: 3,
    bedType: '1 Cama Casal + 1 Solteiro (ou 3 Solteiro)',
    sizeM2: 24,
    image: HOTEL_MEDIA.roomPhotos[0],
    gallery: [
      HOTEL_MEDIA.roomPhotos[0],
      HOTEL_MEDIA.roomPhotos[1],
      HOTEL_MEDIA.roomPhotos[2],
    ],
    amenities: [
      'Ar-condicionado Potente',
      'Smart TV LCD',
      'Frigobar',
      'Wi-Fi Fibra Gratuito',
      'Banheiro Espaçoso',
      'Armário e Espelho',
    ],
  },
  {
    id: 'suite-familia',
    name: 'Suíte Família Master',
    category: 'familia',
    tagline: 'O refúgio espaçoso ideal para a sua família inteira',
    description: 'Acomodação master planejada para acolher de 4 a 5 hóspedes com máximo conforto. Amplo espaço de circulação, ar-condicionado duplo, frigobar maior e enxoval reforçado.',
    priceFrom: 330,
    maxGuests: 5,
    bedType: '1 Cama Queen + 2 a 3 Camas Solteiro',
    sizeM2: 32,
    highlight: 'Ideal para Famílias',
    image: HOTEL_MEDIA.roomPhotos[1],
    gallery: [
      HOTEL_MEDIA.roomPhotos[1],
      HOTEL_MEDIA.roomPhotos[2],
      HOTEL_MEDIA.roomPhotos[0],
    ],
    amenities: [
      'Ar-condicionado Climatizado',
      'Smart TV Tela Grande',
      'Frigobar Espaçoso',
      'Wi-Fi Fibra',
      'Banheiro Familiar Privativo',
      'Área para Malas',
      'Mesa com Cadeiras',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Café da Manhã Regional Sertanejo',
    category: 'cafe',
    image: HOTEL_MEDIA.breakfastPhotos[0],
    caption: 'Buffet variado com frutas, cuscuz quente, tapiocas feitas na hora e iguarias locais.',
  },
  {
    id: 'g2',
    title: 'Sabores do Sertão no Café',
    category: 'cafe',
    image: HOTEL_MEDIA.breakfastPhotos[1],
    caption: 'Bolos caseiros, queijos e pratos tradicionais servidos diariamente.',
  },
  {
    id: 'g3',
    title: 'Suíte Casal Conforto',
    category: 'quartos',
    image: HOTEL_MEDIA.roomPhotos[0],
    caption: 'Ambiente climatizado com enxoval limpo e higienização rigorosa.',
  },
  {
    id: 'g4',
    title: 'Acomodação Single / Dupla',
    category: 'quartos',
    image: HOTEL_MEDIA.roomPhotos[1],
    caption: 'Espaço aconchegante para repor as energias com silêncio e praticidade.',
  },
  {
    id: 'g5',
    title: 'Detalhes do Quarto Climatizado',
    category: 'quartos',
    image: HOTEL_MEDIA.roomPhotos[2],
    caption: 'Estrutura completa com ar split e camas aconchegantes.',
  },
  {
    id: 'g6',
    title: 'Essência Sertaneja & Hospitalidade',
    category: 'ambientes',
    image: HOTEL_MEDIA.heroFeatureImage,
    caption: 'Seu ponto de apoio e aconchego com essência sertaneja em Águas Belas PE.',
  },
  {
    id: 'g7',
    title: 'Ponto de Interesse em Águas Belas',
    category: 'fachada',
    image: HOTEL_MEDIA.pointsOfInterestPhotos[0],
    caption: 'Atrativos turísticos e centro histórico próximos ao hotel.',
  },
  {
    id: 'g8',
    title: 'Cultura & Paisagens Locais',
    category: 'ambientes',
    image: HOTEL_MEDIA.pointsOfInterestPhotos[1],
    caption: 'Belezas naturais e arquitetura marcante de Pernambuco.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Ricardo Menezes',
    origin: 'Recife - PE',
    date: 'Há 2 semanas',
    rating: 5,
    comment: 'Excelente hotel! Atendimento impecável e o café da manhã é uma viagem de sabores regionais. O cuscuz com queijo coalho estava divino. Acomodações bem limpas e ar-condicionado perfeito no calor de Águas Belas.',
    avatarText: 'RM',
  },
  {
    id: 't2',
    author: 'Dra. Ana Cláudia Silva',
    origin: 'Maceió - AL',
    date: 'Há 1 mês',
    rating: 5,
    comment: 'Sempre me hospedo no Hotel Sertão quando venho a trabalho na região. Localização muito central, quarto super silencioso e chuveiro excelente. Pessoal da recepção é extremamente educado.',
    avatarText: 'AS',
  },
  {
    id: 't3',
    author: 'Marcos Vinícius & Família',
    origin: 'Garanhuns - PE',
    date: 'Há 2 meses',
    rating: 5,
    comment: 'Estivemos em família e ficamos impressionados com o acolhimento! Quartos bem amplos para as crianças, Wi-Fi rápido e café da manhã bem farto. Com certeza retornaremos.',
    avatarText: 'MV',
  },
  {
    id: 't4',
    author: 'José Eduardo Alencar',
    origin: 'Caruaru - PE',
    date: 'Há 3 meses',
    rating: 4,
    comment: 'Ótima opção em Águas Belas! Custo-benefício excelente, equipe atenciosa e localização perfeita perto de tudo no centro. Recomendo!',
    avatarText: 'JA',
  },
];

export const ATTRACTIONS: Attraction[] = [
  {
    name: 'Igreja Matriz de Nossa Senhora da Conceição',
    distance: '350 metros (5 min a pé)',
    description: 'Cartão-postal do centro histórico de Águas Belas, com bela arquitetura e praça arborizada.',
  },
  {
    name: 'Feira Livre Tradicional de Águas Belas',
    distance: '500 metros',
    description: 'Experiência cultural única com produtos artesanais, queijos regionais, ervas e culinária do sertão.',
  },
  {
    name: 'Território Indígena Fulni-ô',
    distance: '3.5 km',
    description: 'Única etnia indígena do Nordeste que preservou sua língua materna (Yaathe) e tradições artesanais.',
  },
  {
    name: 'Centro Gastronômico & Comércio',
    distance: 'Aos arredores do Hotel',
    description: 'Restaurantes de comida regional, farmácias, agências bancárias e conveniências a poucos passos.',
  },
];

export const FAQS = [
  {
    q: 'Qual o horário de check-in e check-out?',
    a: 'O horário de check-in é a partir das 14h e o check-out é realizado até às 12h. Caso precise de flexibilidade, nossa recepção 24h estará à disposição para avaliar antecipação ou prorrogação.',
  },
  {
    q: 'O café da manhã está incluso na diária?',
    a: 'Sim! Todos os nossos hóspedes desfrutam do nosso tradicional buffet de café da manhã sertanejo completo sem custo adicional.',
  },
  {
    q: 'O hotel dispõe de garagem ou estacionamento?',
    a: 'Sim, oferecemos espaço para estacionamento com comodidade e segurança para os veículos dos nossos hóspedes.',
  },
  {
    q: 'Como posso realizar minha reserva com antecedência?',
    a: 'A forma mais rápida e prática é pelo nosso WhatsApp (87) 99808-1690. Você pode escolher as datas e tirar todas as suas dúvidas diretamente com a recepção.',
  },
  {
    q: 'Aceitam cartões e Pix?',
    a: 'Sim, aceitamos pagamentos via Pix, cartões de crédito e débito das principais bandeiras.',
  },
];
