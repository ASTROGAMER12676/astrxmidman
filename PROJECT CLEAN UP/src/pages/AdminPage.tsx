import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSupabaseStore } from '../store/useSupabaseStore';
import { LayoutDashboard, Users, Shield, FileText, AlertTriangle, CheckCircle, XCircle, Eye, Clock, TrendingUp, MessageSquare, Activity, ChevronRight, Search } from 'lucide-react';

type AdminTab = 'overview' | 'users' | 'middlemen' | 'reports' | 'logs' | 'chats' | 'tickets';

export default function AdminPage() {
  const { middlemen, reports, adminLogs, tickets, chats, profile, allProfiles, updateMiddlemanVerification, impersonateUser, fetchAllProfiles, updateUserRole } = useSupabaseStore();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => { fetchAllProfiles(); }, [fetchAllProfiles]);

  if (!profile || (profile.role !== 'admin' && profile.role !== 'moderator')) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-5">
        <div className="text-center">
          <Shield size={40} className="text-red-danger mx-auto mb-3" />
          <h2 className="text-lg font-bold mb-1">Access Denied</h2>
          <p className="text-[12px] text-gray-500">You don't have permission to access this area.</p>
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: React.ElementType; count?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users, count: allProfiles.length },
    { id: 'middlemen', label: 'Middlemen', icon: Shield },
    { id: 'reports', label: 'Reports', icon: AlertTriangle, count: reports.filter(r => r.status === 'open').length },
    { id: 'tickets', label: 'Tickets', icon: FileText },
    { id: 'chats', label: 'Chats', icon: MessageSquare },
    { id: 'logs', label: 'Logs', icon: Activity },
  ];

  const filteredUsers = allProfiles.filter(u =>
    !searchQuery || u.username?.toLowerCase().includes(searchQuery.toLowerCase()) || u.nickname?.toLowerCase().includes(searchQuery.toLowerCase()) || u.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-16 pb-20 md:pb-8 px-3 sm:px-5">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
          <h1 className="text-xl sm:text-3xl font-bold font-poppins mb-1">Admin <span className="gradient-text">Dashboard</span></h1>
          <p className="text-[12px] sm:text-sm text-gray-500">Manage users, middlemen, reports.</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex items-center gap-1.5 mb-5 overflow-x-auto pb-2 hide-scrollbar -mx-3 px-3">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all active:scale-95 ${
              activeTab === tab.id ? 'bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/20' : 'bg-dark-700 text-gray-400 border border-transparent'
            }`}>
              <tab.icon size={13} />{tab.label}
              {(tab.count ?? 0) > 0 && <span className="w-4 h-4 bg-red-danger/20 text-red-danger rounded-full text-[9px] flex items-center justify-center font-bold">{tab.count}</span>}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <motion.div key="ov" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                {[
                  { label: 'Users', value: allProfiles.length, icon: Users, color: 'text-white' },
                  { label: 'Middlemen', value: middlemen.filter(m => m.verification_level !== 'pending' && m.verification_level !== 'banned').length, icon: Shield, color: 'text-cyan-glow' },
                  { label: 'Reports', value: reports.filter(r => r.status === 'open').length, icon: AlertTriangle, color: 'text-yellow-warn' },
                  { label: 'Trades', value: tickets.length, icon: TrendingUp, color: 'text-green-success' },
                ].map((stat, i) => (
                  <div key={i} className="glass-card rounded-xl p-4">
                    <stat.icon size={16} className={stat.color} />
                    <div className={`text-xl sm:text-2xl font-bold ${stat.color} mt-2`}>{stat.value}</div>
                    <div className="text-[9px] text-gray-500 uppercase mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-4">
                <div className="glass-card rounded-xl p-4 sm:p-5">
                  <h3 className="text-[12px] font-semibold mb-3 flex items-center gap-1.5"><Clock size={13} className="text-yellow-warn" />Pending Approvals</h3>
                  {middlemen.filter(m => m.verification_level === 'pending').map(mm => (
                    <div key={mm.id} className="flex items-center justify-between p-2.5 bg-dark-800/50 rounded-lg mb-1.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-yellow-warn/10 flex items-center justify-center text-[12px] font-bold text-yellow-warn flex-shrink-0">{(mm.profile?.nickname || 'M').charAt(0)}</div>
                        <div className="min-w-0"><p className="text-[12px] font-medium truncate">{mm.profile?.nickname || mm.profile?.username}</p><p className="text-[10px] text-gray-500">{mm.bmgo_id}</p></div>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <button onClick={() => updateMiddlemanVerification(mm.user_id, 'verified')} className="p-1.5 rounded-lg bg-green-success/10 text-green-success active:scale-90"><CheckCircle size={14} /></button>
                        <button onClick={() => updateMiddlemanVerification(mm.user_id, 'banned')} className="p-1.5 rounded-lg bg-red-danger/10 text-red-danger active:scale-90"><XCircle size={14} /></button>
                      </div>
                    </div>
                  )) || <p className="text-[12px] text-gray-500 text-center py-3">No pending</p>}
                </div>

                <div className="glass-card rounded-xl p-4 sm:p-5">
                  <h3 className="text-[12px] font-semibold mb-3 flex items-center gap-1.5"><AlertTriangle size={13} className="text-red-danger" />Recent Reports</h3>
                  {reports.filter(r => r.status === 'open' || r.status === 'investigating').slice(0, 4).map(report => (
                    <div key={report.id} className="p-2.5 bg-dark-800/50 rounded-lg mb-1.5">
                      <div className="flex justify-between mb-1"><span className="text-[12px] font-medium text-red-danger">{report.reason}</span><span className="text-[9px] px-1.5 py-0.5 rounded-full bg-red-danger/10 text-red-danger">{report.status.toUpperCase()}</span></div>
                      <p className="text-[11px] text-gray-400 truncate">{report.description}</p>
                      <div className="text-[10px] text-gray-500 mt-1">{report.reporter?.nickname} → {report.target?.nickname}</div>
                    </div>
                  ))}
                  {reports.filter(r => r.status === 'open').length === 0 && <p className="text-[12px] text-gray-500 text-center py-3">No open reports</p>}
                </div>
              </div>
            </motion.div>
          )}

          {/* USERS */}
          {activeTab === 'users' && (
            <motion.div key="us" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="relative mb-4">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="text" placeholder="Search users..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-9 pr-3 py-2.5 bg-dark-700 border border-white/5 rounded-lg text-sm focus:outline-none focus:border-cyan-glow/30 placeholder:text-gray-600" />
              </div>

              <div className="space-y-2">
                {filteredUsers.map(user => (
                  <div key={user.id} className="glass-card rounded-xl p-3 sm:p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-glow/20 to-blue-electric/20 flex items-center justify-center text-[11px] font-bold text-cyan-glow overflow-hidden flex-shrink-0">
                        {user.avatar_url ? <img src={user.avatar_url} alt="" className="w-full h-full object-cover" /> : (user.nickname || user.username || 'U').charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium truncate">{user.nickname || user.username}</p>
                        <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <select value={user.role} onChange={e => updateUserRole(user.id, e.target.value as any)} className="bg-dark-800 border border-white/5 rounded px-1.5 py-1 text-[10px] sm:text-xs appearance-none">
                        <option value="user">User</option>
                        <option value="middleman">MM</option>
                        <option value="moderator">Mod</option>
                        <option value="admin">Admin</option>
                      </select>
                      <button onClick={() => impersonateUser(user.id)} className="p-1.5 rounded-lg bg-cyan-glow/10 text-cyan-glow active:scale-90" title="View as"><Eye size={13} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* MIDDLEMEN */}
          {activeTab === 'middlemen' && (
            <motion.div key="mm" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="space-y-2">
                {middlemen.map(mm => (
                  <div key={mm.id} className="glass-card rounded-xl p-3 sm:p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-glow/20 to-blue-electric/20 flex items-center justify-center text-[11px] font-bold text-cyan-glow flex-shrink-0">{(mm.profile?.nickname || 'M').charAt(0)}</div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium truncate">{mm.profile?.nickname || mm.profile?.username}</p>
                        <p className="text-[10px] text-gray-500">{mm.bmgo_id} · Trust: {mm.trust_score}% · {mm.deals_completed} deals</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <select value={mm.verification_level} onChange={e => updateMiddlemanVerification(mm.user_id, e.target.value)} className="bg-dark-800 border border-white/5 rounded px-1.5 py-1 text-[10px] sm:text-xs appearance-none">
                        <option value="pending">Pending</option>
                        <option value="verified">Verified</option>
                        <option value="elite">Elite</option>
                        <option value="official">Official</option>
                        <option value="suspended">Suspended</option>
                        <option value="banned">Banned</option>
                      </select>
                      <button onClick={() => impersonateUser(mm.user_id)} className="p-1.5 rounded-lg bg-cyan-glow/10 text-cyan-glow active:scale-90"><Eye size={13} /></button>
                    </div>
                  </div>
                ))}
                {middlemen.length === 0 && <p className="text-center py-10 text-gray-500 text-[13px]">No middlemen found</p>}
              </div>
            </motion.div>
          )}

          {/* REPORTS */}
          {activeTab === 'reports' && (
            <motion.div key="rp" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="space-y-2">
                {reports.map(report => (
                  <div key={report.id} className="glass-card rounded-xl p-4">
                    <div className="flex justify-between mb-2"><span className="text-[13px] font-semibold flex items-center gap-1.5"><AlertTriangle size={13} className="text-red-danger" />{report.reason}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${report.status === 'open' ? 'bg-red-danger/10 text-red-danger' : report.status === 'investigating' ? 'bg-yellow-warn/10 text-yellow-warn' : 'bg-green-success/10 text-green-success'}`}>{report.status.toUpperCase()}</span>
                    </div>
                    <p className="text-[12px] text-gray-400 mb-2 leading-relaxed">{report.description}</p>
                    <div className="flex justify-between text-[10px] text-gray-500">
                      <span>By {report.reporter?.nickname} → {report.target?.nickname}</span>
                      <span>{new Date(report.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
                {reports.length === 0 && <p className="text-center py-10 text-gray-500 text-[13px]">No reports</p>}
              </div>
            </motion.div>
          )}

          {/* TICKETS */}
          {activeTab === 'tickets' && (
            <motion.div key="tk" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="space-y-2">
                {tickets.map(t => (
                  <div key={t.id} className="glass-card rounded-xl p-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2"><span className="text-[11px] font-mono text-gray-400">#{t.id.slice(-4)}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${t.status === 'completed' ? 'bg-green-success/10 text-green-success' : t.status === 'disputed' ? 'bg-red-danger/10 text-red-danger' : 'bg-yellow-warn/10 text-yellow-warn'}`}>{t.status.toUpperCase()}</span>
                      </div>
                      <p className="text-[12px] mt-0.5 truncate">{t.buyer?.nickname} ↔ {t.seller?.nickname} · <span className="text-cyan-glow">{t.middleman?.nickname}</span></p>
                    </div>
                    <span className="text-[11px] text-cyan-glow font-medium whitespace-nowrap">{t.amount}</span>
                  </div>
                ))}
                {tickets.length === 0 && <p className="text-center py-10 text-gray-500 text-[13px]">No tickets</p>}
              </div>
            </motion.div>
          )}

          {/* CHATS */}
          {activeTab === 'chats' && (
            <motion.div key="ch" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="glass-card rounded-xl p-3 mb-4 flex items-center gap-2 text-[12px] text-yellow-warn"><Eye size={14} />Admin Chat Review — All conversations visible for moderation.</div>
              <div className="space-y-2">
                {chats.map(chat => (
                  <div key={chat.id} className="glass-card rounded-xl p-3 flex items-center justify-between active:scale-[0.99] transition-transform">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MessageSquare size={15} className="text-gray-400 flex-shrink-0" />
                      <div className="min-w-0"><p className="text-[12px] font-medium truncate">{chat.participant_one_profile?.nickname} ↔ {chat.participant_two_profile?.nickname}</p><p className="text-[10px] text-gray-500 truncate">{chat.last_message}</p></div>
                    </div>
                    <ChevronRight size={13} className="text-gray-600 flex-shrink-0" />
                  </div>
                ))}
                {chats.length === 0 && <p className="text-center py-10 text-gray-500 text-[13px]">No chats</p>}
              </div>
            </motion.div>
          )}

          {/* LOGS */}
          {activeTab === 'logs' && (
            <motion.div key="lg" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="space-y-2">
                {adminLogs.map(log => (
                  <div key={log.id} className="glass-card rounded-xl p-3 flex items-center gap-3">
                    <Shield size={14} className="text-blue-electric flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[12px] font-medium">{log.admin?.nickname || 'System'}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${log.action.includes('Ban') ? 'bg-red-danger/10 text-red-danger' : log.action.includes('Approved') ? 'bg-green-success/10 text-green-success' : 'bg-yellow-warn/10 text-yellow-warn'}`}>{log.action}</span>
                      </div>
                      <p className="text-[10px] text-gray-500 truncate mt-0.5">{log.reason} → {log.target?.nickname || '—'}</p>
                    </div>
                    <span className="text-[9px] text-gray-600 whitespace-nowrap flex-shrink-0">{new Date(log.created_at).toLocaleDateString()}</span>
                  </div>
                ))}
                {adminLogs.length === 0 && <p className="text-center py-10 text-gray-500 text-[13px]">No logs</p>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
