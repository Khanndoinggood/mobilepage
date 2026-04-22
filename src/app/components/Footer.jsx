import { Facebook, Instagram, Youtube, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-12 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 underline-offset-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white mb-4">{t('aboutMart')}</h3>
            <p className="text-sm leading-relaxed">
              {t('aboutDesc')}
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{t('aboutUs')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('contact')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('terms')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('privacy')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-4">{t('categories')}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{t('vegetables')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('fruits')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('organicProduce')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('dairyEggs')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-4">{t('contactUs')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+855 23 xxx xxx</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>support@freshmart.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>© 2026 BaiTorng. {t('rights')}</p>
        </div>
      </div>
    </footer>
  );
}
