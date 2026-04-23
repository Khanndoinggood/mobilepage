import { Home, Plus, User, Bell, LayoutDashboard } from 'lucide-react';
import { Link } from 'react-router';
import { useLanguage } from '../context/LanguageContext';

export function MobileBottomNav({ onOpenPostModal }) {
  const { t } = useLanguage();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border z-50">
      <div className="flex items-center justify-around h-16 px-1 font-battambang">
        <Link to="/" className="flex flex-col items-center gap-1 text-green-600 transition-colors flex-1">
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold">{t('home')}</span>
        </Link>

        <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-green-600 transition-colors flex-1">
          <Bell className="w-5 h-5" />
          <span className="text-[10px] font-bold">{t('notifications')}</span>
        </button>

        <button 
          onClick={onOpenPostModal}
          className="flex flex-col items-center gap-1 -mt-8 flex-1"
        >
          <div className="w-12 h-12 bg-green-600 rounded-full border-4 border-white flex items-center justify-center shadow-lg active:scale-90 transition-transform">
            <Plus className="w-6 h-6 text-white" />
          </div>
          <span className="text-[10px] text-green-600 font-bold">{t('sellProduce')}</span>
        </button>

        <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-green-600 transition-colors flex-1">
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] font-bold">{t('dashboard')}</span>
        </button>

        <Link to="/login" className="flex flex-col items-center gap-1 text-gray-500 hover:text-green-600 transition-colors flex-1">
          <User className="w-5 h-5" />
          <span className="text-[10px] font-bold">{t('account')}</span>
        </Link>
      </div>
    </nav>
  );
}
