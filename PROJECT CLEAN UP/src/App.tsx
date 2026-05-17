import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSupabaseStore } from './store/useSupabaseStore';
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import SearchPage from './pages/SearchPage';
import ChatPage from './pages/ChatPage';
import TicketsPage from './pages/TicketsPage';
import ProfilePage from './pages/ProfilePage';
import NotificationsPage from './pages/NotificationsPage';
import AdminPage from './pages/AdminPage';
import { Loader2, AlertTriangle } from 'lucide-react';

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-900">
      <div className="text-center">
        <Loader2 size={40} className="text-cyan-glow animate-spin mx-auto mb-4" />
        <p className="text-sm text-gray-500">Loading MIDMAN CENTER...</p>
      </div>
    </div>
  );
}



function AppContent() {
  const { currentPage, isAuthenticated, impersonatingUser } = useSupabaseStore();

  const renderPage = () => {
    const protectedPages = ['chat', 'tickets', 'profile', 'notifications', 'admin'];
    if (protectedPages.includes(currentPage) && !isAuthenticated) {
      return <AuthPage mode="login" />;
    }

    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'login':
        return <AuthPage mode="login" />;
      case 'register':
        return <AuthPage mode="register" />;
      case 'search':
        return <SearchPage />;
      case 'chat':
        return <ChatPage />;
      case 'tickets':
        return <TicketsPage />;
      case 'profile':
        return <ProfilePage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'admin':
        return <AdminPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <>
      {/* Impersonation Banner */}
      {impersonatingUser && (
        <motion.div
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          className="fixed top-0 left-0 right-0 z-[60] bg-yellow-warn/90 text-dark-900 text-center py-2 px-4 text-sm font-medium flex items-center justify-center gap-2"
        >
          <AlertTriangle size={16} />
          <span>Viewing as: <strong>{impersonatingUser.nickname || impersonatingUser.username}</strong></span>
          <button
            onClick={() => useSupabaseStore.getState().stopImpersonation()}
            className="ml-4 px-3 py-0.5 bg-dark-900 text-white rounded text-xs hover:bg-dark-800"
          >
            Exit View
          </button>
        </motion.div>
      )}
      
      <AnimatePresence mode="wait">
        <PageWrapper key={currentPage}>
          {renderPage()}
        </PageWrapper>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  const { initAuth, authLoading } = useSupabaseStore();
  useEffect(() => {
    initAuth();
  }, [initAuth]);

  if (authLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className={`min-h-screen bg-dark-900 text-white font-inter relative ${useSupabaseStore.getState().impersonatingUser ? 'pt-10' : ''}`}>
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        <AppContent />
      </main>
    </div>
  );
}
