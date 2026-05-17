import { motion } from 'framer-motion';
import { useSupabaseStore } from '../store/useSupabaseStore';
import Logo from '../components/Logo';
import {
  Shield, Globe, Users, Zap, CheckCircle, Star, ArrowRight,
  Lock, Eye, Award, MessageSquare, ChevronDown, TrendingUp, Clock
} from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.5 },
};

const stagger = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function HomePage() {
  const { setPage, middlemen } = useSupabaseStore();
  const topMiddlemen = middlemen
    .filter(m => m.verification_level === 'official' || m.verification_level === 'elite')
    .sort((a, b) => b.trust_score - a.trust_score)
    .slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* ===== HERO ===== */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-14">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-glow/5 rounded-full blur-[100px] sm:blur-[120px] animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-blue-electric/5 rounded-full blur-[100px] sm:blur-[120px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: 'linear-gradient(rgba(0,229,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }} />
        </div>
        
        <div className="relative z-10 w-full max-w-4xl mx-auto px-5 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
            <div className="flex justify-center mb-6 sm:mb-8">
              <Logo size="lg" />
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black font-poppins tracking-tight mb-4 sm:mb-6 text-shadow-glow leading-[1.1]">
              <span className="text-white">MIDMAN</span>
              <span className="gradient-text"> CENTER</span>
            </h1>
            <p className="text-base sm:text-xl text-gray-400 max-w-md sm:max-w-2xl mx-auto font-light tracking-wide leading-relaxed">
              Trusted Middlemen. Secure Trades. Global Community.
            </p>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 sm:mt-3 max-w-sm sm:max-w-lg mx-auto leading-relaxed px-4">
              The #1 moderated escrow platform for Blockman GO traders worldwide.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-3 justify-center mt-8 sm:mt-10 px-2"
          >
            <button
              onClick={() => setPage('search')}
              className="group px-6 py-3 sm:px-8 sm:py-3.5 bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/20 rounded-xl font-semibold text-sm hover:bg-cyan-glow/20 hover:border-cyan-glow/40 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <Shield size={18} />
              Find Middleman
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setPage('register')}
              className="px-6 py-3 sm:px-8 sm:py-3.5 bg-white/5 text-white border border-white/10 rounded-xl font-semibold text-sm hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <Award size={18} />
              Become a Middleman
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 px-2"
          >
            {[
              { value: '4,800+', label: 'Trades' },
              { value: '99.7%', label: 'Success' },
              { value: '20+', label: 'Middlemen' },
              { value: '12K+', label: 'Users' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="text-xl sm:text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="text-[11px] sm:text-xs text-gray-500 mt-0.5">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ delay: 1.2 }} className="mt-14 sm:mt-20 flex justify-center">
            <ChevronDown size={22} className="text-gray-600 animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-16 sm:py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold font-poppins mb-3">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-400 max-w-md mx-auto leading-relaxed">Simple, secure, and transparent trading in three easy steps.</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { step: '01', icon: Users, title: 'Find a Middleman', desc: 'Browse verified middlemen by region, rating, and availability.' },
              { step: '02', icon: MessageSquare, title: 'Start a Trade', desc: 'Open a moderated chat and create a trade ticket with full transparency.' },
              { step: '03', icon: CheckCircle, title: 'Complete Securely', desc: 'Your middleman facilitates the exchange. Rate your experience.' },
            ].map((item, i) => (
              <motion.div key={i} {...stagger} transition={{ delay: i * 0.12 }} className="glass-card glass-card-hover rounded-2xl p-5 sm:p-7 relative group">
                <div className="text-5xl sm:text-6xl font-black text-white/[0.03] absolute top-3 right-5 font-poppins select-none">{item.step}</div>
                <div className="w-11 h-11 rounded-xl bg-cyan-glow/10 border border-cyan-glow/20 flex items-center justify-center mb-4 group-hover:border-cyan-glow/40 transition-all">
                  <item.icon size={20} className="text-cyan-glow" />
                </div>
                <h3 className="text-[15px] sm:text-base font-semibold mb-2">{item.title}</h3>
                <p className="text-[13px] sm:text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY TRUST ===== */}
      <section className="py-16 sm:py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold font-poppins mb-3">
              Why Trust <span className="gradient-text">MIDMAN CENTER</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-400 max-w-md mx-auto leading-relaxed">Built with security and trust at its core.</p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {[
              { icon: Lock, title: 'Moderated Chats', desc: 'Every conversation is monitored.' },
              { icon: Eye, title: 'Full Transparency', desc: 'Trade tickets and logs are visible.' },
              { icon: Shield, title: 'Verified Middlemen', desc: 'Manual identity verification.' },
              { icon: Zap, title: 'Instant Response', desc: 'Real-time chat with presence.' },
              { icon: Award, title: 'Trust Scoring', desc: 'Dynamic reputation system.' },
              { icon: Globe, title: 'Global Coverage', desc: 'Middlemen across all regions.' },
              { icon: TrendingUp, title: 'Fraud Detection', desc: 'Suspicious activity flagging.' },
              { icon: Clock, title: 'Trade History', desc: 'Complete audit trail.' },
            ].map((item, i) => (
              <motion.div key={i} {...stagger} transition={{ delay: i * 0.06 }} className="glass-card glass-card-hover rounded-xl p-4 sm:p-5 group">
                <item.icon size={18} className="text-cyan-glow mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="text-[13px] sm:text-sm font-semibold mb-1">{item.title}</h3>
                <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TOP MIDDLEMEN ===== */}
      {topMiddlemen.length > 0 && (
        <section className="py-16 sm:py-24 px-5">
          <div className="max-w-5xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-10 sm:mb-16">
              <h2 className="text-2xl sm:text-4xl font-bold font-poppins mb-3">
                Top Verified <span className="gradient-text">Middlemen</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-400 max-w-md mx-auto">Our highest-rated and most trusted traders.</p>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {topMiddlemen.map((mm, i) => {
                const username = mm.profile?.nickname || mm.profile?.username || 'Middleman';
                return (
                  <motion.div key={mm.id} {...stagger} transition={{ delay: i * 0.1 }} onClick={() => setPage('search')} className="glass-card glass-card-hover rounded-2xl p-4 sm:p-5 cursor-pointer group active:scale-[0.98] transition-transform">
                    <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
                      <div className="relative flex-shrink-0">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-cyan-glow/20 to-blue-electric/20 border border-cyan-glow/30 flex items-center justify-center text-sm sm:text-lg font-bold text-cyan-glow overflow-hidden">
                          {mm.profile?.avatar_url ? <img src={mm.profile.avatar_url} alt="" className="w-full h-full object-cover" /> : username.charAt(0)}
                        </div>
                        <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-dark-700 ${
                          mm.presence === 'online' ? 'bg-green-success' : mm.presence === 'busy' ? 'bg-yellow-warn' : mm.presence === 'in-trade' ? 'bg-blue-electric' : 'bg-gray-500'
                        }`} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-[13px] sm:text-sm font-semibold truncate">{username}</span>
                          <CheckCircle size={12} className="text-cyan-glow flex-shrink-0" />
                        </div>
                        <span className={`text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                          mm.verification_level === 'official' ? 'bg-cyan-glow/10 text-cyan-glow' : 'bg-blue-electric/10 text-blue-electric'
                        }`}>
                          {mm.verification_level.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-1.5 text-[11px] sm:text-xs text-gray-400">
                      <div className="flex justify-between">
                        <span>Trust</span>
                        <span className="text-white font-semibold">{mm.trust_score}%</span>
                      </div>
                      <div className="w-full h-1 bg-dark-500 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-glow to-blue-electric rounded-full" style={{ width: `${mm.trust_score}%` }} />
                      </div>
                      <div className="flex justify-between pt-0.5">
                        <span>{mm.deals_completed} deals</span>
                        <span className="flex items-center gap-0.5">
                          <Star size={10} className="text-yellow-warn fill-yellow-warn" />
                          {mm.profile?.review_count || 0}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div {...fadeUp} className="text-center mt-8">
              <button onClick={() => setPage('search')} className="px-5 py-2.5 text-sm font-medium text-cyan-glow bg-cyan-glow/5 border border-cyan-glow/10 rounded-xl hover:bg-cyan-glow/10 transition-all active:scale-95 inline-flex items-center gap-2">
                View All Middlemen <ArrowRight size={14} />
              </button>
            </motion.div>
          </div>
        </section>
      )}

      {/* ===== GLOBAL REGIONS ===== */}
      <section className="py-16 sm:py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold font-poppins mb-3">
              Global <span className="gradient-text">Coverage</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { region: 'North America', flag: '🌎', count: 6 },
              { region: 'Europe', flag: '🌍', count: 8 },
              { region: 'Asia', flag: '🌏', count: 5 },
              { region: 'South America', flag: '🌎', count: 3 },
              { region: 'Middle East', flag: '🕌', count: 2 },
              { region: 'Oceania', flag: '🏝️', count: 2 },
              { region: 'Africa', flag: '🌍', count: 2 },
              { region: 'CIS', flag: '🏔️', count: 3 },
            ].map((r, i) => (
              <motion.div key={i} {...stagger} transition={{ delay: i * 0.04 }} className="glass-card glass-card-hover rounded-xl p-3 sm:p-4 text-center cursor-pointer active:scale-95 transition-transform" onClick={() => setPage('search')}>
                <div className="text-xl sm:text-2xl mb-1">{r.flag}</div>
                <div className="text-[12px] sm:text-sm font-medium">{r.region}</div>
                <div className="text-[10px] sm:text-xs text-gray-500 mt-0.5">{r.count} middlemen</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LIVE STATS ===== */}
      <section className="py-16 sm:py-24 px-5">
        <div className="max-w-3xl mx-auto">
          <motion.div {...fadeUp} className="glass-card rounded-2xl p-6 sm:p-10">
            <h2 className="text-xl sm:text-2xl font-bold font-poppins mb-6 sm:mb-8 text-center">
              Live Platform <span className="gradient-text">Stats</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
              {[
                { value: '12,847', label: 'Users', color: 'text-white' },
                { value: '4,821', label: 'Trades', color: 'text-cyan-glow' },
                { value: '99.7%', label: 'Success', color: 'text-green-success' },
                { value: '< 3 min', label: 'Avg Response', color: 'text-blue-glow' },
              ].map((s, i) => (
                <motion.div key={i} {...stagger} transition={{ delay: i * 0.1 }}>
                  <div className={`text-xl sm:text-3xl font-bold ${s.color}`}>{s.value}</div>
                  <div className="text-[10px] sm:text-xs text-gray-500 mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== SAFETY ===== */}
      <section className="py-16 sm:py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold font-poppins mb-3">
              Safety <span className="gradient-text">Features</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-5">
            {[
              { title: 'Moderated Communications', desc: 'All chats may be reviewed by moderators for scam prevention. No hidden conversations.', icon: Eye },
              { title: 'Scam Report System', desc: 'Report suspicious users with evidence. Our team investigates every report within 24 hours.', icon: Shield },
              { title: 'Identity Verification', desc: 'Middlemen undergo thorough verification including BMGO ID checks and reputation review.', icon: Award },
              { title: 'Strike & Ban System', desc: 'Automated and manual strike system. Three strikes lead to permanent ban.', icon: Lock },
            ].map((item, i) => (
              <motion.div key={i} {...stagger} transition={{ delay: i * 0.08 }} className="glass-card glass-card-hover rounded-2xl p-5 sm:p-7">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-glow/10 border border-cyan-glow/20 flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-cyan-glow" />
                  </div>
                  <div>
                    <h3 className="text-[14px] sm:text-base font-semibold mb-1.5">{item.title}</h3>
                    <p className="text-[12px] sm:text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-16 sm:py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold font-poppins mb-3">
              What Traders <span className="gradient-text">Say</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-3 sm:gap-5">
            {[
              { name: 'DiamondKing', region: 'NA', text: 'MIDMAN CENTER saved me from a scam. The moderated chat system caught a fake trader instantly.', rating: 5 },
              { name: 'ProPlayer_JP', region: 'Asia', text: 'Best middleman platform for BMGO. Fast, secure, and the trust scores actually mean something.', rating: 5 },
              { name: 'GemTrader_EU', region: 'EU', text: "I've completed 50+ trades here. Never had a single issue. The escrow system is bulletproof.", rating: 5 },
            ].map((t, i) => (
              <motion.div key={i} {...stagger} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl p-5 sm:p-6">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={12} className="text-yellow-warn fill-yellow-warn" />
                  ))}
                </div>
                <p className="text-[12px] sm:text-sm text-gray-300 mb-4 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-glow/20 to-blue-electric/20 flex items-center justify-center text-[10px] font-bold text-cyan-glow">{t.name.charAt(0)}</div>
                  <div>
                    <div className="text-[12px] sm:text-sm font-medium">{t.name}</div>
                    <div className="text-[10px] text-gray-500">{t.region}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-16 sm:py-24 px-5">
        <div className="max-w-2xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold font-poppins mb-3">
              <span className="gradient-text">FAQ</span>
            </h2>
          </motion.div>
          <div className="space-y-3">
            {[
              { q: 'What is MIDMAN CENTER?', a: 'A trusted moderated middleman marketplace for Blockman GO players. We connect traders with verified middlemen.' },
              { q: 'Are chats private?', a: 'No. All chats may be reviewed by moderators and admins for scam prevention and platform safety.' },
              { q: 'How do middlemen get verified?', a: 'Middlemen must apply and undergo manual verification including BMGO ID checks and a probation period.' },
              { q: 'What are middleman fees?', a: 'Each middleman sets their own fee (typically 2-5%). Fees are displayed on their profile.' },
              { q: 'How do I report a scam?', a: 'Use the Report button on any profile or in chat. Provide evidence and our team investigates within 24 hours.' },
              { q: 'Is MIDMAN CENTER free?', a: 'Creating an account and browsing is free. Middlemen charge a small fee per trade.' },
            ].map((item, i) => (
              <motion.div key={i} {...stagger} transition={{ delay: i * 0.04 }} className="glass-card rounded-xl p-4 sm:p-5">
                <h3 className="font-semibold text-[13px] sm:text-sm mb-1.5 text-white">{item.q}</h3>
                <p className="text-[12px] sm:text-sm text-gray-400 leading-relaxed">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 sm:py-24 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-2xl sm:text-4xl font-bold font-poppins mb-4 sm:mb-6">
              Ready to Trade <span className="gradient-text">Securely</span>?
            </h2>
            <p className="text-sm text-gray-400 mb-6 sm:mb-8 max-w-md mx-auto leading-relaxed">
              Join thousands of Blockman GO traders who trust MIDMAN CENTER.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={() => setPage('register')} className="px-6 py-3 bg-gradient-to-r from-cyan-glow/20 to-blue-electric/20 text-cyan-glow border border-cyan-glow/20 rounded-xl font-semibold text-sm transition-all active:scale-95 inline-flex items-center justify-center gap-2">
                Get Started Free <ArrowRight size={16} />
              </button>
              <button onClick={() => setPage('search')} className="px-6 py-3 bg-white/5 text-white border border-white/10 rounded-xl font-semibold text-sm transition-all active:scale-95">
                Browse Middlemen
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-white/5 py-8 sm:py-12 px-5 mb-16 md:mb-0">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Logo size="sm" />
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-[11px] sm:text-xs text-gray-500">
              <button onClick={() => setPage('home')} className="hover:text-white transition-colors">Home</button>
              <button onClick={() => setPage('search')} className="hover:text-white transition-colors">Find Middlemen</button>
              <button onClick={() => setPage('register')} className="hover:text-white transition-colors">Get Started</button>
            </div>
            <div className="text-[11px] sm:text-xs text-gray-600">
              <span className="gradient-text font-medium">astro</span>
            </div>
          </div>
          <div className="neon-line mt-6 mb-4" />
          <p className="text-center text-[10px] sm:text-xs text-gray-600">
            © 2025 MIDMAN CENTER. Not affiliated with Blockman GO.
          </p>
        </div>
      </footer>
    </div>
  );
}
