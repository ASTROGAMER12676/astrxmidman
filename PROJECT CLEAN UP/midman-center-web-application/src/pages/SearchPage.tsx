import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSupabaseStore, type MiddlemanProfileWithUser } from '../store/useSupabaseStore';
import { Search, Filter, X, CheckCircle, MapPin, Globe, Clock, TrendingUp, MessageSquare, SlidersHorizontal } from 'lucide-react';

function MiddlemanCard({ mm, onClick }: { mm: MiddlemanProfileWithUser; onClick: () => void }) {
  const username = mm.profile?.nickname || mm.profile?.username || 'Middleman';
  const region = mm.profile?.region || 'Unknown';
  const presenceColor: Record<string, string> = { online: 'bg-green-success', busy: 'bg-yellow-warn', 'in-trade': 'bg-blue-electric', offline: 'bg-gray-500' };
  const presenceText: Record<string, string> = { online: 'Online', busy: 'Busy', 'in-trade': 'In Trade', offline: 'Offline' };
  const verColors: Record<string, string> = { official: 'bg-cyan-glow/10 text-cyan-glow border-cyan-glow/20', elite: 'bg-blue-electric/10 text-blue-electric border-blue-electric/20', verified: 'bg-green-success/10 text-green-success border-green-success/20', pending: 'bg-yellow-warn/10 text-yellow-warn border-yellow-warn/20', suspended: 'bg-red-danger/10 text-red-danger border-red-danger/20', banned: 'bg-red-danger/10 text-red-danger border-red-danger/20' };

  return (
    <motion.div layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} onClick={onClick} className="glass-card glass-card-hover rounded-xl p-4 sm:p-5 cursor-pointer transition-all active:scale-[0.99]">
      <div className="flex items-start gap-3">
        <div className="relative flex-shrink-0">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-glow/20 to-blue-electric/20 border border-cyan-glow/20 flex items-center justify-center text-lg font-bold text-cyan-glow overflow-hidden">
            {mm.profile?.avatar_url ? <img src={mm.profile.avatar_url} alt="" className="w-full h-full object-cover" /> : username.charAt(0)}
          </div>
          <div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-dark-700 ${presenceColor[mm.presence] || 'bg-gray-500'}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3 className="text-[13px] sm:text-sm font-semibold truncate">{username}</h3>
            {['official', 'elite', 'verified'].includes(mm.verification_level) && <CheckCircle size={13} className="text-cyan-glow flex-shrink-0" />}
            <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-medium ${verColors[mm.verification_level] || ''}`}>{mm.verification_level.toUpperCase()}</span>
          </div>
          <div className="flex items-center gap-2.5 mt-1 text-[10px] sm:text-[11px] text-gray-500 flex-wrap">
            <span className="flex items-center gap-0.5"><MapPin size={10} />{region}</span>
            <span className="flex items-center gap-0.5"><Globe size={10} />{mm.languages.slice(0, 2).join(', ')}</span>
            <span className={`flex items-center gap-0.5 ${mm.presence === 'online' ? 'text-green-success' : ''}`}><span className={`w-1.5 h-1.5 rounded-full ${presenceColor[mm.presence]}`} />{presenceText[mm.presence]}</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2 mt-3">
        {[
          { label: 'Trust', value: `${mm.trust_score}%`, color: 'text-cyan-glow' },
          { label: 'Deals', value: mm.deals_completed.toLocaleString(), color: '' },
          { label: 'Reviews', value: mm.profile?.review_count || 0, color: '' },
          { label: 'Fee', value: `${mm.fee_percentage}%`, color: '' },
        ].map((s, i) => (
          <div key={i} className="text-center p-1.5 bg-dark-800/50 rounded-lg">
            <div className="text-[9px] text-gray-500">{s.label}</div>
            <div className={`text-[12px] sm:text-sm font-bold ${s.color}`}>{s.value}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5 text-[10px] text-gray-500">
        <div className="flex gap-3"><span className="flex items-center gap-0.5"><Clock size={10} />{mm.response_speed}</span><span className="flex items-center gap-0.5"><TrendingUp size={10} />{mm.success_rate}%</span></div>
        <span className="flex items-center gap-0.5 text-cyan-glow"><MessageSquare size={11} />Contact</span>
      </div>
    </motion.div>
  );
}

export default function SearchPage() {
  const { middlemen, searchQuery, setSearchQuery, filters, setFilter, resetFilters, setPage, createChat, isAuthenticated } = useSupabaseStore();
  const [showFilters, setShowFilters] = useState(false);
  const [selectedMM, setSelectedMM] = useState<MiddlemanProfileWithUser | null>(null);

  const filtered = middlemen.filter(mm => {
    const username = mm.profile?.username || mm.profile?.nickname || '';
    if (searchQuery && !username.toLowerCase().includes(searchQuery.toLowerCase()) && !(mm.bmgo_id || '').toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (filters.region !== 'all' && mm.profile?.region !== filters.region) return false;
    if (filters.status !== 'all' && mm.presence !== filters.status) return false;
    if (filters.verification !== 'all' && mm.verification_level !== filters.verification) return false;
    if (filters.language !== 'all' && !mm.languages.some(l => l.toLowerCase() === filters.language.toLowerCase())) return false;
    return true;
  }).sort((a, b) => {
    switch (filters.sortBy) {
      case 'trust': return b.trust_score - a.trust_score;
      case 'deals': return b.deals_completed - a.deals_completed;
      case 'fee': return a.fee_percentage - b.fee_percentage;
      default: return b.trust_score - a.trust_score;
    }
  });

  const handleStartChat = async () => {
    if (!selectedMM || !isAuthenticated) { setPage('login'); return; }
    const chatId = await createChat(selectedMM.user_id);
    if (chatId) { setSelectedMM(null); setPage('chat'); }
  };

  return (
    <div className="min-h-screen pt-16 pb-20 md:pb-8 px-3 sm:px-5">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
          <h1 className="text-xl sm:text-3xl font-bold font-poppins mb-1">Find <span className="gradient-text">Middlemen</span></h1>
          <p className="text-[12px] sm:text-sm text-gray-500">Browse by region, rating, and availability.</p>
        </motion.div>

        {/* Search */}
        <div className="flex gap-2 mb-4">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input type="text" placeholder="Search username or BMGO ID..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-3 py-3 bg-dark-700 border border-white/5 rounded-xl text-sm focus:outline-none focus:border-cyan-glow/30 placeholder:text-gray-600" />
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-medium transition-all active:scale-95 ${showFilters ? 'bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/20' : 'bg-dark-700 border border-white/5 text-gray-400'}`}>
            <SlidersHorizontal size={15} />
          </button>
        </div>

        {/* Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-4 overflow-hidden">
              <div className="glass-card rounded-xl p-4">
                <div className="flex justify-between mb-3"><h3 className="text-[12px] font-semibold flex items-center gap-1.5"><Filter size={12} />Filters</h3><button onClick={resetFilters} className="text-[10px] text-gray-500 active:text-cyan-glow">Reset</button></div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                  {[
                    { key: 'region', label: 'Region', options: [{ v: 'all', l: 'All' }, ...['North America', 'Europe', 'Asia', 'South America', 'Middle East', 'Oceania', 'Africa'].map(r => ({ v: r, l: r }))] },
                    { key: 'status', label: 'Status', options: [{ v: 'all', l: 'All' }, { v: 'online', l: 'Online' }, { v: 'busy', l: 'Busy' }, { v: 'in-trade', l: 'In Trade' }, { v: 'offline', l: 'Offline' }] },
                    { key: 'verification', label: 'Level', options: [{ v: 'all', l: 'All' }, { v: 'official', l: 'Official' }, { v: 'elite', l: 'Elite' }, { v: 'verified', l: 'Verified' }, { v: 'pending', l: 'Pending' }] },
                    { key: 'language', label: 'Language', options: [{ v: 'all', l: 'All' }, ...['English', 'Spanish', 'German', 'French', 'Mandarin', 'Japanese', 'Portuguese', 'Arabic', 'Russian'].map(l => ({ v: l, l }))] },
                    { key: 'sortBy', label: 'Sort', options: [{ v: 'trust', l: 'Trust' }, { v: 'deals', l: 'Deals' }, { v: 'fee', l: 'Fee ↓' }] },
                  ].map(f => (
                    <div key={f.key}>
                      <label className="text-[9px] text-gray-500 uppercase block mb-0.5">{f.label}</label>
                      <select value={(filters as any)[f.key]} onChange={e => setFilter(f.key, e.target.value)} className="w-full py-1.5 px-2 bg-dark-800 border border-white/5 rounded-lg text-[11px] focus:outline-none appearance-none text-gray-300">
                        {f.options.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="text-[10px] text-gray-500 mb-3">{filtered.length} found · sorted by {filters.sortBy}</div>

        <div className="grid gap-3">
          <AnimatePresence>{filtered.map(mm => <MiddlemanCard key={mm.id} mm={mm} onClick={() => setSelectedMM(mm)} />)}</AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16"><Search size={40} className="text-gray-700 mx-auto mb-3" /><h3 className="text-base font-semibold mb-1">No middlemen found</h3><p className="text-[12px] text-gray-500">Try adjusting your filters.</p></div>
        )}

        {/* Detail Modal */}
        <AnimatePresence>
          {selectedMM && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedMM(null)}>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} onClick={e => e.stopPropagation()} className="glass-card rounded-t-2xl sm:rounded-2xl p-5 sm:p-7 w-full sm:max-w-lg max-h-[85vh] overflow-y-auto safe-bottom">
                <div className="flex justify-between mb-5"><h2 className="text-base sm:text-lg font-bold">Middleman Profile</h2><button onClick={() => setSelectedMM(null)} className="p-2 rounded-lg active:bg-white/5"><X size={18} /></button></div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-glow/20 to-blue-electric/20 border border-cyan-glow/20 flex items-center justify-center text-xl font-bold text-cyan-glow overflow-hidden">
                    {selectedMM.profile?.avatar_url ? <img src={selectedMM.profile.avatar_url} alt="" className="w-full h-full object-cover" /> : (selectedMM.profile?.nickname || 'M').charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5"><h3 className="text-lg font-bold">{selectedMM.profile?.nickname || selectedMM.profile?.username}</h3>{['official', 'elite'].includes(selectedMM.verification_level) && <CheckCircle size={16} className="text-cyan-glow" />}</div>
                    <p className="text-[12px] text-gray-500">{selectedMM.bmgo_id} · {selectedMM.profile?.region}</p>
                  </div>
                </div>
                <p className="text-[13px] text-gray-400 mb-5 leading-relaxed">{selectedMM.about || 'No description.'}</p>
                <div className="grid grid-cols-3 gap-2 mb-5">
                  {[
                    { l: 'Trust', v: `${selectedMM.trust_score}%`, c: 'text-cyan-glow' },
                    { l: 'Deals', v: selectedMM.deals_completed, c: '' },
                    { l: 'Success', v: `${selectedMM.success_rate}%`, c: 'text-green-success' },
                    { l: 'Reviews', v: selectedMM.profile?.review_count || 0, c: 'text-yellow-warn' },
                    { l: 'Fee', v: `${selectedMM.fee_percentage}%`, c: '' },
                    { l: 'Response', v: selectedMM.response_speed, c: 'text-blue-glow' },
                  ].map((s, i) => <div key={i} className="bg-dark-800/50 rounded-lg p-2.5 text-center"><div className="text-[9px] text-gray-500 uppercase mb-0.5">{s.l}</div><div className={`text-[13px] font-bold ${s.c}`}>{s.v}</div></div>)}
                </div>
                <div className="space-y-2 mb-5 text-[11px] text-gray-400">
                  <div className="flex items-center gap-1.5"><Globe size={12} />Languages: {selectedMM.languages.join(', ')}</div>
                  <div className="flex items-center gap-1.5"><Clock size={12} />{selectedMM.availability}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={handleStartChat} className="flex-1 py-3 bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/20 rounded-xl font-semibold text-sm active:scale-95 flex items-center justify-center gap-2"><MessageSquare size={16} />Start Chat</button>
                  <button onClick={() => { setSelectedMM(null); setPage('tickets'); }} className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl font-semibold text-sm active:scale-95">Create Trade</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
