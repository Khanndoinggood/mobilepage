import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { User, Mail, Lock, Phone, UserPlus, ArrowLeft, Leaf, Handshake, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Register() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [role, setRole] = useState('buyer');

  const roles = [
    { id: 'farmer', icon: Leaf, label: t('farmer'), color: 'text-green-400', bg: 'bg-green-500/10' },
    { id: 'middleman', icon: Handshake, label: t('middleman'), color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { id: 'buyer', icon: ShoppingCart, label: t('buyer'), color: 'text-blue-400', bg: 'bg-blue-500/10' },
  ];

  return (
    <div className="min-h-screen bg-green-950 flex items-center justify-center p-4 lg:p-8 relative overflow-hidden font-battambang">
      {/* Background Ambience */}
      <div className="absolute top-1/4 -right-10 w-96 h-96 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 -left-10 w-96 h-96 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-700"></div>

      <div className="w-full max-w-4xl relative z-10">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-green-400 hover:text-white transition-colors mb-6 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold">{t('home')}</span>
        </button>

        <div className="bg-white/10 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl border border-white/20 overflow-hidden flex flex-col lg:flex-row">
          {/* Left Side: Role Selection & Info */}
          <div className="lg:w-[40%] bg-white/5 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/10">
            <h1 className="text-4xl font-dangrek text-white mb-4">BaiTorng</h1>
            <p className="text-green-300/80 mb-10 text-sm leading-relaxed">
              {t('register_mission') || 'Join our national marketplace and grow your agriculture business today.'}
            </p>

            <div className="space-y-4">
              <p className="text-xs font-black text-green-300 uppercase tracking-widest pl-1 mb-4">{t('select_your_role') || '1. Select Your Role'}</p>
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRole(r.id)}
                  className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all group relative ${role === r.id ? 'border-green-500 bg-green-500/10 shadow-lg shadow-green-500/10' : 'border-white/5 bg-transparent hover:border-white/20'}`}
                >
                  <div className={`p-3 rounded-xl transition-colors ${role === r.id ? 'bg-green-500 text-white' : 'bg-white/5 text-green-400 group-hover:bg-white/10'}`}>
                    <r.icon className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <p className={`font-black uppercase tracking-wide text-xs ${role === r.id ? 'text-green-400' : 'text-white/60'}`}>{r.label}</p>
                    <p className="text-[10px] text-white/40 mt-1">{t(`${r.id}_desc`) || `Continue as a ${r.id}`}</p>
                  </div>
                  {role === r.id && (
                    <CheckCircle2 className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-green-500 animate-in zoom-in duration-300" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right Side: Registration Form */}
          <div className="flex-1 p-8 lg:p-12">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-1">{t('create_account') || 'Create Account'}</h2>
              <p className="text-green-300/60 text-sm">{t('fill_details') || 'Please fill in your details to get started.'}</p>
            </div>

            <form className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-green-300 uppercase tracking-widest pl-1">{t('full_name') || 'Full Name'}</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-400/50 group-focus-within:text-green-400 transition-colors" />
                  <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-xl px-11 py-3 text-white outline-none focus:ring-2 focus:ring-green-500/50 text-sm" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-green-300 uppercase tracking-widest pl-1">{t('phone') || 'Phone Number'}</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-400/50 group-focus-within:text-green-400 transition-colors" />
                  <input type="tel" placeholder="012 345 678" className="w-full bg-white/5 border border-white/10 rounded-xl px-11 py-3 text-white outline-none focus:ring-2 focus:ring-green-500/50 text-sm" />
                </div>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="text-[10px] font-bold text-green-300 uppercase tracking-widest pl-1">{t('email') || 'Email Address'}</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-400/50 group-focus-within:text-green-400 transition-colors" />
                  <input type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-11 py-3 text-white outline-none focus:ring-2 focus:ring-green-500/50 text-sm" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-green-300 uppercase tracking-widest pl-1">{t('password') || 'Password'}</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-400/50 group-focus-within:text-green-400 transition-colors" />
                  <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl px-11 py-3 text-white outline-none focus:ring-2 focus:ring-green-500/50 text-sm" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-green-300 uppercase tracking-widest pl-1">{t('confirm_password') || 'Confirm Password'}</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-400/50 group-focus-within:text-green-400 transition-colors" />
                  <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl px-11 py-3 text-white outline-none focus:ring-2 focus:ring-green-500/50 text-sm" />
                </div>
              </div>

              <div className="sm:col-span-2 pt-4">
                <button className="w-full bg-green-600 hover:bg-green-500 text-white font-black py-4 rounded-2xl shadow-xl shadow-green-900/40 transition-all active:scale-[0.98] text-lg flex items-center justify-center gap-3">
                  <UserPlus className="w-6 h-6" />
                  {t('register')}
                </button>
              </div>
            </form>

            <p className="mt-8 text-center text-sm text-green-300/60 font-medium">
              {t('already_have_account') || 'Already have an account?'}{' '}
              <Link to="/login" className="text-green-400 font-bold hover:underline">
                {t('login')}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
