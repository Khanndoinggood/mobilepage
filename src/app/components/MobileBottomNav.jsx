import { Home, Plus, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function MobileBottomNav() {
  const { t } = useLanguage();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border z-50">
      <div className="flex items-center justify-around h-16 px-4 font-battambang">
        <button className="flex flex-col items-center gap-1 text-green-600">
          <Home className="w-6 h-6" />
          <span className="text-[10px] sm:text-xs font-semibold">{t('home')}</span>
        </button>

        <button className="flex flex-col items-center gap-1 -mt-10">
          <div className="w-16 h-16 bg-green-600 rounded-full border-4 border-gray-50 flex items-center justify-center shadow-xl">
            <Plus className="w-8 h-8 text-white" />
          </div>
          <span className="text-[10px] sm:text-xs text-foreground font-bold">{t('sell')}</span>
        </button>

        <button className="flex flex-col items-center gap-1 text-foreground hover:text-green-600 transition-colors">
          <User className="w-6 h-6" />
          <span className="text-[10px] sm:text-xs font-semibold">{t('account')}</span>
        </button>
      </div>
    </nav>
  );
}
