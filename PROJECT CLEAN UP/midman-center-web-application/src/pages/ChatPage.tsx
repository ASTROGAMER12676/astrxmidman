import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSupabaseStore } from '../store/useSupabaseStore';
import {
  Search, Send, ArrowLeft, Pin, MoreVertical, Shield, AlertTriangle,
  Image as ImageIcon, Check, CheckCheck, Circle
} from 'lucide-react';

function timeAgo(dateStr: string) {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (seconds < 60) return 'now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
  return `${Math.floor(seconds / 86400)}d`;
}

export default function ChatPage() {
  const { chats, messages, activeChat, setActiveChat, sendMessage, toggleChatPin, user, impersonatingUser } = useSupabaseStore();
  const [input, setInput] = useState('');
  const [chatSearch, setChatSearch] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentUserId = impersonatingUser?.id || user?.id;

  const activeMessages = activeChat ? (messages[activeChat] || []) : [];
  const activeChatData = chats.find(c => c.id === activeChat);

  const getOtherParticipant = (chat: typeof chats[0]) => {
    return chat.participant_one === currentUserId ? chat.participant_two_profile : chat.participant_one_profile;
  };

  const filteredChats = chats
    .filter(c => {
      if (!chatSearch) return true;
      const other = getOtherParticipant(c);
      return other?.nickname?.toLowerCase().includes(chatSearch.toLowerCase()) || other?.username?.toLowerCase().includes(chatSearch.toLowerCase());
    })
    .sort((a, b) => {
      const aP = a.participant_one === currentUserId ? a.is_pinned_one : a.is_pinned_two;
      const bP = b.participant_one === currentUserId ? b.is_pinned_one : b.is_pinned_two;
      if (aP && !bP) return -1;
      if (!aP && bP) return 1;
      return new Date(b.last_message_time).getTime() - new Date(a.last_message_time).getTime();
    });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages.length]);

  const handleSend = async () => {
    if (!input.trim() || !activeChat) return;
    await sendMessage(activeChat, input.trim());
    setInput('');
  };

  const isPinned = activeChatData ? (activeChatData.participant_one === currentUserId ? activeChatData.is_pinned_one : activeChatData.is_pinned_two) : false;

  return (
    <div className="fixed inset-0 pt-14 pb-14 md:pb-0 bg-dark-900">
      <div className="h-full flex">
        {/* Chat List */}
        <div className={`${activeChat ? 'hidden md:flex' : 'flex'} flex-col w-full md:w-80 lg:w-96 border-r border-white/5 bg-dark-900`}>
          <div className="p-3 sm:p-4 border-b border-white/5">
            <h2 className="text-lg font-bold font-poppins mb-2.5">Messages</h2>
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={chatSearch}
                onChange={e => setChatSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-dark-700 border border-white/5 rounded-lg text-sm focus:outline-none focus:border-cyan-glow/30 placeholder:text-gray-600"
              />
            </div>
          </div>

          <div className="mx-3 mt-2 px-3 py-2 bg-yellow-warn/5 border border-yellow-warn/10 rounded-lg flex items-start gap-2">
            <AlertTriangle size={12} className="text-yellow-warn flex-shrink-0 mt-0.5" />
            <p className="text-[10px] text-yellow-warn/70 leading-relaxed">
              Chats may be reviewed by moderators for scam prevention and safety.
            </p>
          </div>

          <div className="flex-1 overflow-y-auto p-1.5 sm:p-2">
            {filteredChats.map(chat => {
              const other = getOtherParticipant(chat);
              const pinned = chat.participant_one === currentUserId ? chat.is_pinned_one : chat.is_pinned_two;
              const unread = chat.participant_one === currentUserId ? chat.unread_count_one : chat.unread_count_two;
              return (
                <button
                  key={chat.id}
                  onClick={() => setActiveChat(chat.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all active:scale-[0.98] ${
                    activeChat === chat.id ? 'bg-cyan-glow/5 border border-cyan-glow/10' : 'border border-transparent active:bg-white/3'
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-cyan-glow/20 to-blue-electric/20 border border-cyan-glow/20 flex items-center justify-center text-sm font-bold text-cyan-glow overflow-hidden">
                      {other?.avatar_url ? <img src={other.avatar_url} alt="" className="w-full h-full object-cover" /> : (other?.nickname || other?.username || '?').charAt(0)}
                    </div>
                    {other?.is_online && <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-success border-2 border-dark-900" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 min-w-0">
                        {pinned && <Pin size={9} className="text-cyan-glow flex-shrink-0" />}
                        <span className="text-[13px] font-medium truncate">{other?.nickname || other?.username || 'Unknown'}</span>
                      </div>
                      <span className="text-[10px] text-gray-600 flex-shrink-0 ml-2">{timeAgo(chat.last_message_time)}</span>
                    </div>
                    <div className="flex items-center justify-between mt-0.5">
                      <p className="text-[11px] text-gray-500 truncate pr-2">{chat.last_message || 'No messages yet'}</p>
                      {unread > 0 && <span className="w-5 h-5 bg-cyan-glow rounded-full text-[9px] font-bold text-dark-900 flex items-center justify-center flex-shrink-0">{unread}</span>}
                    </div>
                  </div>
                </button>
              );
            })}
            {filteredChats.length === 0 && (
              <div className="text-center py-12">
                <Search size={28} className="text-gray-700 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No conversations</p>
              </div>
            )}
          </div>
        </div>

        {/* Chat Window */}
        <div className={`${activeChat ? 'flex' : 'hidden md:flex'} flex-col flex-1 bg-dark-900`}>
          {activeChat && activeChatData ? (() => {
            const other = getOtherParticipant(activeChatData);
            return (
              <>
                <div className="flex items-center justify-between p-3 border-b border-white/5">
                  <div className="flex items-center gap-2.5">
                    <button onClick={() => setActiveChat(null)} className="md:hidden p-1.5 rounded-lg active:bg-white/5">
                      <ArrowLeft size={20} />
                    </button>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-glow/20 to-blue-electric/20 border border-cyan-glow/20 flex items-center justify-center text-sm font-bold text-cyan-glow overflow-hidden">
                      {other?.avatar_url ? <img src={other.avatar_url} alt="" className="w-full h-full object-cover" /> : (other?.nickname || '?').charAt(0)}
                    </div>
                    <div className="leading-none">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[13px] sm:text-sm font-semibold">{other?.nickname || other?.username}</span>
                        {other?.is_online && <span className="flex items-center gap-1 text-[10px] text-green-success"><Circle size={5} className="fill-green-success" />Online</span>}
                      </div>
                      <span className="text-[10px] text-gray-500">Moderated Chat</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    <button onClick={() => toggleChatPin(activeChat)} className="p-2 rounded-lg active:bg-white/5 text-gray-400"><Pin size={16} className={isPinned ? 'text-cyan-glow' : ''} /></button>
                    <button className="p-2 rounded-lg active:bg-white/5 text-gray-400"><MoreVertical size={16} /></button>
                  </div>
                </div>

                <div className="mx-3 mt-2 px-3 py-1.5 bg-dark-700/50 border border-white/5 rounded-lg flex items-center gap-2">
                  <Shield size={11} className="text-cyan-glow flex-shrink-0" />
                  <p className="text-[10px] text-gray-500">This chat is monitored for safety.</p>
                </div>

                <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3">
                  {activeMessages.map(msg => (
                    <motion.div key={msg.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.sender_id === currentUserId ? 'justify-end' : msg.message_type === 'system' ? 'justify-center' : 'justify-start'}`}>
                      {msg.message_type === 'system' ? (
                        <div className="px-3 py-1.5 bg-dark-600/50 rounded-full text-[11px] text-gray-400 flex items-center gap-1.5">
                          <Shield size={10} className="text-cyan-glow" />{msg.content}
                        </div>
                      ) : (
                        <div className="max-w-[80%] sm:max-w-[70%]">
                          {msg.sender_id !== currentUserId && <span className="text-[10px] text-gray-500 ml-1 mb-0.5 block">{msg.sender?.nickname || msg.sender?.username || 'Unknown'}</span>}
                          <div className={`px-3.5 py-2 rounded-2xl text-[13px] sm:text-sm leading-relaxed ${
                            msg.sender_id === currentUserId
                              ? 'bg-cyan-glow/10 border border-cyan-glow/10 text-white rounded-br-md'
                              : 'bg-dark-600 border border-white/5 text-gray-200 rounded-bl-md'
                          }`}>{msg.content}</div>
                          <div className={`flex items-center gap-1 mt-0.5 ${msg.sender_id === currentUserId ? 'justify-end' : ''}`}>
                            <span className="text-[9px] text-gray-600">{timeAgo(msg.created_at)}</span>
                            {msg.sender_id === currentUserId && (msg.is_read ? <CheckCheck size={11} className="text-cyan-glow" /> : <Check size={11} className="text-gray-600" />)}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                <div className="p-3 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg active:bg-white/5 text-gray-500"><ImageIcon size={18} /></button>
                    <input
                      type="text"
                      placeholder="Type a message..."
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSend()}
                      className="flex-1 py-2.5 px-3.5 bg-dark-700 border border-white/5 rounded-xl text-sm focus:outline-none focus:border-cyan-glow/30 placeholder:text-gray-600"
                    />
                    <button onClick={handleSend} disabled={!input.trim()} className="p-2.5 rounded-lg bg-cyan-glow/10 text-cyan-glow active:scale-90 transition-transform disabled:opacity-30">
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </>
            );
          })() : (
            <div className="flex-1 flex items-center justify-center p-6">
              <div className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-dark-700 flex items-center justify-center mx-auto mb-3"><Shield size={24} className="text-gray-600" /></div>
                <h3 className="text-base font-semibold mb-1">Select a conversation</h3>
                <p className="text-[12px] text-gray-500 max-w-[200px] mx-auto leading-relaxed">All conversations are moderated for safety.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
