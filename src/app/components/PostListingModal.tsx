import { X, Check, Search, Package, MapPin, Clock, ArrowRight, Handshake, Leaf, Banana, Grape, Apple, Carrot as CarrotIcon, Wheat, Cherry, Coffee } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import { translations } from '../lib/translations';
import { useLanguage } from '../context/LanguageContext';
import { ListingCard } from './ListingCard';

interface PostListingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FlameIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.256 1.181-3.103.414.869 1.414 1.603 2.319 1.603Z" />
  </svg>
);

// Popular products shown by default in the grid
const POPULAR_PRODUCTS = [
  { id: 'rice', name: 'Rice', icon: Wheat, color: 'text-amber-500' },
  { id: 'orange', name: 'Orange', icon: Apple, color: 'text-orange-500' },
  { id: 'banana', name: 'Banana', icon: Banana, color: 'text-yellow-500' },
  { id: 'mango', name: 'Mango', icon: Grape, color: 'text-green-500' },
  { id: 'durian', name: 'Durian', icon: Apple, color: 'text-lime-600' },
  { id: 'tomato', name: 'Tomato', icon: Apple, color: 'text-red-500' },
  { id: 'carrot', name: 'Carrot', icon: CarrotIcon, color: 'text-orange-600' },
  { id: 'pepper', name: 'Pepper', icon: Coffee, color: 'text-gray-600' },
];

// Full database of products (including hidden ones)
const PRODUCT_DATABASE = [
  ...POPULAR_PRODUCTS,
  { id: 'garlic', name: 'Garlic', icon: Cherry, color: 'text-gray-400' },
  { id: 'ginger', name: 'Ginger', icon: Cherry, color: 'text-orange-400' },
  { id: 'corn', name: 'Corn', icon: Wheat, color: 'text-yellow-400' },
  { id: 'potato', name: 'Potato', icon: Cherry, color: 'text-yellow-700' },
  { id: 'chili', name: 'Chili', icon: FlameIcon, color: 'text-red-600' },
];

const LOCATIONS = ['phnomPenh', 'siemReap', 'battambang', 'sihanoukville'];

export function PostListingModal({ isOpen, onClose }: PostListingModalProps) {
  const { t } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [variety, setVariety] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('phnomPenh');

  // Universal Filter: Search results across ALL languages
  const searchResults = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return [];
    
    return PRODUCT_DATABASE.filter(p => {
      const khName = (translations.kh as any)[p.id]?.toLowerCase() || '';
      const enName = (translations.en as any)[p.id]?.toLowerCase() || '';
      return khName.includes(term) || enName.includes(term);
    });
  }, [searchTerm]);

  // Auto-close on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  const mockImageData: Record<string, string> = {
    orange: 'https://images.unsplash.com/photo-1547514701-42782101795e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    banana: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    mango: 'https://images.unsplash.com/photo-1553279768-865429fa0078?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    durian: 'https://images.unsplash.com/photo-1548329818-bc11433c7521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    tomato: 'https://images.unsplash.com/photo-1518977676601-b53f02ac6d31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    carrot: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    rice: 'https://images.unsplash.com/photo-1586201375761-828650f5757d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    garlic: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ginger: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    corn: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    potato: 'https://images.unsplash.com/photo-1518977676601-b53f02ac6d31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    chili: 'https://images.unsplash.com/photo-1588252398115-12588147cdd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    pepper: 'https://images.unsplash.com/photo-1506368249639-73a05d6f6488?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-green-950/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col md:flex-row border border-white/20 animate-in fade-in zoom-in duration-300">
        
        {/* Left Side: Form */}
        <div className="flex-1 p-6 sm:p-10 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col h-full max-h-[85vh] overflow-y-auto custom-scrollbar">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-green-600 pl-4">
              {t('postListing')}
            </h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors order-last md:hidden"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-8">
            {/* Step 1: Base Product with Search */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">
                  1. {t('selectProduct')}
                </label>
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-green-600 transition-colors" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={t('searchPlaceholder')}
                    className="bg-gray-100/50 border border-transparent focus:border-green-500/30 focus:bg-white px-9 py-2 rounded-full text-xs outline-none transition-all w-full sm:w-48"
                  />
                  {searchTerm && (
                    <button 
                      onClick={() => setSearchTerm('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                      <X className="w-3 h-3 text-gray-400 hover:text-red-500" />
                    </button>
                  )}
                </div>
              </div>

              {searchTerm.trim() !== '' ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 animate-in slide-in-from-top-2 duration-300">
                  {searchResults.length > 0 ? (
                    searchResults.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setSelectedProduct(p.id);
                          setSearchTerm('');
                        }}
                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${selectedProduct === p.id ? 'border-green-600 bg-green-50 shadow-sm' : 'border-gray-50 bg-gray-50 hover:border-gray-100'}`}
                      >
                        <div className={`w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm ${p.color}`}>
                          <p.icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-gray-700">{t(p.id as any)}</span>
                      </button>
                    ))
                  ) : (
                    <div className="col-span-full py-8 text-center text-gray-400 text-sm italic">
                      No matching products found. Try "Other"
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {POPULAR_PRODUCTS.map((product) => (
                    <button
                        key={product.id}
                        onClick={() => setSelectedProduct(product.id)}
                        className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all active:scale-95 ${selectedProduct === product.id ? 'border-green-600 bg-green-50 shadow-sm ring-1 ring-green-600/20' : 'border-gray-50 bg-gray-50/50 hover:border-gray-100 hover:bg-gray-50'}`}
                    >
                        <div className={`w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm ${product.color}`}>
                        <product.icon className="w-6 h-6" />
                        </div>
                        <span className={`text-[10px] font-bold ${selectedProduct === product.id ? 'text-green-700' : 'text-gray-500'}`}>
                        {t(product.id as any)}
                        </span>
                        {selectedProduct === product.id && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-600 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                            <Check className="w-3 h-3 text-white" />
                        </div>
                        )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Step 2: Variety & Detail */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                2. {t('varietyLabel')}
                <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full lowercase italic font-normal">the "clean title" part</span>
              </label>
              <input
                type="text"
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
                placeholder={t('varietyPlaceHolder')}
                disabled={!selectedProduct}
                className="w-full bg-gray-50/50 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium disabled:opacity-50"
              />
            </div>

            {/* Step 3: Logistics */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">3. {t('priceLabel')}</label>
                <div className="relative">
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0"
                    className="w-full bg-gray-50/50 border border-border rounded-xl pl-4 pr-10 py-3 outline-none focus:ring-2 focus:ring-green-500 transition-all font-bold text-green-600"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">៛</span>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">4. {t('quantityLabel')}</label>
                <div className="relative">
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="0"
                    className="w-full bg-gray-50/50 border border-border rounded-xl pl-4 pr-12 py-3 outline-none focus:ring-2 focus:ring-green-500 transition-all font-bold"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold italic text-xs">kg</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">5. {t('locationLabel')}</label>
              <select 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-gray-50/50 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium appearance-none cursor-pointer"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>{t(loc as any)}</option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">6. {t('descriptionLabel')}</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t('descriptionPlaceholder')}
                rows={4}
                className="w-full bg-gray-50/50 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium resize-none custom-scrollbar"
              />
            </div>

            <button className="w-full py-4 bg-green-600 hover:bg-green-700 text-white rounded-2xl font-extrabold text-lg transition-all shadow-xl shadow-green-600/20 active:scale-[0.98] mt-4 flex items-center justify-center gap-3">
              {t('publish')}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right Side: Preview */}
        <div className="w-full md:w-[400px] bg-gray-50/50 p-6 sm:p-10 flex flex-col items-center justify-center relative overflow-hidden">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <svg width="100%" height="100%">
              <pattern id="pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M0 40L40 0M-10 10L10 -10M30 50L50 30" stroke="currentColor" strokeWidth="2" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#pattern)" />
            </svg>
          </div>

          <div className="relative z-10 w-full">
            <div className="flex items-center gap-2 mb-6 text-gray-400 font-bold uppercase text-[10px] tracking-widest justify-center">
              <span className="w-8 h-px bg-gray-200"></span>
              {t('preview')}
              <span className="w-8 h-px bg-gray-200"></span>
            </div>
            
            <div className="max-w-[320px] mx-auto perspective-1000 transform scale-90 sm:scale-100">
              <ListingCard 
                image={selectedProduct ? mockImageData[selectedProduct] : 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'}
                category={selectedProduct || 'other'}
                variety={variety || '...'}
                price={(Number(price) || 0).toLocaleString()}
                unit="kg"
                quantityAvailable={(Number(quantity) || 0).toLocaleString()}
                location={location}
                postedTime="Just now"
                seller={{ name: 'You', role: 'farmer' }}
                featured={true}
              />
            </div>
          </div>

          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 hover:bg-gray-200 rounded-full transition-colors hidden md:block"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
}
