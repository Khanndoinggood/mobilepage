import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { User, Lock, ArrowLeft, Mail, Github, Chrome as Google } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Login() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 font-battambang overflow-hidden">
      {/* Brand-Inspired Background */}
      <div className="absolute inset-0 bg-gray-50">
        <img 
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover opacity-20" 
          alt="Agriculture background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 via-gray-50/80 to-gray-50"></div>
      </div>

      <div className="w-full max-w-lg relative z-10">
        {/* Back Button matching Home layout */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-500 hover:text-green-600 transition-all mb-8 group font-bold"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>{t('home')}</span>
        </button>

        <div className="bg-white/70 backdrop-blur-xl rounded-[2.5rem] p-10 shadow-2xl shadow-green-900/10 border border-white/50 relative overflow-hidden">
          {/* Subtle Accent pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>

          <div className="text-center mb-10">
            <h1 className="text-5xl font-dangrek text-green-600 mb-2 leading-tight">BaiTorng</h1>
            <p className="text-gray-500 font-medium">{t('login_welcome_back') || 'Welcome back to your national marketplace.'}</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">{t('email') || 'Email Address'}</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-green-500 transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-white border border-gray-100 rounded-2xl px-12 py-4 text-gray-900 outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500 transition-all placeholder:text-gray-300 shadow-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between pl-1">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">{t('password') || 'Password'}</label>
                <a href="#" className="text-xs text-green-600 font-bold hover:underline">{t('forgot_password') || 'Forgot Password?'}</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-green-500 transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-gray-100 rounded-2xl px-12 py-4 text-gray-900 outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500 transition-all placeholder:text-gray-300 shadow-sm"
                />
              </div>
            </div>

            <button className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-green-900/20 transition-all active:scale-[0.98] text-xl flex items-center justify-center gap-2">
              {t('login')}
            </button>
          </form>

          <div className="mt-10">
            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-white/80 px-4 text-gray-400 font-black tracking-widest">{t('or_continue_with') || 'Or continue with'}</span></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 bg-white border border-gray-100 text-gray-700 py-4 rounded-2xl hover:bg-gray-50 transition-all shadow-sm active:scale-95">
                <Google className="w-5 h-5 text-red-500" />
                <span className="text-sm font-bold">Google</span>
              </button>
              <button className="flex items-center justify-center gap-3 bg-white border border-gray-100 text-gray-700 py-4 rounded-2xl hover:bg-gray-50 transition-all shadow-sm active:scale-95">
                <Github className="w-5 h-5 text-gray-900" />
                <span className="text-sm font-bold">GitHub</span>
              </button>
            </div>
          </div>

          <p className="mt-12 text-center text-sm text-gray-500 font-medium">
            {t('no_account') || "Don't have an account?"}{' '}
            <Link to="/register" className="text-green-600 font-black hover:underline">
              {t('register')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
