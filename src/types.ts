/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Page = 
  | 'splash' 
  | 'onboarding' 
  | 'wallet_connect' 
  | 'home' 
  | 'scroll'
  | 'funding' 
  | 'detail' 
  | 'create' 
  | 'explore' 
  | 'studio' 
  | 'wallet' 
  | 'profile' 
  | 'ads' 
  | 'notification'
  | 'academy'
  | 'reading_club'
  | 'collab'
  | 'pof_dashboard'
  | 'writing_editor'
  | 'shop'
  | 'creator_store'
  | 'login'
  | 'signup'
  | 'reset_password'
  | 'profile_detail';

export type PoFLevel = 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE';

export interface UserActivity {
  id: string;
  type: 'publication' | 'project_support' | 'investment' | 'nft_mint';
  title: string;
  date: string;
  value?: string;
  status?: string;
}

export interface UserProfile {
  name: string;
  username: string;
  bio: string;
  avatar: string;
  trustScore: number;
  stats: {
    projectsSupported: number;
    worksPublished: number;
    nftsOwned: number;
  };
  activities: UserActivity[];
}

export interface PoFScore {
  total: number;
  level: PoFLevel;
  founderCredibility: number;
  campaignQuality: number;
  supporterActivity: number;
  transparency: number;
}

export interface BlockchainEvent {
  event: string;
  hash: string;
  timestamp: string;
}

export interface ProjectUpdate {
  id: string;
  projectId: string;
  content: string;
  image?: string;
  date: string;
  author: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  target: number;
  collected: number;
  supporters: number;
  daysLeft: number;
  badge: string;
  founder: string;
  founderAvatar: string;
  image: string;
  description: string;
  type: 'Reward' | 'Equity Token' | 'Donasi' | 'Pre-order';
  pof: PoFScore;
  aiAnalysis: {
    credibility: string;
    risk: string;
    recommendation: string;
    summary: string;
  };
  blockchainTimeline: BlockchainEvent[];
  updates: ProjectUpdate[];
}

export interface ScrollItem {
  id: string;
  type: 'writing' | 'ad' | 'funding' | 'nft' | 'music' | 'challenge' | 'comedy' | 'education' | 'series' | 'academy' | 'lifestyle' | 'fan_club' | 'reading_club' | 'pod' | 'shop_preview';
  author: string;
  authorHandle: string;
  authorAvatar: string;
  title: string;
  tags: string[];
  content?: string;
  background: string;
  likes: string;
  comments: string;
  shares: string;
  waftEarned: string;
  price?: string;
  progress?: number;
  target?: string;
  daysLeft?: number;
  supporters?: number;
  pof?: { level: PoFLevel; score: number };
  musicInfo?: { artist: string; plays: string; song: string };
  adLink?: string;
  verified?: boolean;
  episode?: number;
  totalEpisodes?: number;
  instructor?: string;
  priceIdr?: string;
  benefits?: string[];
  members?: string;
}

export const PROJECTS: Project[] = [
  {
    id: '1',
    name: "GoSantri — EdTech Pesantren",
    category: "STARTUP",
    target: 500000000,
    collected: 325000000,
    supporters: 234,
    daysLeft: 18,
    badge: "STARTUP",
    founder: "Ahmad Zaki",
    founderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop",
    type: "Equity Token",
    description: "Platform digitalisasi pendidikan pesantren untuk 5 juta santri se-Indonesia.",
    pof: {
      total: 94,
      level: 'PLATINUM',
      founderCredibility: 28,
      campaignQuality: 23,
      supporterActivity: 24,
      transparency: 19
    },
    aiAnalysis: {
      credibility: "Sangat Tinggi",
      risk: "Rendah",
      recommendation: "LAYAK DIDUKUNG",
      summary: "Claude AI: Berdasarkan verifikasi identitas di blockchain Solana dan rekam jejak founder di 2 startup sebelumnya, kampanye ini memiliki tingkat transparansi data operasional harian yang luar biasa."
    },
    blockchainTimeline: [
       { event: "Kampanye dibuat", hash: "0x7a2...f31", timestamp: "12 Apr 2026" },
       { event: "Pendukung masuk", hash: "0x9d1...c44", timestamp: "14 Apr 2026" },
       { event: "Milestone 1 diapprove", hash: "0x1e3...a98", timestamp: "16 Apr 2026" },
       { event: "Dana dicairkan", hash: "0x4b2...e21", timestamp: "18 Apr 2026" },
    ],
    updates: [
      { id: 'u1', projectId: '1', content: 'Webinar perdana bersama 100 calon pengguna santri baru saja selesai!', date: '28 Apr 2026', author: 'Ahmad Zaki' },
      { id: 'u2', projectId: '1', content: 'Draf curriculum modul 1 sudah siap diverifikasi!', date: '29 Apr 2026', author: 'Ahmad Zaki', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop' }
    ]
  },
  {
    id: '2',
    name: "Novel Trilogi Nusantara",
    category: "KEPENULISAN",
    target: 50000000,
    collected: 43500000,
    supporters: 521,
    daysLeft: 5,
    badge: "HAMPIR TARGET",
    founder: "Siti Aminah",
    founderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Siti",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop",
    type: "Reward",
    description: "Kisah fiksi sejarah epik yang menggabungkan mitologi lokal dan teknologi masa depan.",
    pof: {
      total: 82,
      level: 'GOLD',
      founderCredibility: 24,
      campaignQuality: 21,
      supporterActivity: 22,
      transparency: 15
    },
    aiAnalysis: {
      credibility: "Tinggi",
      risk: "Sangat Rendah",
      recommendation: "SANGAT DIREKOMENDASIKAN",
      summary: "Claude AI: Engagement komunitas pembaca di Paragraph.xyz menunjukkan loyalitas tinggi. Progress draf tulisan sudah mencapai 70% yang tersimpan di IPFS."
    },
    blockchainTimeline: [
       { event: "Kampanye dibuat", hash: "0x2c1...b90", timestamp: "01 Apr 2026" },
       { event: "Draf Bab 1 di-mint", hash: "0x8f4...d32", timestamp: "05 Apr 2026" },
    ],
    updates: [
      { id: 'u3', projectId: '2', content: 'Bab 5 telah selesai ditulis dan masuk tahap editing.', date: '27 Apr 2026', author: 'Siti Aminah' }
    ]
  },
  {
    id: '3',
    name: "1000 Buku untuk Papua",
    category: "SOSIAL",
    target: 100000000,
    collected: 78000000,
    supporters: 892,
    daysLeft: 12,
    badge: "SOSIAL",
    founder: "Relawan Literasi",
    founderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Literasi",
    image: "https://images.unsplash.com/photo-1544924202-7d64efdb4852?q=80&w=800&auto=format&fit=crop",
    type: "Donasi",
    description: "Gerakan pengiriman buku bacaan anak ke wilayah terpencil di Papua.",
    pof: {
      total: 65,
      level: 'SILVER',
      founderCredibility: 18,
      campaignQuality: 15,
      supporterActivity: 19,
      transparency: 13
    },
    aiAnalysis: {
      credibility: "Menengah",
      risk: "Moderat",
      recommendation: "PERLU PANTAUAN",
      summary: "Claude AI: Laporan distribusi buku diverifikasi melalui sensor IoT di kotak pengiriman. Skor transparansi sedang karena logistik area terpencil."
    },
    blockchainTimeline: [
       { event: "Kampanye dibuat", hash: "0x5e1...f12", timestamp: "10 Mar 2026" },
    ],
    updates: []
  },
  {
    id: '4',
    name: "WAINA AI — Tools Penulis",
    category: "TECH",
    target: 200000000,
    collected: 45000000,
    supporters: 89,
    daysLeft: 25,
    badge: "TECH",
    founder: "Budi Tech",
    founderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Budi",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
    type: "Equity Token",
    description: "Asisten cerdas berbasis AI untuk mempermudah alur kerja penulis kreatif.",
    pof: {
      total: 92,
      level: 'PLATINUM',
      founderCredibility: 27,
      campaignQuality: 24,
      supporterActivity: 22,
      transparency: 19
    },
    aiAnalysis: {
      credibility: "Sangat Tinggi",
      risk: "Rendah",
      recommendation: "KEPEMILIKAN EQUITY LAYAK",
      summary: "Claude AI: Smart contract audit oleh CertiK memberikan skor keamanan 98/100. Roadmap teknis sangat mendetail."
    },
    blockchainTimeline: [
       { event: "Kampanye dibuat", hash: "0x1a8...c22", timestamp: "15 Apr 2026" },
       { event: "Audit Contract", hash: "0xf9b...a11", timestamp: "17 Apr 2026" },
    ],
    updates: []
  },
  {
    id: '5',
    name: "HydroFarm — vertical farming",
    category: "AGRI",
    target: 150000000,
    collected: 120000000,
    supporters: 145,
    daysLeft: 10,
    badge: "AGRITECH",
    founder: "Eko Prasetyo",
    founderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Eko",
    image: "https://images.unsplash.com/photo-1558444479-c84824729fa1?q=80&w=800&auto=format&fit=crop",
    type: "Equity Token",
    description: "Solusi pertanian vertikal mandiri untuk ketahanan pangan perkotaan.",
    pof: {
      total: 88,
      level: 'PLATINUM',
      founderCredibility: 25,
      campaignQuality: 22,
      supporterActivity: 21,
      transparency: 20
    },
    aiAnalysis: {
      credibility: "Tinggi",
      risk: "Rendah",
      recommendation: "PILIHAN STABIL",
      summary: "Claude AI: Monitoring sensor IoT yang terhubung langsung ke dashboard publik memberikan bukti operasional yang tak terbantahkan."
    },
    blockchainTimeline: [
       { event: "Kampanye dimulai", hash: "0xec1...99a", timestamp: "05 May 2026" },
       { event: "IoT Node Terhubung", hash: "0xd23...e42", timestamp: "08 May 2026" },
    ],
    updates: []
  }
];

export const SCROLL_ITEMS: ScrollItem[] = [
  {
    id: 's1',
    type: 'nft',
    author: 'Dara Illustrates',
    authorHandle: '@dara_illustrates',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dara',
    title: 'Speed Draw: Batik Modern Futuristik',
    tags: ['speedart', 'batikmodern', 'nft'],
    background: 'https://images.unsplash.com/photo-1584905066893-7d5c142ba4e1?q=80&w=800&auto=format&fit=crop',
    likes: '2.4K',
    comments: '341',
    shares: '124',
    waftEarned: '+45'
  },
  {
    id: 's2',
    type: 'writing',
    author: 'Aisyah Putri',
    authorHandle: '@aisyah_puisi',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aisyah',
    title: 'Hujan yang Terlambat',
    tags: ['puisi', 'sastra', 'mood'],
    background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
    likes: '5.7K',
    comments: '892',
    shares: '450',
    waftEarned: '+20',
    musicInfo: { artist: 'AI Ambient', plays: 'Rain', song: 'Hujan Tahu Caranya Pulang' }
  },
  {
    id: 's3',
    type: 'challenge',
    author: 'WAINA Challenge',
    authorHandle: '@waina_challenge',
    authorAvatar: 'https://api.dicebear.com/7.x/initials/svg?seed=WC',
    title: 'Batik Modern Challenge',
    tags: ['challenge', 'competition', 'batik'],
    background: 'linear-gradient(135deg, #f59e0b 0%, #000000 100%)',
    likes: '15K',
    comments: '2.847',
    shares: '1.2K',
    waftEarned: '+100',
    daysLeft: 3,
    supporters: 2847
  },
  {
    id: 's4',
    type: 'ad',
    author: 'Gramedia Digital',
    authorHandle: '@gramedia',
    authorAvatar: 'https://api.dicebear.com/7.x/initials/svg?seed=GD',
    title: '10.000+ judul buku digital',
    tags: ['promo', 'reading', 'books'],
    background: '#2563EB',
    likes: '10.2K',
    comments: '1.2K',
    shares: '3.4K',
    waftEarned: '+10',
    adLink: 'https://digital.gramedia.com'
  },
  {
    id: 's5',
    type: 'comedy',
    author: 'Komik Nulis',
    authorHandle: '@komik_nulis',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Funny',
    title: 'POV: Kamu penulis yang baru dapat editor galak 💀',
    tags: ['hiburan', 'komedi', 'penulis'],
    background: 'linear-gradient(135deg, #fdf4ff 0%, #fae8ff 100%)',
    likes: '12.4K',
    comments: '1.2K',
    shares: '890',
    waftEarned: '+15'
  },
  {
    id: 's6',
    type: 'education',
    author: 'Nulis Pro',
    authorHandle: '@nulis_pro',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Educate',
    title: 'TIPS #47: Dialog Natural',
    tags: ['edukasi', 'writingtips', 'nulis'],
    background: '#fcfcfc',
    likes: '8.9K',
    comments: '430',
    shares: '780',
    waftEarned: '+50'
  },
  {
    id: 's7',
    type: 'music',
    author: 'Rizky Composer',
    authorHandle: '@rizky_composer',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Music',
    title: 'Hati yang Kau Sakiti (Lo-fi Cover)',
    tags: ['musik', 'lofi', 'cover'],
    background: '#0a0a0a',
    likes: '3.2K',
    comments: '120',
    shares: '450',
    waftEarned: '+180',
    price: 'Rp 200.000',
    musicInfo: { artist: 'Rizky', plays: '4.5K', song: 'Hati yang Kau Sakiti' }
  },
  {
    id: 's8',
    type: 'series',
    author: 'Saga Indonesia',
    authorHandle: '@saga_indonesia',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Saga',
    title: 'Labirin Jakarta: Ep.7',
    tags: ['sastra', 'series', 'noir'],
    background: 'linear-gradient(180deg, #18181b 0%, #09090b 100%)',
    likes: '19.3K',
    comments: '2.1K',
    shares: '1.2K',
    waftEarned: '+30',
    episode: 7,
    totalEpisodes: 30
  },
  {
    id: 's9',
    type: 'academy',
    author: 'Nulis Pro',
    authorHandle: '@penulis_pro',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Academy',
    title: 'Menulis Novel Pertamamu dalam 30 Hari',
    tags: ['academy', 'course', 'writing'],
    background: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
    likes: '5.2K',
    comments: '234',
    shares: '890',
    waftEarned: '+120',
    instructor: '@penulis_pro',
    verified: true,
    priceIdr: 'Rp 299.000'
  },
  {
    id: 's10',
    type: 'lifestyle',
    author: 'Penulis Jakarta',
    authorHandle: '@penulis_jakarta',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Life',
    title: 'Sehari jadi penulis freelance di Jakarta',
    tags: ['hiburan', 'vlog', 'lifestyle'],
    background: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&auto=format&fit=crop',
    likes: '34.7K',
    comments: '3.4K',
    shares: '2.1K',
    waftEarned: '+25'
  },
  {
    id: 's11',
    type: 'funding',
    author: 'GoSantri',
    authorHandle: '@gosantri',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zaki',
    title: 'GoSantri — EdTech Pesantren',
    tags: ['pendanaan', 'startup', 'edtech'],
    background: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop',
    likes: '65K',
    comments: '1.2K',
    shares: '4.5K',
    waftEarned: '+500',
    progress: 65,
    target: 'Rp 500jt',
    daysLeft: 18,
    pof: { level: 'PLATINUM', score: 94 }
  },
  {
    id: 's12',
    type: 'fan_club',
    author: 'Aisyah Nulis',
    authorHandle: '@aisyah_nulis',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aisyah',
    title: 'Gabung Fan Club @aisyah_nulis',
    tags: ['fanclub', 'exclusive', 'creator'],
    background: 'linear-gradient(135deg, #1e1e1e 0%, #000000 100%)',
    likes: '4.5K',
    comments: '127',
    shares: '450',
    waftEarned: '+200',
    price: '200 WAFT/bulan',
    benefits: ['Konten eksklusif', 'Chat langsung', 'Early Access'],
    members: '127'
  },
  {
    id: 's13',
    type: 'reading_club',
    author: 'WAINA Reading',
    authorHandle: '@waina_reading',
    authorAvatar: 'https://api.dicebear.com/7.x/initials/svg?seed=WR',
    title: 'Baca Unlimited Semua Karya WAINA',
    tags: ['readingclub', 'subscription', 'books'],
    background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    likes: '12K',
    comments: '3.400',
    shares: '5.2K',
    waftEarned: '+49',
    priceIdr: 'Rp 49.000/bulan'
  },
  {
    id: 's14',
    type: 'writing',
    author: 'Aisyah Nulis',
    authorHandle: '@aisyah_nulis',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aisyah',
    title: 'Perempuan di Tepi Senja',
    tags: ['novel', 'sastra', 'reading'],
    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
    likes: '6.2K',
    comments: '890',
    shares: '120',
    waftEarned: '+15',
    priceIdr: 'Rp 15.000'
  },
  {
    id: 's15',
    type: 'pod',
    author: 'Dara Illustrates',
    authorHandle: '@dara_illustrates',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dara',
    title: 'Merchandise Eksklusif Dara',
    tags: ['pod', 'shop', 'art'],
    background: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
    likes: '8.4K',
    comments: '562',
    shares: '450',
    waftEarned: '+150',
    priceIdr: 'Rp 150.000'
  },
  {
    id: 's16',
    type: 'shop_preview',
    author: 'Aisyah Nulis',
    authorHandle: '@aisyah_nulis',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aisyah',
    title: 'Toko @aisyah_nulis sekarang buka! Novel digital + merchandise resmi.',
    tags: ['toko', 'produkbaru', 'aisyah'],
    background: 'linear-gradient(135deg, #F97316 0%, #000000 100%)',
    likes: '1.4K',
    comments: '89',
    shares: '45',
    waftEarned: '+60'
  },
  {
    id: 's17',
    type: 'pod',
    author: 'Dara Illustrates',
    authorHandle: '@dara_illustrates',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dara',
    title: 'Karya @dara_illustrates kini jadi produk nyata. Poster premium A3.',
    tags: ['shop', 'merch', 'art'],
    background: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop',
    likes: '2.8K',
    comments: '134',
    shares: '92',
    waftEarned: '+120',
    priceIdr: 'Mulai Rp 85.000'
  }
];

export interface WalletAsset {
  symbol: string;
  name: string;
  balance: number;
  valueIdr: number;
  icon: string;
}

export const ASSETS: WalletAsset[] = [
  { symbol: 'WAFT', name: 'WAINA Foundation Token', balance: 1250, valueIdr: 125000, icon: 'W' },
  { symbol: 'USDT', name: 'Tether', balance: 500, valueIdr: 7500000, icon: 'T' },
  { symbol: 'ETH', name: 'Ethereum', balance: 1.5, valueIdr: 45000000, icon: 'E' },
  { symbol: 'SOL', name: 'Solana', balance: 10, valueIdr: 15000000, icon: 'S' },
];

export type ProductType = 'DIGITAL' | 'MERCHANDISE' | 'NFT' | 'PROMPT_AI';

export interface ShopProduct {
  id: string;
  name: string;
  type: ProductType;
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  price: number;
  priceFormatted: string;
  image: string;
  rating: number;
  reviews: number;
  isVerified?: boolean;
  edition?: string;
  format?: string;
}

export interface CreatorStore {
  id: string;
  name: string;
  username: string;
  avatar: string;
  banner: string;
  productsCount: number;
  soldCount: number;
  rating: number;
  isVerified: boolean;
  bio: string;
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'p1',
    name: "Novel: Perempuan di Tepi Senja",
    type: 'DIGITAL',
    sellerId: 's1',
    sellerName: 'Aisyah Nulis',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aisyah',
    price: 35000,
    priceFormatted: 'Rp 35.000',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    reviews: 234,
    format: 'PDF + ePub',
    isVerified: true
  },
  {
    id: 'p2',
    name: "Kaos: Kutipan 'Hujan yang Terlambat'",
    type: 'MERCHANDISE',
    sellerId: 's1',
    sellerName: 'Aisyah Nulis',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aisyah',
    price: 149000,
    priceFormatted: 'Rp 149.000',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    reviews: 156,
    isVerified: true
  },
  {
    id: 'p3',
    name: "NFT: Koleksi Batik Digital #12",
    type: 'NFT',
    sellerId: 's2',
    sellerName: 'Dara Illustrates',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dara',
    price: 500000,
    priceFormatted: '500 WAFT',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop',
    rating: 5.0,
    reviews: 42,
    edition: '3 dari 10 tersisa',
    isVerified: true
  },
  {
    id: 'p4',
    name: "100 Prompt Nulis Novel Viral",
    type: 'PROMPT_AI',
    sellerId: 's3',
    sellerName: 'Nulis Pro',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Educate',
    price: 75000,
    priceFormatted: 'Rp 75.000',
    image: 'https://images.unsplash.com/photo-1675557009875-4303b60f15c7?q=80&w=800&auto=format&fit=crop',
    rating: 4.7,
    reviews: 89,
    format: 'PDF + File Teks',
    isVerified: true
  },
  {
    id: 'p5',
    name: "Album: Melankolis Nusantara Vol.1",
    type: 'DIGITAL',
    sellerId: 's4',
    sellerName: 'Rizky Composer',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Music',
    price: 45000,
    priceFormatted: 'Rp 45.000',
    image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    reviews: 120,
    format: 'MP3 Full Album',
    isVerified: true
  },
  {
    id: 'p6',
    name: "Poster: Karakter Novel A3",
    type: 'MERCHANDISE',
    sellerId: 's2',
    sellerName: 'Dara Illustrates',
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dara',
    price: 85000,
    priceFormatted: 'Rp 85.000',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop',
    rating: 4.6,
    reviews: 78,
    isVerified: true
  }
];

export const CREATOR_STORES: CreatorStore[] = [
  {
    id: 's1',
    name: 'Toko Aisyah Nulis',
    username: '@aisyah_nulis',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aisyah',
    banner: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1000&auto=format&fit=crop',
    productsCount: 15,
    soldCount: 420,
    rating: 4.9,
    isVerified: true,
    bio: 'Menyediakan draf novel, merchandise eksklusif, dan karya digital dari semesta Perempuan di Tepi Senja.'
  },
  {
    id: 's2',
    name: 'Toko Dara Illustrates',
    username: '@dara_illustrates',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dara',
    banner: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1000&auto=format&fit=crop',
    productsCount: 24,
    soldCount: 850,
    rating: 4.8,
    isVerified: true,
    bio: 'Galeri aset digital, NFT batik modern, dan merchandise seni cetak on-demand.'
  }
];
