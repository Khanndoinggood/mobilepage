import { Search, User, UserPlus, Heart, Plus, Bell, Languages, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PostListingModal } from './PostListingModal';

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center">
              <h1 className="text-green-600 font-battambang">BaiTorng</h1>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex items-center gap-1 bg-gray-100 rounded-full p-1 mr-2 border border-border">
              <button
                onClick={() => setLanguage('kh')}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-colors ${language === 'kh' ? 'bg-green-600 text-white shadow-sm' : 'text-gray-500 hover:text-green-600'}`}
              >
                KH
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-colors ${language === 'en' ? 'bg-green-600 text-white shadow-sm' : 'text-gray-500 hover:text-green-600'}`}
              >
                EN
              </button>
            </div>

            <button className="flex items-center gap-2 px-4 py-2 text-foreground hover:text-green-600 transition-colors">
              <LayoutDashboard className="w-5 h-5" />
              <span>{t('dashboard')}</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-foreground hover:text-green-600 transition-colors">
              <UserPlus className="w-5 h-5" />
              <span>{t('register')}</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-foreground hover:text-green-600 transition-colors">
              <User className="w-5 h-5" />
              <span>{t('login')}</span>
            </button>
            <button 
              onClick={() => setIsPostModalOpen(true)}
              className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-md active:scale-95"
            >
              <Plus className="w-5 h-5" />
              <span>{t('sellProduce')}</span>
            </button>
          </div>

          <div className="lg:hidden flex items-center gap-3">
             <button
              onClick={() => setLanguage(language === 'kh' ? 'en' : 'kh')}
              className="p-2 text-foreground hover:text-green-600"
            >
              <Languages className="w-6 h-6" />
            </button>
            <button className="p-2 relative">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Smart Posting Modal */}
      <PostListingModal 
        isOpen={isPostModalOpen} 
        onClose={() => setIsPostModalOpen(false)} 
      />
    </header>
  );
}
