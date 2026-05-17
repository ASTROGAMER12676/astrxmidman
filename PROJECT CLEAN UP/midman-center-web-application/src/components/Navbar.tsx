import { motion, AnimatePresence } from 'framer-motion';
import { useSupabaseStore } from '../store/useSupabaseStore';
import Logo from './Logo';
import { Bell, Menu, X, LogOut, Shield, MessageSquare, Search, User, LayoutDashboard, FileText, Home } from 'lucide-react';

export default function Navbar() {
  const { 
    isAuthenticated, profile, mobileMenuOpen, setMobileMenuOpen, 
    setPage, currentPage, notifications, signOut 
  } = useSupabaseStore();
  
  const unreadCount = notifications.filter(n => !n.is_read).length;

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Find Middlemen', icon: Search },
    ...(isAuthenticated ? [
      { id: 'chat', label: 'Messages', icon: MessageSquare },
      { id: 'tickets', label: 'Trades', icon: FileText },
      { id: 'profile', label: 'Profile', icon: User },
    ] : []),
    ...(isAuthenticated && (profile?.role === 'admin' || profile?.role === 'moderator') ? [
      { id: 'admin', label: 'Admin', icon: LayoutDashboard },
    ] : []),
  ];

  const handleSignOut = async () => {
    await signOut();
    setPage('home');
  };

  return (
    <>
      {/* Top Nav */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/5 safe-top"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <button onClick={() => setPage('home')} className="flex-shrink-0 active:scale-95 transition-transform">
              <Logo size="sm" />
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setPage(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentPage === item.id
                      ? 'text-cyan-glow bg-cyan-glow/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <item.icon size={16} />
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => setPage('notifications')}
                    className="relative p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all active:scale-95"
                  >
                    <Bell size={18} />
                    {unreadCount > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-0.5 right-0.5 w-4 h-4 bg-red-danger rounded-full text-[9px] flex items-center justify-center font-bold"
                      >
                        {unreadCount}
                      </motion.span>
                    )}
                  </button>
                  <div className="hidden md:flex items-center gap-2 pl-3 ml-1 border-l border-white/10">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-glow/20 to-blue-electric/20 border border-cyan-glow/30 flex items-center justify-center overflow-hidden">
                      {profile?.avatar_url ? (
                        <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xs font-bold text-cyan-glow">
                          {(profile?.nickname || profile?.username || 'U').charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col leading-none">
                      <span className="text-xs font-medium text-white truncate max-w-[100px]">{profile?.nickname || profile?.username}</span>
                      <span className="text-[10px] text-gray-500 capitalize mt-0.5">{profile?.role}</span>
                    </div>
                    <button onClick={handleSignOut} className="p-1.5 rounded-lg text-gray-500 hover:text-red-danger hover:bg-red-danger/10 transition-all ml-1">
                      <LogOut size={14} />
                    </button>
                  </div>
                </>
              ) : (
                <div className="hidden md:flex items-center gap-2">
                  <button onClick={() => setPage('login')} className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-all">
                    Sign In
                  </button>
                  <button onClick={() => setPage('register')} className="px-4 py-2 text-sm font-medium bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/20 rounded-lg hover:bg-cyan-glow/20 transition-all">
                    Get Started
                  </button>
                </div>
              )}

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all active:scale-95"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black/50 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-0 top-14 z-40 glass-card border-b border-white/5 md:hidden max-h-[70vh] overflow-y-auto"
            >
              <div className="p-3 space-y-0.5">
                {navItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => { setPage(item.id); setMobileMenuOpen(false); }}
                    className={`flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-[15px] font-medium transition-all active:scale-[0.98] ${
                      currentPage === item.id
                        ? 'text-cyan-glow bg-cyan-glow/10'
                        : 'text-gray-300 active:bg-white/5'
                    }`}
                  >
                    <item.icon size={20} />
                    {item.label}
                  </button>
                ))}

                <div className="my-2 h-px bg-white/5" />

                {!isAuthenticated ? (
                  <>
                    <button onClick={() => { setPage('login'); setMobileMenuOpen(false); }} className="flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-[15px] font-medium text-gray-300 active:bg-white/5">
                      <Shield size={20} />
                      Sign In
                    </button>
                    <button onClick={() => { setPage('register'); setMobileMenuOpen(false); }} className="flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-[15px] font-medium text-cyan-glow bg-cyan-glow/10 mt-1">
                      Get Started
                    </button>
                  </>
                ) : (
                  <button onClick={() => { handleSignOut(); setMobileMenuOpen(false); }} className="flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-[15px] font-medium text-red-danger active:bg-red-danger/10">
                    <LogOut size={20} />
                    Sign Out
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Nav */}
      {isAuthenticated && (
        <div className="fixed bottom-0 left-0 right-0 z-50 glass-card border-t border-white/5 md:hidden safe-bottom">
          <div className="flex items-center justify-around py-1.5 px-1">
            {[
              { id: 'home', icon: Home, label: 'Home' },
              { id: 'search', icon: Search, label: 'Search' },
              { id: 'chat', icon: MessageSquare, label: 'Chat' },
              { id: 'tickets', icon: FileText, label: 'Trades' },
              { id: 'profile', icon: User, label: 'Profile' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-3 rounded-xl transition-all active:scale-90 min-w-[56px] ${
                  currentPage === item.id ? 'text-cyan-glow' : 'text-gray-500'
                }`}
              >
                <item.icon size={20} strokeWidth={currentPage === item.id ? 2.5 : 1.5} />
                <span className="text-[10px] font-medium leading-none mt-0.5">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
