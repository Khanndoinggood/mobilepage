import { Heart, MapPin, Package, Clock, ArrowRight, Handshake } from 'lucide-react';
import { Link } from 'react-router';
import { useLanguage } from '../context/LanguageContext';

export function ListingCard({
  id,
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
}) {
  const { t } = useLanguage();

  const roleStyles = {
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
  const currentStyle = roleStyles[seller?.role || 'default'] || roleStyles.default;

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col">
      {/* Image Section */}
      <Link to={`/listing/${id}`} className="relative aspect-[4/3] overflow-hidden bg-gray-100 block">
        {image ? (
          <img
            src={image}
            alt={variety || ''}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div className={`w-full h-full flex flex-col items-center justify-center ${type === 'demand' ? 'bg-gradient-to-br from-indigo-500 to-purple-600' : 'bg-gray-100'} text-white`}>
            {type === 'demand' ? (
              <>
                <Handshake className="w-32 h-32 mb-4 opacity-90 drop-shadow-2xl" />
                <span className="text-3xl font-heading uppercase tracking-[0.2em] text-white drop-shadow-md">{t('buyer')}</span>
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
        <div className={`absolute top-0 left-0 px-5 py-2 ${type === 'demand' ? 'bg-indigo-600 text-white' : (currentStyle.badge + ' ' + currentStyle.text)} rounded-br-2xl text-[14px] font-bold uppercase shadow-lg z-10 animate-in fade-in slide-in-from-top-2 duration-500 font-body`}>
          {type === 'demand' ? t('buyer') : t(seller?.role || 'farmer')}
        </div>

        {/* Favorite Button */}
        <button 
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
          className="absolute top-3 right-3 w-9 h-9 bg-white/40 hover:bg-white/80 rounded-full flex items-center justify-center transition-all backdrop-blur-md shadow-sm active:scale-90 border border-white/20 z-20"
        >
          <Heart className="w-4 h-4 text-white group-hover:text-red-500 transition-colors" />
        </button>
      </Link>

      {/* Content Section */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Title: Category — Variety */}
        <h3 className="text-xl font-body font-bold text-gray-900 mb-2 truncate">
          {t(category || 'other')}
          <span className="mx-2 text-gray-300 font-body">—</span>
          {variety || '...'}
        </h3>

        {/* Price Row */}
        <div className="flex items-center gap-1.5 mb-6">
          {!price || price === '0' || price === 'negotiable' ? (
            <div className={`px-4 py-1.5 rounded-xl border-2 font-black transition-all ${type === 'demand' ? 'bg-indigo-50 border-indigo-100 text-indigo-700' : 'bg-green-50 border-green-100 text-green-700'}`}>
              <span className="text-lg font-body">
                {t('negotiable')}
              </span>
            </div>
          ) : (
            <div className="flex items-baseline gap-1">
              {type === 'demand' && (
                <span className="text-gray-400 text-sm font-bold mr-1 font-body">{t('around')}</span>
              )}
              <span className={`text-2xl font-black font-body tracking-tight leading-none ${type === 'demand' ? 'text-indigo-600' : 'text-green-600'}`}>
                {price}
              </span>
              <span className="text-gray-400 text-base font-body font-medium">/ {unit || 'kg'}</span>
            </div>
          )}
        </div>

        {/* Info Highlights Grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {/* Quantity Box */}
          <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm transition-transform hover:scale-[1.02]">
            <Package className="w-5 h-5 text-gray-500 mb-1.5" />
            <span className="text-[13px] font-body font-bold text-gray-600 tracking-tight leading-none text-center">
              {quantityAvailable || '0'} {unit || 'kg'}
            </span>
          </div>

          {/* Location Box */}
          <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm transition-transform hover:scale-[1.02]">
            <MapPin className="w-5 h-5 text-gray-500 mb-1.5" />
            <span className="text-[13px] font-body font-bold text-gray-600 tracking-tight leading-none text-center">
              {t(location || 'phnomPenh')}
            </span>
          </div>

          {/* Time Box */}
          <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm transition-transform hover:scale-[1.02]">
            <Clock className="w-5 h-5 text-gray-500 mb-1.5" />
            <span className="text-[13px] font-body font-bold text-gray-600 tracking-tight leading-none text-center">
              {postedTime || '...'}
            </span>
          </div>
        </div>

        {/* Seller & Action Row */}
        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center text-white text-base font-extrabold shadow-inner ${currentStyle.avatar}`}>
              {seller?.name?.charAt(0) || '?'}
            </div>
            <div className="flex flex-col justify-center min-w-0">
              <div className="text-[15px] font-bold text-gray-900 leading-none truncate tracking-tight">
                {seller?.name || '...'}
              </div>
            </div>
          </div>

          <Link to={`/listing/${id}`} className={`flex-shrink-0 flex items-center justify-center gap-2 px-4 py-2 ${type === 'demand' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-green-500 hover:bg-green-600'} text-white rounded-full text-xs font-bold transition-all shadow-lg active:scale-95 group/btn ml-2`}>
            {t('viewDetails')}
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
