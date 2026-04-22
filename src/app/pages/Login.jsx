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
    <div className="min-h-screen bg-green-950 flex items-center justify-center p-4 relative overflow-hidden font-battambang">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-lime-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Back to Home Button */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-green-400 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold">{t('home')}</span>
        </button>

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-dangrek text-white mb-2">BaiTorng</h1>
            <p className="text-green-300/80 text-sm">{t('login_welcome_back') || 'Welcome back! Please login to your account.'}</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-green-300 uppercase tracking-widest pl-1">{t('email') || 'Email Address'}</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-400/50 group-focus-within:text-green-400 transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white outline-none focus:ring-2 focus:ring-green-500/50 transition-all placeholder:text-white/20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between pl-1">
                <label className="text-xs font-bold text-green-300 uppercase tracking-widest">{t('password') || 'Password'}</label>
                <a href="#" className="text-xs text-green-400 hover:underline">{t('forgot_password') || 'Forgot Password?'}</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-400/50 group-focus-within:text-green-400 transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white outline-none focus:ring-2 focus:ring-green-500/50 transition-all placeholder:text-white/20"
                />
              </div>
            </div>

            <button className="w-full bg-green-600 hover:bg-green-500 text-white font-black py-4 rounded-2xl shadow-xl shadow-green-900/40 transition-all active:scale-95 text-lg flex items-center justify-center gap-2">
              {t('login')}
            </button>
          </form>

          <div className="mt-10">
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-transparent px-4 text-green-300/40 font-bold">{t('or_continue_with') || 'Or continue with'}</span></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 text-white py-3 rounded-2xl hover:bg-white/10 transition-colors">
                <Google className="w-5 h-5 text-orange-400" />
                <span className="text-sm font-bold">Google</span>
              </button>
              <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 text-white py-3 rounded-2xl hover:bg-white/10 transition-colors">
                <Github className="w-5 h-5 text-white" />
                <span className="text-sm font-bold">GitHub</span>
              </button>
            </div>
          </div>

          <p className="mt-10 text-center text-sm text-green-300/60">
            {t('no_account') || "Don't have an account?"}{' '}
            <Link to="/register" className="text-green-400 font-bold hover:underline">
              {t('register')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
