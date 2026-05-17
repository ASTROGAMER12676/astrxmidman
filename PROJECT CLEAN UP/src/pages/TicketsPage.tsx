import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSupabaseStore } from '../store/useSupabaseStore';
import { Plus, FileText, Clock, CheckCircle, AlertTriangle, XCircle, ArrowRight, X } from 'lucide-react';

const statusConfig: Record<string, { color: string; bg: string; icon: React.ElementType }> = {
  pending: { color: 'text-yellow-warn', bg: 'bg-yellow-warn/10', icon: Clock },
  active: { color: 'text-blue-electric', bg: 'bg-blue-electric/10', icon: ArrowRight },
  completed: { color: 'text-green-success', bg: 'bg-green-success/10', icon: CheckCircle },
  disputed: { color: 'text-red-danger', bg: 'bg-red-danger/10', icon: AlertTriangle },
  cancelled: { color: 'text-gray-500', bg: 'bg-gray-500/10', icon: XCircle },
};

export default function TicketsPage() {
  const { tickets, updateTicketStatus, fetchTickets, setPage } = useSupabaseStore();
  const [showCreate, setShowCreate] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => { fetchTickets(); }, [fetchTickets]);

  const filtered = tickets.filter(t => filterStatus === 'all' || t.status === filterStatus);

  return (
    <div className="min-h-screen pt-16 pb-20 md:pb-8 px-3 sm:px-5">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-5 sm:mb-8">
          <div>
            <h1 className="text-xl sm:text-3xl font-bold font-poppins mb-1">Trade <span className="gradient-text">Tickets</span></h1>
            <p className="text-[12px] sm:text-sm text-gray-500">Track all your transactions.</p>
          </div>
          <button onClick={() => setShowCreate(true)} className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/20 rounded-xl text-[12px] sm:text-sm font-medium active:scale-95 transition-all">
            <Plus size={15} /><span className="hidden sm:inline">New Ticket</span>
          </button>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 sm:gap-2 mb-4 sm:mb-6 overflow-x-auto pb-2 hide-scrollbar -mx-3 px-3">
          {['all', 'pending', 'active', 'completed', 'disputed', 'cancelled'].map(status => (
            <button key={status} onClick={() => setFilterStatus(status)} className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all active:scale-95 ${
              filterStatus === status ? 'bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/20' : 'bg-dark-700 text-gray-400 border border-transparent'
            }`}>
              {status === 'all' ? `All (${tickets.length})` : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Tickets */}
        <div className="space-y-3">
          <AnimatePresence>
            {filtered.map((ticket, i) => {
              const config = statusConfig[ticket.status];
              const StatusIcon = config.icon;
              return (
                <motion.div key={ticket.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.03 }} className="glass-card glass-card-hover rounded-xl p-4 sm:p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-9 h-9 rounded-lg ${config.bg} flex items-center justify-center`}><StatusIcon size={16} className={config.color} /></div>
                      <div>
                        <h3 className="text-[13px] sm:text-sm font-semibold">#{ticket.id.slice(-4).toUpperCase()}</h3>
                        <p className="text-[10px] text-gray-500">{new Date(ticket.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${config.bg} ${config.color}`}>{ticket.status.toUpperCase()}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-3 text-[12px] sm:text-sm">
                    <div><span className="text-[9px] text-gray-500 uppercase block">Buyer</span><p className="font-medium truncate mt-0.5">{ticket.buyer?.nickname || ticket.buyer?.username || '—'}</p></div>
                    <div><span className="text-[9px] text-gray-500 uppercase block">Seller</span><p className="font-medium truncate mt-0.5">{ticket.seller?.nickname || ticket.seller?.username || '—'}</p></div>
                    <div><span className="text-[9px] text-gray-500 uppercase block">Middleman</span><p className="font-medium truncate mt-0.5 text-cyan-glow">{ticket.middleman?.nickname || ticket.middleman?.username || '—'}</p></div>
                  </div>

                  <div className="bg-dark-800/50 rounded-lg p-2.5 mb-3">
                    <div className="flex items-center justify-between text-[12px] sm:text-sm gap-2">
                      <span className="text-gray-400 truncate">{ticket.item_details}</span>
                      <span className="font-bold text-cyan-glow whitespace-nowrap">{ticket.amount}</span>
                    </div>
                  </div>

                  {(ticket.status === 'pending' || ticket.status === 'active') && (
                    <div className="flex items-center gap-1.5 justify-end flex-wrap">
                      {ticket.status === 'pending' && <button onClick={() => updateTicketStatus(ticket.id, 'active')} className="px-3 py-1.5 bg-blue-electric/10 text-blue-electric border border-blue-electric/20 rounded-lg text-[11px] font-medium active:scale-95">Accept</button>}
                      {ticket.status === 'active' && (
                        <>
                          <button onClick={() => updateTicketStatus(ticket.id, 'completed')} className="px-3 py-1.5 bg-green-success/10 text-green-success border border-green-success/20 rounded-lg text-[11px] font-medium active:scale-95">Complete</button>
                          <button onClick={() => updateTicketStatus(ticket.id, 'disputed')} className="px-3 py-1.5 bg-red-danger/10 text-red-danger border border-red-danger/20 rounded-lg text-[11px] font-medium active:scale-95">Dispute</button>
                        </>
                      )}
                      <button onClick={() => updateTicketStatus(ticket.id, 'cancelled')} className="px-3 py-1.5 bg-white/5 text-gray-400 border border-white/5 rounded-lg text-[11px] font-medium active:scale-95">Cancel</button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
            <FileText size={40} className="text-gray-700 mx-auto mb-3" />
            <h3 className="text-base font-semibold mb-1">No tickets found</h3>
            <p className="text-[12px] text-gray-500">Create a new trade ticket to get started.</p>
          </motion.div>
        )}

        {/* Create Modal */}
        <AnimatePresence>
          {showCreate && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowCreate(false)}>
              <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} onClick={e => e.stopPropagation()} className="glass-card rounded-t-2xl sm:rounded-2xl p-5 sm:p-7 w-full sm:max-w-md safe-bottom">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base sm:text-lg font-bold">Create Trade Ticket</h2>
                  <button onClick={() => setShowCreate(false)} className="p-2 rounded-lg active:bg-white/5"><X size={18} /></button>
                </div>
                <p className="text-[13px] text-gray-400 mb-5">To create a trade ticket, start a chat with a middleman first. They will help you set up the trade securely.</p>
                <button onClick={() => { setShowCreate(false); setPage('search'); }} className="w-full py-3 bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/20 rounded-xl font-semibold text-sm active:scale-95 transition-all">Find a Middleman</button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
