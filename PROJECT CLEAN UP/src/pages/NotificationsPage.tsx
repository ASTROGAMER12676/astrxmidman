import { motion } from 'framer-motion';
import { useSupabaseStore } from '../store/useSupabaseStore';
import { Bell, CheckCircle, Info, AlertTriangle, XCircle, CheckCheck } from 'lucide-react';

const typeConfig: Record<string, { color: string; bg: string; icon: React.ElementType }> = {
  success: { color: 'text-green-success', bg: 'bg-green-success/10', icon: CheckCircle },
  info: { color: 'text-blue-electric', bg: 'bg-blue-electric/10', icon: Info },
  warning: { color: 'text-yellow-warn', bg: 'bg-yellow-warn/10', icon: AlertTriangle },
  error: { color: 'text-red-danger', bg: 'bg-red-danger/10', icon: XCircle },
};

function timeAgo(dateStr: string) {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

export default function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useSupabaseStore();
  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div className="min-h-screen pt-16 pb-20 md:pb-8 px-3 sm:px-5">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-5 sm:mb-8">
          <div>
            <h1 className="text-xl sm:text-3xl font-bold font-poppins mb-1"><span className="gradient-text">Notifications</span></h1>
            <p className="text-[12px] sm:text-sm text-gray-500">{unreadCount} unread</p>
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllNotificationsRead} className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium text-cyan-glow active:bg-cyan-glow/5 rounded-lg transition-all">
              <CheckCheck size={13} />Read all
            </button>
          )}
        </motion.div>

        <div className="space-y-2">
          {notifications.map((notif, i) => {
            const config = typeConfig[notif.notification_type] || typeConfig.info;
            const NotifIcon = config.icon;
            return (
              <motion.div key={notif.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} onClick={() => markNotificationRead(notif.id)}
                className={`glass-card rounded-xl p-3.5 sm:p-4 cursor-pointer transition-all active:scale-[0.99] ${!notif.is_read ? 'border-l-2 border-l-cyan-glow' : 'opacity-50'}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-lg ${config.bg} flex items-center justify-center flex-shrink-0`}><NotifIcon size={16} className={config.color} /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[13px] sm:text-sm font-semibold truncate">{notif.title}</h3>
                      <span className="text-[10px] text-gray-600 flex-shrink-0">{timeAgo(notif.created_at)}</span>
                    </div>
                    <p className="text-[12px] sm:text-sm text-gray-400 mt-0.5 leading-relaxed">{notif.message}</p>
                  </div>
                  {!notif.is_read && <div className="w-2 h-2 rounded-full bg-cyan-glow flex-shrink-0 mt-2" />}
                </div>
              </motion.div>
            );
          })}
        </div>

        {notifications.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
            <Bell size={40} className="text-gray-700 mx-auto mb-3" />
            <h3 className="text-base font-semibold mb-1">No notifications</h3>
            <p className="text-[12px] text-gray-500">You're all caught up!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
