import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { User, Mail, Lock, Phone, UserPlus, ArrowLeft, Leaf, Handshake, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Register() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [role, setRole] = useState('farmer');

  const roles = [
    { id: 'farmer', icon: Leaf, label: t('farmer'), color: 'text-green-600', bg: 'bg-green-50' },
    { id: 'middleman', icon: Handshake, label: t('middleman'), color: 'text-orange-600', bg: 'bg-orange-50' },
    { id: 'buyer', icon: ShoppingCart, label: t('buyer'), color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 lg:p-8 font-battambang overflow-hidden">
      {/* Consistent Marketplace Background */}
      <div className="absolute inset-0 bg-gray-50">
        <img 
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover opacity-10 blur-[2px]" 
          alt="Agriculture background"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-gray-50/90 via-gray-50/60 to-transparent"></div>
      </div>

      <div className="w-full max-w-5xl relative z-10">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-500 hover:text-green-600 transition-all mb-6 group font-bold"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>{t('home')}</span>
        </button>

        <div className="bg-white/80 backdrop-blur-2xl rounded-[3rem] shadow-2xl shadow-green-900/10 border border-white/50 overflow-hidden flex flex-col lg:flex-row">
          {/* Left Side: Role Selection (Integrated with Card Highlights aesthetic) */}
          <div className="lg:w-[42%] bg-gray-50/50 p-8 lg:p-14 border-b lg:border-b-0 lg:border-r border-gray-100">
            <h1 className="text-5xl font-dangrek text-green-600 mb-4 leading-tight">BaiTorng</h1>
            <p className="text-gray-500 mb-12 text-[15px] leading-relaxed font-medium">
              {t('register_mission') || 'Join Cambodia\'s leading marketplace for agricultural trade and growth.'}
            </p>

            <div className="space-y-4">
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1 mb-4">{t('select_your_role') || '1. Choose your account type'}</p>
              
              <div className="grid grid-cols-1 gap-4">
                {roles.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    className={`w-full flex items-center gap-5 p-6 rounded-3xl border-2 transition-all relative overflow-hidden group ${role === r.id ? 'border-green-500 bg-white shadow-xl shadow-green-900/5 scale-[1.02]' : 'border-gray-100 bg-white/50 hover:bg-white hover:border-gray-200'}`}
                  >
                    <div className={`w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center transition-all ${role === r.id ? r.bg + ' ' + r.color : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200'}`}>
                      <r.icon className="w-7 h-7" />
                    </div>
                    <div className="text-left">
                      <p className={`font-black uppercase tracking-widest text-[11px] mb-1 ${role === r.id ? 'text-green-600' : 'text-gray-400'}`}>{r.label}</p>
                      <p className={`text-sm font-bold ${role === r.id ? 'text-gray-900' : 'text-gray-500'}`}>{t(`${r.id}_title`) || `Register as ${r.label}`}</p>
                    </div>
                    {role === r.id && (
                      <div className="ml-auto w-8 h-8 bg-green-500 rounded-full flex items-center justify-center animate-in zoom-in duration-300">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Registration Form */}
          <div className="flex-1 p-8 lg:p-14 bg-white/40">
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('create_account') || 'Join the Community'}</h2>
              <p className="text-gray-500 font-medium">{t('fill_details') || 'Quick and easy registration to get you trading.'}</p>
            </div>

            <form className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              <div className="space-y-2">
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest pl-1">{t('full_name') || 'Full Name'}</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-green-500 transition-colors" />
                  <input type="text" placeholder="John Doe" className="w-full bg-white border border-gray-100 rounded-2xl px-11 py-4 text-gray-900 outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500 text-[15px] shadow-sm" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest pl-1">{t('phone') || 'Phone Number'}</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-green-500 transition-colors" />
                  <input type="tel" placeholder="012 345 678" className="w-full bg-white border border-gray-100 rounded-2xl px-11 py-4 text-gray-900 outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500 text-[15px] shadow-sm" />
                </div>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest pl-1">{t('email') || 'Email Address'}</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-green-500 transition-colors" />
                  <input type="email" placeholder="john@example.com" className="w-full bg-white border border-gray-100 rounded-2xl px-11 py-4 text-gray-900 outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500 text-[15px] shadow-sm" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest pl-1">{t('password') || 'Password'}</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-green-500 transition-colors" />
                  <input type="password" placeholder="••••••••" className="w-full bg-white border border-gray-100 rounded-2xl px-11 py-4 text-gray-900 outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500 text-[15px] shadow-sm" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest pl-1">{t('confirm_password') || 'Confirm Password'}</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-green-500 transition-colors" />
                  <input type="password" placeholder="••••••••" className="w-full bg-white border border-gray-100 rounded-2xl px-11 py-4 text-gray-900 outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500 text-[15px] shadow-sm" />
                </div>
              </div>

              <div className="sm:col-span-2 pt-6">
                <button className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-green-900/20 transition-all active:scale-[0.98] text-xl flex items-center justify-center gap-3">
                  <UserPlus className="w-6 h-6" />
                  {t('register')}
                </button>
              </div>
            </form>

            <p className="mt-10 text-center text-[15px] text-gray-500 font-medium">
              {t('already_have_account') || 'Already have an account?'}{' '}
              <Link to="/login" className="text-green-600 font-black hover:underline">
                {t('login')}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
