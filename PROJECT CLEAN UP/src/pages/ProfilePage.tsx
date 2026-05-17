import { motion } from 'framer-motion';
import { useSupabaseStore } from '../store/useSupabaseStore';
import { Shield, MapPin, Calendar, Star, Award, FileText, MessageSquare, AlertTriangle, LogOut, Edit, Globe } from 'lucide-react';

export default function ProfilePage() {
  const { profile, tickets, chats, signOut, setPage, user } = useSupabaseStore();
  if (!profile || !user) return null;

  const myTickets = tickets.filter(t => t.buyer_id === user.id || t.seller_id === user.id);
  const completedTrades = myTickets.filter(t => t.status === 'completed').length;

  return (
    <div className="min-h-screen pt-16 pb-20 md:pb-8 px-3 sm:px-5">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-5 sm:p-7 mb-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
            <div className="relative">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-cyan-glow/20 to-blue-electric/20 border border-cyan-glow/20 flex items-center justify-center text-2xl sm:text-3xl font-bold text-cyan-glow overflow-hidden">
                {profile.avatar_url ? <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" /> : (profile.nickname || profile.username || 'U').charAt(0)}
              </div>
              <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg bg-dark-600 border border-white/10 flex items-center justify-center active:scale-90"><Edit size={11} className="text-gray-400" /></button>
            </div>
            <div className="flex-1 text-center sm:text-left min-w-0">
              <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold truncate">{profile.nickname || profile.username}</h1>
                <span className="px-2 py-0.5 bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/20 rounded-full text-[10px] font-medium capitalize">{profile.role}</span>
              </div>
              <p className="text-[13px] text-gray-500 mt-0.5">@{profile.username}</p>
              <div className="flex items-center justify-center sm:justify-start gap-3 mt-3 text-[11px] sm:text-xs text-gray-400 flex-wrap">
                <span className="flex items-center gap-1"><MapPin size={11} />{profile.region}</span>
                <span className="flex items-center gap-1"><Calendar size={11} />Joined {new Date(profile.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-1 mt-1.5 text-[11px] text-gray-500">
                <Globe size={11} /><span className="truncate max-w-[180px]">{profile.email}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid grid-cols-4 gap-2 sm:gap-3 mb-4">
          {[
            { label: 'Rep', value: `${profile.reputation}%`, icon: Award, color: 'text-cyan-glow' },
            { label: 'Reviews', value: profile.review_count, icon: Star, color: 'text-yellow-warn' },
            { label: 'Trades', value: completedTrades, icon: FileText, color: 'text-green-success' },
            { label: 'Chats', value: chats.length, icon: MessageSquare, color: 'text-blue-glow' },
          ].map((stat, i) => (
            <div key={i} className="glass-card rounded-xl p-3 text-center">
              <stat.icon size={16} className={`${stat.color} mx-auto mb-1.5`} />
              <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-2xl p-4 sm:p-5 mb-4">
          <h2 className="text-[11px] font-semibold mb-3 text-gray-500 uppercase tracking-wider">Quick Actions</h2>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: 'Find MM', icon: Shield, action: () => setPage('search') },
              { label: 'Trades', icon: FileText, action: () => setPage('tickets') },
              { label: 'Chat', icon: MessageSquare, action: () => setPage('chat') },
              { label: 'Report', icon: AlertTriangle, action: () => setPage('admin') },
            ].map((item, i) => (
              <button key={i} onClick={item.action} className="flex flex-col items-center gap-1.5 p-3 bg-dark-700/50 rounded-xl active:scale-95 border border-white/[0.03] transition-all">
                <item.icon size={18} className="text-gray-400" />
                <span className="text-[10px] sm:text-xs text-gray-300">{item.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card rounded-2xl p-4 sm:p-5 mb-4">
          <h2 className="text-[11px] font-semibold mb-3 text-gray-500 uppercase tracking-wider">Recent Activity</h2>
          <div className="space-y-2">
            {myTickets.slice(0, 4).map(ticket => (
              <div key={ticket.id} className="flex items-center justify-between p-2.5 bg-dark-800/50 rounded-lg">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    ticket.status === 'completed' ? 'bg-green-success' : ticket.status === 'active' ? 'bg-blue-electric' : ticket.status === 'disputed' ? 'bg-red-danger' : ticket.status === 'pending' ? 'bg-yellow-warn' : 'bg-gray-500'
                  }`} />
                  <div className="min-w-0">
                    <p className="text-[12px] sm:text-sm font-medium truncate">{ticket.item_details}</p>
                    <p className="text-[10px] text-gray-500 truncate">with {ticket.middleman?.nickname || ticket.middleman?.username || 'Unknown'}</p>
                  </div>
                </div>
                <span className="text-[10px] text-gray-500 capitalize flex-shrink-0 ml-2">{ticket.status}</span>
              </div>
            ))}
            {myTickets.length === 0 && <p className="text-[12px] text-gray-500 text-center py-3">No recent activity</p>}
          </div>
        </motion.div>

        {/* Sign Out */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-2xl p-4 sm:p-5">
          <button onClick={signOut} className="flex items-center gap-2 px-4 py-2.5 bg-red-danger/5 text-red-danger border border-red-danger/10 rounded-xl text-sm font-medium active:scale-95 transition-all">
            <LogOut size={16} />Sign Out
          </button>
        </motion.div>
      </div>
    </div>
  );
}
