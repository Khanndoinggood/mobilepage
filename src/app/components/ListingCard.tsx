import { Heart, MapPin, Package, Clock, ArrowRight, Handshake, Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ListingCardProps {
  image: string;
  category: string;
  variety: string;
  price: string;
  unit: string;
  quantityAvailable: string;
  location: string;
  postedTime: string;
  seller: {
    name: string;
    role: string;
  };
  featured?: boolean;
}

export function ListingCard({ 
  image, 
  category, 
  variety, 
  price, 
  unit, 
  quantityAvailable, 
  location, 
  postedTime, 
  seller, 
  featured 
}: ListingCardProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col">
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={variety}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {/* Top left "Fresh" badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 bg-green-500/90 text-white rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
          <Leaf className="w-3 h-3 fill-white" />
          {t('fresh')}
        </div>
        
        {/* Favorite Button */}
        <button className="absolute top-3 right-3 w-9 h-9 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-all backdrop-blur-sm shadow-md active:scale-90">
          <Heart className="w-4 h-4 text-gray-400 group-hover:text-red-500 transition-colors" />
        </button>
      </div>

      {/* Content Section */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Title: Category — Variety */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">
          <span className="text-green-700">{t(category as any)}</span>
          <span className="mx-2 text-gray-300">—</span>
          <span className="text-gray-700">{variety}</span>
        </h3>

        {/* Price Row */}
        <div className="flex items-baseline gap-1 mb-5">
          <span className="text-2xl font-extrabold text-green-600">{price}</span>
          <span className="text-gray-400 text-sm">/ {unit}</span>
        </div>

        {/* Info Highlights Grid */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-green-50/50 border border-green-100/50">
            <Package className="w-4 h-4 text-green-600 mb-1" />
            <span className="text-[10px] font-bold text-green-700">{quantityAvailable} {unit}</span>
          </div>
          
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-gray-50 border border-gray-100">
            <MapPin className="w-4 h-4 text-gray-400 mb-1" />
            <span className="text-[10px] font-bold text-gray-700">{t(location as any)}</span>
          </div>

          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-gray-50 border border-gray-100">
            <Clock className="w-4 h-4 text-gray-400 mb-1" />
            <span className="text-[10px] font-bold text-gray-700">{postedTime}</span>
          </div>
        </div>

        {/* Seller & Action Row */}
        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold shadow-inner">
              {seller.name.charAt(0)}
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900 leading-none mb-1">{seller.name}</div>
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 text-orange-600 text-[9px] font-bold uppercase tracking-tighter">
                <Handshake className="w-2.5 h-2.5" />
                {t(seller.role as any)}
              </div>
            </div>
          </div>
          
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-full text-xs font-bold transition-all shadow-lg active:scale-95 group/btn">
            {t('viewDetails')}
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
