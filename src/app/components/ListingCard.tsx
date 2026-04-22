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
  type?: 'supply' | 'demand';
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
  featured,
  type = 'supply'
}: ListingCardProps) {
  const { t } = useLanguage();

  const roleStyles: Record<string, { avatar: string, badge: string, text: string }> = {
    farmer: { 
      avatar: 'bg-green-600', 
      badge: 'bg-green-600', 
      text: 'text-white' 
    },
    middleman: { 
      avatar: 'bg-orange-600', 
      badge: 'bg-orange-600', 
      text: 'text-white' 
    },
    buyer: { 
      avatar: 'bg-purple-600', 
      badge: 'bg-purple-600/20', 
      text: 'text-purple-700',
      border: 'border-purple-600/30'
    },
    default: { 
      avatar: 'bg-gray-600', 
      badge: 'bg-gray-600', 
      text: 'text-white' 
    }
  };
  const currentStyle = roleStyles[seller.role as keyof typeof roleStyles] || roleStyles.default;

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col">
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        {image ? (
          <img
            src={image}
            alt={variety}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div className={`w-full h-full flex flex-col items-center justify-center ${type === 'demand' ? 'bg-gradient-to-br from-indigo-500 to-purple-600' : 'bg-gray-100'} text-white`}>
            {type === 'demand' ? (
              <>
                <Handshake className="w-16 h-16 mb-2 opacity-80 animate-pulse" />
                <span className="text-[12px] font-dangrek uppercase tracking-widest opacity-90">{t('demand')}</span>
              </>
            ) : (
              <>
                <Package className="w-12 h-12 mb-2 opacity-20 text-gray-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 text-gray-400">{t('addPhoto')}</span>
              </>
            )}
          </div>
        )}

        {/* Badge: Role or Demand Type */}
        <div className={`absolute top-0 left-0 px-4 py-1.5 ${type === 'demand' ? 'bg-indigo-600 text-white' : (currentStyle.badge + ' ' + currentStyle.text)} rounded-br-2xl text-[12px] font-bold uppercase tracking-wide shadow-lg z-10 animate-in fade-in slide-in-from-top-2 duration-500`}>
          {type === 'demand' ? t('demand') : t(seller.role as any)}
        </div>
        
        {/* Favorite Button */}
        <button className="absolute top-3 right-3 w-9 h-9 bg-white/40 hover:bg-white/80 rounded-full flex items-center justify-center transition-all backdrop-blur-md shadow-sm active:scale-90 border border-white/20">
          <Heart className="w-4 h-4 text-white group-hover:text-red-500 transition-colors" />
        </button>
      </div>

      {/* Content Section */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Title: Category — Variety */}
        <h3 className="text-xl font-dangrek text-gray-900 mb-2 truncate">
          {t(category as any)}
          <span className="mx-2 text-gray-300 font-battambang">—</span>
          {variety}
        </h3>

        {/* Price Row */}
        <div className="flex items-baseline gap-1 mb-5">
          {!price || price === '0' || price === 'negotiable' ? (
            <span className={`text-xl font-dangrek ${type === 'demand' ? 'text-indigo-600' : 'text-green-600'}`}>
              {t('negotiable')}
            </span>
          ) : (
            <>
              {type === 'demand' && (
                <span className="text-gray-400 text-xs font-bold mr-1">{t('around')}</span>
              )}
              <span className={`text-2xl font-extrabold ${type === 'demand' ? 'text-indigo-600' : 'text-green-600'}`}>
                {price}
              </span>
              <span className="text-gray-400 text-sm">/ {unit}</span>
            </>
          )}
        </div>

        {/* Info Highlights Grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className={`flex flex-col items-center justify-center p-3 rounded-2xl ${type === 'demand' ? 'bg-indigo-50 border-indigo-100 shadow-sm' : 'bg-green-50 border-green-100 shadow-sm'} transition-transform hover:scale-[1.02]`}>
            <Package className={`w-5 h-5 ${type === 'demand' ? 'text-indigo-600' : 'text-green-600'} mb-1.5`} />
            <span className={`text-[13px] font-dangrek ${type === 'demand' ? 'text-indigo-700' : 'text-green-700'} tracking-tight leading-none`}>
              {quantityAvailable} {unit}
            </span>
          </div>
          
          <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-blue-50/50 border border-blue-100/50 shadow-sm transition-transform hover:scale-[1.02]">
            <MapPin className="w-5 h-5 text-blue-600 mb-1.5" />
            <span className="text-[13px] font-dangrek text-blue-700 tracking-tight leading-none text-center">
              {t(location as any)}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm transition-transform hover:scale-[1.02]">
            <Clock className="w-5 h-5 text-gray-500 mb-1.5" />
            <span className="text-[13px] font-dangrek text-gray-600 tracking-tight leading-none">
              {postedTime}
            </span>
          </div>
        </div>

        {/* Seller & Action Row */}
        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center text-white text-base font-extrabold shadow-inner ${currentStyle.avatar}`}>
              {seller.name.charAt(0)}
            </div>
            <div className="flex flex-col justify-center min-w-0">
              <div className="text-[15px] font-bold text-gray-900 leading-none truncate tracking-tight">
                {seller.name}
              </div>
            </div>
          </div>
          
          <button className={`flex-shrink-0 flex items-center justify-center gap-2 px-4 py-2 ${type === 'demand' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-green-500 hover:bg-green-600'} text-white rounded-full text-xs font-bold transition-all shadow-lg active:scale-95 group/btn ml-2`}>
            {t('viewDetails')}
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
