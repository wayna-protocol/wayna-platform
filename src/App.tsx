/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  generateOutline, 
  continueWriting, 
  refineContent, 
  checkGrammar, 
  suggestCover 
} from './services/geminiService';
import {  
  PenTool, 
  Zap, 
  Building2, 
  Home, 
  Search, 
  PlusCircle, 
  BookOpen, 
  User, 
  Bell, 
  Sparkles, 
  ChevronRight, 
  CheckCircle2, 
  ArrowLeft,
  Share2,
  MoreVertical,
  TrendingUp,
  LayoutDashboard,
  CreditCard,
  Send,
  Download,
  Repeat,
  Layers,
  Image as ImageIcon,
  Smartphone,
  ShieldCheck,
  FileText,
  Activity,
  Award,
  CircleCheck,
  Cpu,
  Fingerprint,
  Link,
  Shield,
  Star,
  Clock,
  Play,
  Pause,
  Heart,
  MessageCircle,
  Music,
  Video,
  FileCode,
  Type,
  Camera,
  Coins,
  Rocket,
  Palette,
  Timer,
  Check,
  ShoppingBag,
  ShoppingCart,
  Store,
  Archive,
  Package,
  Printer,
  LayoutGrid,
  Compass,
  Monitor,
  Mic,
  Quote,
  Database,
  LogOut,
  Mail,
  Lock,
  History,
  Settings,
  Globe,
  Maximize,
  Minimize,
  X,
  Plus,
  Trash2
} from 'lucide-react';
import { Page, PROJECTS, Project, ASSETS, PoFLevel, SCROLL_ITEMS, ScrollItem, UserProfile, SHOP_PRODUCTS, CREATOR_STORES, ShopProduct, CreatorStore } from './types';

// --- Utility Components ---

const Button = ({ children, variant = 'primary', className = '', onClick }: any) => {
  const variants: any = {
    primary: 'bg-primary text-white shadow-lg shadow-blue-500/30 font-bold',
    outline: 'border-2 border-primary text-primary bg-white font-bold',
    dark: 'bg-dark text-white font-bold',
    ghost: 'bg-transparent text-gray-500 font-bold',
    gold: 'bg-gold text-white shadow-lg shadow-gold/30 font-bold',
  };
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className={`px-6 py-4 rounded-full text-sm tracking-wide transition-all ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

const Card = ({ children, className = '', onClick }: any) => (
  <div 
    onClick={onClick}
    className={`bg-white rounded-xl card-shadow border border-gray-100 overflow-hidden ${className}`}
  >
    {children}
  </div>
);

const Badge = ({ children, color = 'blue' }: any) => {
  const colors: any = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    gold: 'bg-gold/10 text-gold border-gold/20',
    green: 'bg-green-50 text-green-600 border-green-100',
    red: 'bg-red-50 text-red-600 border-red-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    platinum: 'bg-platinum/10 text-[#717171] border-platinum/20',
  };
  return (
    <span className={`px-2 py-1 rounded-lg text-[10px] font-bold border uppercase tracking-wider ${colors[color]}`}>
      {children}
    </span>
  );
};

// --- Screen Components ---

const WaftClaimAnimation = () => {
  const coins = Array.from({ length: 12 });
  
  return (
    <div className="fixed inset-0 pointer-events-none z-[200] flex items-center justify-center">
       {/* Background Dimming (Subtle) */}
       <motion.div 
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         exit={{ opacity: 0 }}
         className="absolute inset-0 bg-dark/20 backdrop-blur-[2px]"
       />

       {/* Central Burst Effect */}
       <motion.div
         initial={{ scale: 0, opacity: 0 }}
         animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0] }}
         transition={{ duration: 0.8, ease: "easeOut" }}
         className="w-40 h-40 rounded-full border-4 border-gold/40 absolute"
       />
       
       <motion.div
         initial={{ scale: 0, opacity: 0 }}
         animate={{ scale: [0, 1.2, 0.8], opacity: [0, 1, 0] }}
         transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
         className="w-64 h-64 rounded-full border-2 border-primary/20 absolute"
       />

       {/* Floating Coins Path */}
       {coins.map((_, i) => {
         const angle = (i / coins.length) * (Math.PI * 2);
         const distance = 150 + Math.random() * 100;
         const x = Math.cos(angle) * distance;
         const y = Math.sin(angle) * distance;
         const rotate = Math.random() * 360;

         return (
           <motion.div
             key={i}
             initial={{ scale: 0, x: 0, y: 0, opacity: 0 }}
             animate={{ 
               scale: [0, 1.2, 0.5, 0],
               x: [0, x],
               y: [0, y],
               opacity: [0, 1, 1, 0],
               rotate: [0, rotate]
             }}
             transition={{ 
               duration: 2, 
               delay: Math.random() * 0.2, 
               ease: [0.23, 1, 0.32, 1] 
             }}
             className="absolute text-gold filter drop-shadow-[0_0_10px_rgba(201,168,76,0.5)]"
           >
             <Coins size={24} className="fill-gold" />
           </motion.div>
         );
       })}

       {/* Main Text Indicator */}
       <div className="relative">
          <motion.div
            initial={{ scale: 0, y: 40, opacity: 0 }}
            animate={{ 
              scale: [0, 1.5, 1], 
              y: [40, 0, -100], 
              opacity: [0, 1, 1, 0] 
            }}
            transition={{ 
              duration: 2.5, 
              times: [0, 0.2, 0.8, 1],
              ease: "circOut"
            }}
            className="flex flex-col items-center"
          >
             <div className="bg-linear-to-b from-gold to-amber-600 w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl shadow-gold/40 border-4 border-white/20 mb-4 rotate-12">
                <Coins size={40} className="text-white fill-white animate-bounce" />
             </div>
             <div className="text-center">
                <h3 className="text-4xl font-black text-white italic tracking-tighter drop-shadow-2xl uppercase">
                  +10 WAFT!
                </h3>
                <p className="text-[10px] font-black text-gold tracking-[0.3em] uppercase italic mt-1 bg-white/10 backdrop-blur-md px-4 py-1 rounded-full border border-white/10">
                   REWARD EARNED
                </p>
             </div>
          </motion.div>
       </div>
    </div>
  );
};

const MOCK_USER: UserProfile = {
  name: "Bagus Putra",
  username: "@bagusputra",
  bio: "Penulis amatir yang suka mengeksplorasi senja Jakarta dan teknologi Web3. Sedang membangun masa depan kepenulisan yang lebih adil di WAYNA.",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bagus",
  trustScore: 88,
  stats: {
    projectsSupported: 12,
    worksPublished: 5,
    nftsOwned: 8
  },
  activities: [
    { id: '1', type: 'publication', title: 'Senja di Jakarta', date: '29 Apr 2026', status: 'Published' },
    { id: '2', type: 'investment', title: 'Project X - Sci-Fi Saga', date: '25 Apr 2026', value: '500 WAFT' },
    { id: '3', type: 'nft_mint', title: 'Founder Badge #082', date: '20 Apr 2026' },
    { id: '4', type: 'project_support', title: 'Poetry of Freedom', date: '15 Apr 2026', value: '100 WAFT' }
  ]
};

const MOCK_FOUNDERS: Record<string, UserProfile> = {
  "Ahmad Zaki": {
    name: "Ahmad Zaki",
    username: "@zaki_gosantri",
    bio: "EdTech visionary dedicated to pesantren digitalization. Co-founder at GoSantri.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad",
    trustScore: 94,
    stats: { projectsSupported: 42, worksPublished: 12, nftsOwned: 15 },
    activities: [{ id: 'z1', type: 'publication', title: 'Roadmap Santri Digital', date: '20 Apr 2026', status: 'Published' }]
  },
  "Siti Aminah": {
    name: "Siti Aminah",
    username: "@siti_nusantara",
    bio: "Historical fiction enthusiast. Bringing Nusantara's mythology to the world.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Siti",
    trustScore: 92,
    stats: { projectsSupported: 15, worksPublished: 8, nftsOwned: 20 },
    activities: [{ id: 's1', type: 'publication', title: 'Trilogi Nusantara: Bab 1', date: '05 Apr 2026', status: 'Published' }]
  }
};

const ResetPasswordScreen = ({ onBack }: any) => (
  <div className="flex-1 bg-white flex flex-col p-8 items-center justify-center max-w-md mx-auto w-full">
    <div className="w-full max-w-xs">
      <button onClick={onBack} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-dark mb-12"><ArrowLeft size={20} /></button>
      <div className="mb-12">
        <h1 className="text-3xl font-black italic uppercase tracking-tighter mb-2">Reset Password</h1>
        <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase">We'll send you a link to reset your legacy access</p>
      </div>
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest px-1">Email Address</label>
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 focus-within:border-primary transition-all">
            <Mail size={18} className="text-gray-400" />
            <input type="email" placeholder="example@wayna.io" className="bg-transparent flex-1 text-sm font-bold italic outline-none" />
          </div>
        </div>
        <Button onClick={() => alert('Reset link sent to your email!')} className="w-full !py-5 uppercase tracking-widest text-[12px] italic">Send Reset Link</Button>
      </div>
    </div>
  </div>
);

const UploadProductModal = ({ onClose, onAddProduct }: any) => {
  const [name, setName] = useState('');
  const [type, setType] = useState('DIGITAL');
  const [priceInput, setPriceInput] = useState('');
  const [synopsis, setSynopsis] = useState('');

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!name || !priceInput) {
      alert('Isi semua kolom yang wajib!');
      return;
    }
    const priceVal = parseInt(priceInput, 10) || 0;
    const formattedPrice = type === 'NFT' ? `${priceVal} WAFT` : `Rp ${priceVal.toLocaleString('id-ID')}`;
    
    const newProduct = {
      id: `p-${Date.now()}`,
      name,
      type,
      sellerId: 'user-id',
      sellerName: 'Profil Anda (Kreator)',
      sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Seunuma',
      price: priceVal,
      priceFormatted: formattedPrice,
      image: type === 'DIGITAL' 
        ? 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop'
        : type === 'MERCHANDISE'
        ? 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop'
        : type === 'NFT'
        ? 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop'
        : 'https://images.unsplash.com/photo-1675557009875-4303b60f15c7?q=80&w=800&auto=format&fit=crop',
      rating: 5.0,
      reviews: 1,
      format: type === 'DIGITAL' ? 'ePub + PDF' : 'Produk Fisik / Cetak',
      isVerified: true
    };
    onAddProduct(newProduct);
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-[300] flex items-center justify-center p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white max-w-sm w-full rounded-[40px] p-8 relative overflow-hidden shadow-2xl text-left"
      >
        <button onClick={onClose} className="absolute top-6 right-6 w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-dark hover:bg-gray-100 transition-colors"><X size={20} /></button>
        <Badge color="orange">KREATOR SHOP</Badge>
        <h2 className="text-xl font-black uppercase italic tracking-tighter mt-4 mb-1">Terbitkan Karya</h2>
        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-tight mb-6">Mulai jual digital novel atau merchandise</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Nama Produk / Judul Novel</label>
            <input 
              type="text" 
              required
              value={name} 
              onChange={e => setName(e.target.value)} 
              placeholder="Contoh: Novel Hujan Berbisik" 
              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 text-xs font-bold outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Tipe Produk</label>
              <select 
                value={type} 
                onChange={e => setType(e.target.value)} 
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-3 text-[10px] font-bold outline-none"
              >
                <option value="DIGITAL">Digital Novel / E-Book</option>
                <option value="MERCHANDISE">Merchandise</option>
                <option value="NFT">Koleksi NFT</option>
              </select>
            </div>
            <div>
              <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Harga (Rp)</label>
              <input 
                type="number" 
                required
                value={priceInput} 
                onChange={e => setPriceInput(e.target.value)} 
                placeholder="35000" 
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 text-xs font-bold outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Deskripsi Singkat</label>
            <textarea 
              value={synopsis} 
              onChange={e => setSynopsis(e.target.value)} 
              placeholder="Tulis ringkasan karya di sini..." 
              rows={2}
              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 text-[10px] font-bold outline-none focus:ring-2 focus:ring-orange-500/20 resize-none"
            />
          </div>

          <Button type="submit" className="w-full bg-[#F97316] hover:bg-orange-600 shadow-orange-500/20 italic uppercase tracking-widest text-[9px] !py-3">Terbitkan Sekarang</Button>
        </form>
      </motion.div>
    </motion.div>
  );
};

const ShopScreen = ({ onNavigate, onStoreSelect, cartItems = [], addToCart, openCart }: any) => {
  const [activeTab, setActiveTab] = useState('SEMUA');
  const [showUpload, setShowUpload] = useState(false);
  const [localProducts, setLocalProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('waina_shop_products');
      return saved ? JSON.parse(saved) : SHOP_PRODUCTS;
    } catch {
      return SHOP_PRODUCTS;
    }
  });

  const handleAddProduct = (newProduct: any) => {
    const updated = [newProduct, ...localProducts];
    setLocalProducts(updated);
    try {
      localStorage.setItem('waina_shop_products', JSON.stringify(updated));
    } catch (e) {}
  };

  const tabs = ['SEMUA', 'DIGITAL', 'MERCHANDISE', 'NFT', 'PROMPT AI'];
  
  const filteredProducts = activeTab === 'SEMUA' 
    ? localProducts 
    : localProducts.filter((p: any) => {
        if (activeTab === 'DIGITAL') return p.type === 'DIGITAL';
        if (activeTab === 'MERCHANDISE') return p.type === 'MERCHANDISE';
        if (activeTab === 'NFT') return p.type === 'NFT';
        if (activeTab === 'PROMPT AI') return p.type === 'PROMPT_AI';
        return true;
      });

  return (
    <div className="flex-1 flex flex-col pt-4 pb-24 overflow-y-auto no-scrollbar bg-[#F8F9FA]">
      <header className="px-6 py-4 bg-white border-b border-gray-100 flex items-center justify-between sticky top-0 z-20">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#F97316] rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
               <ShoppingBag size={20} />
            </div>
            <div>
               <h1 className="text-xl font-black italic uppercase tracking-tighter">WAINA Shop</h1>
               <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest italic">Karya Digital & Merchandise</p>
            </div>
         </div>
         <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowUpload(true)} 
              className="bg-[#F97316] text-white px-3.5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 shadow-md shadow-orange-500/10 cursor-pointer active:scale-95 transition-all"
            >
              <Plus size={12} /> Buat
            </button>
            <button 
               onClick={openCart} 
               className="w-10 h-10 bg-gray-50 hover:bg-gray-100 rounded-full flex items-center justify-center text-dark relative transition-colors cursor-pointer mr-1"
               title="Keranjang Belanja"
            >
               <ShoppingCart size={18} />
               {cartItems.length > 0 && (
                 <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#F97316] text-white text-[9px] font-black rounded-full flex items-center justify-center animate-bounce shadow-md">
                   {cartItems.reduce((acc: number, it: any) => acc + it.quantity, 0)}
                 </span>
               )}
            </button>
            <button onClick={() => onNavigate('home')} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-dark"><ArrowLeft size={20} /></button>
         </div>
      </header>
      
      {/* Upload Product Modal */}
      <AnimatePresence>
         {showUpload && (
            <UploadProductModal 
               onClose={() => setShowUpload(false)} 
               onAddProduct={handleAddProduct} 
            />
         )}
      </AnimatePresence>

      {/* Tabs */}
      <div className="bg-white px-6 py-4 flex gap-3 overflow-x-auto no-scrollbar border-b border-gray-100">
         {tabs.map(tab => (
            <button 
               key={tab} 
               onClick={() => setActiveTab(tab)}
               className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${activeTab === tab ? 'bg-dark text-white shadow-xl' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}
            >
               {tab}
            </button>
         ))}
      </div>

      <div className="p-6">
         {/* Popular Stores */}
         <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
               <h2 className="text-sm font-black uppercase italic tracking-widest text-[#F97316]">Toko Populer Minggu Ini</h2>
               <span className="text-[9px] font-black text-gray-400 border-b border-gray-200">LIHAT SEMUA</span>
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
               {CREATOR_STORES.map(store => (
                  <div key={store.id} onClick={() => onStoreSelect(store)} className="shrink-0 w-64 bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden group cursor-pointer hover:shadow-xl transition-all">
                     <div className="h-24 bg-gray-100 relative">
                        <img src={store.banner} className="w-full h-full object-cover opacity-80" />
                        <div className="absolute inset-0 bg-linear-to-t from-dark/60 to-transparent" />
                        <div className="absolute -bottom-6 left-6 w-12 h-12 rounded-2xl border-4 border-white overflow-hidden bg-white shadow-lg">
                           <img src={store.avatar} className="w-full h-full object-cover" />
                        </div>
                     </div>
                     <div className="p-6 pt-8">
                        <div className="flex items-center gap-2 mb-1">
                           <p className="font-black text-dark text-xs truncate italic">{store.name}</p>
                           {store.isVerified && <CheckCircle2 size={12} className="text-[#F97316] shrink-0" />}
                        </div>
                        <p className="text-[10px] text-gray-400 font-bold mb-4">{store.username}</p>
                        <div className="flex items-center gap-3">
                           <div className="px-3 py-1 bg-gray-50 rounded-lg text-[9px] font-black uppercase text-gray-500">{store.productsCount} Produk</div>
                           <div className="flex items-center gap-1 text-[9px] font-black text-gold"><Star size={10} fill="currentColor" /> {store.rating}</div>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* Products Grid */}
         <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map(product => (
               <div key={product.id} className="bg-white rounded-[28px] border border-gray-100 overflow-hidden group shadow-sm hover:shadow-xl transition-all">
                  <div className="aspect-square relative overflow-hidden bg-gray-50">
                     <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                     <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-sm">
                        {product.type.replace('_', ' ')}
                     </div>
                  </div>
                  <div className="p-5">
                     <div className="flex items-center gap-2 mb-2">
                        <div className="w-4 h-4 rounded-full overflow-hidden shrink-0">
                           <img src={product.sellerAvatar} className="w-full h-full object-cover" />
                        </div>
                        <p className="text-[9px] font-bold text-gray-400 truncate uppercase tracking-tight">{product.sellerName}</p>
                     </div>
                     <h3 className="text-xs font-black text-dark mb-1 h-8 line-clamp-2 italic uppercase leading-tight">{product.name}</h3>
                     <div className="flex items-center justify-between mt-4">
                        <p className="text-sm font-black text-[#F97316] italic">{product.priceFormatted}</p>
                        <button 
                           onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                           className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center text-dark hover:bg-[#F97316] hover:text-white transition-colors cursor-pointer"
                        >
                           <ShoppingCart size={14} />
                        </button>
                     </div>
                  </div>
               </div>
            ))}
         </div>

         {/* Open Store Banner */}
         <div className="mt-12 bg-[#F97316] rounded-[40px] p-10 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-12 translate-x-12 blur-3xl" />
            <div className="relative z-10">
               <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                  <Store size={28} className="text-white" />
               </div>
               <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-2">Buka Toko Kamu Sekarang</h2>
               <p className="text-sm font-medium text-white/80 max-w-[200px] leading-relaxed mb-8 uppercase tracking-tight italic">Jual karya digital dan merchandise kreatifmu. Gratis!</p>
               <Button onClick={() => setShowUpload(true)} variant="dark" className="bg-white text-[#F97316] border-none !px-8 hover:scale-105">Mulai Jualan</Button>
            </div>
            <div className="absolute bottom-6 right-6 opacity-20">
               <Package size={80} />
            </div>
         </div>
      </div>
    </div>
  );
};

const CreatorStoreDetailScreen = ({ store, onBack, onNavigate, cartItems = [], addToCart, openCart }: any) => {
  const [activeTab, setActiveTab] = useState('SEMUA');
  const tabs = ['SEMUA', 'DIGITAL', 'MERCHANDISE', 'NFT'];
  
  const products = SHOP_PRODUCTS.filter(p => p.sellerId === store.id);
  const filteredProducts = activeTab === 'SEMUA' 
    ? products 
    : products.filter(p => {
        if (activeTab === 'DIGITAL') return p.type === 'DIGITAL';
        if (activeTab === 'MERCHANDISE') return p.type === 'MERCHANDISE';
        if (activeTab === 'NFT') return p.type === 'NFT';
        return true;
      });

  return (
    <div className="flex-1 flex flex-col bg-white pb-24 overflow-y-auto no-scrollbar">
      <div className="h-56 relative">
         <img src={store.banner} className="w-full h-full object-cover" />
         <div className="absolute inset-0 bg-linear-to-b from-dark/40 to-dark/80" />
         <button onClick={onBack} className="absolute top-6 left-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white"><ArrowLeft size={20} /></button>
         <button 
           onClick={openCart}
           className="absolute top-6 right-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white relative transition-colors cursor-pointer"
           title="Keranjang Belanja"
         >
            <ShoppingCart size={18} />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#F97316] text-white text-[9px] font-black rounded-full flex items-center justify-center animate-bounce shadow-md">
                {cartItems.reduce((acc: number, it: any) => acc + it.quantity, 0)}
              </span>
            )}
         </button>
         <div className="absolute -bottom-12 left-8 flex items-end gap-6">
            <div className="w-24 h-24 rounded-[32px] border-8 border-white bg-white overflow-hidden shadow-2xl relative">
               <img src={store.avatar} className="w-full h-full object-cover" />
               {store.isVerified && <div className="absolute bottom-1 right-1 w-5 h-5 bg-[#F97316] rounded-full border-2 border-white flex items-center justify-center shadow-lg"><Check size={10} className="text-white" /></div>}
            </div>
         </div>
      </div>

      <div className="mt-16 px-8 mb-10">
         <div className="flex justify-between items-start mb-6">
            <div>
               <h1 className="text-2xl font-black italic uppercase tracking-tighter mb-1">{store.name}</h1>
               <p className="text-[10px] font-black text-[#F97316] uppercase tracking-widest">{store.username}</p>
            </div>
            <div className="flex gap-2">
               <button className="px-6 py-2 bg-[#F97316] text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-orange-500/20">Ikuti Toko</button>
               <button className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-dark"><Share2 size={18} /></button>
            </div>
         </div>
         <p className="text-xs font-medium text-gray-500 leading-relaxed max-w-lg mb-8 uppercase tracking-tight italic">{store.bio}</p>
         
         <div className="flex gap-8 border-t border-b border-gray-100 py-6">
            <div className="text-center">
               <p className="text-lg font-black text-dark italic">{store.productsCount}</p>
               <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Produk</p>
            </div>
            <div className="text-center">
               <p className="text-lg font-black text-dark italic">{store.soldCount}+</p>
               <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Terjual</p>
            </div>
            <div className="text-center">
               <div className="flex items-center gap-1 text-lg font-black text-gold italic"><Star size={16} fill="currentColor" /> {store.rating}</div>
               <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Rating</p>
            </div>
         </div>
      </div>

      {/* Tabs */}
      <div className="px-8 pb-6 flex gap-4 overflow-x-auto no-scrollbar">
         {tabs.map(tab => (
            <button 
               key={tab} 
               onClick={() => setActiveTab(tab)}
               className={`text-[10px] font-black uppercase tracking-widest border-b-2 pb-2 transition-all ${activeTab === tab ? 'border-[#F97316] text-dark' : 'border-transparent text-gray-300'}`}
            >
               {tab}
            </button>
         ))}
      </div>

      <div className="px-8 grid grid-cols-2 gap-4">
         {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-[28px] border border-gray-50 overflow-hidden group shadow-sm">
               <div className="aspect-square relative overflow-hidden bg-gray-50">
                  <img src={product.image} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest">
                     {product.type}
                  </div>
               </div>
               <div className="p-4">
                  <h3 className="text-[11px] font-black text-dark mb-1 h-8 line-clamp-2 italic uppercase leading-tight">{product.name}</h3>
                  <div className="flex items-center justify-between mt-3">
                     <p className="text-xs font-black text-[#F97316] italic">{product.priceFormatted}</p>
                     <button
                        onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                        className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center text-dark/60 hover:bg-[#F97316] hover:text-white transition-colors cursor-pointer"
                        title="Tambah ke Keranjang"
                     >
                        <ShoppingCart size={12} />
                     </button>
                  </div>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
};

const CartDrawer = ({ onClose, cartItems, updateCartQuantity, removeFromCart, onCheckout }: any) => {
  // Group and sum up cart items by currency symbol
  const totalsByCurrency = cartItems.reduce((acc: Record<string, number>, item: any) => {
    const product = item.product;
    const symbol = product.priceSymbol || (product.priceFormatted?.includes('SOL') ? 'SOL' : product.priceFormatted?.includes('WAFT') ? 'WAFT' : 'IDR');
    const numericPrice = product.price || parseFloat(product.priceFormatted?.replace(/[^\d.]/g, '') || '0');
    
    if (!acc[symbol]) acc[symbol] = 0;
    acc[symbol] += numericPrice * item.quantity;
    return acc;
  }, {});

  const getFormattedTotal = (symbol: string, amt: number) => {
    if (symbol === 'SOL') return `${amt.toFixed(3)} SOL`;
    if (symbol === 'WAFT') return `${amt.toLocaleString('id-ID')} WAFT`;
    return `Rp ${amt.toLocaleString('id-ID')}`;
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex justify-end z-[250]">
      {/* Background overlay click-off handler */}
      <div className="absolute inset-0" onClick={onClose} />
      
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl z-10 border-l border-gray-100"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
           <div>
              <div className="flex items-center gap-2">
                 <ShoppingCart className="text-[#F97316]" size={20} />
                 <h2 className="text-lg font-black uppercase italic tracking-tighter text-dark">Keranjang Belanja</h2>
              </div>
              <p className="text-[9px] font-black uppercase text-gray-400 tracking-wider mt-1">{cartItems.length} item unik dalam antrean</p>
           </div>
           <button onClick={onClose} className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-dark/40 hover:bg-red-50 hover:text-red-500 transition-colors cursor-pointer">
              <X size={18} />
           </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar border-b border-gray-100">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
               <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 mb-4 border border-dashed border-gray-200">
                  <ShoppingCart size={28} />
               </div>
               <h3 className="font-black text-sm text-dark italic uppercase">Keranjang Kosong</h3>
               <p className="text-[10px] text-gray-400 font-bold max-w-xs mt-2 uppercase tracking-tight leading-relaxed">
                  Jelajahi Waina Shop atau Creator Store untuk memburu digital item esensial & merchandise eksklusif!
               </p>
               <button onClick={onClose} className="mt-6 px-6 py-3 bg-[#F97316] text-white text-[10px] font-black rounded-xl uppercase tracking-widest italic hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20">
                  Mulai Jelajah
               </button>
            </div>
          ) : (
            cartItems.map((item: any) => {
              const product = item.product;
              const symbol = product.priceSymbol || (product.priceFormatted?.includes('SOL') ? 'SOL' : product.priceFormatted?.includes('WAFT') ? 'WAFT' : 'IDR');
              const numericValue = product.price || parseFloat(product.priceFormatted?.replace(/[^\d.]/g, '') || '0');
              const itemTotalRaw = numericValue * item.quantity;
              
              return (
                 <div key={product.id} className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100 flex gap-4 items-center group hover:border-[#F97316]/20 transition-all">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-gray-100 bg-white">
                       <img src={product.image} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                       <span className="text-[8px] font-black uppercase text-primary bg-primary/5 px-2 py-0.5 rounded-full tracking-widest">{product.type || 'Web3 Item'}</span>
                       <h4 className="text-xs font-black text-dark tracking-tight leading-none mt-2 truncate uppercase italic">{product.name}</h4>
                       <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-widest">{product.priceFormatted}</p>
                       
                       {/* Controls */}
                       <div className="flex items-center gap-3 mt-3">
                          <button 
                             onClick={() => updateCartQuantity(product.id, -1)}
                             className="w-6 h-6 rounded bg-white border border-gray-100 flex items-center justify-center text-[10px] font-black hover:border-red-200 hover:text-red-500 transition-colors text-dark/60 cursor-pointer"
                          >
                             -
                          </button>
                          <span className="text-xs font-black text-dark font-mono">{item.quantity}</span>
                          <button 
                             onClick={() => updateCartQuantity(product.id, 1)}
                             className="w-6 h-6 rounded bg-white border border-gray-100 flex items-center justify-center text-[10px] font-black hover:border-[#F97316]/20 hover:text-[#F97316] transition-colors text-dark/60 cursor-pointer"
                          >
                             +
                          </button>
                       </div>
                    </div>
                    <div className="text-right flex flex-col justify-between items-end h-full gap-4">
                       <button onClick={() => removeFromCart(product.id)} className="text-gray-300 hover:text-red-500 transition-colors p-1 cursor-pointer">
                          <Trash2 size={14} />
                       </button>
                       <p className="text-xs font-black text-dark italic mt-auto">
                          {getFormattedTotal(symbol, itemTotalRaw)}
                       </p>
                    </div>
                 </div>
              );
            })
          )}
        </div>

        {/* Summary Footer */}
        {cartItems.length > 0 && (
           <div className="p-6 bg-gray-50/50 space-y-4">
              <div className="space-y-2">
                 <p className="text-[9px] font-black text-gray-400 tracking-wider uppercase">Rincian Total Belanja</p>
                 {Object.entries(totalsByCurrency).map(([symbol, total]: [string, any]) => (
                    <div key={symbol} className="flex justify-between items-center">
                       <span className="text-xs font-bold text-gray-400 capitalize">{symbol === 'IDR' ? 'Rupiah' : symbol + ' Balance'}</span>
                       <span className="text-sm font-black text-dark italic">{getFormattedTotal(symbol, total)}</span>
                    </div>
                 ))}
              </div>
              
              <div className="flex flex-col gap-2 pt-2">
                 <button 
                    onClick={() => onCheckout('WAFT')}
                    className="w-full bg-[#F97316] hover:bg-orange-600 text-white py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider italic shadow-lg shadow-orange-500/20 hover:scale-[1.01] transition-all cursor-pointer"
                 >
                    <CheckCircle2 size={16} />
                    Bayar dengan WAFT
                 </button>
                 <button 
                    onClick={() => onCheckout('IDR')}
                    className="w-full bg-dark hover:bg-[#1a1a1a] text-white py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider italic shadow-lg shadow-dark/20 hover:scale-[1.01] transition-all cursor-pointer"
                 >
                    <Coins size={16} className="text-gold" />
                    Bayar dengan IDR (USDT)
                 </button>
              </div>
           </div>
        )}
      </motion.div>
    </div>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('splash');
  const [selectedProject, setSelectedProject] = useState<Project | null>(PROJECTS[0]);
  const [waftClaimed, setWaftClaimed] = useState(false);
  const [showClaimEffect, setShowClaimEffect] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null);
  const [selectedStore, setSelectedStore] = useState<CreatorStore | null>(null);
  const [notifications, setNotifications] = useState<any[]>([
    { id: 1, title: 'Reward Likuiditas Cair!', time: '2j lalu' },
    { id: 2, title: 'Founder Aisyah Posting Update!', time: '5j lalu' },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [allProjects, setAllProjects] = useState<Project[]>(PROJECTS);
  const [showAI, setShowAI] = useState(false);
  const [activeAI, setActiveAI] = useState<'claude' | 'gemini' | 'chatgpt'>('gemini');
  const [showCreateSheet, setShowCreateSheet] = useState(false);

  // Shopping Cart & dynamic Wallet Assets state
  const [cartItems, setCartItems] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('waina_cart_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [walletAssets, setWalletAssets] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('waina_wallet_assets');
      return saved ? JSON.parse(saved) : ASSETS;
    } catch {
      return ASSETS;
    }
  });

  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [cartToast, setCartToast] = useState<string | null>(null);

  const showCartToastMsg = (msg: string) => {
    setCartToast(msg);
    setTimeout(() => setCartToast(null), 3000);
  };

  const addToCart = (product: any) => {
    setCartItems(prev => {
      const existing = prev.find((item: any) => item.product.id === product.id);
      let updated;
      if (existing) {
        updated = prev.map((item: any) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      } else {
        updated = [...prev, { product, quantity: 1 }];
      }
      try {
        localStorage.setItem('waina_cart_items', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    showCartToastMsg(`${product.name} telah ditambahkan ke keranjang! 🛒`);
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => {
      const updated = prev.filter((item: any) => item.product.id !== productId);
      try {
        localStorage.setItem('waina_cart_items', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCartItems(prev => {
      const updated = prev.map((item: any) => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: Math.max(1, newQty) };
        }
        return item;
      });
      try {
        localStorage.setItem('waina_cart_items', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    try {
      localStorage.setItem('waina_cart_items', JSON.stringify([]));
    } catch (e) {}
  };

  const checkoutCart = (paymentMethod: 'WAFT' | 'IDR') => {
    let totalWAFT = 0;
    let totalIDR = 0;
    
    cartItems.forEach((item: any) => {
      const isWaft = item.product.type === 'NFT' || item.product.priceFormatted.includes('WAFT');
      if (isWaft) {
        totalWAFT += item.product.price * item.quantity;
      } else {
        totalIDR += item.product.price * item.quantity;
      }
    });

    const totalInWaft = totalWAFT + (totalIDR / 100);
    const totalInIDR = totalIDR + (totalWAFT * 105); // slightly adjusted for conversion or fees

    const waftAsset = walletAssets.find((a: any) => a.symbol === 'WAFT');
    const usdtAsset = walletAssets.find((a: any) => a.symbol === 'USDT');
    
    if (paymentMethod === 'WAFT') {
      if (!waftAsset || waftAsset.balance < totalInWaft) {
        alert(`Saldo WAFT tidak mencukupi! Diperlukan ${totalInWaft.toLocaleString()} WAFT, saldo Anda ${waftAsset ? waftAsset.balance.toLocaleString() : 0} WAFT.`);
        return false;
      }

      setWalletAssets(prev => {
        const updated = prev.map((a: any) => {
          if (a.symbol === 'WAFT') {
            const newBal = a.balance - totalInWaft;
            return { ...a, balance: newBal, valueIdr: newBal * 100 };
          }
          return a;
        });
        localStorage.setItem('waina_wallet_assets', JSON.stringify(updated));
        return updated;
      });
    } else {
      if (!usdtAsset || usdtAsset.valueIdr < totalInIDR) {
        alert(`Saldo USDT tidak mencukupi! Diperlukan Rp ${totalInIDR.toLocaleString('id-ID')} IDR, saldo USDT Anda Rp ${usdtAsset ? usdtAsset.valueIdr.toLocaleString('id-ID') : 0}.`);
        return false;
      }

      setWalletAssets(prev => {
        const updated = prev.map((a: any) => {
          if (a.symbol === 'USDT') {
            const newValIdr = a.valueIdr - totalInIDR;
            return { ...a, valueIdr: newValIdr, balance: Number((newValIdr / 15000).toFixed(2)) };
          }
          return a;
        });
        localStorage.setItem('waina_wallet_assets', JSON.stringify(updated));
        return updated;
      });
    }

    setNotifications((prev: any) => [
      {
        id: Date.now(),
        title: `Pembelian Berhasil! Membeli ${cartItems.length} produk di WAINA Shop.`,
        time: 'Baru saja',
        read: false
      },
      ...prev
    ]);

    clearCart();
    return true;
  };

  // Auto transition from splash
  useEffect(() => {
    if (currentPage === 'splash') {
      const timer = setTimeout(() => setCurrentPage('onboarding'), 2500);
      return () => clearTimeout(timer);
    }
  }, [currentPage]);

  const goTo = (page: Page) => {
    window.scrollTo(0, 0);
    setCurrentPage(page);
  };

  const claimWaft = () => {
    setWaftClaimed(true);
    setShowClaimEffect(true);
    setTimeout(() => {
      setWaftClaimed(false);
      setShowClaimEffect(false);
    }, 4000);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'splash': return <SplashScreen />;
      case 'onboarding': return <OnboardingScreen onNext={() => goTo('wallet_connect')} />;
      case 'wallet_connect': return <WalletConnectScreen onConnect={() => goTo('home')} />;
      case 'home': return <HomeScreen onNavigate={goTo} onProjectSelect={(p) => { setSelectedProject(p); goTo('detail'); }} onClaim={claimWaft} walletAssets={walletAssets} />;
      case 'scroll': return <ScrollScreen onNavigate={goTo} onClaim={claimWaft} />;
      case 'funding': return <FundingScreen onNavigate={goTo} onProjectSelect={(p) => { setSelectedProject(p); goTo('detail'); }} projects={allProjects} />;
      case 'detail': return (
        <DetailScreen 
          project={allProjects.find(p => p.id === selectedProject?.id) || selectedProject!} 
          onBack={() => goTo('funding')} 
          onNavigate={goTo} 
          isLoggedIn={isLoggedIn}
          user={user}
          onViewFounder={(name: string) => {
            setSelectedProfile(MOCK_FOUNDERS[name] || null);
            goTo('profile_detail');
          }}
          onPostUpdate={(projectId: string, update: any) => {
            setAllProjects(prev => prev.map(p => p.id === projectId ? { ...p, updates: [update, ...p.updates] } : p));
            setNotifications(prev => [{ id: Date.now(), title: `${selectedProject?.founder} posting update baru!`, time: 'Baru saja' }, ...prev]);
          }}
        />
      );
      case 'create': return <CreateCampaignScreen onBack={() => goTo('home')} />;
      case 'explore': return <ExploreScreen onNavigate={goTo} onClaim={claimWaft} />;
      case 'studio': return <StudioScreen onNavigate={goTo} activeAI={activeAI} setActiveAI={setActiveAI} />;
      case 'academy': return <AcademyScreen onBack={() => goTo('home')} onNavigate={goTo} />;
      case 'reading_club': return <ReadingClubScreen onBack={() => goTo('home')} onNavigate={goTo} />;
      case 'collab': return <CollabMarketplaceScreen onBack={() => goTo('home')} />;
      case 'shop': return <ShopScreen onNavigate={goTo} onStoreSelect={(s: CreatorStore) => { setSelectedStore(s); goTo('creator_store'); }} cartItems={cartItems} addToCart={addToCart} openCart={() => setShowCartDrawer(true)} />;
      case 'creator_store': return <CreatorStoreDetailScreen store={selectedStore!} onBack={() => goTo('shop')} onNavigate={goTo} cartItems={cartItems} addToCart={addToCart} openCart={() => setShowCartDrawer(true)} />;
      case 'wallet': return <WalletScreen onNavigate={goTo} walletAssets={walletAssets} />;
      case 'profile': return <ProfileScreen onNavigate={(p: any) => { if (p === 'login') goTo('login'); else if (p === 'ads') goTo('ads'); else goTo(p); }} />;
      case 'notification': return (
        <NotificationScreen 
          onBack={() => goTo('home')} 
          notifications={notifications} 
        />
      );
      case 'ads': return <AdsDashboardScreen onBack={() => goTo('explore')} />;
      case 'market': return <MarketScreen onBack={() => goTo('explore')} onNavigate={goTo} />;
      case 'pof_dashboard': return <PoFDashboardScreen project={selectedProject!} onBack={() => goTo('detail')} />;
      case 'writing_editor': return <WritingEditorScreen onBack={() => goTo('studio')} />;
      case 'login': return (
        <LoginScreen 
          onBack={() => goTo('profile')} 
          onLogin={(userData: any) => { 
            setIsLoggedIn(true); 
            setUser({ ...MOCK_USER, ...userData }); 
            goTo('profile_detail'); 
          }} 
          onGoToSignUp={() => goTo('signup')} 
          onForgot={() => goTo('reset_password')} 
        />
      );
      case 'signup': return (
        <SignUpScreen 
          onBack={() => goTo('login')} 
          onSignUp={(userData: any) => { 
            setIsLoggedIn(true); 
            setUser({ ...MOCK_USER, ...userData }); 
            goTo('profile_detail'); 
          }} 
        />
      );
      case 'reset_password': return <ResetPasswordScreen onBack={() => goTo('login')} />;
      case 'profile_detail': return <ProfileDetailScreen user={selectedProfile || user!} onBack={() => goTo('profile')} onLogout={selectedProfile ? undefined : () => { setIsLoggedIn(false); setUser(null); goTo('profile'); }} />;
      default: return <HomeScreen onNavigate={goTo} onProjectSelect={(p) => { setSelectedProject(p); goTo('detail'); }} onClaim={claimWaft} walletAssets={walletAssets} />;
    }
  };

  const handleProfileClick = () => {
    setSelectedProfile(null);
    if (isLoggedIn) {
      goTo('profile_detail');
    } else {
      goTo('profile');
    }
  };

  return (
    <div className="min-h-screen bg-offwhite flex flex-col font-sans overflow-x-hidden">
      <div className="flex flex-1 w-full max-w-7xl mx-auto relative h-full">
        {/* Desktop Sidebar */}
        {!['splash', 'onboarding', 'wallet_connect'].includes(currentPage) && (
          <aside className="hidden md:flex flex-col w-72 bg-white border-r border-gray-100 p-8 sticky top-0 h-screen z-50">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center font-black text-white italic tracking-tighter shadow-lg shadow-primary/30">W</div>
              <span className="font-black text-2xl tracking-tight italic">WAYNA</span>
            </div>

            <nav className="flex-1 space-y-2">
              <SidebarItem icon={<Home size={22} />} label="HOME" active={currentPage === 'home'} onClick={() => goTo('home')} />
              <SidebarItem icon={<Smartphone size={22} />} label="SCROLL" active={currentPage === 'scroll'} onClick={() => goTo('scroll')} />
              <SidebarItem icon={<PlusCircle size={22} />} label="CREATE" active={currentPage === 'create'} onClick={() => setShowCreateSheet(true)} />
              <SidebarItem icon={<BookOpen size={22} />} label="STUDIO" active={currentPage === 'studio'} onClick={() => goTo('studio')} />
              <SidebarItem icon={<Fingerprint size={22} />} label="FUNDING" active={currentPage === 'funding'} onClick={() => goTo('funding')} />
              <SidebarItem icon={<User size={22} />} label="PROFIL" active={['profile', 'profile_detail', 'login', 'signup'].includes(currentPage)} onClick={handleProfileClick} />
            </nav>

            <div className="mt-auto pt-8 border-t border-gray-100">
               <button onClick={() => goTo('wallet')} className="w-full bg-gold/10 p-4 rounded-2xl flex items-center justify-between border border-gold/10 hover:bg-gold/20 transition-all">
                  <div className="flex items-center gap-3">
                    <Coins size={20} className="text-gold" />
                    <span className="text-sm font-black text-gold italic">${(walletAssets.find((a: any) => a.symbol === 'WAFT')?.balance ?? 1250).toLocaleString()}</span>
                  </div>
                 <ChevronRight size={16} className="text-gold/40" />
               </button>
            </div>
          </aside>
        )}

        <main className="flex-1 flex flex-col relative w-full overflow-hidden min-h-screen shadow-2xl md:shadow-none bg-white md:bg-transparent">
          {/* Desktop header */}
          {!['splash', 'onboarding', 'wallet_connect', 'scroll'].includes(currentPage) && (
            <header className="hidden md:flex items-center justify-between px-12 py-6 bg-white border-b border-gray-50 sticky top-0 z-40">
               <div className="flex-1 max-w-xl relative group">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Search projects, NFT, or creators..." 
                    className="w-full bg-gray-50 border border-transparent focus:border-primary py-3 pl-12 pr-6 rounded-2xl text-xs font-bold outline-none transition-all"
                  />
               </div>
               <div className="flex items-center gap-6 ml-12">
                  <button onClick={() => setShowNotifications(!showNotifications)} className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:text-primary transition-all relative">
                     <Bell size={20} />
                     {notifications.some(n => !n.read) && <div className="absolute top-3 right-3 w-2 h-2 bg-primary rounded-full border-2 border-white" />}
                  </button>
                  <button onClick={() => goTo('wallet')} className="flex items-center gap-3 bg-dark text-white px-6 py-3 rounded-2xl hover:bg-[#1a1a1a] transition-all shadow-xl shadow-dark/10">
                     <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center font-black text-[10px] italic">W</div>
                     <span className="text-[10px] font-black uppercase tracking-widest italic">
                        {(() => {
                           const bal = walletAssets.find((a: any) => a.symbol === 'WAFT')?.balance ?? 1250;
                           return bal >= 1000 ? (bal / 1000).toFixed(2) + 'k WAFT' : bal.toLocaleString() + ' WAFT';
                        })()}
                     </span>
                  </button>
                  <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-primary/20 cursor-pointer hover:border-primary transition-all" onClick={handleProfileClick}>
                     <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=senuma" className="w-full h-full object-cover" />
                  </div>
               </div>

               {/* Notifications Popover */}
               <AnimatePresence>
                  {showNotifications && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-20 right-12 w-80 bg-white rounded-[32px] shadow-2xl border border-gray-100 p-6 z-50 overflow-hidden"
                    >
                       <div className="flex justify-between items-center mb-6">
                          <h3 className="font-black text-xs uppercase italic tracking-widest text-dark">Notifikasi</h3>
                          <button onClick={() => setNotifications(n => n.map(it => ({ ...it, read: true })))} className="text-[8px] font-black text-primary uppercase italic">MARK READ</button>
                       </div>
                       <div className="space-y-4 max-h-[300px] overflow-y-auto no-scrollbar">
                          {notifications.map(n => (
                            <div key={n.id} className="group cursor-pointer">
                               <div className="flex gap-4 items-start">
                                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${n.read ? 'bg-gray-50 text-gray-300' : 'bg-primary/10 text-primary'}`}>
                                     <Zap size={14} />
                                  </div>
                                  <div className="flex-1">
                                     <p className={`text-[10px] font-bold leading-relaxed italic ${n.read ? 'text-gray-400' : 'text-dark font-black'}`}>{n.title}</p>
                                     <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest mt-1">{n.time}</p>
                                  </div>
                                  {!n.read && <div className="w-2 h-2 bg-primary rounded-full mt-2" />}
                               </div>
                               <div className="h-px bg-gray-50 w-full mt-4" />
                            </div>
                          ))}
                       </div>
                       <button className="w-full mt-6 py-3 text-[9px] font-black uppercase text-gray-400 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all">Lihat Semua Legasi</button>
                    </motion.div>
                  )}
               </AnimatePresence>
            </header>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col h-full bg-white"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating AI Button removed as requested to be merged into navbar */}

      {/* Mobile Bottom Navigation */}
      {!['splash', 'onboarding', 'wallet_connect'].includes(currentPage) && (
        <nav className={`md:hidden fixed bottom-0 w-full ${currentPage === 'scroll' ? 'bg-black/90 text-white' : 'bg-white/95 text-dark'} backdrop-blur-3xl border-t border-gray-100/10 px-4 py-4 pb-8 flex justify-between items-center z-[100] shadow-[0_-10px_40px_rgba(0,0,0,0.05)]`}>
          <NavIcon icon={<Home size={20} />} label="HOME" active={currentPage === 'home'} onClick={() => goTo('home')} />
          <NavIcon icon={<Search size={20} />} label="EKSPLORE" active={currentPage === 'explore'} onClick={() => goTo('explore')} />
          
          {/* Prominent Center-aligned Buat Button */}
          <div className="flex flex-col items-center justify-center -mt-8">
            <button 
              onClick={() => setShowCreateSheet(true)}
              className={`w-14 h-14 rounded-[22px] flex items-center justify-center shadow-2xl transition-all active:scale-90 border-4 ${currentPage === 'scroll' ? 'border-black' : 'border-white'} ${currentPage === 'create' || showCreateSheet ? 'bg-primary text-white shadow-primary/40' : 'bg-dark text-white'}`}
            >
              <PlusCircle size={28} />
            </button>
            <span className={`text-[8px] font-black mt-1.5 uppercase tracking-widest italic ${currentPage === 'create' || showCreateSheet ? 'text-primary' : 'text-gray-400'}`}>BUAT</span>
          </div>

          <NavIcon icon={<Sparkles size={20} />} label="ASISTEN" active={showAI} onClick={() => setShowAI(true)} />
          <NavIcon icon={<User size={20} />} label="PROFIL" active={['profile', 'profile_detail', 'login', 'signup'].includes(currentPage)} onClick={handleProfileClick} />
        </nav>
      )}

      {/* Create Sheet */}
      <AnimatePresence>
        {showCreateSheet && (
          <CreateSheet onClose={() => setShowCreateSheet(false)} onNavigate={goTo} />
        )}
      </AnimatePresence>

      {/* AI Assistant Modal */}
      <AnimatePresence>
        {showAI && <AIModal onClose={() => setShowAI(false)} activeAI={activeAI} setActiveAI={setActiveAI} />}
      </AnimatePresence>

      {/* WAFT Claim Interactive Animation */}
      <AnimatePresence>
        {showClaimEffect && <WaftClaimAnimation />}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {waftClaimed && (
          <motion.div
            initial={{ y: 50, opacity: 0, x: '-50%' }}
            animate={{ y: -100, opacity: 1, x: '-50%' }}
            exit={{ y: 50, opacity: 0, x: '-50%' }}
            className="fixed bottom-0 left-1/2 bg-green-600 text-white px-6 py-3 rounded-full flex items-center gap-2 shadow-xl z-[60]"
          >
            <CircleCheck size={18} />
            <span className="font-bold text-sm">+10 WAFT Diklaim!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shopping Cart Drawer */}
      <AnimatePresence>
        {showCartDrawer && (
          <CartDrawer 
            onClose={() => setShowCartDrawer(false)} 
            cartItems={cartItems}
            updateCartQuantity={updateCartQuantity}
            removeFromCart={removeFromCart}
            onCheckout={checkoutCart}
          />
        )}
      </AnimatePresence>

      {/* Cart Actions Toast notification */}
      <AnimatePresence>
        {cartToast && (
          <motion.div
            initial={{ y: 50, opacity: 0, x: '-50%' }}
            animate={{ y: -60, opacity: 1, x: '-50%' }}
            exit={{ y: 50, opacity: 0, x: '-50%' }}
            className="fixed bottom-10 left-1/2 bg-dark/95 backdrop-blur-md text-[#F97316] font-black italic tracking-tight text-xs px-6 py-4 rounded-3xl flex items-center gap-2.5 shadow-2xl border border-[#F97316]/20 z-[300]"
          >
            <Sparkles size={16} className="text-gold" />
            <span>{cartToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Screens (Internal) ---

const NotificationScreen = ({ onBack, notifications }: any) => (
  <div className="flex-1 flex flex-col bg-white">
     <div className="p-6 border-b border-gray-100 flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-dark"><ArrowLeft size={20} /></button>
        <h1 className="text-xl font-black italic uppercase tracking-tighter">Notifikasi</h1>
     </div>
     <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {notifications.map((n: any) => (
           <div key={n.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex justify-between items-start">
              <div>
                 <p className="text-xs font-black text-dark uppercase italic mb-1">{n.title}</p>
                 <p className="text-[10px] text-gray-500 font-bold">{n.time}</p>
              </div>
              <div className="w-2 h-2 bg-primary rounded-full mt-1" />
           </div>
        ))}
     </div>
  </div>
);

const WainaLogo = ({ size = 32, className = "", color = "currentColor", variant = "dark" }: any) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path 
      d="M15 85L50 15L85 85H65L50 55L35 85H15Z" 
      fill={variant === "dark" ? "#000000" : (variant === "primary" ? "#0066FF" : "#FFFFFF")} 
    />
  </svg>
);

const SplashScreen = () => (
  <div className="flex-1 flex flex-col items-center justify-center bg-white">
    <motion.div
      initial={{ scale: 0, rotate: -45 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', damping: 12 }}
      className="mb-8"
    >
      <WainaLogo size={80} variant="dark" />
    </motion.div>
    <div className="text-center">
      <motion.h1 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-4xl font-black tracking-tighter text-dark uppercase italic"
      >
        WAINA
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-primary font-bold text-xs tracking-[0.2em] mt-2"
      >
        INTELLIGENT ECOSYSTEM
      </motion.p>
    </div>
    <div className="absolute bottom-12 text-center">
       <div className="text-gray-400 text-[10px] font-medium tracking-widest uppercase mb-4">Tulis. Scroll. Dana. Hasilkan.</div>
       <div className="w-48 h-1 bg-gray-100 rounded-full overflow-hidden mx-auto">
          <motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1/2 h-full bg-primary" />
       </div>
    </div>
  </div>
);

const OnboardingScreen = ({ onNext }: any) => {
  const roles = [
    { id: 'creator', title: 'Kreator/Founder', desc: 'Ingin berkarya, menghibur, dan monetisasi kreasi saya', icon: <PenTool className="text-primary" /> },
    { id: 'viewer', title: 'Penikmat/Penonton', desc: 'Ingin menikmati hiburan kreatif dan mendukung kreator favorit', icon: <Play className="text-blue-500" /> },
    { id: 'investor', title: 'Investor/Pendukung', desc: 'Ingin mendanai proyek inovatif dan investasi WAFT', icon: <Zap className="text-gold" /> },
  ];

  return (
    <div className="flex-1 p-8 bg-white flex flex-col">
      <div className="mt-12 mb-8">
        <h2 className="text-3xl font-extrabold text-dark leading-tight">Selamat Datang di WAINA</h2>
        <p className="text-gray-500 mt-2 text-sm leading-relaxed">
          Pilih bagaimana Anda ingin menjelajahi ekosistem WAINA
        </p>
      </div>

      <div className="space-y-4 flex-1">
        {roles.map((role) => (
          <motion.div
            key={role.id}
            whileHover={{ scale: 1.02, backgroundColor: '#F8FAFC' }}
            whileTap={{ scale: 0.98 }}
            onClick={onNext}
            className="p-5 rounded-2xl border-2 border-gray-100 flex gap-4 cursor-pointer transition-all active:border-primary group"
          >
            <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center shrink-0 group-active:bg-primary/10">
              {role.icon}
            </div>
            <div>
              <h4 className="font-bold text-dark">{role.title}</h4>
              <p className="text-xs text-gray-500 mt-1 leading-snug">{role.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="pb-8">
        <Button onClick={onNext} className="w-full">GET STARTED</Button>
        <p className="text-[10px] text-gray-400 text-center mt-4 px-8 uppercase tracking-wider font-medium">
          BY CONTINUING, YOU AGREE TO OUR WEB3 TERMS
        </p>
      </div>
    </div>
  );
};

const WalletConnectScreen = ({ onConnect }: any) => {
  const wallets = [
    { name: 'MetaMask', note: 'POPULER DI BROWSER', icon: '🦊' },
    { name: 'Trust Wallet', note: 'TERBAIK UNTUK MOBILE', icon: '🛡️' },
    { name: 'Phantom', note: 'EKOSISTEM SOLANA', icon: '👻' },
  ];

  return (
    <div className="flex-1 p-8 bg-white flex flex-col">
      <div className="mt-12 mb-8">
        <h2 className="text-3xl font-extrabold text-dark leading-tight">Hubungkan Dompet</h2>
        <p className="text-gray-500 mt-2 text-sm">Pilih dompet kripto Anda</p>
      </div>

      <div className="space-y-3 flex-1">
        {wallets.map((w) => (
          <button key={w.name} onClick={onConnect} className="w-full p-6 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between hover:border-primary transition-all group">
            <div className="flex items-center gap-4">
              <span className="text-2xl">{w.icon}</span>
              <div className="text-left">
                <p className="font-bold text-dark">{w.name}</p>
                <p className="text-[10px] text-primary font-bold tracking-wider uppercase tracking-tighter">{w.note}</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-300 group-hover:text-primary" />
          </button>
        ))}
        <button onClick={onConnect} className="w-full p-4 text-gray-400 text-sm font-bold hover:text-dark transition-colors tracking-tight">Lanjut tanpa wallet (mode rupiah)</button>
      </div>

      <div className="flex items-center gap-2 justify-center pb-8 border-t border-gray-50 pt-8 opacity-60">
        <ShieldCheck size={14} className="text-green-500" />
        <p className="text-[10px] text-gray-400 font-medium tracking-widest font-mono uppercase">footer: enkripsi AES-256</p>
      </div>
    </div>
  );
};

const HomeScreen = ({ onNavigate, onProjectSelect, onClaim, walletAssets }: any) => {
  const waftBal = walletAssets?.find((a: any) => a.symbol === 'WAFT')?.balance ?? 1250;
  return (
    <div className="flex-1 flex flex-col pt-4 pb-24 overflow-y-auto no-scrollbar bg-white">
      <div className="px-6 flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <WainaLogo size={28} variant="dark" />
          <span className="font-black text-xl tracking-tight italic">WAINA</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('wallet')} className="bg-gold/10 p-2 px-3 rounded-xl flex items-center gap-2 border border-gold/10">
            <Coins size={16} className="text-gold" />
            <span className="text-xs font-black text-gold italic">${waftBal.toLocaleString()}</span>
          </button>
        <button onClick={() => onNavigate('profile')} className="w-9 h-9 rounded-full border-2 border-gray-100 overflow-hidden">
           <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Seunuma" className="w-full h-full" />
        </button>
      </div>
    </div>

    <div className="px-6 mb-10">
      <Badge color="blue">#1 INDONESIA</Badge>
      <h1 className="text-3xl font-black leading-none tracking-tight mt-2 uppercase italic">Hiburan Kreatif & <br /><span className="text-primary underline decoration-primary/20">Ekonomi Digital</span></h1>
      <p className="text-gray-500 mt-4 text-xs font-bold leading-relaxed max-w-[95%] uppercase tracking-tight">
        Nikmati konten terbaik kreator Indonesia. Dukung karya favorit. Hasilkan WAFT setiap interaksi.
      </p>
      <div className="flex gap-3 mt-6">
        <Button onClick={() => onNavigate('explore')} className="flex-1 !py-3 px-4 italic uppercase text-[11px] tracking-widest shadow-xl">Mulai Explore</Button>
        <Button onClick={() => onNavigate('create')} variant="outline" className="flex-1 !py-3 px-4 italic uppercase text-[11px] tracking-widest">Buat Konten</Button>
      </div>
    </div>

    {/* WAINA SCROLL Preview */}
    <div className="mb-10 bg-gray-50 py-8 border-y border-gray-100">
      <div className="px-6 flex justify-between items-center mb-4">
        <div>
           <h3 className="font-black text-sm uppercase italic tracking-widest flex items-center gap-2">🔥 TRENDING DI SCROLL</h3>
           <p className="text-[10px] font-bold text-gray-400 mt-0.5 uppercase">Tonton & Hasilkan WAFT</p>
        </div>
        <button onClick={() => onNavigate('scroll')} className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center text-primary shadow-sm"><ChevronRight size={18} /></button>
      </div>
      <div className="flex gap-4 overflow-x-auto no-scrollbar px-6">
        {[
           { id: 'p1', title: 'Speed Draw Batik Modern', views: '45.6K', img: 'https://images.unsplash.com/photo-1584905066893-7d5c142ba4e1' },
           { id: 'p2', title: 'Puisi Hujan — 30 Detik', views: '23.1K', img: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8' },
           { id: 'p3', title: 'Tips Nulis Dialog Natural', views: '67.3K', img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643' }
        ].map((item) => (
           <div key={item.id} onClick={() => onNavigate('scroll')} className="shrink-0 w-36 h-48 rounded-3xl relative overflow-hidden bg-dark shadow-xl hover:scale-105 transition-transform duration-500">
              <img src={`${item.img}?q=80&w=200&auto=format&fit=crop`} className="absolute inset-0 w-full h-full object-cover opacity-60" />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black via-transparent to-transparent">
                 <p className="text-[9px] font-black text-white leading-tight line-clamp-2 italic uppercase">{item.title}</p>
                 <p className="text-[7px] font-bold text-primary mt-1 tracking-widest uppercase">{item.views} VIEWS</p>
              </div>
           </div>
        ))}
      </div>
      <div className="px-6 mt-6">
         <button onClick={() => onNavigate('scroll')} className="w-full bg-dark text-white font-black text-[10px] tracking-widest uppercase italic py-4 rounded-2xl flex items-center justify-center gap-2 group">
            Buka WAINA SCROLL <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
         </button>
      </div>
    </div>

    {/* Weekly Challenge */}
    <div className="px-6 mb-10">
       <div className="bg-linear-to-br from-gold/10 to-amber-600/10 rounded-[32px] p-6 border-2 border-gold/20 relative overflow-hidden group cursor-pointer">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold opacity-10 blur-3xl -translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform duration-700" />
          <div className="flex justify-between items-start mb-4 relative z-10">
             <Badge color="gold">🏆 CHALLENGE MINGGU INI</Badge>
             <span className="text-[10px] font-black text-gold italic">3 HARI LAGI</span>
          </div>
          <h4 className="text-xl font-black text-dark leading-tight relative z-10 italic uppercase">Gambar karakter favoritmu gaya Batik Modern</h4>
          <div className="text-xs font-bold text-gray-500 mt-2 relative z-10 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> 2.847 kreator sudah ikut</div>
          <Button className="w-full mt-6 bg-gold shadow-gold/20 italic uppercase text-[10px] tracking-[0.2em] !py-3">Ikut Challenge</Button>
       </div>
    </div>

    {/* Featured Campaign */}
    <div className="px-6 mb-10">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-black text-lg italic uppercase tracking-tighter">Proyek Unggulan</h3>
        <button onClick={() => onNavigate('funding')} className="text-xs font-black text-primary tracking-widest uppercase italic">Semua →</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.slice(0, 3).map((p) => (
          <ProjectCard key={p.id} project={p} onClick={() => onProjectSelect(p)} />
        ))}
      </div>
    </div>



    <div className="px-6 mb-12">
      <div className="relative h-40 rounded-[32px] overflow-hidden bg-dark flex items-center p-8 border border-white/5 group cursor-pointer" onClick={onClaim}>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=800&auto=format&fit=crop')] bg-cover opacity-40 group-hover:scale-110 transition-transform duration-1000" />
        <div className="absolute inset-0 bg-linear-to-r from-blue-900 via-transparent to-transparent" />
        <div className="relative z-10 flex-1">
          <Badge color="gold">WAINA ADS</Badge>
          <h3 className="text-white font-black text-xl mt-2 leading-none italic uppercase">+10 WAFT <br /><span className="text-xs tracking-widest font-bold opacity-60">Tonton Iklan Ini</span></h3>
        </div>
        <div className="relative z-10 w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center text-white border border-white/20 group-hover:bg-primary transition-all">
           <Play size={20} className="fill-white" />
        </div>
      </div>
    </div>
  </div>
  );
};

const FeatureCard = ({ icon, label, color, onClick, badge }: any) => (
  <div 
    onClick={onClick}
    className="bg-white border border-gray-100 p-5 rounded-[24px] flex flex-col gap-4 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all cursor-pointer group relative overflow-hidden"
  >
     {badge && <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[7px] font-black px-2 py-1 rounded-bl-lg uppercase tracking-widest">{badge}</div>}
     <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:rotate-6" style={{ backgroundColor: color }}>
        {icon}
     </div>
     <p className="text-[10px] font-black text-dark uppercase tracking-widest leading-none italic">{label}</p>
  </div>
);

const CommentSheet = ({ item, comments, onAddComment, onClose }: any) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim()) return;
    onAddComment(text);
    setText('');
  };

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-x-0 bottom-0 h-[65%] bg-[#0f0f12] rounded-t-[32px] z-[120] flex flex-col overflow-hidden shadow-2xl border-t border-white/10"
    >
      {/* Handle */}
      <div className="w-full flex justify-center py-4 cursor-pointer" onClick={onClose}>
        <div className="w-12 h-1.5 bg-white/20 rounded-full hover:bg-white/35 transition-colors" />
      </div>

      <header className="px-6 pb-4 border-b border-white/5 flex items-center justify-between text-white">
         <div>
            <h3 className="text-xs font-black uppercase italic tracking-widest text-[#F97316]">Komentar Semesta</h3>
            <p className="text-[10px] font-bold text-gray-400 mt-1">{comments.length} Tanggapan Aktif</p>
         </div>
         <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all"><X size={16} /></button>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar bg-[#0a0a0c]">
         {comments.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40 py-10">
               <MessageCircle size={32} className="text-gray-400 mb-2 animate-bounce" />
               <p className="text-xs font-black italic uppercase tracking-wider text-white">Belum ada tanggapan</p>
               <p className="text-[9px] font-bold text-gray-500 mt-1 uppercase">Jadilah yang pertama berkomentar!</p>
            </div>
         ) : (
            comments.map((c: any) => (
               <div key={c.id} className="flex gap-3 group">
                  <div className="w-8 h-8 rounded-xl overflow-hidden shrink-0 border-2 border-white/5 shadow-sm font-black italic">
                     <img src={c.avatar} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                     <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-black text-white tracking-tight">{c.user}</span>
                        <span className="text-[9px] font-bold text-gray-500 uppercase">• {c.time}</span>
                     </div>
                     <p className="text-xs font-medium text-gray-300 leading-relaxed italic">{c.text}</p>
                     <div className="flex items-center gap-4 mt-2">
                        <button className="text-[9px] font-black text-gray-500 hover:text-primary transition-colors uppercase">Balas</button>
                        <button className="text-[9px] font-black text-gray-500 hover:text-red-500 transition-colors uppercase flex items-center gap-0.5">
                           Suka {c.likes > 0 && <span className="text-[8px] text-gray-400 font-bold">({c.likes})</span>}
                        </button>
                     </div>
                  </div>
               </div>
            ))
         )}
      </div>

      <div className="p-4 pb-6 bg-[#0c0c0e] border-t border-white/5">
         <div className="bg-white/5 rounded-2xl p-2 flex items-center gap-3 border border-white/5 focus-within:border-primary/40 focus-within:bg-white/10 transition-all">
            <input 
              value={text}
              onChange={e => setText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Berikan masukan atau apresiasi..."
              className="flex-1 bg-transparent border-none outline-none text-xs font-medium text-white px-3 placeholder-white/30"
            />
            <button 
              onClick={handleSend}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${text.trim() ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-100' : 'bg-white/5 text-white/30 scale-90 opacity-60'}`}
            >
               <Send size={16} />
            </button>
         </div>
      </div>
    </motion.div>
  );
};

const ScrollScreen = ({ onNavigate, onClaim }: any) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const clickTimeoutRef = useRef<Record<string, any>>({});
  const lastClickRef = useRef({ time: 0, id: '' });

  const [activeIndex, setActiveIndex] = useState(0);
  const [adTimer, setAdTimer] = useState(5);
  const [claimed, setClaimed] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState('SEMUA');

  const [itemsList, setItemsList] = useState(() => {
    return SCROLL_ITEMS.map(item => {
      let lCount = 120;
      if (item.likes) {
         if (item.likes.includes('K')) {
            lCount = Math.round(parseFloat(item.likes.replace('K', '')) * 1000);
         } else {
            lCount = parseInt(item.likes.replace(/[^0-9]/g, '')) || 120;
         }
      }
      let cCount = 45;
      if (item.comments) {
         if (item.comments.includes('K')) {
            cCount = Math.round(parseFloat(item.comments.replace('K', '')) * 1000);
         } else {
            cCount = parseInt(item.comments.replace(/[^0-9]/g, '')) || 45;
         }
      }

      return {
        ...item,
        likesCount: lCount,
        commentsCount: cCount,
        isLiked: false,
        isFollowed: false,
      };
    });
  });

  const [allComments, setAllComments] = useState<Record<string, Array<{ id: string; user: string; text: string; time: string; avatar: string; likes: number }>>>(() => {
    const db: Record<string, any> = {};
    SCROLL_ITEMS.forEach(item => {
      db[item.id] = [
        { id: '1', user: '@bayu_putra', text: `Keren abis konsep ${item.title}! Maju terus industri kreatif nasional 🔥🇮🇩`, time: '1m lalu', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bayu', likes: 23 },
        { id: '2', user: '@anis_nulis', text: `Dukung penuh! WAINA bener-bener ngebantu creator berkembang secara transparan.`, time: '5m lalu', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anis', likes: 14 },
        { id: '3', user: '@dewa_web3', text: 'Suka banget sama fiturnya, UI-nya licin banget ya kayak kelereng. Semangat!', time: '1j lalu', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dewa', likes: 7 },
      ];
    });
    return db;
  });

  const [playingState, setPlayingState] = useState<Record<string, boolean>>({});
  const [pulseIndicator, setPulseIndicator] = useState<{ itemId: string; type: 'play' | 'pause' } | null>(null);
  const [heartBursts, setHeartBursts] = useState<Record<string, Array<{ id: number; x: number; y: number }>>>({});
  const [musicalNotes, setMusicalNotes] = useState<Array<{ id: number; symbol: string; left: number }>>([]);

  const filteredScrollItems = React.useMemo(() => {
    if (selectedFilter === 'SEMUA') return itemsList;
    return itemsList.filter(item => {
      if (selectedFilter === 'HIBURAN') return ['comedy', 'lifestyle'].includes(item.type);
      if (selectedFilter === 'SASTRA') return ['writing', 'series', 'reading_club'].includes(item.type);
      if (selectedFilter === 'SENI') return ['nft'].includes(item.type);
      if (selectedFilter === 'MUSIK') return ['music'].includes(item.type);
      if (selectedFilter === 'EDUKASI') return ['education', 'academy'].includes(item.type);
      if (selectedFilter === 'CHALLENGE') return ['challenge'].includes(item.type);
      return true;
    });
  }, [selectedFilter, itemsList]);

  const showToastMsg = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showComments) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        scrollToIndex(activeIndex + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        scrollToIndex(activeIndex - 1);
      } else if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        if (filteredScrollItems[activeIndex]) {
          handleVideoTap(filteredScrollItems[activeIndex].id);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filteredScrollItems, showComments]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setActiveIndex(index);
          }
        });
      },
      { threshold: 0.6 }
    );

    const elements = containerRef.current?.querySelectorAll('.scroll-item');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [filteredScrollItems]);

  useEffect(() => {
    const activeItem = filteredScrollItems[activeIndex];
    if (activeItem && activeItem.type === 'ad' && adTimer > 0) {
      const t = setInterval(() => setAdTimer(v => v - 1), 1000);
      return () => clearInterval(t);
    }
  }, [activeIndex, adTimer, filteredScrollItems]);

  useEffect(() => {
    setAdTimer(5);
    setClaimed(false);
  }, [activeIndex, selectedFilter]);

  useEffect(() => {
    let interval: any;
    const activeItem = filteredScrollItems[activeIndex];
    if (activeItem && activeItem.musicInfo && playingState[activeItem.id] !== false) {
      interval = setInterval(() => {
        const symbols = ['🎵', '🎶', '♪', '♭'];
        const newNote = {
          id: Date.now() + Math.random(),
          symbol: symbols[Math.floor(Math.random() * symbols.length)],
          left: Math.random() * 40 - 20
        };
        setMusicalNotes(prev => [...prev.slice(-8), newNote]);
      }, 1450);
    } else {
      setMusicalNotes([]);
    }
    return () => clearInterval(interval);
  }, [activeIndex, filteredScrollItems, playingState]);

  const scrollToIndex = (index: number) => {
    if (index < 0 || index >= filteredScrollItems.length) return;
    const elements = containerRef.current?.querySelectorAll('.scroll-item');
    const element = elements?.[index];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveIndex(index);
    }
  };

  const handleLike = (id: string) => {
    setItemsList(prev => prev.map(item => {
      if (item.id === id) {
        const newIsLiked = !item.isLiked;
        return {
          ...item,
          isLiked: newIsLiked,
          likesCount: newIsLiked ? item.likesCount + 1 : item.likesCount - 1
        };
      }
      return item;
    }));
  };

  const handleFollowToggle = (authorHandle: string) => {
    setItemsList(prev => prev.map(item => {
      if (item.authorHandle === authorHandle) {
        return {
          ...item,
          isFollowed: !item.isFollowed
        };
      }
      return item;
    }));
    const currentItem = itemsList.find(i => i.authorHandle === authorHandle);
    const followedNewState = !currentItem?.isFollowed;
    showToastMsg(followedNewState ? `Mengikuti ${authorHandle} ✨` : `Berhenti mengikuti ${authorHandle}`);
  };

  const handleDoubleTap = (itemId: string, e: React.MouseEvent<HTMLDivElement>) => {
    const item = itemsList.find(i => i.id === itemId);
    if (item && !item.isLiked) {
      handleLike(itemId);
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newHeart = {
      id: Date.now() + Math.random(),
      x,
      y
    };

    setHeartBursts(prev => ({
      ...prev,
      [itemId]: [...(prev[itemId] || []), newHeart]
    }));

    setTimeout(() => {
      setHeartBursts(prev => ({
        ...prev,
        [itemId]: (prev[itemId] || []).filter(h => h.id !== newHeart.id)
      }));
    }, 1000);
  };

  const handleVideoTap = (itemId: string) => {
    const isCurrentlyPlaying = playingState[itemId] !== false;
    setPlayingState(prev => ({
      ...prev,
      [itemId]: !isCurrentlyPlaying
    }));

    setPulseIndicator({
      itemId,
      type: isCurrentlyPlaying ? 'pause' : 'play'
    });

    setTimeout(() => {
      setPulseIndicator(null);
    }, 600);
  };

  const handleCardClick = (itemId: string, e: React.MouseEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastClickRef.current.time < 300 && lastClickRef.current.id === itemId) {
      if (clickTimeoutRef.current[itemId]) {
        clearTimeout(clickTimeoutRef.current[itemId]);
        clickTimeoutRef.current[itemId] = null;
      }
      handleDoubleTap(itemId, e);
    } else {
      lastClickRef.current = { time: now, id: itemId };
      clickTimeoutRef.current[itemId] = setTimeout(() => {
        handleVideoTap(itemId);
        clickTimeoutRef.current[itemId] = null;
      }, 250);
    }
  };

  const handleAddComment = (itemId: string, text: string) => {
    const newComment = {
      id: Date.now().toString(),
      user: '@anda_donatur',
      text: text,
      time: 'Baru saja',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Donatur',
      likes: 0
    };

    setAllComments(prev => ({
      ...prev,
      [itemId]: [newComment, ...(prev[itemId] || [])]
    }));

    setItemsList(prev => prev.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          commentsCount: item.commentsCount + 1
        };
      }
      return item;
    }));
    
    showToastMsg('Komentar berhasil dipublikasikan! 💬');
  };

  const handleShare = (title: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`https://waina.io/works/${title.toLowerCase().replace(/\s+/g, '-')}`);
    }
    showToastMsg('Tautan karya disalin ke clipboard! 🔗');
  };

  return (
    <div className="flex-1 bg-[#050505] relative flex flex-col h-full overflow-hidden items-center justify-center select-none">
        
        {/* Dynamic sliding Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 20, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              className="absolute top-16 bg-[#1a1a24]/95 text-white text-[11px] font-black uppercase tracking-wider py-3 px-6 rounded-full border border-white/10 shadow-2xl z-[150] shadow-black/80 flex items-center gap-2"
            >
              <Sparkles size={14} className="text-gold animate-pulse" />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Outer Background Blur (Desktop only aesthetic enhancement) */}
        <div className="hidden lg:block absolute inset-0 opacity-15 blur-[120px] pointer-events-none">
           {filteredScrollItems[activeIndex] && (
              <img 
                src={`${filteredScrollItems[activeIndex].background}?q=50&w=200`} 
                className="w-full h-full object-cover transition-all duration-1000 scale-125" 
              />
           )}
        </div>

        {/* Main Phone viewport */}
        <div 
         ref={containerRef}
         className="w-full max-w-md h-[84dvh] md:h-[86vh] relative flex flex-col shadow-2xl bg-[#000] overflow-y-auto snap-y snap-mandatory scroll-smooth no-scrollbar lg:my-4 lg:rounded-[36px] lg:border-[10px] lg:border-white/5"
        >
          {filteredScrollItems.length === 0 ? (
             <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center bg-[#07070a]">
                <Video size={48} className="text-[#F97316] mb-4 animate-pulse" />
                <h3 className="font-extrabold text-white uppercase italic text-sm tracking-widest">Feed Masih Kosong</h3>
                <p className="text-[10.5px] text-gray-400 font-bold uppercase mt-2 tracking-wider leading-relaxed">
                   Belum ada konten di kategori ini. Coba beralih ke kategori lainnya!
                </p>
                <button 
                  onClick={() => setSelectedFilter('SEMUA')} 
                  className="mt-6 px-6 py-2.5 bg-[#1e1e2d] text-white text-[9px] font-black uppercase tracking-widest italic rounded-full border border-white/5 active:scale-95 transition-all hover:bg-white/5"
                >
                   KEMBALI KE SEMUA
                </button>
             </div>
          ) : (
            filteredScrollItems.map((item, idx) => {
              const isPlaying = playingState[item.id] !== false;
              return (
           <div 
             key={item.id} 
             data-index={idx}
             className="scroll-item snap-start h-full w-full relative shrink-0 flex flex-col overflow-hidden"
             onDoubleClick={() => handleLike(item.id)}
           >
              {/* Background Overlay */}
              {['nft', 'lifestyle', 'funding', 'pod'].includes(item.type) ? (
                <img src={`${item.background}?q=80&w=800&auto=format&fit=crop`} className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <div className="absolute inset-0" style={{ background: item.background }}>
                   {item.type === 'writing' && (
                       <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                           <p className="text-white text-2xl font-serif italic leading-relaxed opacity-40">"{item.content}"</p>
                       </div>
                   )}
                </div>
              )}
              <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/90" />

              {/* Filters (Only show on first item or sticky if preferred, here per card for simplicity) */}
              <div className="absolute top-12 left-0 right-0 px-6 flex justify-between items-center z-50">
                 <div className="flex gap-4 overflow-x-auto no-scrollbar max-w-[70%]">
                    {['SEMUA', 'HIBURAN', 'SASTRA', 'SENI', 'MUSIK', 'EDUKASI', 'CHALLENGE'].map((f, i) => (
                       <button key={f} className={`text-[10px] font-black tracking-widest uppercase italic whitespace-nowrap ${i === 0 ? 'text-white underline decoration-primary decoration-2' : 'text-white/40'}`}>{f}</button>
                     ))}
                 </div>
                 <div className="flex gap-4">
                    <button onClick={() => onNavigate('home')} className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white"><ArrowLeft size={18} /></button>
                 </div>
              </div>

              {/* Main Info */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={activeIndex === idx ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: 0.1 }}
                className="absolute top-24 left-6 z-50"
              >
                {item.type === 'nft' && <Badge color="gold">🎨 SENI</Badge>}
                {item.type === 'writing' && <Badge color="purple">📖 SASTRA</Badge>}
                {item.type === 'challenge' && <Badge color="gold">🏆 CHALLENGE</Badge>}
                {item.type === 'ad' && <Badge color="blue">📢 IKLAN</Badge>}
                {item.type === 'comedy' && <Badge color="red">😂 HIBURAN</Badge>}
                {item.type === 'education' && <Badge color="green">📚 EDUKASI</Badge>}
                {item.type === 'music' && <Badge color="blue">🎵 MUSIK</Badge>}
                {item.type === 'series' && <div className="flex gap-2"><Badge color="purple">📖 SASTRA</Badge><Badge color="gold">EP.{item.episode}</Badge></div>}
                {item.type === 'academy' && <Badge color="blue">🎓 ACADEMY</Badge>}
                {item.type === 'lifestyle' && <Badge color="red">🎬 HIBURAN</Badge>}
                {item.type === 'funding' && <Badge color="gold">💰 PENDANAAN</Badge>}
                {item.type === 'fan_club' && <Badge color="gold">⭐ FAN CLUB</Badge>}
                {item.type === 'reading_club' && <Badge color="purple">📚 READING CLUB</Badge>}
                {item.type === 'pod' && <Badge color="gold">🛍️ SHOP</Badge>}
                {item.type === 'shop_preview' && <Badge color="gold">🛍️ SHOP</Badge>}
              </motion.div>

              {/* Interaction Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col gap-4 pb-28">
                 <div className="flex justify-between items-end">
                    <div className="flex-1 max-w-[80%]">
                       <div className="flex items-center gap-3 mb-4 group cursor-pointer">
                          <div className="w-11 h-11 rounded-full border-2 border-white overflow-hidden shrink-0 shadow-xl">
                             <img src={item.authorAvatar} className="w-full h-full object-cover" />
                          </div>
                          <div className="truncate">
                             <div className="flex items-center gap-2">
                                <span className="font-black text-white text-sm italic uppercase tracking-tight">{item.authorHandle}</span>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); handleFollowToggle(item.authorHandle); }}
                                  className={`${item.isFollowed ? 'bg-white/20 text-white' : 'bg-primary text-white'} text-[8px] font-black px-3 py-1 rounded-full uppercase italic tracking-widest leading-none transition-all`}
                                >
                                   {item.isFollowed ? 'FOLLOWED' : 'FOLLOW'}
                                </button>
                             </div>
                             <p className="text-white font-black text-lg mt-1 italic uppercase leading-none tracking-tighter truncate">{item.title}</p>
                          </div>
                       </div>

                       {item.type === 'writing' && (
                          <div className="mb-4">
                              <p className="text-white text-sm font-serif italic line-clamp-2">"{item.content}"</p>
                          </div>
                       )}

                       {item.type === 'music' && item.musicInfo && (
                          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/10 rounded-full py-2 px-4 w-fit mb-4">
                             <Music size={14} className="text-gold animate-spin-slow" />
                             <p className="text-[10px] font-black text-white italic uppercase tracking-widest truncate max-w-[150px]">{item.musicInfo.song}</p>
                          </div>
                       )}

                       <div className="flex gap-4">
                          {item.tags.map(t => <span key={t} className="text-[9px] font-black text-white/40 lowercase italic tracking-widest">#{t}</span>)}
                       </div>
                    </div>

                    {/* Action Sidebar */}
                    <div className="flex flex-col items-center gap-6 pb-2">
                       {item.pof && (
                          <div className="w-12 h-12 bg-dark/40 backdrop-blur-2xl rounded-2xl flex items-center justify-center border border-primary/40 shadow-[0_0_20px_rgba(37,99,235,0.4)] mb-2">
                             <Fingerprint size={24} className="text-primary" />
                             <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-white text-[8px] font-black rounded-full flex items-center justify-center shadow-lg uppercase">{item.pof.level[0]}</div>
                          </div>
                       )}

                       <div className="flex flex-col items-center gap-1 group cursor-pointer" onClick={() => handleLike(item.id)}>
                          <div className="w-12 h-12 bg-white/5 backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-white/10 transition-all border border-white/5">
                             <Heart size={26} className={item.isLiked ? 'text-red-500 fill-red-500 scale-125' : 'text-white'} />
                          </div>
                          <span className={`${item.isLiked ? 'text-red-500' : 'text-white'} text-[10px] font-black italic`}>{formatNumber(item.likesCount)}</span>
                       </div>

                       <div className="flex flex-col items-center gap-1 cursor-pointer group" onClick={() => setShowComments(true)}>
                          <div className="w-12 h-12 bg-white/5 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/5 group-hover:bg-white/10 transition-all">
                             <MessageCircle size={26} className="text-white" />
                          </div>
                          <span className="text-[10px] font-black text-white italic">{formatNumber(item.commentsCount)}</span>
                       </div>

                       <div className="flex flex-col items-center gap-1 cursor-pointer group" onClick={() => onNavigate('wallet')}>
                          <div className="w-12 h-12 bg-gold/10 backdrop-blur-xl border border-gold/30 rounded-full flex items-center justify-center group-hover:bg-gold/20 transition-all">
                             <Coins size={26} className="text-gold" />
                          </div>
                          <span className="text-[10px] font-black text-gold italic tracking-tighter">{item.waftEarned}</span>
                       </div>

                       <div 
                         className="w-12 h-12 bg-white/5 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/5 group cursor-pointer hover:bg-white/10 transition-all"
                         onClick={() => handleShare(item.title)}
                       >
                          <Share2 size={24} className="text-white/40 group-hover:text-gold transition-colors" />
                       </div>
                    </div>
                 </div>

                 {/* CTAs */}
                 <div className="mt-4">
                    {item.type === 'challenge' && (
                       <Button className="w-full bg-gold !text-dark font-black italic uppercase text-[11px] tracking-[0.2em] !py-4 shadow-xl shadow-gold/20">IKUT CHALLENGE</Button>
                    )}

                    {item.type === 'ad' && activeIndex === idx && (
                       <div className="bg-primary/20 backdrop-blur-2xl border border-primary/20 p-4 rounded-2xl flex justify-between items-center">
                          <div className="flex items-center gap-3">
                              <Timer size={20} className="text-primary animate-pulse" />
                              <span className="text-white font-black text-[10px] uppercase tracking-widest">Klaim dalam {adTimer}s</span>
                          </div>
                          {adTimer === 0 && !claimed ? (
                             <button onClick={() => { setClaimed(true); onClaim(); }} className="bg-green-500 text-white text-[9px] font-black px-4 py-2 rounded-full shadow-lg shadow-green-500/30 uppercase tracking-widest italic animate-bounce">KLAIM +10 WAFT</button>
                          ) : claimed ? (
                             <span className="text-green-400 font-black text-[10px] italic">BERHASIL ✓</span>
                          ) : null}
                       </div>
                    )}

                    {item.type === 'academy' && (
                       <button onClick={() => onNavigate('academy')} className="w-full bg-[#0EA5E9] text-white font-black py-4 rounded-3xl flex justify-between px-8 items-center shadow-2xl">
                          <span className="text-xs uppercase tracking-widest italic font-black">Lihat Kursus</span>
                          <span className="text-xs italic font-bold">Rp 450rb →</span>
                       </button>
                    )}

                    {item.type === 'funding' && (
                       <button onClick={() => onNavigate('funding')} className="w-full bg-primary text-white font-black py-4 rounded-3xl flex justify-between px-8 items-center shadow-xl">
                          <span className="text-xs uppercase tracking-widest italic font-black">Dukung Proyek</span>
                          <span className="text-xs italic font-bold">Progress {item.progress}% →</span>
                       </button>
                    )}

                    {(item.type === 'pod' || item.type === 'shop_preview') && (
                       <button onClick={() => onNavigate('shop')} className="w-full bg-[#F97316] text-white font-black py-5 rounded-[28px] flex justify-between px-10 items-center shadow-2xl">
                          <span className="text-[11px] uppercase tracking-widest italic font-black">LIHAT TOKO</span>
                          <span className="text-xs italic font-black">PRODUK BARU →</span>
                       </button>
                    )}

                    {item.type === 'reading_club' && (
                       <button onClick={() => onNavigate('reading_club')} className="w-full bg-purple-600 text-white font-black py-4 rounded-3xl flex justify-between px-8 items-center shadow-xl">
                          <span className="text-xs uppercase tracking-widest italic font-black">Coba Gratis 7 Hari</span>
                          <span className="text-xs italic font-bold">Rp 49rb →</span>
                       </button>
                    )}
                 </div>
              </div>

              {/* Progress Indicator */}
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-50">
                 {SCROLL_ITEMS.map((_, dotIdx) => (
                    <div 
                      key={dotIdx} 
                      className={`w-1 transition-all duration-300 rounded-full ${activeIndex === dotIdx ? 'h-8 bg-primary shadow-[0_0_10px_#2563EB]' : 'h-2 bg-white/20'}`} 
                    />
                  ))}
              </div>
           </div>
          ); }))}
       </div>

       {/* Comment Sheet */}
       <AnimatePresence>
          {showComments && (
             <CommentSheet 
                item={filteredScrollItems[activeIndex]} 
                onClose={() => setShowComments(false)} 
             />
          )}
       </AnimatePresence>
    </div>
  );
};

const FundingScreen = ({ onNavigate, onProjectSelect }: any) => {
  const [activeFilter, setActiveFilter] = useState('SEMUA');
  const tabs = ['SEMUA', 'STARTUP', 'KARYA', 'SOSIAL', 'RISET'];

  return (
    <div className="flex-1 flex flex-col pt-4 pb-24 overflow-y-auto no-scrollbar bg-white">
      <div className="px-6 flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight">Lini Pendanaan</h1>
        <button className="p-2 bg-gray-50 rounded-lg"><Search size={20} /></button>
      </div>

      <div className="px-6 flex items-center justify-between mb-4">
         <div className="flex gap-6 border-b border-gray-100 flex-1 overflow-x-auto no-scrollbar">
           {tabs.map((t) => (
             <button key={t} onClick={() => setActiveFilter(t)} className={`pb-3 text-xs font-black tracking-widest relative whitespace-nowrap ${activeFilter === t ? 'text-primary' : 'text-gray-400'}`}>
               {t}
               {activeFilter === t && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-t-full" />}
             </button>
           ))}
         </div>
         <button className="flex items-center gap-1.5 p-2 bg-gray-50 rounded-lg ml-4 shrink-0 shadow-sm">
            <TrendingUp size={16} className="text-primary" />
            <span className="text-[10px] font-black uppercase text-dark tracking-tighter">PoF Score ↓</span>
         </button>
      </div>

      <div className="px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.id} project={p} onClick={() => onProjectSelect(p)} />
        ))}
      </div>
    </div>
  );
};

const DetailScreen = ({ project, onBack, onNavigate, isLoggedIn, user, onViewFounder, onPostUpdate }: any) => {
  const [activeTab, setActiveTab] = useState<'details' | 'updates' | 'chat'>('details');
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const isFounder = isLoggedIn && user?.name === project.founder;

  const getInitialMessages = (proj: any) => {
    return [
      {
        id: 'init-1',
        sender: 'founder' as const,
        text: `Halo, terima kasih telah mampir ke halaman ${proj.name}! Saya ${proj.founder}, pendiri proyek ini. Di sini Anda bisa berdiskusi langsung dengan tim kami terkait perkembangan, detail PoF, atau rencana ke depan. Ada yang ingin ditanyakan?`,
        timestamp: '1 jam lalu',
        status: 'delivered' as const
      },
      {
        id: 'init-2',
        sender: 'founder' as const,
        text: `Kami berkomitmen menjaga transparansi penuh di ekosistem WAYNA ⚡. Nilai Proof of Fundraising (PoF) kami saat ini berada di level ${proj.pof.level} dengan skor ${proj.pof.total}/100.`,
        timestamp: '50 mnt lalu',
        status: 'delivered' as const
      }
    ];
  };

  const [messages, setMessages] = useState<Array<{
    id: string;
    sender: 'user' | 'founder';
    text: string;
    timestamp: string;
    status: 'pending' | 'sent' | 'delivered';
  }>>([]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const key = `wayna_chat_${project.id}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        setMessages(getInitialMessages(project));
      }
    } else {
      setMessages(getInitialMessages(project));
    }
  }, [project.id]);

  useEffect(() => {
    if (activeTab === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, activeTab]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;

    const userMsgId = `user-${Date.now()}`;
    const userMsg = {
      id: userMsgId,
      sender: 'user' as const,
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      status: 'sending' as const
    };

    const updatedWithPending = [...messages, userMsg];
    setMessages(updatedWithPending);
    setInputText('');

    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 50);

    // optimistic update delay
    setTimeout(() => {
      setMessages(prev => {
        const withSent = prev.map(m => m.id === userMsgId ? { ...m, status: 'delivered' as const } : m);
        localStorage.setItem(`wayna_chat_${project.id}`, JSON.stringify(withSent));
        return withSent;
      });

      setTimeout(() => {
        setIsTyping(true);

        setTimeout(() => {
          setIsTyping(false);
          const lowText = textToSend.toLowerCase();
          let responseText = '';

          if (lowText.includes('kapan') || lowText.includes('milestone') || lowText.includes('rilis') || lowText.includes('progress') || lowText.includes('fase')) {
            responseText = `Saat ini kami sedang menuntaskan milestone pertama di Base Sepolia blockchain. Anda bisa memantau pendanaan kami di menu Blockchain Timeline. Kami menargetkan perilisan versi testing komparatif dalam 2-3 bulan ke depan setelah funding round selesai!`;
          } else if (lowText.includes('pof') || lowText.includes('aman') || lowText.includes('audit') || lowText.includes('transparansi')) {
            responseText = `Semua dana di smart contract di-holding teratur oleh protokol WAYNA, dilepaskan transparan seiring diselesaikannya milestone. Nilai Proof of Fundraising (PoF) kita setinggi ${project.pof.total}/100 sehingga keamanan dana Anda terjamin penuh!`;
          } else if (lowText.includes('reward') || lowText.includes('tier') || lowText.includes('dukung') || lowText.includes('timbal balik')) {
            responseText = `Tentu saja! Setiap dukungan di level reward tier mana pun akan mendapat alokasi token WAFT instan (up to 250 WAFT), rincian ledger resmi di blockchain, serta privilege eksklusif/koleksi draf cetak sesuai pilihan tier kontribusi Anda.`;
          } else if (lowText.includes('waft') || lowText.includes('token') || lowText.includes('kegunaan') || lowText.includes('earn')) {
            responseText = `Token WAFT adalah utilitas inti di WAYNA. Anda bisa gunakan WAFT untuk claim bonus diskon, belanja langsung draf karya seru di WAINA Shop, boost campaign ads, atau mendukung program kemitraan komunitas lainnya!`;
          } else if (lowText.includes('halo') || lowText.includes('siang') || lowText.includes('pagi') || lowText.includes('sore') || lowText.includes('malam') || lowText.includes('hi')) {
            responseText = `Halo! Senang sekali bisa berdiskusi kembali dengan Anda. Apakah ada aspek khusus dari proyek ${project.name} kami yang ingin Anda kuliti hari ini?`;
          } else {
            responseText = `Pertanyaan yang sangat menarik dan detail! Tim pengembang ${project.name} selalu memprioritaskan masukan komunitas kita. Kami pastikan data dan gagasan ini kami bawa ke meeting roadmap developer mingguan kami. Terima kasih banyak atas supportnya!`;
          }

          const creatorMsg = {
            id: `founder-${Date.now()}`,
            sender: 'founder' as const,
            text: responseText,
            timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            status: 'delivered' as const
          };

          setMessages(prev => {
            const finalMsgs = [...prev, creatorMsg];
            localStorage.setItem(`wayna_chat_${project.id}`, JSON.stringify(finalMsgs));
            return finalMsgs;
          });
        }, 1200);

      }, 600);

    }, 850);
  };

  return (
    <div className="flex-1 flex flex-col pb-32 overflow-y-auto no-scrollbar bg-white">
      <div className="relative h-72">
        <img src={project.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />
        <div className="absolute top-12 left-6 flex items-center gap-3">
           <button onClick={onBack} className="w-12 h-12 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center text-white border border-white/20"><ArrowLeft size={24} /></button>
           <div className="flex flex-col gap-1">
              <PoFBadge level={project.pof.level} score={project.pof.total} />
           </div>
        </div>
        <div className="absolute bottom-10 left-8 right-8 flex justify-between items-end">
           <div className="flex-1">
              <Badge color="gold" className="px-4 py-1.5">{project.badge}</Badge>
              <h1 className="text-3xl font-black text-white mt-4 uppercase italic leading-none tracking-tighter">{project.name}</h1>
              <div className="flex items-center gap-2 mt-4">
                 <div className="flex -space-x-2">
                   {[1,2,3].map(i => <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+10}`} className="w-6 h-6 rounded-full border-2 border-dark" />)}
                 </div>
                 <span className="text-[10px] text-white/60 font-black tracking-widest uppercase italic">Supported by {project.supporters} people</span>
              </div>
           </div>
           <button onClick={() => onNavigate('pof_dashboard')} className="w-16 h-16 bg-primary rounded-[24px] flex items-center justify-center text-white shadow-2xl shadow-primary/40 active:scale-90 transition-all border-4 border-white/10">
              <Fingerprint size={32} />
           </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white px-8 border-b border-gray-100 sticky top-0 z-20">
         <button 
           onClick={() => setActiveTab('details')}
           className={`flex-1 py-6 text-[10px] font-black uppercase tracking-[0.2em] relative ${activeTab === 'details' ? 'text-dark' : 'text-gray-300'}`}
         >
            PROJECT DETAILS
            {activeTab === 'details' && <motion.div layoutId="tab-underline-detail" className="absolute bottom-0 left-0 right-0 h-1.5 bg-primary" />}
         </button>
         <button 
           onClick={() => setActiveTab('updates')}
           className={`flex-1 py-6 text-[10px] font-black uppercase tracking-[0.2em] relative flex items-center justify-center gap-2 ${activeTab === 'updates' ? 'text-dark' : 'text-gray-300'}`}
         >
            UPDATES
            <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded text-[8px]">{project.updates?.length || 0}</span>
            {activeTab === 'updates' && <motion.div layoutId="tab-underline-detail" className="absolute bottom-0 left-0 right-0 h-1.5 bg-primary" />}
         </button>
         <button 
           onClick={() => setActiveTab('chat')}
           className={`flex-1 py-6 text-[10px] font-black uppercase tracking-[0.2em] relative flex items-center justify-center gap-2 ${activeTab === 'chat' ? 'text-dark' : 'text-gray-300'}`}
         >
            CREATOR CHAT
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shrink-0" />
            {activeTab === 'chat' && <motion.div layoutId="tab-underline-detail" className="absolute bottom-0 left-0 right-0 h-1.5 bg-primary" />}
         </button>
      </div>

      <div className="px-6 md:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Stats & Essentials (Sticky on desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 h-fit space-y-10">
            {activeTab === 'details' ? (
              <>
                {/* PoF Score Hero */}
                <div className="bg-[#111] rounded-[40px] p-8 text-white relative overflow-hidden ring-1 ring-white/5">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] -translate-x-20 -translate-y-20" />
                   <div className="relative z-10 flex justify-between items-start">
                      <div className="flex-1">
                         <p className="text-[10px] font-black text-white/40 tracking-[0.3em] uppercase mb-4">Proof of Fundraising Score</p>
                         <div className="flex items-end gap-3 mb-6">
                            <h2 className="text-6xl font-black italic tracking-tighter text-white">{project.pof.total}</h2>
                            <p className="text-xl font-black text-primary mb-2">/ 100</p>
                         </div>
                         <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }} 
                              animate={{ width: `${project.pof.total}%` }} 
                              transition={{ duration: 1.5, ease: "easeOut" }}
                              className="h-full bg-linear-to-r from-primary to-blue-400" 
                            />
                         </div>
                      </div>
                      <div className="pl-8 flex flex-col items-end gap-4">
                         <div className="w-20 h-20 bg-white/5 rounded-3xl flex flex-col items-center justify-center border border-white/10 hover:bg-white/10 transition-colors">
                            <p className="text-[8px] font-black text-white/30 tracking-widest leading-none mb-1">GRADE</p>
                            <p className="text-2xl font-black text-gold italic">{project.pof.level[0]}</p>
                         </div>
                         <Badge color="platinum" className="px-4">VERIFIED</Badge>
                      </div>
                   </div>
                   
                   <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/5">
                      {[
                        { label: 'TRANSPARANSI', val: '98%', color: 'text-green-400' },
                        { label: 'KREDIBILITAS', val: '92%', color: 'text-blue-400' },
                        { label: 'KEAMANAN', val: '95%', color: 'text-gold' }
                      ].map(m => (
                        <div key={m.label}>
                          <p className="text-[7px] font-black text-white/30 tracking-widest mb-1 uppercase">{m.label}</p>
                          <p className={`text-xs font-black italic ${m.color}`}>{m.val}</p>
                        </div>
                      ))}
                   </div>
                </div>

                <div 
                  onClick={() => onViewFounder(project.founder)}
                  className="flex items-center justify-between p-6 bg-gray-50 rounded-[32px] border border-gray-100 group cursor-pointer active:scale-95 transition-all"
                >
                   <div className="flex items-center gap-4">
                      <div className="relative">
                         <img src={project.founderAvatar} className="w-12 h-12 rounded-2xl border-2 border-white shadow-md grayscale group-hover:grayscale-0 transition-all" />
                         <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center"><Check size={8} className="text-white fill-white" /></div>
                      </div>
                      <div className="flex flex-col">
                         <span className="font-black text-sm tracking-tight italic uppercase">{project.founder}</span>
                         <span className="text-[10px] text-primary font-black tracking-widest uppercase italic">Founder Verified ✓</span>
                      </div>
                   </div>
                   <Button variant="outline" className="!py-2 !px-4 text-[9px] italic border-gray-200">View Portfolio</Button>
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <div>
                       <p className="text-[10px] font-black text-gray-400 tracking-[0.2em] mb-2 uppercase italic">PENDANAAN TERKUMPUL</p>
                       <p className="text-4xl font-black text-dark tracking-tighter italic">Rp {project.collected.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">TARGET</p>
                       <p className="text-sm font-black text-dark italic">Rp {project.target.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="h-6 bg-gray-50 rounded-[20px] overflow-hidden p-1.5 border border-gray-100">
                     <motion.div 
                       initial={{ width: 0 }} 
                       animate={{ width: `${(project.collected / project.target) * 100}%` }} 
                       transition={{ duration: 1.5, ease: "easeOut" }} 
                       className="h-full bg-linear-to-r from-primary to-blue-500 rounded-[12px] shadow-[0_0_20px_rgba(37,99,235,0.4)]" 
                     />
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] font-black text-gray-500 italic uppercase tracking-tighter">
                     <span className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full"><TrendingUp size={14} className="text-primary" /> {Math.round((project.collected / project.target) * 100)}% FUNDED</span>
                     <span className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full"><User size={14} className="text-dark" /> {project.supporters} BACKERS</span>
                     <span className="text-red-500 flex items-center gap-2 bg-red-50 px-3 py-1.5 rounded-full"><Clock size={14} /> {project.daysLeft} DAYS LEFT</span>
                  </div>
                </div>
              </>
            ) : activeTab === 'chat' ? (
              <div className="space-y-6 font-sans">
                <div className="bg-gray-50 p-8 rounded-[40px] border border-gray-100 flex flex-col gap-6 animate-fadeIn">
                  <div className="flex items-center gap-4 border-b border-gray-200/50 pb-5">
                    <div className="relative">
                      <img src={project.founderAvatar} className="w-16 h-16 rounded-2xl border-2 border-white shadow-md object-cover" />
                      <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center animate-pulse" />
                    </div>
                    <div>
                      <p className="font-extrabold text-lg italic text-dark uppercase tracking-tight leading-none mt-0.5">{project.founder}</p>
                      <span className="text-[9px] text-primary font-black tracking-widest uppercase italic mt-1 block">FOUNDER VERIFIED ✓</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-xs">
                        <p className="text-[7px] font-black text-gray-400 tracking-widest uppercase mb-1">Response Rate</p>
                        <p className="text-xs font-black italic text-dark uppercase">100%</p>
                     </div>
                     <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-xs">
                        <p className="text-[7px] font-black text-gray-400 tracking-widest uppercase mb-1">Avg. Response</p>
                        <p className="text-xs font-black italic text-green-500 uppercase">&lt; 5 MINS</p>
                     </div>
                     <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-xs">
                        <p className="text-[7px] font-black text-gray-400 tracking-widest uppercase mb-1">Trust Score</p>
                        <p className="text-xs font-black italic text-gold uppercase">98 / 100</p>
                     </div>
                     <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-xs">
                        <p className="text-[7px] font-black text-gray-400 tracking-widest uppercase mb-1">Active Status</p>
                        <p className="text-xs font-black italic text-green-500 uppercase flex items-center gap-1">ONLINE <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" /></p>
                     </div>
                  </div>

                  <div>
                     <p className="text-[8px] font-black text-gray-400 tracking-[0.25em] uppercase mb-1.5 italic">FOUNDER BIO</p>
                     <p className="text-[11px] leading-relaxed italic text-gray-500 font-medium font-sans">
                        Pengembang visioner di bidang {project.category}. Berkomitmen penuh memberikan dukungan teknis dan operasional langsung bagi seluruh donatur dan pemegang token ekosistem WAYNA secara transparan.
                     </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden lg:block space-y-6">
                 <div className="bg-gray-50 p-8 rounded-[40px] border border-gray-100">
                    <History size={48} className="text-primary/20 mb-4" />
                    <h4 className="font-black italic uppercase tracking-tighter text-xl mb-2">Keep Track</h4>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest leading-relaxed">
                       Aktifkan notifikasi untuk mendapatkan update terbaru langsung di dompet WAYNA Anda.
                    </p>
                    <Button variant="outline" className="w-full mt-8 uppercase text-[10px] tracking-widest">Follow Project</Button>
                 </div>
              </div>
            )}
          </div>

          {/* Right Column: Narrative & Community */}
          <div className="lg:col-span-7 space-y-12">
            {activeTab === 'details' ? (
              <>
                {/* AI Analysis */}
                <div>
                   <div className="flex items-center gap-3 mb-6">
                      <h3 className="font-black text-sm uppercase italic tracking-[0.2em] text-dark">AI Intelligence Audit</h3>
                      <div className="flex-1 h-px bg-gray-100" />
                      <Badge color="platinum" className="px-3">CLAUDE-3.5-SONNET</Badge>
                   </div>
                   <div className="p-8 rounded-[40px] border-2 border-claude/30 bg-claude/5 shadow-2xl shadow-claude/5 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-1000 rotate-12">
                         <ShieldCheck size={120} className="text-claude" />
                      </div>
                      <div className="relative z-10">
                         <div className="grid grid-cols-2 gap-8 mb-8 pb-8 border-b border-claude/20">
                            <div className="space-y-4">
                               <div>
                                  <p className="text-[10px] font-black text-claude tracking-widest uppercase mb-1 italic">Kredibilitas</p>
                                  <div className="flex items-center gap-2">
                                     <div className="w-full h-1.5 bg-claude/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-claude w-[94%]" />
                                     </div>
                                     <span className="text-xs font-black text-claude italic">94%</span>
                                  </div>
                               </div>
                               <div>
                                  <p className="text-[10px] font-black text-claude tracking-widest uppercase mb-1 italic">Potensi ROI</p>
                                  <div className="flex items-center gap-2">
                                     <div className="w-full h-1.5 bg-claude/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-claude w-[88%]" />
                                     </div>
                                     <span className="text-xs font-black text-claude italic">88%</span>
                                  </div>
                               </div>
                            </div>
                            <div className="border-l border-claude/10 pl-8">
                               <p className="text-[10px] font-black text-red-500 tracking-widest uppercase mb-1 italic">Faktor Risiko</p>
                               <p className="text-2xl font-black text-red-500 italic tracking-tighter uppercase leading-none">{project.aiAnalysis.risk}</p>
                               <p className="text-[9px] font-bold text-gray-500 mt-2 uppercase tracking-wide">Market Volatility • Tech Scaling</p>
                            </div>
                         </div>
                         <div>
                            <div className="flex items-start gap-4 mb-6">
                               <Quote size={24} className="text-claude/30 rotate-180 shrink-0" />
                               <p className="text-[16px] text-dark leading-relaxed font-serif italic text-justify opacity-80">"{project.aiAnalysis.summary}"</p>
                            </div>
                            <div className="flex gap-4">
                               <div className="bg-green-500 text-white text-[10px] font-black px-6 py-2.5 rounded-2xl tracking-widest uppercase italic shadow-lg shadow-green-500/30">SCORE: 92/100</div>
                               <div className="bg-dark text-white text-[10px] font-black px-6 py-2.5 rounded-2xl tracking-widest uppercase italic">AI VERIFIED ✓</div>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>

                {/* Rewards Grid */}
                <div>
                   <div className="flex justify-between items-center mb-8">
                      <h3 className="font-black text-sm uppercase italic tracking-[0.2em] text-dark">Investment Tiers</h3>
                      <span className="text-[10px] font-black text-primary italic uppercase tracking-widest">Selection Needed →</span>
                   </div>
                   <div className="grid grid-cols-1 gap-4">
                      <RewardTier title="COMMUNITY" price="Rp 50rb" desc="Nama di blockchain ledger + 10 WAFT bonus" icon={<User size={20} />} />
                      <RewardTier title="CONTRIBUTOR" price="Rp 250rb" desc="Akses beta eksklusif + Early Bird NFT + 50 WAFT" icon={<Smartphone size={20} />} active />
                      <RewardTier title="FOUNDER'S CIRCLE" price="Rp 1jt" desc="Private dinner + Lifetime Premium + 250 WAFT + Physical Merch" icon={<Award size={20} />} />
                   </div>
                </div>
              </>
            ) : activeTab === 'chat' ? (
              <div className="space-y-8 animate-fadeIn">
                 <div className="flex justify-between items-center mb-0">
                    <h3 className="font-black text-sm uppercase italic tracking-[0.2em] text-dark">Creator Support</h3>
                    <div className="flex items-center gap-2 bg-green-50/80 border border-green-100 px-3 py-1.5 rounded-full">
                       <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                       <span className="text-[10px] font-black text-green-600 uppercase italic tracking-wider">Online & Ready to help</span>
                    </div>
                 </div>

                 <div className="flex flex-col h-[580px] bg-white rounded-[36px] border border-gray-100 shadow-xl overflow-hidden font-sans">
                   {/* Header */}
                   <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <div className="relative">
                            <img src={project.founderAvatar} className="w-10 h-10 rounded-xl object-cover" />
                            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white animate-pulse" />
                         </div>
                         <div>
                            <h4 className="font-bold text-xs text-dark uppercase tracking-wide">Dukungan Kreator</h4>
                            <p className="text-[10px] text-gray-400 font-medium">{project.founder} • Aktif Sekarang</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                         <span className="text-[9px] font-black tracking-widest text-green-600 uppercase italic">LIVE CHAT</span>
                      </div>
                   </div>

                   {/* Messages Area */}
                   <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4 bg-gray-50/50">
                      {messages?.map((msg: any) => {
                         const isUser = msg.sender === 'user';
                         const role = isUser ? 'user' : 'creator';
                         const senderAvatar = isUser ? undefined : project.founderAvatar;
                         const senderName = isUser ? 'Anda' : project.founder;
                         return (
                            <div key={msg.id} className={`flex ${role === 'user' ? 'justify-end' : 'justify-start'}`}>
                               <div className={`flex gap-3 max-w-[80%] ${role === 'user' ? 'flex-row-reverse' : ''}`}>
                                  {role === 'creator' && (
                                     <img src={senderAvatar} className="w-8 h-8 rounded-lg object-cover shrink-0 mt-1" />
                                  )}
                                  <div>
                                     {role === 'creator' ? (
                                        <div className="flex items-center gap-1.5 mb-1">
                                           <span className="text-[9px] font-black text-dark uppercase italic tracking-wider">{senderName}</span>
                                           <span className="bg-primary/10 text-primary text-[7px] font-black px-1.5 py-0.2 rounded-full">KREATOR</span>
                                        </div>
                                     ) : (
                                        <div className="text-right mb-1">
                                           <span className="text-[9px] font-black text-gray-400 uppercase italic tracking-wider">Anda (Donatur)</span>
                                        </div>
                                     )}
                                     <div className={`px-4 py-3 rounded-2xl text-xs font-medium leading-relaxed ${
                                        role === 'user' 
                                           ? msg.status === 'sending'
                                              ? 'bg-dark/40 text-white/70 italic rounded-tr-none border border-dashed border-gray-300 animate-pulse'
                                              : 'bg-dark text-white rounded-tr-none shadow-sm' 
                                           : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none shadow-xs'
                                     }`}>
                                        {msg.text} {msg.status === 'sending' && <span className="text-[8px] font-bold tracking-widest block mt-1 uppercase text-white/50 animate-pulse">⏳ MENGIRIM...</span>}
                                     </div>
                                     <div className={`flex items-center gap-1 mt-1 text-[8px] font-bold uppercase tracking-widest text-gray-300 ${role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        <span>{msg.timestamp}</span>
                                        {role === 'user' && (
                                           <span>• {msg.status === 'pending' ? 'TERKIRIM' : 'DIBACA'}</span>
                                        )}
                                     </div>
                                  </div>
                               </div>
                            </div>
                         );
                      })}

                      {isTyping && (
                         <div className="flex justify-start">
                            <div className="flex gap-3 max-w-[80%]">
                               <img src={project.founderAvatar} className="w-8 h-8 rounded-lg object-cover shrink-0 mt-1 animate-pulse" />
                               <div>
                                  <div className="flex items-center gap-1.5 mb-1">
                                     <span className="text-[9px] font-black text-dark uppercase italic tracking-wider">{project.founder}</span>
                                     <span className="bg-primary/10 text-primary text-[7px] font-black px-1.5 py-0.2 rounded-full">KREATOR</span>
                                  </div>
                                  <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-tl-none text-xs font-bold text-gray-400 flex items-center gap-2">
                                     <span>Sedang mengetik</span>
                                     <span className="flex gap-1">
                                        <span className="w-1 h-1 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <span className="w-1 h-1 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <span className="w-1 h-1 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                     </span>
                                  </div>
                               </div>
                            </div>
                         </div>
                      )}
                      <div ref={chatEndRef} />
                   </div>

                   {/* Input Area */}
                   <div className="p-4 border-t border-gray-100 bg-white">
                      <div className="flex gap-2">
                         <input 
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={(e) => {
                               if (e.key === 'Enter') {
                                  handleSendMessage(inputText);
                               }
                            }}
                            placeholder={`Tanya ${project.founder} tentang proyek ini...`}
                            className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-xs font-medium focus:outline-hidden focus:border-primary focus:bg-white transition-all text-dark"
                         />
                         <button 
                            onClick={() => handleSendMessage(inputText)}
                            disabled={!(inputText?.trim())}
                            className="bg-primary hover:bg-primary/95 text-white w-11 h-11 rounded-xl flex items-center justify-center transition-all shrink-0 active:scale-95 disabled:scale-100 disabled:opacity-30 disabled:cursor-not-allowed shadow-md shadow-primary/20"
                         >
                            <Send size={16} />
                         </button>
                      </div>
                      <p className="text-[7.5px] text-gray-400 font-bold uppercase tracking-widest text-center mt-3">WAYNA SECURE MESSAGING • KREATOR DILAYANI SECARA AKTIF</p>
                   </div>
                 </div>
              </div>
            ) : (
              <div className="space-y-8">
                 <div className="flex justify-between items-center">
                    <h3 className="font-black text-sm uppercase italic tracking-[0.2em] text-dark">Project Updates</h3>
                    {isFounder && (
                      <button 
                        onClick={() => setShowUpdateModal(true)}
                        className="bg-primary text-white p-3 rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-all"
                      >
                        <PlusCircle size={20} />
                      </button>
                    )}
                 </div>

                 <div className="space-y-10 relative ml-4 border-l-2 border-gray-100 pl-8 pb-4">
                    {project.updates?.length ? project.updates.map((update: any, idx: number) => (
                      <div key={update.id} className="relative">
                         <div className="absolute -left-[45px] top-1 w-8 h-8 rounded-full bg-white border-4 border-primary shadow-sm flex items-center justify-center">
                            <div className="w-2 h-2 bg-primary rounded-full" />
                         </div>
                         <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all">
                            <div className="flex justify-between items-center mb-4">
                               <span className="text-[10px] font-black text-primary uppercase italic tracking-widest">{update.date}</span>
                               <span className="text-[8px] font-bold text-gray-300 uppercase tracking-widest">#{project.updates.length - idx}</span>
                            </div>
                            <p className="text-sm font-bold italic leading-relaxed text-dark mb-4">{update.content}</p>
                            {update.image && (
                              <div className="rounded-2xl overflow-hidden mb-4 border border-gray-50">
                                 <img src={update.image} className="w-full h-auto aspect-video object-cover" />
                              </div>
                            )}
                            <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                               <img src={project.founderAvatar} className="w-6 h-6 rounded-lg opacity-50" />
                               <span className="text-[9px] font-black text-gray-400 tracking-widest uppercase italic">BY {update.author}</span>
                            </div>
                         </div>
                      </div>
                    )) : (
                      <div className="py-20 text-center flex flex-col items-center">
                         <History size={48} className="text-gray-100 mb-4" />
                         <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest italic">Belum ada update resmi</p>
                      </div>
                    )}
                 </div>
              </div>
            )}

            {/* Blockchain Timeline (Moved into content column) */}
            {activeTab !== 'chat' && (
               <div className="pt-12 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-8">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-primary/10 flex-items-center justify-center text-primary flex items-center"><Database size={20} /></div>
                        <div>
                           <h3 className="font-black text-sm uppercase italic tracking-tighter">Blockchain Timeline</h3>
                           <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Base Sepolia • Verified Ledger</p>
                        </div>
                     </div>
                     <button className="text-[10px] font-black text-primary uppercase italic underline">View Explorer</button>
                  </div>
                  <div className="space-y-8 relative ml-5 border-l-2 border-gray-100 pl-8 pb-4">
                     {project.blockchainTimeline.map((ev: any, i: number) => (
                        <div key={i} className="relative group">
                           <div className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-white border-4 border-gray-100 shadow-sm group-hover:border-primary transition-colors flex items-center justify-center">
                              <div className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-primary transition-colors" />
                           </div>
                           <div className="bg-gray-50 p-4 rounded-2xl border border-transparent group-hover:border-primary/20 group-hover:bg-white transition-all">
                              <div className="flex justify-between items-center mb-2">
                                 <p className="text-[11px] font-black text-dark uppercase italic">{ev.event}</p>
                                 <Badge color="green" className="text-[7px]">CONFIRMED</Badge>
                              </div>
                              <div className="flex items-center justify-between gap-2 mt-1">
                                 <p className="text-[9px] font-mono text-gray-400 font-medium truncate max-w-[120px]">{ev.hash}</p>
                                 <p className="text-[9px] text-gray-400 font-bold italic">{ev.timestamp}</p>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showUpdateModal && (
          <PostUpdateModal 
            onClose={() => setShowUpdateModal(false)}
            onPost={(c: string, img?: string) => {
               onPostUpdate(project.id, {
                  id: `u${Date.now()}`,
                  projectId: project.id,
                  content: c,
                  image: img,
                  date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
                  author: project.founder
               });
               setShowUpdateModal(false);
               setActiveTab('updates');
            }}
          />
        )}
      </AnimatePresence>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[375px] bg-white/80 backdrop-blur-3xl border-t border-gray-100 p-8 pb-10 z-[100] flex gap-4">
         <button className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-dark hover:bg-gray-100 transition-colors shadow-sm"><Heart size={24} /></button>
         <Button className="flex-1 shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 !py-5 italic font-black text-sm uppercase tracking-widest">
            DUKUNG SEKARANG <Rocket size={20} className="rotate-45" />
         </Button>
      </div>
    </div>
  );
};

const PostUpdateModal = ({ onClose, onPost }: any) => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] bg-dark/60 backdrop-blur-sm flex items-center justify-center p-6"
      onClick={onClose}
    >
       <motion.div 
         initial={{ scale: 0.9, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         exit={{ scale: 0.9, opacity: 0 }}
         className="w-full bg-white rounded-[40px] p-8 shadow-2xl"
         onClick={e => e.stopPropagation()}
       >
          <div className="flex justify-between items-center mb-6">
             <h3 className="font-black italic uppercase tracking-tighter text-xl text-dark">Post Update</h3>
             <button onClick={onClose} className="p-2 bg-gray-50 rounded-full">✕</button>
          </div>
          
          <div className="space-y-6">
             <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest italic">Update Content</label>
                <textarea 
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Ceritakan progress terbaru..."
                  className="w-full h-32 bg-gray-50 border-none rounded-2xl p-4 text-sm font-bold italic outline-none focus:ring-2 focus:ring-primary"
                />
             </div>
             <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest italic">Image URL (Optional)</label>
                <input 
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-gray-50 border-none rounded-2xl p-4 text-sm font-bold italic outline-none focus:ring-2 focus:ring-primary"
                />
             </div>
             
             <div className="flex items-center gap-4 pt-4">
                <button onClick={onClose} className="flex-1 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Cancel</button>
                <Button 
                  onClick={() => content && onPost(content, image)}
                  className="flex-1 flex items-center justify-center gap-2"
                >
                   POST <Send size={16} />
                </Button>
             </div>
          </div>
       </motion.div>
    </motion.div>
  );
};

const RewardTier = ({ title, price, desc, active, icon }: any) => (
  <div className={`p-6 rounded-[32px] border-2 transition-all cursor-pointer group active:scale-[0.98] ${active ? 'border-primary bg-primary/5 shadow-xl shadow-primary/5' : 'border-gray-50 bg-white hover:border-gray-100'}`}>
     <div className="flex justify-between items-start mb-4">
        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${active ? 'bg-primary text-white' : 'bg-gray-50 text-gray-400 group-hover:text-primary transition-colors'}`}>
           {icon}
        </div>
        <div className="text-right">
           <p className="text-[9px] font-black text-gray-400 tracking-widest uppercase mb-1 italic">MULAI DARI</p>
           <p className={`text-sm font-black italic ${active ? 'text-primary' : 'text-dark'}`}>{price}</p>
        </div>
     </div>
     <h4 className={`text-[11px] font-black uppercase tracking-widest italic mb-2 ${active ? 'text-primary' : 'text-dark'}`}>{title}</h4>
     <p className="text-[10px] font-bold text-gray-500 leading-relaxed uppercase tracking-tight italic">{desc}</p>
  </div>
);

const CreateCampaignScreen = ({ onBack }: any) => {
  const [step, setStep] = useState(1);

  return (
    <div className="flex-1 flex flex-col bg-white pt-4 pb-24 overflow-y-auto no-scrollbar">
      <div className="px-6 flex justify-between items-center mb-10">
        <button onClick={step === 1 ? onBack : () => setStep(step - 1)} className="p-2.5 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
          <ArrowLeft size={20} className="text-dark" />
        </button>
        <div className="flex gap-2">
           {[1, 2, 3].map(i => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-500 ease-out ${step === i ? 'bg-primary w-14' : 'bg-gray-100 w-8'}`} 
              />
           ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
         {step === 1 && (
            <motion.div 
               key="step1"
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               transition={{ duration: 0.3 }}
               className="px-8 space-y-10"
            >
               <div>
                  <h1 className="text-4xl font-black italic uppercase tracking-tighter leading-tight text-dark">Informasi Dasar</h1>
                  <p className="text-gray-400 text-[11px] font-bold mt-2 uppercase tracking-wide">Langkah pertama menuju masa depan proyekmu.</p>
               </div>

               <div className="space-y-8">
                  <div className="space-y-3">
                     <label className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] italic">COVER PROYEK</label>
                     <div className="h-52 bg-gray-50 border-2 border-dashed border-gray-100 rounded-[32px] flex flex-col items-center justify-center gap-4 group hover:border-primary/30 transition-all cursor-pointer">
                        <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-gray-300 shadow-sm group-hover:text-primary transition-all group-hover:scale-105">
                          <Camera size={28} />
                        </div>
                        <p className="text-[9px] font-black text-gray-300 uppercase tracking-[0.2em] group-hover:text-gray-400">KLIK UNTUK UPLOAD</p>
                     </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] italic">NAMA PROYEK</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: WAINA Protocol Ecosystem" 
                      className="w-full bg-gray-50 border-none rounded-2xl p-5 text-xs font-black placeholder:text-gray-300 focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  
                  <div className="space-y-3">
                     <label className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] italic">KATEGORI UTAMA</label>
                     <div className="grid grid-cols-2 gap-4">
                        {['TECH', 'KEPENULISAN', 'SENI', 'SOSIAL'].map(cat => (
                           <button 
                             key={cat} 
                             className="py-5 px-4 bg-white border border-gray-100 rounded-[22px] text-[10px] font-black tracking-[0.1em] hover:border-primary hover:bg-primary/5 hover:text-primary transition-all uppercase italic text-dark text-center"
                           >
                             {cat}
                           </button>
                        ))}
                     </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] italic text-left block">TARGET PENDANAAN (RP)</label>
                    <input 
                      type="text" 
                      placeholder="Rp 50.000.000" 
                      className="w-full bg-gray-50 border-none rounded-2xl p-5 text-xs font-black placeholder:text-gray-300 focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
               </div>

               <Button 
                onClick={() => setStep(2)} 
                className="w-full h-16 !rounded-3xl flex items-center justify-center gap-3 italic tracking-tighter uppercase font-black text-xs shadow-xl shadow-primary/25 bg-primary hover:scale-[1.02] active:scale-95 transition-all"
               >
                  LANJUT KE DETAIL <PlusCircle size={20} />
               </Button>
               <div className="h-4" />
            </motion.div>
         )}

         {step === 2 && (
            <motion.div 
               key="step2"
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               transition={{ duration: 0.3 }}
               className="px-8 space-y-10"
            >
               <div>
                  <h1 className="text-4xl font-black italic uppercase tracking-tighter leading-tight text-dark">Visi & Detail</h1>
                  <p className="text-gray-400 text-[11px] font-bold mt-2 uppercase tracking-wide">Jelaskan kenapa proyek ini layak didukung.</p>
               </div>

               <div className="space-y-8">
                  <div className="space-y-3">
                     <label className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] italic">DESKRIPSI SINGKAT</label>
                     <textarea className="w-full bg-gray-50 border-none rounded-[32px] p-6 text-xs font-black h-40 focus:ring-2 focus:ring-primary/20 placeholder:text-gray-300 leading-relaxed" placeholder="Tuliskan elevator pitch proyekmu disini..." />
                  </div>

                  <div className="space-y-3">
                     <label className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] italic">TIMELINE EKSEKUSI</label>
                     <div className="space-y-4">
                        <div className="flex gap-4 items-center">
                           <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-[10px] font-black text-primary italic border border-primary/20">Q1</div>
                           <input className="flex-1 bg-gray-50 border-none rounded-2xl p-4 text-[11px] font-black placeholder:text-gray-300" placeholder="Milestone 1" />
                        </div>
                        <div className="flex gap-4 items-center opacity-60">
                           <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-[10px] font-black text-gray-300 italic">Q2</div>
                           <input className="flex-1 bg-gray-50 border-none rounded-2xl p-4 text-[11px] font-black placeholder:text-gray-300" placeholder="Milestone 2" />
                        </div>
                     </div>
                  </div>
               </div>

               <Button 
                onClick={() => setStep(3)} 
                className="w-full h-16 !rounded-3xl flex items-center justify-center gap-3 italic tracking-tighter uppercase font-black text-xs shadow-xl shadow-primary/25 bg-primary hover:scale-[1.02] active:scale-95 transition-all mt-10"
               >
                  MENUJU BLOCKCHAIN <Fingerprint size={20} />
               </Button>
               <div className="h-4" />
            </motion.div>
         )}

         {step === 3 && (
            <motion.div 
               key="step3"
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               transition={{ duration: 0.3 }}
               className="px-8 space-y-10 pb-10"
            >
               <div>
                  <h1 className="text-4xl font-black italic uppercase tracking-tighter leading-tight text-dark">Web3 Setup</h1>
                  <p className="text-gray-400 text-[11px] font-bold mt-2 uppercase tracking-wide">Konfigurasi PoF (Proof of Fundraising).</p>
               </div>

               <div className="space-y-8">
                  <div className="p-8 bg-dark rounded-[40px] relative overflow-hidden ring-1 ring-white/5 shadow-2xl">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-primary opacity-20 blur-[60px]" />
                     <h4 className="text-white font-black text-[9px] tracking-[0.2em] mb-6 opacity-40 italic uppercase">SMART CONTRACT PREVIEW</h4>
                     <div className="flex items-center gap-4 mb-8">
                        <div className="w-14 h-14 bg-white/5 rounded-[22px] flex items-center justify-center text-primary shadow-inner ring-1 ring-white/10">
                          <FileCode size={24} />
                        </div>
                        <div>
                           <p className="text-white font-black text-sm italic tracking-tight">WAINA_Standard_V2.sol</p>
                           <p className="text-white/30 text-[9px] font-black uppercase tracking-[0.15em] mt-0.5">Verified by CertiK</p>
                        </div>
                     </div>
                     <div className="flex justify-between items-center text-[10px] font-black text-white/40 uppercase tracking-[0.1em] border-t border-white/10 pt-6 mt-2">
                        <div className="flex flex-col gap-1">
                          <span className="text-[8px] text-white/20">SUPPLY</span>
                          <span className="italic">100M WAFT</span>
                        </div>
                        <div className="flex flex-col gap-1 text-right">
                          <span className="text-[8px] text-white/20">TAX</span>
                          <span className="italic">0%</span>
                        </div>
                     </div>
                  </div>

                  <div className="space-y-4">
                     <label className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] italic">REWARD TIERS</label>
                     <div className="p-6 border-2 border-primary bg-primary/5 rounded-[32px] flex justify-between items-center shadow-sm">
                        <div className="space-y-1">
                           <p className="text-[10px] font-black text-primary uppercase italic tracking-tighter">TIER EARLY BIRD</p>
                           <p className="text-sm font-black text-dark italic leading-none">Equity Participation + NFT Badge</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
                          <CheckCircle2 size={18} />
                        </div>
                     </div>
                     <button className="w-full py-5 border-2 border-dashed border-gray-100 rounded-[28px] text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] hover:border-gray-200 hover:text-gray-400 transition-all bg-gray-50/30">+ TAMBAH TIER</button>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-gold/5 border border-gold/10 rounded-[35px]">
                     <ShieldCheck size={28} className="text-gold shrink-0" />
                     <p className="text-[10px] text-dark leading-relaxed italic font-bold opacity-80 decoration-primary/10">Dengan menekan publish, kamu menyetujui semua data akan dicatat secara permanen di Audit Log Claude AI dan Solana Blockchain.</p>
                  </div>
               </div>

               <Button 
                onClick={() => onBack()} 
                className="w-full h-16 !rounded-3xl flex items-center justify-center gap-3 shadow-2xl italic tracking-tighter uppercase font-black text-xs bg-primary shadow-primary/30"
               >
                  PUBLISH KAMPANYE <Rocket size={20} />
               </Button>
               <div className="h-4" />
            </motion.div>
         )}
      </AnimatePresence>
    </div>
  );
};

const CreateSheet = ({ onClose, onNavigate }: any) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-end justify-center"
    onClick={onClose}
  >
     <motion.div 
       initial={{ y: 500 }}
       animate={{ y: 0 }}
       exit={{ y: 500 }}
       className="w-full max-w-[375px] bg-white rounded-t-[32px] p-8 pb-12"
       onClick={e => e.stopPropagation()}
     >
        <div className="w-12 h-1.5 bg-gray-100 rounded-full mx-auto mb-8" />
        <h3 className="text-xl font-black mb-1 uppercase italic tracking-tighter">Mulai Kreasi</h3>
        <p className="text-gray-400 text-xs mb-8 font-medium">Pilih jenis kampanye atau karya yang ingin kamu buat.</p>
        
        <div className="grid grid-cols-2 gap-x-4 gap-y-6">
           <CreateItem 
             icon={<Rocket size={24} className="text-primary" />} 
             label="Startup/Bisnis" 
             onClick={() => { onNavigate('create'); onClose(); }} 
           />
           <CreateItem 
             icon={<BookOpen size={24} className="text-purple-500" />} 
             label="Novel/Buku" 
             onClick={() => { onNavigate('writing_editor'); onClose(); }} 
           />
           <CreateItem 
             icon={<ShoppingBag size={24} className="text-orange-500" />} 
             label="Produk Digital" 
             onClick={() => { onNavigate('shop'); onClose(); }} 
           />
           <CreateItem 
             icon={<Palette size={24} className="text-gold" />} 
             label="Karya Seni/NFT" 
             onClick={() => { onNavigate('create'); onClose(); }} 
           />
           <CreateItem 
             icon={<Play size={24} className="text-green-500" />} 
             label="Video/Film" 
             onClick={() => { onNavigate('create'); onClose(); }} 
           />
           <CreateItem 
             icon={<Smartphone size={24} className="text-blue-500" />} 
             label="Scroll/Short" 
             onClick={() => { onNavigate('scroll'); onClose(); }} 
           />
        </div>

        <Button variant="ghost" onClick={onClose} className="w-full mt-8 uppercase tracking-widest text-[10px]">Tutup</Button>
     </motion.div>
  </motion.div>
);

const CreateItem = ({ icon, label, onClick }: any) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center gap-3 p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-primary transition-all group"
  >
     <div className="group-hover:scale-110 transition-transform">{icon}</div>
     <span className="text-[10px] font-black uppercase text-dark tracking-tighter">{label}</span>
  </button>
);

const ExploreScreen = ({ onNavigate }: any) => (
  <div className="flex-1 flex flex-col pt-4 pb-24 overflow-y-auto no-scrollbar bg-white">
    <div className="px-8 mt-4 mb-8 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-black italic uppercase tracking-tighter leading-none mb-1">Eksplore</h1>
        <p className="text-[10px] font-black text-primary tracking-[0.2em] uppercase italic">Temukan Masa Depan</p>
      </div>
      <div className="flex gap-4">
         <button onClick={() => onNavigate('pof_dashboard')} className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-dark hover:bg-gray-100 transition-colors shadow-sm"><Activity size={20} /></button>
      </div>
    </div>

    <div className="px-8 mb-8">
       <div className="relative group">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Cari Proyek, NFT, atau Kreator..." 
            className="w-full bg-gray-50 border-none py-5 pl-12 pr-6 rounded-2xl text-xs font-black placeholder:text-gray-300 outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-inner"
          />
       </div>
    </div>

    {/* Ekosistem WAINA Grid Integrated */}
    <div className="mb-10 px-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-black text-sm uppercase italic tracking-[0.2em] text-gray-400">EKOSISTEM WAINA</h3>
        <Badge color="blue">LIVE TOOLS</Badge>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <FeatureCard icon={<Smartphone size={18} />} label="Scroll" color="#2563EB" onClick={() => onNavigate('scroll')} />
        <FeatureCard icon={<Award size={18} />} label="Academy" color="#0EA5E9" onClick={() => onNavigate('academy')} badge="NEW" />
        <FeatureCard icon={<Fingerprint size={18} />} label="Funding" color="#c9a84c" onClick={() => onNavigate('funding')} />
        <FeatureCard icon={<BookOpen size={18} />} label="Read Club" color="#8B5CF6" onClick={() => onNavigate('reading_club')} badge="NEW" />
        <FeatureCard icon={<Repeat size={18} />} label="Collab" color="#F59E0B" onClick={() => onNavigate('collab')} badge="NEW" />
        <FeatureCard icon={<ShoppingBag size={18} />} label="Shop" color="#F97316" badge="BARU" onClick={() => onNavigate('shop')} />
        <FeatureCard icon={<Palette size={18} />} label="Studio" color="#7C3AED" onClick={() => onNavigate('studio')} />
        <FeatureCard icon={<LayoutGrid size={18} />} label="Market" color="#10B981" onClick={() => onNavigate('market')} />
        <FeatureCard icon={<Monitor size={18} />} label="Ads" color="#3B82F6" onClick={() => onNavigate('ads')} />
      </div>
    </div>

    {/* Trending Tags */}
    <div className="px-8 mb-10 flex gap-2 overflow-x-auto no-scrollbar pb-2">
       {['#Web3ID', '#StartupLokal', '#NFTSolana', '#WAINAFounder'].map(tag => (
          <span key={tag} className="px-5 py-2.5 bg-gray-50 border border-gray-100 rounded-full text-[9px] font-black tracking-widest text-gray-400 whitespace-nowrap uppercase italic hover:border-primary hover:text-primary transition-all cursor-pointer">{tag}</span>
       ))}
    </div>

    {/* Ads Center Preview */}
    <div className="px-8 mb-10">
       <div className="bg-dark rounded-[32px] p-8 relative overflow-hidden flex items-center gap-6 group cursor-pointer shadow-2xl" onClick={() => onNavigate('ads')}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary blur-3xl opacity-20 -translate-x-10 -translate-y-10 group-hover:scale-125 transition-transform duration-700" />
          <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-primary shrink-0 backdrop-blur-xl group-hover:bg-primary/20 transition-all">
             <LayoutDashboard size={32} />
          </div>
          <div className="relative z-10 flex-1">
             <Badge color="platinum">PARTNER NETWORK</Badge>
             <h4 className="text-white font-black text-xs uppercase tracking-widest mt-2">WAINA Ads Center</h4>
             <p className="text-white/40 text-[9px] mt-1 font-bold tracking-tight opacity-60">Kelola kampanye iklan & reward kamu disini.</p>
          </div>
          <ChevronRight size={20} className="text-white/20 group-hover:translate-x-2 transition-transform" />
       </div>
    </div>

    {/* Content Grid */}
    <div className="px-8 space-y-12">
       <div>
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-xl font-black uppercase italic tracking-tighter text-dark">Proyek Unggulan</h3>
             <span className="text-[10px] font-black text-primary tracking-widest cursor-pointer hover:underline uppercase">LIHAT SEMUA →</span>
          </div>
          <div className="grid grid-cols-2 gap-6">
             {PROJECTS.map(p => (
                <div key={p.id} onClick={() => onNavigate('detail')} className="flex flex-col gap-3 group cursor-pointer">
                   <div className="aspect-square rounded-2xl overflow-hidden relative">
                      <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-2 left-2"><PoFBadge level={p.pof.level} mini /></div>
                   </div>
                   <div>
                      <p className="text-[10px] font-black text-dark tracking-tighter truncate">{p.name}</p>
                      <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest italic">{p.founder}</p>
                   </div>
                </div>
             ))}
          </div>
       </div>

       <div>
          <h3 className="text-xl font-black uppercase italic tracking-tighter mb-6">Koleksi NFT Eksklusif</h3>
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
             {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-square bg-gray-100 rounded-3xl overflow-hidden relative group cursor-pointer border border-gray-100">
                    <img src={`https://api.dicebear.com/7.x/identicon/svg?seed=NFT${i}`} className="w-full h-full p-4 opacity-40 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-all">
                       <p className="text-[10px] font-black text-white italic uppercase">Founder Pass #{i}</p>
                       <p className="text-[8px] font-bold text-primary tracking-widest mt-1 uppercase">0.45 SOL</p>
                    </div>
                </div>
             ))}
          </div>
       </div>

       <div>
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-xl font-black uppercase italic tracking-tighter">Aset Populer</h3>
             <span className="text-[10px] font-bold text-primary tracking-widest">LIHAT</span>
          </div>
          <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden divide-y divide-gray-50">
             {ASSETS.slice(0, 3).map(asset => (
                <div key={asset.symbol} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-all cursor-pointer">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-black text-primary text-[10px]">{asset.icon}</div>
                      <div>
                         <p className="text-xs font-black text-dark italic">{asset.name}</p>
                         <p className="text-[9px] text-gray-400 font-bold tracking-widest">{asset.symbol} / IDR</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-xs font-black text-dark">Rp {asset.valueIdr.toLocaleString()}</p>
                      <p className="text-[9px] text-green-500 font-black">+2.4%</p>
                   </div>
                </div>
             ))}
          </div>
       </div>
    </div>
  </div>
);

const StudioScreen = ({ onNavigate, activeAI, setActiveAI }: any) => {
  const aiOptions = [
    { id: 'claude', name: 'Claude 3.5', color: 'claude', desc: 'Precision Writing', long: 'Ideal for literary work & code audit' },
    { id: 'gemini', name: 'Gemini 1.5', color: 'gemini', desc: 'Huge Context', long: 'Input up to 1M tokens of your universe' },
    { id: 'chatgpt', name: 'GPT-4o', color: 'chatgpt', desc: 'Creative Sparks', long: 'Great for rapid ideation & visual prompts' },
  ];

  const tools = [
    { cat: 'LITERARY', items: [
      { name: 'AI Outline', icon: <FileText size={18} />, color: 'gemini' },
      { name: 'Style Polish', icon: <Sparkles size={18} />, color: 'claude' },
      { name: 'World Logic', icon: <Compass size={18} />, color: 'gemini' }
    ]},
    { cat: 'VISUALS & NFTS', items: [
      { name: 'Cover Art', icon: <ImageIcon size={18} />, color: 'chatgpt' },
      { name: 'Smart Mint', icon: <Palette size={18} />, color: 'gemini' },
      { name: 'UI Concept', icon: <Monitor size={18} />, color: 'claude' }
    ]},
    { cat: 'AUDIO SUITE', items: [
      { name: 'Vocal AI', icon: <Mic size={18} />, color: 'chatgpt' },
      { name: 'Remix Engine', icon: <Activity size={18} />, color: 'claude' }
    ]}
  ];

  return (
    <div className="flex-1 flex flex-col bg-white pt-4 pb-24 overflow-y-auto no-scrollbar">
      <div className="px-8 mt-4 mb-10 flex justify-between items-center">
        <div>
           <h1 className="text-3xl font-black italic uppercase tracking-tighter leading-none mb-1">Buat Konten</h1>
           <p className="text-[10px] font-black text-primary tracking-[0.2em] uppercase italic">Waina Intelligent OS</p>
        </div>
        <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-dark hover:bg-gray-100 transition-colors shadow-sm"><Bell size={20} /></div>
      </div>

      {/* AI Hub Selector - Polished */}
      <div className="px-8 mb-12">
         <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 pr-10">
            {aiOptions.map(opt => (
               <div 
                 key={opt.id}
                 onClick={() => setActiveAI(opt.id as any)}
                 className={`shrink-0 w-52 p-6 rounded-[32px] border-2 transition-all cursor-pointer relative overflow-hidden group hover:scale-[1.02] active:scale-95 ${activeAI === opt.id ? `border-${opt.color} bg-white shadow-2xl shadow-${opt.color}/10` : 'border-gray-50 bg-gray-50/50'}`}
               >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6 bg-${opt.color} shadow-lg shadow-${opt.color}/20 group-hover:rotate-6 transition-transform`}>
                     {opt.id === 'claude' && <Sparkles size={20} />}
                     {opt.id === 'gemini' && <Cpu size={20} />}
                     {opt.id === 'chatgpt' && <Zap size={20} />}
                  </div>
                  <p className="font-black text-sm uppercase italic tracking-widest text-dark mb-1">{opt.name}</p>
                  <p className="text-[10px] font-bold text-gray-500 mb-4">{opt.desc}</p>
                  <div className="h-px w-full bg-gray-100 mb-4" />
                  <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest leading-relaxed line-clamp-2">{opt.long}</p>
                  {activeAI === opt.id && (
                     <div className={`absolute top-0 right-0 w-24 h-24 bg-${opt.color} opacity-5 blur-3xl`} />
                  )}
               </div>
            ))}
         </div>
      </div>

      {/* Advanced Editor / Prompt Input */}
      <div className="px-8 mb-12">
         <div className="bg-dark rounded-[40px] p-8 relative overflow-hidden group ring-1 ring-white/5">
            <div className={`absolute inset-0 bg-${activeAI} opacity-10 blur-[100px] transition-all duration-1000 group-hover:scale-125`} />
            <div className="relative z-10">
               <div className="flex justify-between items-center mb-8 pb-8 border-b border-white/5">
                  <div className="flex items-center gap-3">
                     <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse border-4 border-green-500/20" />
                     <p className="text-[10px] font-black text-white/40 tracking-[0.2em] uppercase italic">Writing Assistant Powered by {activeAI.toUpperCase()}</p>
                  </div>
                  <Badge color="platinum">PRO</Badge>
               </div>
               
               <div className="space-y-6">
                  <h3 className="text-2xl font-black text-white italic tracking-tighter leading-tight uppercase">Menembus Senja di Jakarta <br /><span className="text-xs font-bold text-primary opacity-60 uppercase tracking-widest leading-none">Draft #04 • Literary Fiction</span></h3>
                  <div className="flex gap-6">
                     <div className="flex flex-col">
                        <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em] mb-1">WORD COUNT</span>
                        <span className="text-xs font-black text-white italic">1,240 WDS</span>
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em] mb-1">READ TIME</span>
                        <span className="text-xs font-black text-white italic">4.5 MINS</span>
                     </div>
                  </div>
               </div>

               <div className="mt-8 pt-8 border-t border-white/5 flex gap-4">
                  <button onClick={() => onNavigate('writing_editor')} className="flex-1 bg-white/5 hover:bg-white/10 transition-colors py-4 px-6 rounded-2xl text-[10px] font-black text-white uppercase italic tracking-widest border border-white/5">Open Editor</button>
                  <button className="flex-1 bg-primary hover:bg-blue-500 transition-all py-4 px-6 rounded-2xl text-[10px] font-black text-white uppercase italic tracking-widest shadow-xl shadow-primary/20">Ask AI Tool</button>
               </div>
            </div>
         </div>
      </div>

      <div className="px-8 space-y-12 pb-12">
         {tools.map(cat => (
            <div key={cat.cat}>
               <div className="flex items-center justify-between mb-8">
                  <h4 className="text-[10px] font-black text-gray-300 tracking-[0.3em] uppercase italic">{cat.cat} AI SUITE</h4>
                  <div className="flex-1 h-px bg-gray-100 ml-6" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  {cat.items.map(tool => (
                     <button key={tool.name} className="flex p-6 rounded-[28px] bg-gray-50 border border-gray-100 items-center justify-between group active:scale-95 hover:border-primary/20 hover:bg-white transition-all shadow-sm">
                        <div className="flex items-center gap-4">
                           <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-white text-${tool.color} shadow-md group-hover:rotate-12 group-hover:scale-110 transition-all border border-gray-100`}>{tool.icon}</div>
                           <div className="text-left">
                              <span className="text-[10px] font-black text-dark uppercase tracking-widest italic block leading-none mb-1 truncate max-w-[60px]">{tool.name}</span>
                              <span className="text-[7px] font-black text-gray-400 uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">RUN WITH AI</span>
                           </div>
                        </div>
                        <ChevronRight size={14} className="text-gray-300 group-hover:text-primary transition-transform group-hover:translate-x-1" />
                     </button>
                  ))}
               </div>
            </div>
         ))}
      </div>

      <div className="px-8 space-y-4 pb-12">
          <Button className="w-full flex items-center justify-center gap-4 !py-6 shadow-2xl shadow-primary/20 italic tracking-tighter uppercase font-black text-xs">
             UPLOAD TO WAINA SCROLL <Smartphone size={20} />
          </Button>
          <Button variant="outline" className="w-full flex items-center justify-center gap-4 !py-6 border-2 border-orange-500 text-orange-500 hover:bg-orange-50 italic tracking-tighter uppercase font-black text-xs" onClick={() => onNavigate('shop')}>
             TAMBAH KE WAINA SHOP <ShoppingBag size={20} />
          </Button>
      </div>
    </div>
  );
};

const WalletScreen = ({ onNavigate, walletAssets }: any) => {
  const estimatedTotal = walletAssets.reduce((acc: number, asset: any) => acc + asset.valueIdr, 0);

  return (
    <div className="flex-1 flex flex-col bg-dark pt-4 pb-24 overflow-y-auto no-scrollbar">
      <div className="px-6 flex justify-between items-center mb-8">
        <div>
           <h1 className="text-xl font-black text-white italic uppercase tracking-tighter">WAINA Wallet</h1>
           <p className="text-[9px] font-black text-primary tracking-widest uppercase">Multi-Chain Suite v2.0</p>
        </div>
        <Badge color="platinum">ACTIVE</Badge>
      </div>

      <div className="px-6 mb-10">
        <div className="bg-linear-to-br from-primary to-blue-800 rounded-[32px] p-8 relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 blur-3xl -translate-x-4 -translate-y-4" />
           <p className="text-white/60 text-[10px] font-black tracking-widest mb-2 uppercase">Total Aset (Estimated)</p>
           <h2 className="text-4xl font-black text-white tracking-tighter italic">Rp {estimatedTotal.toLocaleString('id-ID')}</h2>
           <div className="flex mt-10 justify-between items-center">
              <div className="flex gap-1">
                 <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-[10px] text-white font-black italic">W</div>
                 <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-[10px] text-white font-black italic">B</div>
                 <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-[10px] text-white font-black italic">S</div>
              </div>
              <div className="flex gap-2">
                 <WalletBtn icon={<Download size={18} />} label="RECEIVE" />
                 <WalletBtn icon={<Send size={18} />} label="SEND" />
              </div>
           </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-t-[40px] p-8">
         <div className="flex justify-between items-center mb-8">
           <h3 className="font-black text-xs text-gray-400 tracking-widest uppercase italic">Aset Kripto & Token</h3>
           <button className="text-[10px] font-black text-primary uppercase">MANAJEMEN</button>
         </div>
         <div className="space-y-6">
           {walletAssets.map((asset: any) => (
             <div key={asset.symbol} className="flex justify-between items-center group cursor-pointer">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center font-black text-primary border border-gray-100 group-hover:bg-primary/5 transition-colors">{asset.icon}</div>
                 <div>
                   <p className="font-black text-sm text-dark italic">{asset.name}</p>
                   <p className="text-[10px] font-bold text-gray-400 tracking-widest">{asset.balance} {asset.symbol}</p>
                 </div>
               </div>
               <div className="text-right">
                  <p className="font-black text-sm text-dark">Rp {asset.valueIdr.toLocaleString()}</p>
                  <div className="flex items-center gap-1 justify-end mt-0.5">
                     <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                     <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter italic">On-Chain</span>
                  </div>
               </div>
             </div>
           ))}
         </div>

         {/* SCROLL Earnings Section */}
         <div className="mt-12 bg-dark rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary opacity-20 blur-3xl" />
            <div className="flex justify-between items-center mb-6">
               <h4 className="text-white font-black text-[10px] tracking-widest uppercase italic flex items-center gap-2">
                  <Smartphone size={14} className="text-primary" /> SCROLL EARNINGS
               </h4>
               <Badge color="gold">HOT</Badge>
            </div>
            <div className="flex justify-between items-end">
               <div>
                  <p className="text-white/40 text-[9px] font-bold uppercase mb-1">Total WAFT Earned from SCROLL</p>
                  <p className="text-3xl font-black text-white italic tracking-tighter">4,250 <span className="text-xs text-primary">WAFT</span></p>
               </div>
               <button className="bg-primary text-white p-2 rounded-xl"><ChevronRight size={18} /></button>
            </div>
         </div>

         <div className="mt-8 p-6 bg-gold/5 rounded-3xl border border-gold/10 flex justify-between items-center">
            <div>
              <p className="text-gold font-black text-[10px] tracking-widest mb-1 uppercase italic">Growth Program</p>
              <p className="text-sm font-bold text-dark italic">Stake WAFT → 12.5% APY</p>
            </div>
            <button className="bg-gold text-white text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest italic">Stake Now</button>
         </div>
      </div>
    </div>
  );
};

const LoginScreen = ({ onBack, onLogin, onGoToSignUp, onForgot }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      alert('Please fill in all fields');
      return;
    }
    setLoading(true);
    // Mock authentication delay
    setTimeout(() => {
      setLoading(false);
      onLogin({ email, name: 'Bagus Putra' });
    }, 1500);
  };

  return (
    <div className="flex-1 bg-white flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-sm">
        <button onClick={onBack} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-dark mb-12"><ArrowLeft size={20} /></button>
        <div className="mb-12 text-dark">
          <h1 className="text-3xl font-black italic uppercase tracking-tighter mb-2">Welcome Back</h1>
          <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase">Sign in to continue your WAYNA journey</p>
        </div>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest px-1">Email</label>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 focus-within:border-primary transition-all">
              <Mail size={18} className="text-gray-400" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@wayna.io" 
                className="bg-transparent flex-1 text-sm font-bold italic outline-none text-dark" 
              />
            </div>
          </div>
          <div className="space-y-2 text-dark">
            <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest px-1">Password</label>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 focus-within:border-primary transition-all">
              <Lock size={18} className="text-gray-400" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="bg-transparent flex-1 text-sm font-bold italic outline-none text-dark" 
              />
            </div>
            <div className="text-right">
              <button onClick={onForgot} className="text-[9px] font-black text-primary tracking-widest uppercase italic">Forgot Password?</button>
            </div>
          </div>
          <Button onClick={handleLogin} className="w-full !py-5 uppercase tracking-widest text-[12px] italic" disabled={loading}>
            {loading ? 'AUTHENTICATING...' : 'Sign In'}
          </Button>
          <div className="text-center pt-8">
            <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase">
              New to WAYNA? <button onClick={onGoToSignUp} className="text-primary italic">Join Now</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const SignUpScreen = ({ onBack, onSignUp }: any) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignUp = () => {
    if (!name || !email || !password) {
      alert('Please fill in all fields');
      return;
    }
    if (!agree) {
      alert('Please agree to the terms');
      return;
    }
    setLoading(true);
    // Mock signup delay
    setTimeout(() => {
      setLoading(false);
      onSignUp({ name, email });
    }, 1500);
  };

  return (
    <div className="flex-1 bg-white flex flex-col items-center justify-center p-8 overflow-y-auto no-scrollbar">
      <div className="w-full max-w-sm">
        <button onClick={onBack} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-dark mb-12 shrink-0"><ArrowLeft size={20} /></button>
        <div className="mb-12 shrink-0 text-dark">
          <h1 className="text-3xl font-black italic uppercase tracking-tighter mb-2">Create Account</h1>
          <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase">Start your creative legacy today</p>
        </div>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest px-1 text-gray-500">Full Name</label>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 focus-within:border-primary transition-all">
              <User size={18} className="text-gray-400" />
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Bagus Putra" 
                className="bg-transparent flex-1 text-sm font-bold italic outline-none text-dark" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest px-1 text-gray-500">Email</label>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 focus-within:border-primary transition-all">
              <Mail size={18} className="text-gray-400" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@wayna.io" 
                className="bg-transparent flex-1 text-sm font-bold italic outline-none text-dark" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest px-1 text-gray-500">Password</label>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 focus-within:border-primary transition-all">
              <Lock size={18} className="text-gray-400" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="bg-transparent flex-1 text-sm font-bold italic outline-none text-dark" 
              />
            </div>
          </div>
          <div className="flex items-start gap-3 px-1 text-dark">
            <input 
              type="checkbox" 
              className="mt-1" 
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tight">I agree to the <span className="text-primary italic">Terms of Service</span> and <span className="text-primary italic">Privacy Policy</span></p>
          </div>
          <Button onClick={handleSignUp} className="w-full !py-5 uppercase tracking-widest text-[12px] italic" disabled={loading}>
            {loading ? 'CREATING ACCOUNT...' : 'Create Account'}
          </Button>
        </div>
      </div>
    </div>
  );
};


const ProfileDetailScreen = ({ user, onBack, onLogout }: any) => {
  const [activeTab, setActiveTab] = useState<'activity' | 'collection' | 'shop'>('activity');

  return (
    <div className="flex-1 bg-[#FAFAFA] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white p-6 pb-2 shrink-0">
        <div className="flex items-center justify-between mb-8">
          <button onClick={onBack} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-dark"><ArrowLeft size={20} /></button>
          {onLogout && <button onClick={onLogout} className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-red-500"><LogOut size={18} /></button>}
        </div>
        
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-3xl overflow-hidden border-4 border-white shadow-xl shadow-dark/5">
              <img src={user.avatar} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
              <ShieldCheck size={16} />
            </div>
          </div>
          <h2 className="text-2xl font-black italic uppercase tracking-tighter text-dark">{user.name}</h2>
          <p className="text-[10px] font-black text-primary tracking-widest uppercase mb-4 italic">{user.username}</p>
          <p className="text-[11px] font-medium text-gray-400 text-center px-4 leading-relaxed italic">{user.bio}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-2">
           <StatBox icon={<ShieldCheck size={14} />} label="TRUST" value={user.trustScore} color="blue" />
           <StatBox icon={<BookOpen size={14} />} label="WORKS" value={user.stats.worksPublished} color="gold" />
           <StatBox icon={<Zap size={14} />} label="EXP" value={user.stats.projectsSupported * 10} color="primary" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white px-2">
        <TabButton active={activeTab === 'activity'} label="Activity" onClick={() => setActiveTab('activity')} />
        <TabButton active={activeTab === 'collection'} label="Collection" onClick={() => setActiveTab('collection')} />
        <TabButton active={activeTab === 'shop'} label="Toko" onClick={() => setActiveTab('shop')} />
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
        {activeTab === 'activity' ? (
          <div className="space-y-4">
            {user.activities.map((a: any) => (
              <ActivityItem key={a.id} activity={a} />
            ))}
          </div>
        ) : activeTab === 'collection' ? (
          <div className="grid grid-cols-2 gap-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="aspect-[3/4] bg-white rounded-2xl border border-gray-100 p-2 shadow-sm">
                <div className="w-full h-full bg-gray-50 rounded-xl flex flex-col items-center justify-center opacity-40">
                  <ImageIcon size={32} />
                  <span className="text-[8px] font-black uppercase mt-2">NFT ASSET</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
             <div className="bg-orange-50 border border-orange-100 p-6 rounded-[28px] flex items-center gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#F97316] shadow-md italic font-black text-xl">W</div>
                <div>
                   <p className="text-xs font-black italic uppercase tracking-tighter text-[#F97316]">Toko Belum Aktif</p>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 leading-snug">Mulai jual karya digital & merchandise hari ini.</p>
                </div>
             </div>
             <Button className="w-full bg-[#F97316] !py-4 shadow-xl shadow-orange-500/20 italic tracking-widest uppercase font-black text-[10px]">BUKA TOKO WAINA</Button>
          </div>
        )}
      </div>
    </div>
  );
};

const StatBox = ({ icon, label, value, color }: any) => (
  <div className="bg-gray-50 p-4 rounded-2xl flex flex-col items-center border border-gray-100">
    <div className={`mb-2 ${color === 'blue' ? 'text-blue-500' : color === 'gold' ? 'text-gold' : 'text-primary'}`}>{icon}</div>
    <span className="text-lg font-black italic leading-none mb-1">{value}</span>
    <span className="text-[7px] font-black text-gray-300 uppercase tracking-widest">{label}</span>
  </div>
);

const TabButton = ({ active, label, onClick }: any) => (
  <button onClick={onClick} className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest relative ${active ? 'text-dark' : 'text-gray-300'}`}>
    {label}
    {active && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />}
  </button>
);

const ActivityItem = ({ activity }: any) => {
  const icons: any = {
    publication: <BookOpen size={16} />,
    project_support: <Heart size={16} />,
    investment: <TrendingUp size={16} />,
    nft_mint: <Award size={16} />
  };

  const colors: any = {
    publication: 'text-gold bg-gold/10',
    project_support: 'text-pink-500 bg-pink-50',
    investment: 'text-primary bg-primary/10',
    nft_mint: 'text-purple-500 bg-purple-50'
  }

  return (
    <div className="p-4 bg-white rounded-2xl border border-gray-100 flex items-center gap-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[activity.type]}`}>
        {icons[activity.type]}
      </div>
      <div className="flex-1">
        <h4 className="text-[11px] font-black italic uppercase tracking-tighter text-dark">{activity.title}</h4>
        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{activity.date}</p>
      </div>
      {activity.value && (
        <div className="text-right">
          <p className="text-[10px] font-black text-primary italic leading-none">{activity.value}</p>
        </div>
      )}
    </div>
  );
};

const ProfileScreen = ({ onNavigate }: any) => {
  return (
    <div className="flex-1 bg-white flex flex-col items-center justify-center p-8 text-center bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-white to-white">
      <div className="max-w-md w-full">
         <div className="mb-12 relative">
            <div className="w-24 h-24 bg-primary rounded-[32px] mx-auto flex items-center justify-center text-white shadow-2xl rotate-12 mb-8">
               <User size={48} />
            </div>
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute top-0 left-1/2 -ml-12 w-24 h-24 border-2 border-dashed border-primary/20 rounded-[32px]"
            />
         </div>

         <div className="space-y-4 mb-12">
            <h1 className="text-4xl font-black italic uppercase tracking-tighter text-dark">Bangun Legacy Kreatifmu</h1>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-tight leading-relaxed italic">
               Bergabung dengan ribuan kreator & pendukung di ekosistem literasi digital masa depan. Dukung proyek, terbitkan karya, dan hasilkan WAFT.
            </p>
         </div>

         <div className="grid grid-cols-1 gap-4 mb-12">
            <div className="p-6 bg-gray-50 rounded-[32px] border border-gray-100 flex items-center gap-4 text-left">
               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm"><Zap size={24} /></div>
               <div>
                  <p className="text-xs font-black italic uppercase tracking-tighter text-dark">Impact Portfolio</p>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Pantau dukungan proyekmu</p>
               </div>
            </div>
            <div className="p-6 bg-gray-50 rounded-[32px] border border-gray-100 flex items-center gap-4 text-left">
               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gold shadow-sm"><ShieldCheck size={24} /></div>
               <div>
                  <p className="text-xs font-black italic uppercase tracking-tighter text-dark">Trust Score</p>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Bangun reputasi di ekosistem</p>
               </div>
            </div>
         </div>

         <div className="space-y-4">
            <Button onClick={() => onNavigate('login')} className="w-full !py-5 text-sm italic tracking-widest uppercase">Mulai Sekarang</Button>
            <button onClick={() => onNavigate('explore')} className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-primary transition-colors">Lihat Karya Populer Terlebih Dahulu</button>
         </div>
      </div>
    </div>
  );
};

const EditProfileModal = ({ onClose }: any) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-dark/80 backdrop-blur-md z-[200] flex items-center justify-center p-6"
  >
     <motion.div 
       initial={{ scale: 0.9, y: 20 }}
       animate={{ scale: 1, y: 0 }}
       className="bg-white w-full max-w-xl rounded-[40px] overflow-hidden shadow-2xl relative"
     >
        <button onClick={onClose} className="absolute top-6 right-6 w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-dark hover:bg-gray-100 transition-colors"><X size={20} /></button>
        
        <div className="p-12">
           <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-8">Edit Profil</h2>
           
           <div className="space-y-6">
              <div className="flex items-center gap-6 mb-8">
                 <div className="w-24 h-24 rounded-[32px] bg-gray-100 relative overflow-hidden group">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=senuma" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                       <Camera size={24} className="text-white" />
                    </div>
                 </div>
                 <div className="flex-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Avatar Unik</p>
                    <p className="text-xs font-bold text-dark italic">Avatar kamu dibuat secara on-chain berdasarkan reputasi.</p>
                 </div>
              </div>

              <InputGroup label="Nama Tampilan" placeholder="Senuma Jung" />
              
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Bio Singkat</label>
                 <textarea className="w-full bg-gray-50 border-none rounded-2xl p-4 text-sm font-bold h-32 focus:ring-2 focus:ring-primary outline-none" placeholder="Tulis bio singkatmu..." defaultValue="Building the future of decentralized literature and creative ecosystems." />
              </div>

              <div className="pt-4">
                 <Button onClick={onClose} className="w-full !py-5 uppercase tracking-widest text-[12px] italic">Simpan Perubahan</Button>
              </div>
           </div>
        </div>
     </motion.div>
  </motion.div>
);

const AcademyScreen = ({ onBack, onNavigate }: any) => {
  const courses = [
    { id: 'c1', title: 'Menulis Novel Pertamamu dalam 30 Hari', instructor: '@penulis_pro', rating: '4.9', students: '234', price: 'Rp 299.000', img: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8' },
    { id: 'c2', title: 'Ilustrasi Digital Pemula', instructor: '@dara_illustrates', rating: '4.8', students: '189', price: 'Rp 199.000', img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713' },
    { id: 'c3', title: 'Produksi Musik di HP', instructor: '@rizky_composer', rating: '4.7', students: '156', price: 'Rp 249.000', img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4' },
    { id: 'c4', title: 'Crowdfunding yang Berhasil', instructor: '@startup_mentor', rating: '4.9', students: '312', price: 'Rp 349.000', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b' },
    { id: 'c5', title: 'NFT untuk Kreator', instructor: '@web3_creator', rating: '4.6', students: '98', price: 'Rp 199.000', img: 'https://images.unsplash.com/photo-1584905066893-7d5c142ba4e1' },
    { id: 'c6', title: 'Monetisasi WAINA SCROLL', instructor: '@scroll_master', rating: '4.8', students: '445', price: 'Rp 149.000', img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643' },
  ];

  const categories = ['SEMUA', 'MENULIS', 'DESAIN', 'MUSIK', 'BISNIS KREATIF'];

  return (
    <div className="flex-1 bg-white pt-4 pb-24 flex flex-col overflow-y-auto no-scrollbar">
      <div className="px-6 flex items-center gap-4 mb-4">
        <button onClick={onBack} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center"><ArrowLeft size={20} /></button>
        <div>
           <h1 className="text-2xl font-black italic uppercase tracking-tighter">WAINA Academy</h1>
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Belajar dari kreator terbaik Indonesia</p>
        </div>
      </div>

      <div className="px-6 mb-8 mt-4">
         <div className="bg-linear-to-br from-blue-600 to-blue-800 rounded-[32px] p-8 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 blur-3xl -translate-x-10 -translate-y-10 group-hover:scale-125 transition-transform duration-1000" />
            <Badge color="platinum">FEATURED COURSE</Badge>
            <h3 className="text-2xl font-black mt-4 leading-tight italic uppercase">Menulis Novel Pertamamu dalam 30 Hari</h3>
            <div className="flex items-center gap-3 mt-4 text-[10px] font-bold opacity-80 italic">
               <span>@penulis_pro Verified ✓</span>
               <span>•</span>
               <span>⭐ 4.9 Rating</span>
            </div>
            <div className="flex items-center gap-6 mt-8">
               <div>
                  <p className="text-[8px] font-black tracking-widest text-white/50 uppercase">SISWA</p>
                  <p className="text-sm font-black italic">234</p>
               </div>
               <div>
                  <p className="text-[8px] font-black tracking-widest text-white/50 uppercase">DURASI</p>
                  <p className="text-sm font-black italic">12 Jam</p>
               </div>
            </div>
            <Button className="w-full mt-8 bg-white !text-primary italic uppercase text-[10px] tracking-widest !py-4 font-black">Lihat Kursus → Rp 299.000</Button>
         </div>
      </div>

      <div className="px-6 mb-8">
         <div className="flex gap-4 overflow-x-auto no-scrollbar border-b border-gray-100">
            {categories.map((cat, i) => (
               <button key={cat} className={`pb-4 text-[10px] font-black tracking-widest uppercase italic relative whitespace-nowrap ${i === 0 ? 'text-primary' : 'text-gray-400'}`}>
                  {cat}
                  {i === 0 && <div className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full" />}
               </button>
            ))}
         </div>
      </div>

      <div className="px-6 grid grid-cols-1 gap-6 mb-12">
         {courses.map(course => (
            <div key={course.id} className="flex gap-4 group cursor-pointer">
               <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 border border-gray-100">
                  <img src={`${course.img}?q=80&w=200&auto=format&fit=crop`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
               </div>
               <div className="flex-1 flex flex-col justify-center">
                  <h4 className="text-sm font-black text-dark leading-tight italic uppercase line-clamp-2">{course.title}</h4>
                  <div className="flex items-center gap-4 mt-2 mb-3">
                     <span className="text-[9px] font-bold text-gray-400 italic">{course.instructor}</span>
                     <span className="text-[9px] font-black text-gold italic">⭐ {course.rating}</span>
                  </div>
                  <div className="flex items-center justify-between">
                     <span className="text-[10px] font-black text-dark italic">{course.price}</span>
                     <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">{course.students} SISWA</span>
                  </div>
               </div>
            </div>
         ))}
      </div>

      <div className="px-6 py-10 bg-gray-50 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
         <div>
            <p className="text-[8px] font-black text-gray-400 tracking-widest uppercase">KURSUS</p>
            <p className="text-xl font-black text-dark italic leading-none mt-1">500+</p>
         </div>
         <div>
            <p className="text-[8px] font-black text-gray-400 tracking-widest uppercase">SISWA</p>
            <p className="text-xl font-black text-dark italic leading-none mt-1">12.4K</p>
         </div>
         <div>
            <p className="text-[8px] font-black text-gray-400 tracking-widest uppercase">RATING</p>
            <p className="text-xl font-black text-dark italic leading-none mt-1">4.8/5</p>
         </div>
      </div>
    </div>
  );
};

const ReadingClubScreen = ({ onBack, onNavigate }: any) => {
  const books = [
    { title: 'Perempuan di Tepi Senja', author: '@aisyah_nulis', genre: 'Novel', time: '12 Jam', img: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8' },
    { title: 'Labirin Jakarta', author: '@saga_indonesia', genre: 'Series', time: '8 Jam', img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643' },
    { title: 'Fragmentasi Hati', author: '@dian_creative', genre: 'Esai', time: '4 Jam', img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713' },
    { title: 'Batik Modern Futuristik', author: '@dara_illustrates', genre: 'Seni', time: '2 Jam', img: 'https://images.unsplash.com/photo-1584905066893-7d5c142ba4e1' },
    { title: 'Catatan Penulis Freelance', author: '@penulis_jakarta', genre: 'Hiburan', time: '6 Jam', img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643' },
  ];

  return (
    <div className="flex-1 bg-white pt-4 pb-24 flex flex-col overflow-y-auto no-scrollbar">
      <div className="px-6 flex items-center gap-4 mb-8">
        <button onClick={onBack} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center"><ArrowLeft size={20} /></button>
        <div>
           <h1 className="text-2xl font-black italic uppercase tracking-tighter">WAINA Reading club</h1>
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Baca unlimited semua karya WAINA</p>
        </div>
      </div>

      <div className="px-6 mb-10">
         <div className="bg-linear-to-br from-purple-600 to-indigo-700 rounded-[32px] p-8 text-white relative overflow-hidden group">
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 blur-3xl translate-x-20 translate-y-20 group-hover:scale-125 transition-transform duration-1000" />
            <h3 className="text-3xl font-black italic uppercase tracking-tighter leading-none mb-2">Rp 49.000 <br /><span className="text-xs tracking-widest font-bold opacity-60">PER BULAN</span></h3>
            <p className="text-xs font-bold mt-6 opacity-80 leading-relaxed uppercase tracking-tight italic">
               Akses 500+ novel, cerpen, puisi, dan esai terbaik Indonesia. Tanpa batas. Tanpa iklan.
            </p>
            <Button className="w-full mt-10 bg-white !text-purple-600 italic uppercase text-[10px] tracking-widest font-black py-4">Mulai 7 Hari Gratis</Button>
         </div>
      </div>

      <div className="px-6 grid grid-cols-3 gap-6 mb-12 text-center">
         <div>
            <p className="text-xl font-black text-dark italic leading-none">500+</p>
            <p className="text-[8px] font-black text-gray-400 tracking-widest uppercase mt-1">KARYA</p>
         </div>
         <div>
            <p className="text-xl font-black text-dark italic leading-none">20+</p>
            <p className="text-[8px] font-black text-gray-400 tracking-widest uppercase mt-1">BARU/MINGGU</p>
         </div>
         <div>
            <p className="text-xl font-black text-dark italic leading-none">3.4K</p>
            <p className="text-[8px] font-black text-gray-400 tracking-widest uppercase mt-1">PEMBACA</p>
         </div>
      </div>

      <div className="px-6 mb-12">
         <h3 className="text-lg font-black italic uppercase tracking-tighter mb-6">Trending Bulan Ini</h3>
         <div className="space-y-6">
            {books.map((book, i) => (
               <div key={i} className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-14 h-20 bg-gray-100 rounded-lg overflow-hidden border border-gray-100 shrink-0">
                     <img src={`${book.img}?q=80&w=200&auto=format&fit=crop`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="flex-1 truncate">
                     <h4 className="text-xs font-black text-dark italic uppercase truncate">{book.title}</h4>
                     <p className="text-[9px] font-bold text-gray-400 mt-1">{book.author}</p>
                     <div className="flex items-center gap-3 mt-1.5">
                        <Badge color="purple">{book.genre}</Badge>
                        <span className="text-[8px] font-black text-gray-400 tracking-widest uppercase italic">{book.time} BACA</span>
                     </div>
                  </div>
                  <div className="flex items-center gap-1 text-gold">
                     <Star size={10} className="fill-gold" />
                     <span className="text-[10px] font-black italic">4.9</span>
                  </div>
               </div>
            ))}
         </div>
      </div>

      <div className="mt-auto px-6 pb-12">
         <div className="p-8 bg-gray-50 rounded-[32px] border border-gray-100">
            <h4 className="text-sm font-black italic uppercase tracking-widest text-dark mb-4 group flex items-center gap-2">
               <PenTool size={16} className="text-primary" /> UNTUK KREATOR
            </h4>
            <p className="text-xs font-bold text-gray-500 leading-relaxed uppercase tracking-tight italic">
               Karyamu dibaca = kamu dibayar. Kami bagi Rp 35.000/bulan ke kreator berdasarkan jumlah halaman yang dibaca.
            </p>
         </div>
      </div>
    </div>
  );
};

const CollabMarketplaceScreen = ({ onBack }: any) => {
  const [tab, setTab] = useState<'creator' | 'brand'>('creator');
  
  const briefs = [
    { brand: 'Gramedia Digital', type: 'Content Creator Buku & Sastra', budget: 'Rp 500k - 2jt/konten', followers: '1.000', deadline: '5 hari lagi', logo: 'https://api.dicebear.com/7.x/initials/svg?seed=GD' },
    { brand: 'Tokopedia', type: 'WAINA SCROLL Reviewer', budget: 'Rp 1jt - 5jt', followers: '5.000', deadline: '3 hari lagi', logo: 'https://api.dicebear.com/7.x/initials/svg?seed=TK' },
    { brand: 'Ruangguru', type: 'Creator Edukasi Sastra', budget: 'Rp 750k - 3jt', followers: '2.000', deadline: '7 hari lagi', logo: 'https://api.dicebear.com/7.x/initials/svg?seed=RG' },
    { brand: 'Tiket.com', type: 'Video Vlog Event Sastra', budget: 'Rp 2jt - 8jt', followers: '10.000', deadline: '1 hari lagi', logo: 'https://api.dicebear.com/7.x/initials/svg?seed=TC' },
    { brand: 'Shopee', type: 'Affiliate Creator Buku', budget: 'Rp 500k - 1,5jt', followers: '500', deadline: '10 hari lagi', logo: 'https://api.dicebear.com/7.x/initials/svg?seed=SP' },
    { brand: 'Gojek', type: 'Kreator Komedi Sastra', budget: 'Rp 1,5jt - 4jt', followers: '3.000', deadline: '2 hari lagi', logo: 'https://api.dicebear.com/7.x/initials/svg?seed=GJ' },
  ];

  return (
    <div className="flex-1 bg-white pt-4 pb-24 flex flex-col overflow-y-auto no-scrollbar">
      <div className="px-6 flex items-center gap-4 mb-4">
        <button onClick={onBack} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center"><ArrowLeft size={20} /></button>
        <div>
           <h1 className="text-2xl font-black italic uppercase tracking-tighter">WAINA Collab</h1>
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Brand cari kreator • Kreator cari brand</p>
        </div>
      </div>

      <div className="px-6 mb-8 mt-4 flex bg-gray-50 p-1.5 rounded-2xl border border-gray-100">
         <button onClick={() => setTab('creator')} className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest italic rounded-xl transition-all ${tab === 'creator' ? 'bg-white text-dark shadow-sm' : 'text-gray-400'}`}>UNTUK KREATOR</button>
         <button onClick={() => setTab('brand')} className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest italic rounded-xl transition-all ${tab === 'brand' ? 'bg-white text-dark shadow-sm' : 'text-gray-400'}`}>UNTUK BRAND</button>
      </div>

      {tab === 'creator' ? (
         <div className="px-6 space-y-4 mb-12">
            <h3 className="text-xs font-black italic uppercase text-gray-400 tracking-[0.2em] mb-6">BRIEF DARI BRAND TERBARU</h3>
            {briefs.map((b, i) => (
               <div key={i} className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition-all group">
                  <div className="flex justify-between items-start mb-4">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-primary font-black"><img src={b.logo} className="w-full h-full p-1" /></div>
                        <div>
                           <h4 className="text-[11px] font-black italic text-dark uppercase">{b.brand}</h4>
                           <p className="text-[9px] font-bold text-gray-400 uppercase mt-0.5">{b.deadline}</p>
                        </div>
                     </div>
                     <Badge color="blue">AKTIF</Badge>
                  </div>
                  <h5 className="text-sm font-black text-dark italic uppercase leading-tight mb-4 group-hover:text-primary transition-colors">{b.type}</h5>
                  <div className="grid grid-cols-2 gap-4 mb-6 pt-4 border-t border-gray-50">
                     <div>
                        <p className="text-[8px] font-black tracking-widest text-gray-400 uppercase">BUDGET</p>
                        <p className="text-[10px] font-black italic text-dark mt-0.5">{b.budget}</p>
                     </div>
                     <div className="text-right">
                        <p className="text-[8px] font-black tracking-widest text-gray-400 uppercase">MIN FOLLOWERS</p>
                        <p className="text-[10px] font-black italic text-dark mt-0.5">{b.followers}</p>
                     </div>
                  </div>
                  <Button className="w-full !py-3 italic uppercase text-[10px] tracking-widest font-black">Lamar Sebagai Kreator →</Button>
               </div>
            ))}
         </div>
      ) : (
         <div className="px-6 mb-12">
            <div className="bg-dark rounded-3xl p-8 text-white relative overflow-hidden mb-8">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary blur-3xl opacity-20 -translate-x-5 -translate-y-10" />
               <Badge color="gold">BRAND ACCOUNT</Badge>
               <h3 className="text-2xl font-black mt-4 leading-none italic uppercase">Post brief kolaborasi kamu harian</h3>
               <p className="text-white/50 text-[10px] font-bold mt-4 italic leading-relaxed uppercase tracking-tight">Temukan bakat kreatif paling terverifikasi di Indonesia dengan bukti PoF yang nyata.</p>
            </div>

            <div className="space-y-6">
               <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase italic">Nama Brand & Logo</label>
                  <input type="text" placeholder="Contoh: Shopee Indonesia" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-xs font-bold focus:border-primary outline-none" />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase italic">Deskripsi Brief</label>
                  <textarea rows={4} placeholder="Jelaskan kolaborasi yang kamu cari..." className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-xs font-bold focus:border-primary outline-none" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase italic">Budget Range</label>
                     <input type="text" placeholder="Rp 1jt - 5jt" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-xs font-bold focus:border-primary outline-none" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase italic">Deadline</label>
                     <input type="date" className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl text-xs font-bold focus:border-primary outline-none" />
                  </div>
               </div>
               <div className="flex items-center gap-3 p-4 bg-primary/5 border border-primary/10 rounded-2xl">
                  <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary"><Repeat size={20} /></div>
                  <p className="text-[10px] font-bold text-primary leading-tight italic uppercase tracking-tighter">Biaya listing: Rp 500.000 flat per posting brief.</p>
               </div>
               <Button className="w-full italic uppercase text-[11px] tracking-[0.2em] font-black">Post Brief Kolaborasi →</Button>
               <p className="text-[8px] text-gray-400 text-center uppercase tracking-widest">Waina colab marketplace hubungkan brand ke 10k+ kreator terverifikasi</p>
            </div>
         </div>
      )}
    </div>
  );
};

const MarketScreen = ({ onBack, onNavigate }: any) => {
  const categories = [
    { name: 'NFT ART', icon: <Palette size={18} />, count: '1.2k' },
    { name: 'WRITING', icon: <BookOpen size={18} />, count: '850' },
    { name: 'MUSIC', icon: <Activity size={18} />, count: '320' },
    { name: 'COLLECTIBLES', icon: <Award size={18} />, count: '540' }
  ];

  const items = [
    { title: 'Waina Genesis #01', type: 'NFT', price: '2,500 WAFT', img: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=400&fit=crop' },
    { title: 'The Future PDF', type: 'E-BOOK', price: '500 WAFT', img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop' },
    { title: 'Founders Pass', type: 'ACCESS', price: '5,000 WAFT', img: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=400&fit=crop' },
    { title: 'Digital Journal', type: 'TEMPLATE', price: '150 WAFT', img: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=400&fit=crop' }
  ];

  return (
    <div className="flex-1 flex flex-col bg-white pt-4 pb-24 overflow-y-auto no-scrollbar">
      <div className="px-8 mt-4 mb-8 flex items-center gap-4">
        <button onClick={onBack} className="p-2.5 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
          <ArrowLeft size={20} className="text-dark" />
        </button>
        <div>
          <h1 className="text-3xl font-black italic uppercase tracking-tighter leading-none mb-1">Market</h1>
          <p className="text-[10px] font-black text-primary tracking-[0.2em] uppercase italic">Digital Asset Hub</p>
        </div>
      </div>

      <div className="px-8 mb-8 flex gap-3 overflow-x-auto no-scrollbar pb-2">
        {categories.map(cat => (
          <button key={cat.name} className="flex items-center gap-3 bg-gray-50 border border-gray-100 px-5 py-3 rounded-2xl whitespace-nowrap hover:border-primary hover:bg-primary/5 transition-all group">
            <span className="text-gray-400 group-hover:text-primary transition-colors">{cat.icon}</span>
            <div className="text-left">
              <p className="text-[9px] font-black italic uppercase tracking-widest text-dark">{cat.name}</p>
              <p className="text-[8px] font-bold text-gray-400">{cat.count} LISTING</p>
            </div>
          </button>
        ))}
      </div>

      <div className="px-8 grid grid-cols-2 gap-4">
         {items.map((item, idx) => (
           <div key={idx} className="flex flex-col gap-3 group cursor-pointer">
              <div className="aspect-square rounded-3xl overflow-hidden relative shadow-sm border border-gray-100">
                <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.title} />
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[8px] font-black uppercase tracking-widest italic shadow-sm">{item.type}</span>
                </div>
              </div>
              <div>
                <h4 className="text-[11px] font-black uppercase italic tracking-tight text-dark leading-none mb-1.5">{item.title}</h4>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-primary/10 rounded-lg flex items-center justify-center text-primary"><ShoppingBag size={10} /></div>
                  <p className="text-[10px] font-black text-primary italic">{item.price}</p>
                </div>
              </div>
           </div>
         ))}
      </div>

      <div className="px-8 mt-10">
        <div className="p-8 bg-dark rounded-[40px] relative overflow-hidden ring-1 ring-white/5 shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary opacity-20 blur-[60px]" />
          <h4 className="text-white/40 font-black text-[9px] tracking-[0.2em] mb-4 italic uppercase">USER STATS</h4>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-white font-black text-2xl italic tracking-tighter">12.5k</p>
              <p className="text-white/30 text-[8px] font-black uppercase tracking-widest mt-1">VOL. PERDAGANGAN</p>
            </div>
            <div>
              <p className="text-white font-black text-2xl italic tracking-tighter">154</p>
              <p className="text-white/30 text-[8px] font-black uppercase tracking-widest mt-1">ITEMS DIMILIKI</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdsDashboardScreen = ({ onBack }: any) => (
  <div className="flex-1 bg-white pt-4 pb-24 flex flex-col overflow-y-auto no-scrollbar">
    <div className="px-8 mt-4 flex items-center gap-4 mb-8">
      <button onClick={onBack} className="p-2.5 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
        <ArrowLeft size={20} className="text-dark" />
      </button>
      <div>
        <h1 className="text-3xl font-black italic uppercase tracking-tighter leading-none mb-1">Ads Hub</h1>
        <p className="text-[10px] font-black text-primary tracking-[0.2em] uppercase italic">Revenue Portal</p>
      </div>
    </div>

    <div className="px-8 mb-10 overflow-x-hidden">
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
         <AdStat label="TAYANGAN" value="12,500" icon={<Monitor size={14} />} />
         <AdStat label="KLIK" value="892" icon={<Activity size={14} />} />
         <AdStat label="WAFT EARNED" value="450" icon={<ShoppingBag size={14} />} />
      </div>
    </div>

    <div className="px-8 space-y-6">
       <div className="bg-dark rounded-[40px] p-8 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary opacity-20 blur-[60px]" />
          <Badge color="gold">CAMPAGN ACTIVE</Badge>
          <h3 className="text-2xl font-black italic uppercase tracking-tighter mt-6 mb-3 leading-tight">Tingkatkan Jangkauan Proyekmu</h3>
          <p className="text-white/40 text-[10px] font-bold mb-10 leading-relaxed uppercase tracking-wide">Targetkan audiens yang tepat secara presisi dan bayar menggunakan WAFT Token secara instan.</p>
          <Button className="w-full h-14 !rounded-2xl italic tracking-widest font-black uppercase text-[11px] shadow-xl shadow-primary/20">Buat Iklan Baru →</Button>
       </div>

       <div className="space-y-4">
          <h3 className="text-sm font-black italic uppercase tracking-widest text-gray-400">RIWAYAT KAMPANYE</h3>
          {[
            { name: 'WAINA Genesis Launch', status: 'Active', spend: '150 WAFT', reach: '5.2k' },
            { name: 'Founder Badge Promo', status: 'Completed', spend: '50 WAFT', reach: '1.8k' }
          ].map((camp, idx) => (
            <div key={idx} className="p-5 border border-gray-100 rounded-3xl flex justify-between items-center bg-gray-50/30">
              <div>
                <p className="text-xs font-black text-dark italic uppercase">{camp.name}</p>
                <p className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-widest">{camp.reach} JIWA TERJANGKAU</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-primary italic uppercase">{camp.spend}</p>
                <p className={`text-[8px] font-black uppercase tracking-widest mt-1 ${camp.status === 'Active' ? 'text-green-500' : 'text-gray-300'}`}>{camp.status}</p>
              </div>
            </div>
          ))}
       </div>
    </div>
  </div>
);

const AdStat = ({ label, value, icon }: any) => (
  <div className="min-w-[140px] p-6 bg-gray-50 border border-gray-100 rounded-[32px] flex flex-col gap-3">
    <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm border border-gray-100/50">
      {icon}
    </div>
    <div>
      <p className="text-lg font-black italic uppercase tracking-tighter text-dark leading-none">{value}</p>
      <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mt-1.5">{label}</p>
    </div>
  </div>
);


const PoFBadge = ({ level, score, mini }: { level: PoFLevel; score?: number; mini?: boolean }) => {
  const configs: Record<PoFLevel, { color: string; label: string; stars: number }> = {
    PLATINUM: { color: 'platinum', label: 'PLATINUM', stars: 5 },
    GOLD: { color: 'gold-pof', label: 'GOLD', stars: 4 },
    SILVER: { color: 'silver', label: 'SILVER', stars: 3 },
    BRONZE: { color: 'bronze', label: 'BRONZE', stars: 2 },
  };

  const config = configs[level];

  if (mini) {
    return (
      <div 
        className="w-6 h-6 rounded-full flex items-center justify-center border border-black/5 shadow-sm"
        style={{ backgroundColor: config.color === 'platinum' ? '#E5E4E2' : config.color === 'gold-pof' ? '#FFD700' : config.color === 'silver' ? '#C0C0C0' : '#CD7F32' }}
      >
        <ShieldCheck size={12} className="text-dark" />
      </div>
    );
  }

  return (
    <div className="group relative">
      <div 
        className={`px-3 py-1 text-dark rounded-full flex items-center gap-1.5 shadow-sm border border-black/5 active:scale-95 transition-all`}
        style={{ backgroundColor: config.color === 'platinum' ? '#E5E4E2' : config.color === 'gold-pof' ? '#FFD700' : config.color === 'silver' ? '#C0C0C0' : '#CD7F32' }}
      >
        <ShieldCheck size={12} />
        <span className="text-[10px] font-black italic tracking-tighter">{config.label}</span>
        <div className="flex gap-0.5 ml-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={8} fill={i < config.stars ? 'currentColor' : 'none'} className={i < config.stars ? '' : 'opacity-20'} />
          ))}
        </div>
      </div>
      
      {/* Detail Tooltip Hover */}
      <div className="absolute top-full left-0 mt-2 opacity-0 group-hover:opacity-100 pointer-events-none transition-all z-20 w-40">
         <div className="bg-dark text-white p-3 rounded-xl shadow-2xl text-[10px] scale-90 origin-top-left -translate-y-2 group-hover:translate-y-0 duration-300">
            <p className="font-black text-amber-400 mb-1">PoF SCORE: {score}/100</p>
            <p className="opacity-60 leading-tight italic">Transparansi blockchain tingkat tinggi terverifikasi AI Claude.</p>
         </div>
      </div>
    </div>
  );
};

const DashboardActivityItem = ({ type, title, desc, time }: any) => {
  const icons: any = {
    fund: <Coins size={16} className="text-primary" />,
    scroll: <Smartphone size={16} className="text-purple-500" />,
    ad: <Zap size={16} className="text-gold" />,
  };
  return (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center border border-gray-100">
        {icons[type]}
      </div>
      <div className="flex-1">
        <p className="text-xs font-bold text-dark">{title}</p>
        <p className="text-[10px] text-gray-400 font-medium">{desc}</p>
      </div>
      <span className="text-[10px] text-gray-300 font-bold">{time}</span>
    </div>
  );
};

const NavIcon = ({ icon, label, active, onClick }: any) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-primary scale-110' : 'text-gray-300'}`}>
    {icon}
    <span className="text-[9px] font-black tracking-tight">{label}</span>
  </button>
);

const SidebarItem = ({ icon, label, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all group ${active ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]' : 'text-gray-400 hover:bg-gray-50 hover:text-dark'}`}
  >
    <div className={`transition-transform group-hover:scale-110 ${active ? 'text-white' : 'text-gray-400 group-hover:text-primary'}`}>
       {icon}
    </div>
    <span className="text-sm font-black italic tracking-tight uppercase">{label}</span>
  </button>
);

const EcosystemCard = ({ icon, label, desc, color, onClick }: any) => {
  const colors: any = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    gold: 'bg-gold/10 text-gold border-gold/20',
    green: 'bg-green-50 text-green-600 border-green-100',
    red: 'bg-red-50 text-red-600 border-red-100',
  };
  return (
    <button 
      onClick={onClick} 
      className="p-5 bg-white border border-gray-100 rounded-[28px] flex flex-col gap-4 text-left group active:scale-95 transition-all shadow-sm hover:shadow-md hover:border-primary/20"
    >
      <div className={`${colors[color]} w-12 h-12 rounded-2xl flex items-center justify-center border transition-transform group-hover:rotate-6`}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-black text-dark uppercase tracking-tight italic">{label}</p>
        <p className="text-[10px] text-gray-400 font-medium leading-tight mt-1 truncate">{desc}</p>
      </div>
    </button>
  );
};

const ProjectCard = ({ project, onClick }: { project: Project; onClick: () => void; key?: string }) => {
  const progress = (project.collected / project.target) * 100;
  return (
    <Card onClick={onClick} className="cursor-pointer active:scale-95 transition-all">
      <div className="relative h-44">
        <img src={project.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
           <PoFBadge level={project.pof.level} score={project.pof.total} />
           <Badge color="gold">{project.badge}</Badge>
        </div>
      </div>
      <div className="p-5">
        <h4 className="font-bold text-dark text-md leading-tight mb-4">{project.name}</h4>
        <div className="space-y-3">
           <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: `${progress}%` }} />
           </div>
           <div className="flex justify-between items-center mb-1">
              <div className="flex items-center gap-1.5 text-[10px] text-primary font-black italic uppercase tracking-tighter">
                 <Cpu size={12} />
                 <span>✓ Diverifikasi Claude AI</span>
              </div>
           </div>
           <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase">Collected</p>
                <p className="text-sm font-black text-dark">Rp {project.collected.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase">Left</p>
                <p className="text-sm font-black text-red-500">{project.daysLeft} Days</p>
              </div>
           </div>
        </div>
      </div>
    </Card>
  );
};

const InputGroup = ({ label, placeholder }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-gray-400 tracking-widest uppercase">{label}</label>
    <input type="text" placeholder={placeholder} className="w-full bg-gray-50 p-4 rounded-xl font-bold text-sm border-none focus:ring-2 focus:ring-primary" />
  </div>
);

const AITool = ({ icon, label }: any) => (
  <div className="p-4 bg-gray-50 border border-gray-100 rounded-2xl flex flex-col items-center gap-3 active:border-primary transition-all cursor-pointer">
     <div className="text-primary">{icon}</div>
     <span className="text-[10px] font-black tracking-widest uppercase">{label}</span>
  </div>
);

const WalletBtn = ({ icon, label }: any) => (
  <div className="flex flex-col items-center gap-2">
     <button className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white backdrop-blur-md border border-white/20 active:scale-90 transition-all">{icon}</button>
     <span className="text-[9px] font-black text-white/60 tracking-widest">{label}</span>
  </div>
);

const ProfileStat = ({ label, value }: any) => (
  <div className="flex flex-col items-center">
    <span className="font-black text-dark text-sm">{value}</span>
    <span className="text-[9px] font-bold text-gray-400 tracking-tighter uppercase">{label}</span>
  </div>
);

const ProfileLink = ({ icon, label, onClick }: any) => (
  <button onClick={onClick} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl active:bg-gray-100 transition-all">
    <div className="flex items-center gap-4">
      <div className="text-primary">{icon}</div>
      <span className="text-sm font-bold text-dark">{label}</span>
    </div>
    <ChevronRight size={18} className="text-gray-300" />
  </button>
);

const PoFDashboardScreen = ({ project, onBack }: { project: Project; onBack: () => void }) => {
  return (
    <div className="flex-1 bg-offwhite pt-4 pb-24 overflow-y-auto no-scrollbar flex flex-col">
       <div className="px-6 flex items-center gap-4 mb-6">
         <button onClick={onBack} className="p-2"><ArrowLeft size={24} /></button>
         <div>
            <h1 className="text-2xl font-black tracking-tight leading-none uppercase italic">Proof of Fundraising</h1>
            <p className="text-[10px] text-primary font-black tracking-widest uppercase mt-1">Verifikasi Transparansi AI + Blockchain</p>
         </div>
       </div>

       <div className="px-6 grid grid-cols-2 gap-3 mb-6">
          <StatCard label="VERIFIED CAMPAIGNS" value="94" icon={<ShieldCheck size={14} className="text-green-500" />} />
          <StatCard label="VERIFIED FUNDS" value="Rp 12,4 M" icon={<Activity size={14} className="text-blue-500" />} />
          <StatCard label="AVG PoF SCORE" value="87.3" icon={<Star size={14} className="text-gold" fill="currentColor" />} />
          <StatCard label="NFT CERTIFICATES" value="67" icon={<Award size={14} className="text-purple-500" />} />
       </div>

       {/* PoF Score Details */}
       <div className="px-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-dark to-[#0f172a] text-white overflow-hidden relative">
             <div className="absolute top-0 right-0 opacity-10">
                <ShieldCheck size={180} className="translate-x-12 -translate-y-12" />
             </div>
             <div className="relative z-10 flex flex-col items-center">
                <h3 className="text-xs font-black tracking-widest opacity-60 mb-6 uppercase">Current Project Analysis</h3>
                
                <div className="relative w-40 h-40 mb-4">
                   <svg className="w-full h-full -rotate-90">
                      <circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="none" />
                      <circle 
                        cx="80" cy="80" r="70" 
                        stroke="#2563EB" 
                        strokeWidth="12" 
                        fill="none" 
                        strokeDasharray="440" 
                        strokeDashoffset={440 - (440 * project.pof.total) / 100}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                   </svg>
                   <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-black text-white">{project.pof.total}</span>
                      <span className="text-[10px] font-black tracking-widest text-primary italic">/ 100</span>
                   </div>
                </div>
                
                <div className={`px-4 py-1 rounded-full text-xs font-black italic tracking-widest mb-8 border border-white/20`}
                     style={{ backgroundColor: project.pof.level === 'PLATINUM' ? '#E5E4E233' : '#FFD70033', color: project.pof.level === 'PLATINUM' ? '#E5E4E2' : '#FFD700' }}>
                   {project.pof.level} RATING
                </div>

                <div className="w-full space-y-4">
                   <PoFBar label="Founder Credibility" score={project.pof.founderCredibility} max={30} />
                   <PoFBar label="Campaign Quality" score={project.pof.campaignQuality} max={25} />
                   <PoFBar label="Supporter Activity" score={project.pof.supporterActivity} max={25} />
                   <PoFBar label="Transparency" score={project.pof.transparency} max={20} />
                </div>
             </div>
          </Card>
       </div>

       {/* AI Analysis Panel */}
       <div className="px-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
             <div className="w-2 h-6 bg-claude rounded-full" />
             <h3 className="font-extrabold text-lg uppercase tracking-tight">AI Analysis Panel</h3>
             <span className="ml-auto text-[10px] font-bold text-claude tracking-widest italic flex items-center gap-1">
                <Sparkles size={10} /> POWERED BY CLAUDE
             </span>
          </div>
          <Card className="p-5 border-claude/20 bg-claude/5">
             <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-claude/10">
                <div>
                   <p className="text-[10px] font-black text-gray-400 tracking-widest mb-1 uppercase">KREDIBILITAS</p>
                   <p className="text-sm font-bold text-claude">{project.aiAnalysis.credibility}</p>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-black text-gray-400 tracking-widest mb-1 uppercase">RISIKO</p>
                   <p className="text-sm font-bold text-red-500">{project.aiAnalysis.risk}</p>
                </div>
             </div>
             <div className="mb-4">
                <p className="text-[10px] font-black text-gray-400 tracking-widest mb-1 uppercase">REKOMENDASI AI</p>
                <div className="bg-green-500/10 text-green-600 px-3 py-1 rounded-lg text-xs font-black inline-block tracking-tighter italic">
                   ◆ {project.aiAnalysis.recommendation}
                </div>
             </div>
             <p className="text-xs text-gray-600 leading-relaxed italic">"{project.aiAnalysis.summary}"</p>
          </Card>
       </div>

       {/* Blockchain Timeline */}
       <div className="px-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
             <Link size={18} className="text-primary" />
             <h3 className="font-extrabold text-lg uppercase tracking-tight">Blockchain Events</h3>
          </div>
          <div className="space-y-4 relative ml-3 border-l border-gray-200 pl-6 pb-2">
             {project.blockchainTimeline.map((ev, i) => (
                <div key={i} className="relative">
                   <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-primary border-2 border-white" />
                   <p className="text-xs font-bold text-dark">{ev.event}</p>
                   <div className="flex items-center gap-2 mt-1">
                      <p className="text-[9px] font-mono text-gray-400">{ev.hash}</p>
                      <button className="text-[9px] font-bold text-blue-400">View</button>
                   </div>
                   <p className="text-[9px] text-gray-400 mt-1">{ev.timestamp}</p>
                </div>
             ))}
          </div>
       </div>

       {/* PoF Certificate Preview */}
       <div className="px-6 mb-10">
          <div className="flex items-center gap-2 mb-4">
             <Award size={18} className="text-gold-pof" />
             <h3 className="font-extrabold text-lg uppercase tracking-tight">NFT Certificate Preview</h3>
          </div>
          <Card className="p-8 border-gold-pof/20 bg-white relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-full h-1.5 bg-gold-pof" />
             <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                   <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center font-black text-white text-[10px] italic">W</div>
                   <span className="font-black text-xs tracking-widest italic uppercase">Proof of Fundraising</span>
                </div>
                <div className="text-[8px] font-mono text-gray-300 mb-6">#CERT-94A-21X-{project.id}</div>
                <h4 className="text-xl font-black text-dark mb-1 leading-tight">{project.name}</h4>
                <div className="text-[10px] font-bold text-primary tracking-widest uppercase mb-6">VERIFIED STARTUP ENTITY</div>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                   <div className="p-2 border border-gray-50 rounded-lg">
                      <p className="text-[8px] font-black text-gray-400 tracking-widest opacity-60 uppercase mb-1">PoF SCORE</p>
                      <p className="text-sm font-black text-primary italic">{project.pof.total}/100</p>
                   </div>
                   <div className={`p-2 border border-gray-50 rounded-lg bg-${project.pof.level === 'PLATINUM' ? 'platinum' : 'gold-pof'}/10`}>
                      <p className="text-[8px] font-black text-gray-400 tracking-widest opacity-60 uppercase mb-1">LEVEL</p>
                      <p className="text-sm font-black text-dark italic">{project.pof.level}</p>
                   </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                   <div className="text-left">
                      <p className="text-[8px] font-black text-gray-400 tracking-widest uppercase">VERIFIED ON</p>
                      <div className="flex items-center gap-1 mt-0.5">
                         <ShieldCheck size={10} className="text-green-500" />
                         <span className="text-[8px] font-bold text-dark italic tracking-tighter font-mono">SOLANA MAINNET</span>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-[8px] font-black text-gray-400 tracking-widest uppercase">SUPPORTERS</p>
                      <p className="text-[10px] font-black text-dark italic tracking-tighter">{project.supporters.toLocaleString()}</p>
                   </div>
                </div>
             </div>
          </Card>
          
          <div className="flex gap-3 mt-6">
             <Button variant="dark" className="flex-1 !py-3 flex items-center justify-center gap-2">
                <Link size={14} /> <span className="text-[9px] font-black tracking-widest uppercase italic">Blockchain</span>
             </Button>
             <Button className="flex-1 !py-3 flex items-center justify-center gap-2 shadow-gold/20">
                <Download size={14} /> <span className="text-[9px] font-black tracking-widest uppercase italic">Download</span>
             </Button>
          </div>
       </div>
    </div>
  );
};

const StatCard = ({ label, value, icon }: any) => (
   <Card className="p-4 flex flex-col gap-2 shadow-sm border-gray-50">
      <div className="flex items-center justify-between">
         <span className="text-[8px] font-black text-gray-400 tracking-widest uppercase">{label}</span>
         {icon}
      </div>
      <p className="text-lg font-black text-dark leading-none">{value}</p>
   </Card>
);

const PoFBar = ({ label, score, max }: { label: string; score: number; max: number }) => (
   <div className="space-y-1">
      <div className="flex justify-between text-[8px] font-black tracking-widest opacity-60 uppercase">
         <span>{label}</span>
         <span className="text-primary italic">{score} / {max}</span>
      </div>
      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
         <motion.div 
            initial={{ width: 0 }} 
            animate={{ width: `${(score/max)*100}%` }} 
            transition={{ duration: 1, delay: 0.5 }}
            className="h-full bg-primary" 
         />
      </div>
   </div>
);

const WritingEditorScreen = ({ onBack }: any) => {
  const [content, setContent] = useState('Menembus Senja di Jakarta\n\nLangit Jakarta hari ini tidak berpihak pada siapa pun. Abu-abu yang menggantung seolah menjadi cermin dari hati yang bimbang...\n\nDi trotoar Sudirman, orang-orang berlari mengejar kereta terakhir, sementara aku terpaku melihat siluet monas yang perlahan tenggelam dalam kabut polusi. Ada sesuatu tentang Jakarta yang selalu terasa seperti rindu yang salah alamat.');
  const [loading, setLoading] = useState(false);
  const [activeSidePanel, setActiveSidePanel] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [showCover, setShowCover] = useState<string | null>(null);
  const [title, setTitle] = useState('Menembus Senja di Jakarta');
  const [genre, setGenre] = useState('Literary Fiction');
  const [isZenMode, setIsZenMode] = useState(false);
  const [showMintModal, setShowMintModal] = useState(false);
  const [mintStep, setMintStep] = useState(0);

  const handleAIAction = async (action: string) => {
    setLoading(true);
    setAiResult(null);
    setActiveSidePanel(action);
    try {
      let result;
      switch (action) {
        case 'outline':
          result = await generateOutline(title, genre);
          setAiResult(result || '');
          break;
        case 'continue':
          result = await continueWriting(content, `Judul: ${title}, Genre: ${genre}`);
          setContent(prev => prev + '\n\n' + result);
          setActiveSidePanel(null); // No side panel for continuation
          break;
        case 'refine':
          result = await refineContent(content);
          setAiResult(result || '');
          break;
        case 'grammar':
          result = await checkGrammar(content);
          setAiResult(result || '');
          break;
        case 'cover':
          result = await suggestCover(title, `A literary fiction book titled ${title} about Jakarta at twilight.`);
          setShowCover(result);
          setAiResult('Visual Cover AI Generated Successfully!');
          break;
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const startMinting = () => {
    setShowMintModal(true);
    setMintStep(1);
    setTimeout(() => setMintStep(2), 2000);
    setTimeout(() => setMintStep(3), 4000);
    setTimeout(() => setMintStep(4), 6000);
  };

  const applyRefinement = () => {
    if (aiResult && activeSidePanel === 'refine') {
      setContent(aiResult);
      setActiveSidePanel(null);
      setAiResult(null);
    }
  };

  return (
    <div className={`flex-1 flex flex-col bg-white h-screen overflow-hidden transition-all ${isZenMode ? 'bg-[#FAFAFA]' : ''}`}>
      {/* Header */}
      {!isZenMode && (
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white z-10 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-dark"><ArrowLeft size={20} /></button>
            <div className="truncate max-w-[200px]">
              <input 
                value={title} 
                onChange={(e) => setTitle(e.target.value)}
                className="text-sm font-black italic uppercase tracking-tighter truncate leading-none bg-transparent outline-none focus:text-primary transition-colors w-full"
              />
              <p className="text-[9px] font-black text-primary tracking-widest uppercase italic mt-1">{genre} • DRAFT #04</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic border border-gray-100 px-4 py-2 rounded-xl">SAVE</button>
            <button onClick={startMinting} className="text-[10px] font-black text-white bg-dark uppercase tracking-widest italic px-4 py-2 rounded-xl shadow-lg shadow-dark/20 flex items-center gap-2">
               <Fingerprint size={14} className="text-primary" /> MINT NFT
            </button>
            <button onClick={() => setIsZenMode(true)} className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:text-dark transition-all">
               <Maximize size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Zen Mode Close Button */}
      {isZenMode && (
         <button 
           onClick={() => setIsZenMode(false)}
           className="fixed top-8 right-8 w-12 h-12 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center text-gray-400 hover:text-dark transition-all z-50 border border-gray-100"
         >
            <Minimize size={20} />
         </button>
      )}

      {/* Editor Layout */}
      <div className="flex-1 flex relative overflow-hidden bg-[#FAFAFA]">
        {/* Main Editor Area */}
        <div className={`flex-1 flex flex-col transition-all duration-500 ${activeSidePanel ? 'pr-[350px]' : ''}`}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={`flex-1 p-12 md:p-24 text-base md:text-xl font-bold text-dark italic leading-relaxed outline-none bg-transparent resize-none no-scrollbar font-sans max-w-4xl mx-auto w-full transition-all ${isZenMode ? 'md:pt-32' : ''}`}
            placeholder="Mulai menulis kisahmu di sini..."
          />
        </div>

        {/* Side Panel (AI Assistant results) */}
        <AnimatePresence>
          {activeSidePanel && (
            <motion.div
              initial={{ x: 350 }}
              animate={{ x: 0 }}
              exit={{ x: 350 }}
              className="absolute top-0 right-0 bottom-0 w-full md:w-[350px] bg-white border-l border-gray-100 shadow-2xl z-30 flex flex-col pt-20 md:pt-0"
            >
               <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        {activeSidePanel === 'outline' && <FileText size={16} />}
                        {activeSidePanel === 'refine' && <Sparkles size={16} />}
                        {activeSidePanel === 'grammar' && <CheckCircle2 size={16} />}
                        {activeSidePanel === 'cover' && <ImageIcon size={16} />}
                     </div>
                     <h3 className="text-[10px] font-black uppercase tracking-widest italic text-dark">
                        {activeSidePanel === 'outline' ? 'AI Project Outline' : 
                         activeSidePanel === 'refine' ? 'Content Refinement' : 
                         activeSidePanel === 'grammar' ? 'Grammar Analysis' : 
                         'Visual Cover AI'}
                     </h3>
                  </div>
                  <button onClick={() => setActiveSidePanel(null)} className="text-gray-400 hover:text-dark transition-colors"><X size={18} /></button>
               </div>

               <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
                  {loading ? (
                     <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                          className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full"
                        />
                        <p className="text-[10px] font-black text-primary tracking-widest uppercase italic animate-pulse">Asisten AI sedang memproses...</p>
                     </div>
                  ) : (
                     <div className="space-y-6">
                        {activeSidePanel === 'cover' && showCover && (
                           <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-gray-50 group relative">
                              <img src={showCover} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Book Cover" />
                              <div className="absolute inset-0 bg-linear-to-t from-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                                 <button className="w-full bg-white text-dark py-3 rounded-xl text-[8px] font-black uppercase tracking-widest">Download Cover</button>
                              </div>
                           </div>
                        )}
                        <div className="prose prose-sm text-xs font-bold italic leading-relaxed text-gray-500 whitespace-pre-wrap">
                           {aiResult || 'Tidak ada data untuk ditampilkan.'}
                        </div>
                        
                        {activeSidePanel === 'refine' && aiResult && (
                           <Button onClick={applyRefinement} className="w-full !py-3 text-[9px] uppercase tracking-widest italic font-black">
                              TERAPKAN REVISI AI
                           </Button>
                        )}
                     </div>
                  )}
               </div>
               
               <div className="p-6 border-t border-gray-50">
                  <p className="text-[7px] font-black text-gray-300 uppercase tracking-[0.2em] italic text-center">Powered by Gemini 1.5 Flash Intelligent OS</p>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating AI Toolbar */}
        <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 p-2 bg-dark rounded-3xl shadow-2xl z-20 border border-white/10 ring-8 transition-all ${isZenMode ? 'ring-dark/5 opacity-40 hover:opacity-100' : 'ring-dark/5'}`}>
           <ToolbarButton
             icon={<FileText size={18} />}
             label="Outline"
             onClick={() => handleAIAction('outline')}
             disabled={loading}
           />
           <ToolbarButton
             icon={<Type size={18} />}
             label="Ekspansi"
             onClick={() => handleAIAction('continue')}
             disabled={loading}
           />
           <ToolbarButton
             icon={<Sparkles size={18} />}
             label="Poles"
             onClick={() => handleAIAction('refine')}
             disabled={loading}
           />
           <ToolbarButton
             icon={<CheckCircle2 size={18} />}
             label="Grammar"
             onClick={() => handleAIAction('grammar')}
             disabled={loading}
           />
           <div className="w-px h-6 bg-white/20 mx-1" />
           <ToolbarButton
             icon={<ImageIcon size={18} />}
             label="Visual"
             onClick={() => handleAIAction('cover')}
             disabled={loading}
             color="gold"
           />
        </div>
      </div>

      {/* Mint NFT Modal */}
      <AnimatePresence>
        {showMintModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-dark/95 backdrop-blur-xl z-[200] flex items-center justify-center p-6"
          >
            <div className="max-w-md w-full bg-white rounded-[40px] p-10 overflow-hidden relative shadow-[0_0_100px_rgba(37,99,235,0.2)]">
               <div className="absolute top-0 left-0 w-full h-2 bg-gray-50">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(mintStep / 4) * 100}%` }}
                    className="h-full bg-primary"
                  />
               </div>
               
               <AnimatePresence mode="wait">
                  {mintStep === 1 && (
                    <motion.div key="step1" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="text-center py-10">
                       <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-8 text-primary active-pulse">
                          <Cpu size={40} />
                       </div>
                       <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4 text-dark leading-none">Menyiapkan Metadata</h3>
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">Mengonversi teks dan properti intelektual ke standar NFT WAYNA (ERC-721 Hybrid)...</p>
                    </motion.div>
                  )}
                  {mintStep === 2 && (
                    <motion.div key="step2" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="text-center py-10">
                       <div className="w-20 h-20 bg-dark rounded-3xl flex items-center justify-center mx-auto mb-8 text-white relative">
                          <Fingerprint size={40} className="text-primary" />
                          <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
                       </div>
                       <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4 text-dark leading-none">Menulis ke Blockchain</h3>
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">Transaksi dikirim ke L2 Network. Memastikan bukti kepemilikan abadi untuk karya Anda.</p>
                    </motion.div>
                  )}
                  {mintStep === 3 && (
                    <motion.div key="step3" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="text-center py-10">
                       <div className="w-20 h-20 bg-gold/10 rounded-3xl flex items-center justify-center mx-auto mb-8 text-gold">
                          <ShieldCheck size={40} />
                       </div>
                       <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4 text-dark leading-none">Verifikasi PoF Success</h3>
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">Karya telah divalidasi oleh sistem Proof of Fundraising. Siap untuk dimonetisasi.</p>
                    </motion.div>
                  )}
                  {mintStep === 4 && (
                    <motion.div key="step4" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="text-center py-10">
                       <div className="w-24 h-24 bg-green-500 rounded-[35px] flex items-center justify-center mx-auto mb-10 text-white shadow-2xl shadow-green-500/40 border-8 border-white">
                          <Check size={48} />
                       </div>
                       <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-4 text-dark leading-none">NFT TERBIT!</h3>
                       <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-10 italic">#149237648102 - WAYNA CREATIVE SUITE</p>
                       <Button onClick={() => setShowMintModal(false)} className="w-full italic uppercase font-black tracking-widest italic py-5">LIHAT DI KOLEKSI</Button>
                    </motion.div>
                  )}
               </AnimatePresence>

               {mintStep < 4 && (
                  <div className="mt-8 flex justify-center gap-1">
                     <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 h-1 bg-primary rounded-full" />
                     <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 bg-primary rounded-full" />
                     <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 bg-primary rounded-full" />
                  </div>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ToolbarButton = ({ icon, label, onClick, disabled, color = 'primary' }: any) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    className={`flex flex-col items-center gap-1.5 p-3 px-4 rounded-2xl transition-all active:scale-90 disabled:opacity-30 group`}
  >
     <div className={`text-white p-2 rounded-xl bg-white/10 group-hover:bg-white/20 transition-colors ${color === 'gold' ? 'text-gold' : 'text-primary'}`}>
        {icon}
     </div>
     <span className="text-[8px] font-black text-white/40 uppercase tracking-tighter group-hover:text-white transition-colors">{label}</span>
  </button>
);

const AIModal = ({ onClose, activeAI, setActiveAI }: any) => {
  const [messages, setMessages] = useState([
    { 
      id: '1', 
      text: "Halo! Saya adalah asisten utama WAYNA. Saya dapat membantu Anda menganalisis proyek, membuat draf kampanye, atau memandu investasi token WAFT Anda hari ini.", 
      sender: 'ai', 
      engine: 'gemini',
      timestamp: new Date() 
    }
  ]);
  const [inputText, setInputText] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const engines = [
    { id: 'claude', name: 'CLAUDE', color: '#7C3AED', label: 'Analisis Mendalam', icon: <div className="w-2 h-2 rounded-full bg-claude shadow-[0_0_8px_rgba(124,58,237,0.5)]" /> },
    { id: 'gemini', name: 'GEMINI', color: '#10B981', label: 'Asisten Utama', icon: <div className="w-2 h-2 rounded-full bg-gemini shadow-[0_0_8px_rgba(16,185,129,0.5)]" /> },
    { id: 'chatgpt', name: 'CHATGPT', color: '#06B6D4', label: 'Ide Kreatif', icon: <div className="w-2 h-2 rounded-full bg-chatgpt shadow-[0_0_8px_rgba(6,182,212,0.5)]" /> },
  ];

  const currentEngine = engines.find(e => e.id === activeAI)!;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getResponse = (text: string) => {
    const lowText = text.toLowerCase();
    
    // Project queries
    if (lowText.includes('gosantri')) {
      return "GoSantri adalah platform edukasi berbasis komunitas untuk pesantren. Berdasarkan analisis log blockchain, kampanye ini memiliki transparansi tinggi dengan roadmap yang terverifikasi oleh audit komunitas.";
    }

    // Writing/Brainstorming
    if (lowText.includes('ide') || lowText.includes('brainstorm') || lowText.includes('bantu tulis')) {
      return "Tentu! Untuk kampanye Anda, cobalah fokus pada narasi 'The Power of Community'. Anda bisa menawarkan reward eksklusif seperti akses awal ke draf digital atau sesi tanya jawab langsung dengan kreator.";
    }

    // Investment risks
    if (lowText.includes('risiko') || lowText.includes('investasi') || lowText.includes('equity')) {
      return "Investasi dalam token ekuitas melibatkan risiko pasar dan likuiditas. Di WAYNA, kami memitigasi ini dengan PoF (Proof of Fundraising) dan milestone-based release, namun Anda harus selalu melakukan riset mandiri sebelum membeli.";
    }

    // WAFT token info
    if (lowText.includes('waft') || lowText.includes('token') || lowText.includes('dapatkan')) {
      return "Anda dapat menghasilkan WAFT dengan: 1. Berkontribusi di WAINA SCROLL 2. Menjadi supporter awal proyek berpotensi 3. Berpartisipasi dalam program reward ekosistem. WAFT adalah bahan bakar utama literasi digital kami.";
    }

    // General
    return `Sebagai asisten bertenaga ${activeAI.toUpperCase()}, saya sarankan Anda fokus pada transparansi data blockchain untuk proyek ini. Ada hal spesifik lainnya yang ingin Anda tanyakan?`;
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user' as const,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");

    // Simulate AI thinking and reply
    setTimeout(() => {
      const aiReply = {
        id: (Date.now() + 1).toString(),
        text: getResponse(inputText),
        sender: 'ai' as const,
        engine: activeAI,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiReply]);
    }, 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-dark/60 backdrop-blur-sm z-[101] flex items-end justify-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="w-full max-w-[375px] bg-white rounded-t-[32px] overflow-hidden flex flex-col h-[85vh] shadow-[0_-20px_60px_rgba(0,0,0,0.3)]"
        onClick={e => e.stopPropagation()}
      >
        <div className="bg-primary p-6 pb-4 relative overflow-hidden">
           <div className="absolute top-0 right-0 opacity-10">
              <Sparkles size={100} className="text-white translate-x-10 -translate-y-10" />
           </div>
           <div className="relative z-10 flex justify-between items-center mb-2">
              <div>
                 <h2 className="text-xl font-black text-white italic tracking-tight uppercase">WAYNA Intelligent</h2>
                 <p className="text-[10px] font-black text-white/60 tracking-widest uppercase mt-0.5">3 MULTI-COGNITION ENGINES</p>
              </div>
              <button onClick={onClose} className="p-2.5 bg-white/10 rounded-2xl text-white hover:bg-white/20 transition-colors"><ArrowLeft className="-rotate-90" size={20} /></button>
           </div>
        </div>

        {/* AI Tabs */}
        <div className="px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar border-b border-gray-100 bg-gray-50/50">
           {engines.map(engine => (
              <button 
                key={engine.id}
                onClick={() => setActiveAI(engine.id)}
                className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all shrink-0 ${activeAI === engine.id ? 'bg-white shadow-sm ring-1 ring-black/5 scale-105 z-10' : 'opacity-40 grayscale hover:opacity-100'}`}
              >
                 {engine.icon}
                 <div className="text-left">
                    <p className={`text-[9px] font-black tracking-widest uppercase`} style={{ color: engine.color }}>{engine.name}</p>
                    <p className="text-[8px] text-gray-400 font-bold leading-none uppercase tracking-tighter">{engine.label}</p>
                 </div>
              </button>
           ))}
        </div>

        <div className="flex-1 p-6 overflow-y-auto no-scrollbar flex flex-col gap-5 bg-white">
           {messages.map((msg) => (
             <motion.div 
               key={msg.id}
               initial={{ opacity: 0, y: 10, scale: 0.95 }}
               animate={{ opacity: 1, y: 0, scale: 1 }}
               className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
             >
                {msg.sender === 'ai' ? (
                  <div className="flex gap-3 max-w-[90%]">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-gray-100 shadow-sm self-end" 
                      style={{ backgroundColor: (engines.find(e => e.id === msg.engine)?.color || currentEngine.color) + '22' }}
                    >
                      <Sparkles size={14} style={{ color: engines.find(e => e.id === msg.engine)?.color || currentEngine.color }} />
                    </div>
                    <div 
                      className="p-4 rounded-[24px] rounded-bl-none text-xs leading-relaxed font-bold shadow-sm italic"
                      style={{ 
                        backgroundColor: (engines.find(e => e.id === msg.engine)?.color || currentEngine.color) + '09', 
                        color: engines.find(e => e.id === msg.engine)?.color || currentEngine.color, 
                        border: `1px solid ${(engines.find(e => e.id === msg.engine)?.color || currentEngine.color)}22` 
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                ) : (
                  <div className="max-w-[85%] bg-primary text-white p-4 rounded-[24px] rounded-br-none text-xs font-black shadow-lg shadow-primary/20 italic tracking-tight">
                    {msg.text}
                  </div>
                )}
                <span className="text-[8px] font-black text-gray-300 mt-1 uppercase tracking-widest">
                  {msg.sender === 'user' ? 'DITANYAKAN' : (msg.engine || 'AI') + ' RESPONDED'}
                </span>
             </motion.div>
           ))}
           <div ref={chatEndRef} />
        </div>

        <div className="p-6 bg-white border-t border-gray-50 flex gap-3 pb-8">
           <div className="flex-1 relative">
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Tanya sesuatu tentang proyek..." 
                className="w-full bg-gray-50 p-4 pr-12 rounded-2xl text-[11px] font-black italic placeholder:text-gray-300 border-none focus:ring-2 focus:ring-primary shadow-inner"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-20">
                 <div className="w-1.5 h-1.5 rounded-full bg-claude" />
                 <div className="w-1.5 h-1.5 rounded-full bg-gemini" />
                 <div className="w-1.5 h-1.5 rounded-full bg-chatgpt" />
              </div>
           </div>
           <button 
             onClick={handleSend}
             className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/30 active:scale-90 transition-all hover:bg-dark"
           >
              <Send size={18} />
           </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

