import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSupabaseStore } from '../store/useSupabaseStore';
import { signInWithEmail, signUpWithEmail, signInWithDiscord } from '../lib/supabase';
import Logo from '../components/Logo';
import { Mail, Lock, User, Globe, Eye, EyeOff, ArrowRight, Shield, Loader2, AlertCircle } from 'lucide-react';

export default function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const { setPage, initAuth } = useSupabaseStore();
  const [isLogin, setIsLogin] = useState(mode === 'login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [discordLoading, setDiscordLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    email: '',
    password: '',
    username: '',
    nickname: '',
    region: 'North America',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isLogin) {
        const { error } = await signInWithEmail(form.email, form.password);
        if (error) {
          setError(error.message);
        } else {
          setSuccess('Welcome back!');
          await initAuth();
          setTimeout(() => setPage('home'), 500);
        }
      } else {
        if (!form.username || form.username.length < 3) {
          setError('Username must be at least 3 characters');
          setLoading(false);
          return;
        }
        if (!form.nickname || form.nickname.length < 2) {
          setError('Nickname must be at least 2 characters');
          setLoading(false);
          return;
        }
        if (form.password.length < 6) {
          setError('Password must be at least 6 characters');
          setLoading(false);
          return;
        }

        const { data, error } = await signUpWithEmail(form.email, form.password, {
          username: form.username,
          nickname: form.nickname,
          region: form.region,
        });

        if (error) {
          setError(error.message);
        } else if (data.user) {
          setSuccess('Account created successfully!');
          await initAuth();
          setTimeout(() => setPage('home'), 500);
        }
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    }

    setLoading(false);
  };

  const handleDiscord = async () => {
    setDiscordLoading(true);
    setError('');
    try {
      const { error } = await signInWithDiscord();
      if (error) setError(error.message);
    } catch (err: any) {
      setError(err.message || 'Discord login failed');
    }
    setDiscordLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16 pb-20 md:pb-8">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-glow/3 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/3 w-64 sm:w-96 h-64 sm:h-96 bg-blue-electric/3 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="glass-card rounded-2xl p-6 sm:p-10">
          <div className="flex justify-center mb-6 sm:mb-8">
            <Logo size="md" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-xl font-bold font-poppins text-center mb-1.5">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-[13px] text-gray-500 text-center mb-6 sm:mb-8">
                {isLogin ? 'Sign in to your MIDMAN CENTER account' : 'Join the trusted trading community'}
              </p>

              {/* Error */}
              {error && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 p-3 bg-red-danger/10 border border-red-danger/20 rounded-lg flex items-start gap-2 text-[13px] text-red-danger">
                  <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </motion.div>
              )}

              {/* Success */}
              {success && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 p-3 bg-green-success/10 border border-green-success/20 rounded-lg flex items-center gap-2 text-[13px] text-green-success">
                  <Shield size={16} />{success}
                </motion.div>
              )}

              {/* Discord Login */}
              <button
                onClick={handleDiscord}
                disabled={discordLoading || loading}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#5865F2]/10 border border-[#5865F2]/20 rounded-xl text-sm font-medium hover:bg-[#5865F2]/20 transition-all active:scale-[0.98] disabled:opacity-50 mb-6"
              >
                {discordLoading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#5865F2">
                    <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.947 2.418-2.157 2.418z" />
                  </svg>
                )}
                Continue with Discord
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-[11px] text-gray-500">or with email</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {/* Email Form */}
              <form onSubmit={handleSubmit} className="space-y-3">
                {!isLogin && (
                  <>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="relative">
                        <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                          type="text"
                          placeholder="Username"
                          value={form.username}
                          onChange={e => setForm({ ...form, username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '') })}
                          required
                          minLength={3}
                          className="w-full pl-9 pr-3 py-3 bg-dark-700 border border-white/5 rounded-xl text-sm focus:outline-none focus:border-cyan-glow/30 transition-colors placeholder:text-gray-600"
                        />
                      </div>
                      <div className="relative">
                        <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                          type="text"
                          placeholder="Nickname"
                          value={form.nickname}
                          onChange={e => setForm({ ...form, nickname: e.target.value })}
                          required
                          minLength={2}
                          className="w-full pl-9 pr-3 py-3 bg-dark-700 border border-white/5 rounded-xl text-sm focus:outline-none focus:border-cyan-glow/30 transition-colors placeholder:text-gray-600"
                        />
                      </div>
                    </div>
                    <div className="relative">
                      <Globe size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                      <select
                        value={form.region}
                        onChange={e => setForm({ ...form, region: e.target.value })}
                        className="w-full pl-9 pr-3 py-3 bg-dark-700 border border-white/5 rounded-xl text-sm focus:outline-none focus:border-cyan-glow/30 transition-colors appearance-none text-gray-300"
                      >
                        {['North America', 'Europe', 'Asia', 'South America', 'Middle East', 'Oceania', 'Africa', 'CIS'].map(r => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                    className="w-full pl-9 pr-3 py-3 bg-dark-700 border border-white/5 rounded-xl text-sm focus:outline-none focus:border-cyan-glow/30 transition-colors placeholder:text-gray-600"
                  />
                </div>

                <div className="relative">
                  <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password (min 6 characters)"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    required
                    minLength={6}
                    className="w-full pl-9 pr-11 py-3 bg-dark-700 border border-white/5 rounded-xl text-sm focus:outline-none focus:border-cyan-glow/30 transition-colors placeholder:text-gray-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 active:text-gray-300 p-0.5"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading || discordLoading}
                  className="w-full py-3 bg-gradient-to-r from-cyan-glow/20 to-blue-electric/20 text-cyan-glow border border-cyan-glow/20 rounded-xl font-semibold text-sm hover:from-cyan-glow/30 hover:to-blue-electric/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <>
                      {isLogin ? 'Sign In' : 'Create Account'}
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>

              <p className="text-center text-[12px] text-gray-500 mt-5">
                {isLogin ? "Don't have an account?" : 'Already have an account?'}
                <button
                  onClick={() => { setIsLogin(!isLogin); setError(''); setSuccess(''); }}
                  className="text-cyan-glow ml-1 active:underline"
                >
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-1.5 justify-center mt-5 text-[10px] text-gray-600">
            <Shield size={11} />
            <span>Secured by Supabase Authentication</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
