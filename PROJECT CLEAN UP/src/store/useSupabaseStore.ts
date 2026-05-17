import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import type { User } from '@supabase/supabase-js';

// Simplified types for the store
export interface Profile {
  id: string;
  email: string | null;
  username: string | null;
  nickname: string | null;
  avatar_url: string | null;
  region: string;
  role: 'user' | 'middleman' | 'moderator' | 'admin';
  reputation: number;
  review_count: number;
  is_online: boolean;
  last_seen: string;
  created_at: string;
}

export interface MiddlemanProfileWithUser {
  id: string;
  user_id: string;
  bmgo_id: string | null;
  languages: string[];
  fee_percentage: number;
  verification_level: 'pending' | 'verified' | 'elite' | 'official' | 'suspended' | 'banned';
  presence: 'online' | 'busy' | 'in-trade' | 'offline';
  deals_completed: number;
  success_rate: number;
  trust_score: number;
  response_speed: string;
  about: string | null;
  availability: string;
  profile?: Profile;
}

export interface ChatWithProfiles {
  id: string;
  participant_one: string;
  participant_two: string;
  last_message: string | null;
  last_message_time: string;
  is_pinned_one: boolean;
  is_pinned_two: boolean;
  unread_count_one: number;
  unread_count_two: number;
  participant_one_profile?: Profile;
  participant_two_profile?: Profile;
}

export interface MessageWithSender {
  id: string;
  chat_id: string;
  sender_id: string;
  content: string;
  message_type: 'text' | 'image' | 'trade-request' | 'system';
  is_read: boolean;
  created_at: string;
  sender?: Profile;
}

export interface TradeTicketWithUsers {
  id: string;
  buyer_id: string | null;
  seller_id: string | null;
  middleman_id: string | null;
  amount: string;
  item_details: string;
  status: 'pending' | 'active' | 'completed' | 'disputed' | 'cancelled';
  created_at: string;
  buyer?: Profile;
  seller?: Profile;
  middleman?: Profile;
}

export interface ReportWithUsers {
  id: string;
  reporter_id: string | null;
  target_id: string | null;
  reason: string;
  description: string | null;
  evidence_urls: string[] | null;
  status: 'open' | 'investigating' | 'resolved' | 'dismissed';
  admin_notes: string | null;
  created_at: string;
  reporter?: Profile;
  target?: Profile;
}

export interface AdminLogWithUsers {
  id: string;
  admin_id: string | null;
  action: string;
  target_id: string | null;
  reason: string | null;
  created_at: string;
  admin?: Profile;
  target?: Profile;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  notification_type: 'info' | 'success' | 'warning' | 'error';
  is_read: boolean;
  created_at: string;
}

export interface ApplicationWithUser {
  id: string;
  user_id: string;
  bmgo_id: string;
  languages: string[];
  fee_percentage: number;
  about: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  user?: Profile;
}

interface SupabaseState {
  // Auth
  user: User | null;
  profile: Profile | null;
  isAuthenticated: boolean;
  authLoading: boolean;
  
  // Data
  allProfiles: Profile[];
  middlemen: MiddlemanProfileWithUser[];
  chats: ChatWithProfiles[];
  messages: Record<string, MessageWithSender[]>;
  tickets: TradeTicketWithUsers[];
  reports: ReportWithUsers[];
  notifications: Notification[];
  adminLogs: AdminLogWithUsers[];
  applications: ApplicationWithUser[];
  
  // UI
  sidebarOpen: boolean;
  mobileMenuOpen: boolean;
  currentPage: string;
  searchQuery: string;
  activeChat: string | null;
  impersonatingUser: Profile | null;
  
  // Filters
  filters: {
    region: string;
    status: string;
    verification: string;
    minRating: number;
    language: string;
    sortBy: string;
  };
  
  // Actions
  initAuth: () => Promise<void>;
  signOut: () => Promise<void>;
  fetchProfile: (userId: string) => Promise<Profile | null>;
  fetchAllProfiles: () => Promise<void>;
  fetchMiddlemen: () => Promise<void>;
  fetchChats: (userId?: string) => Promise<void>;
  fetchMessages: (chatId: string) => Promise<void>;
  fetchTickets: () => Promise<void>;
  fetchReports: () => Promise<void>;
  fetchNotifications: () => Promise<void>;
  fetchAdminLogs: () => Promise<void>;
  fetchApplications: () => Promise<void>;
  sendMessage: (chatId: string, content: string) => Promise<void>;
  createChat: (otherUserId: string) => Promise<string | null>;
  toggleChatPin: (chatId: string) => Promise<void>;
  createTicket: (buyerId: string, sellerId: string, middlemanId: string, amount: string, details: string) => Promise<void>;
  updateTicketStatus: (ticketId: string, status: string) => Promise<void>;
  submitReport: (targetId: string, reason: string, description: string) => Promise<void>;
  updateReportStatus: (reportId: string, status: string, notes?: string) => Promise<void>;
  updateUserRole: (userId: string, role: string) => Promise<void>;
  updateMiddlemanVerification: (userId: string, level: string) => Promise<void>;
  impersonateUser: (userId: string) => Promise<void>;
  stopImpersonation: () => void;
  approveApplication: (applicationId: string) => Promise<void>;
  rejectApplication: (applicationId: string) => Promise<void>;
  logAdminAction: (action: string, targetId: string, reason: string) => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  setPage: (page: string) => void;
  setSidebarOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
  setActiveChat: (chatId: string | null) => void;
  setFilter: (key: string, value: string | number) => void;
  resetFilters: () => void;
}

const defaultFilters = {
  region: 'all',
  status: 'all',
  verification: 'all',
  minRating: 0,
  language: 'all',
  sortBy: 'trust',
};

export const useSupabaseStore = create<SupabaseState>((set, get) => ({
  user: null,
  profile: null,
  isAuthenticated: false,
  authLoading: true,
  
  allProfiles: [],
  middlemen: [],
  chats: [],
  messages: {},
  tickets: [],
  reports: [],
  notifications: [],
  adminLogs: [],
  applications: [],
  
  sidebarOpen: true,
  mobileMenuOpen: false,
  currentPage: 'home',
  searchQuery: '',
  activeChat: null,
  impersonatingUser: null,
  
  filters: { ...defaultFilters },
  
  initAuth: async () => {
    set({ authLoading: true });
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session?.user) {
        const profile = await get().fetchProfile(session.user.id);
        set({ 
          user: session.user, 
          profile, 
          isAuthenticated: true,
          authLoading: false 
        });
        
        get().fetchNotifications();
        get().fetchChats();
        get().fetchMiddlemen();
        get().fetchTickets();
        
        if (profile?.role === 'admin' || profile?.role === 'moderator') {
          get().fetchAllProfiles();
          get().fetchReports();
          get().fetchAdminLogs();
          get().fetchApplications();
        }
      } else {
        set({ authLoading: false });
        get().fetchMiddlemen();
      }
      
      supabase.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          const profile = await get().fetchProfile(session.user.id);
          set({ user: session.user, profile, isAuthenticated: true });
          get().fetchChats();
          get().fetchNotifications();
          get().fetchTickets();
          if (profile?.role === 'admin' || profile?.role === 'moderator') {
            get().fetchAllProfiles();
            get().fetchReports();
            get().fetchAdminLogs();
            get().fetchApplications();
          }
        } else if (event === 'SIGNED_OUT') {
          set({ 
            user: null, 
            profile: null, 
            isAuthenticated: false,
            chats: [],
            messages: {},
            notifications: [],
            impersonatingUser: null,
          });
        }
      });
      
      // Realtime subscriptions
      supabase
        .channel('messages-realtime')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
          const newMessage = payload.new as MessageWithSender;
          const currentMessages = get().messages[newMessage.chat_id] || [];
          set({
            messages: {
              ...get().messages,
              [newMessage.chat_id]: [...currentMessages, newMessage],
            },
          });
        })
        .subscribe();
        
      supabase
        .channel('notifications-realtime')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications' }, (payload) => {
          const newNotif = payload.new as Notification;
          if (newNotif.user_id === get().user?.id) {
            set({ notifications: [newNotif, ...get().notifications] });
          }
        })
        .subscribe();
    } catch (error) {
      console.error('Auth init error:', error);
      set({ authLoading: false });
    }
  },
  
  signOut: async () => {
    await supabase.auth.signOut();
    set({ 
      user: null, 
      profile: null, 
      isAuthenticated: false, 
      currentPage: 'home',
      impersonatingUser: null,
    });
  },
  
  fetchProfile: async (userId: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    return data as Profile | null;
  },
  
  fetchAllProfiles: async () => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) set({ allProfiles: data as Profile[] });
  },
  
  fetchMiddlemen: async () => {
    const { data } = await supabase
      .from('middleman_profiles')
      .select(`*, profile:profiles!user_id(*)`)
      .not('verification_level', 'eq', 'banned')
      .order('trust_score', { ascending: false });
    if (data) set({ middlemen: data as MiddlemanProfileWithUser[] });
  },
  
  fetchChats: async (userId?: string) => {
    const uid = userId || get().user?.id;
    if (!uid) return;
    
    const { data } = await supabase
      .from('chats')
      .select(`*, participant_one_profile:profiles!participant_one(*), participant_two_profile:profiles!participant_two(*)`)
      .or(`participant_one.eq.${uid},participant_two.eq.${uid}`)
      .order('last_message_time', { ascending: false });
    if (data) set({ chats: data as ChatWithProfiles[] });
  },
  
  fetchMessages: async (chatId: string) => {
    const { data } = await supabase
      .from('messages')
      .select(`*, sender:profiles!sender_id(*)`)
      .eq('chat_id', chatId)
      .order('created_at', { ascending: true });
    if (data) set({ messages: { ...get().messages, [chatId]: data as MessageWithSender[] } });
  },
  
  fetchTickets: async () => {
    const userId = get().user?.id;
    const profile = get().profile;
    
    let query = supabase
      .from('trade_tickets')
      .select(`*, buyer:profiles!buyer_id(*), seller:profiles!seller_id(*), middleman:profiles!middleman_id(*)`)
      .order('created_at', { ascending: false });
    
    if (profile?.role !== 'admin' && profile?.role !== 'moderator' && userId) {
      query = query.or(`buyer_id.eq.${userId},seller_id.eq.${userId},middleman_id.eq.${userId}`);
    }
    
    const { data } = await query;
    if (data) set({ tickets: data as TradeTicketWithUsers[] });
  },
  
  fetchReports: async () => {
    const { data } = await supabase
      .from('reports')
      .select(`*, reporter:profiles!reporter_id(*), target:profiles!target_id(*)`)
      .order('created_at', { ascending: false });
    if (data) set({ reports: data as ReportWithUsers[] });
  },
  
  fetchNotifications: async () => {
    const userId = get().user?.id;
    if (!userId) return;
    
    const { data } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(50);
    if (data) set({ notifications: data as Notification[] });
  },
  
  fetchAdminLogs: async () => {
    const { data } = await supabase
      .from('admin_logs')
      .select(`*, admin:profiles!admin_id(*), target:profiles!target_id(*)`)
      .order('created_at', { ascending: false })
      .limit(100);
    if (data) set({ adminLogs: data as AdminLogWithUsers[] });
  },
  
  fetchApplications: async () => {
    const { data } = await supabase
      .from('middleman_applications')
      .select(`*, user:profiles!user_id(*)`)
      .order('created_at', { ascending: false });
    if (data) set({ applications: data as ApplicationWithUser[] });
  },
  
  sendMessage: async (chatId: string, content: string) => {
    const userId = get().user?.id;
    if (!userId) return;
    
    await supabase.from('messages').insert([{
      chat_id: chatId,
      sender_id: userId,
      content,
    }]);
    
    await supabase
      .from('chats')
      .update({ last_message: content, last_message_time: new Date().toISOString() })
      .eq('id', chatId);
    
    get().fetchMessages(chatId);
    get().fetchChats();
  },
  
  createChat: async (otherUserId: string) => {
    const userId = get().user?.id;
    if (!userId) return null;
    
    const { data: existing } = await supabase
      .from('chats')
      .select('id')
      .or(`and(participant_one.eq.${userId},participant_two.eq.${otherUserId}),and(participant_one.eq.${otherUserId},participant_two.eq.${userId})`)
      .single();
    
    if (existing) return existing.id;
    
    const { data } = await supabase
      .from('chats')
      .insert([{ participant_one: userId, participant_two: otherUserId }])
      .select()
      .single();
    
    if (data) {
      get().fetchChats();
      return data.id;
    }
    return null;
  },
  
  toggleChatPin: async (chatId: string) => {
    const userId = get().user?.id;
    const chat = get().chats.find(c => c.id === chatId);
    if (!chat || !userId) return;
    
    const isOne = chat.participant_one === userId;
    const pinned = isOne ? chat.is_pinned_one : chat.is_pinned_two;
    
    await supabase
      .from('chats')
      .update(isOne ? { is_pinned_one: !pinned } : { is_pinned_two: !pinned })
      .eq('id', chatId);
    
    get().fetchChats();
  },
  
  createTicket: async (buyerId, sellerId, middlemanId, amount, details) => {
    await supabase.from('trade_tickets').insert([{
      buyer_id: buyerId,
      seller_id: sellerId,
      middleman_id: middlemanId,
      amount,
      item_details: details,
    }]);
    get().fetchTickets();
  },
  
  updateTicketStatus: async (ticketId, status) => {
    await supabase
      .from('trade_tickets')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', ticketId);
    get().fetchTickets();
  },
  
  submitReport: async (targetId, reason, description) => {
    const userId = get().user?.id;
    if (!userId) return;
    
    await supabase.from('reports').insert([{
      reporter_id: userId,
      target_id: targetId,
      reason,
      description,
    }]);
    get().fetchReports();
  },
  
  updateReportStatus: async (reportId, status, notes) => {
    await supabase
      .from('reports')
      .update({ status, admin_notes: notes, updated_at: new Date().toISOString() })
      .eq('id', reportId);
    get().fetchReports();
  },
  
  updateUserRole: async (userId, role) => {
    await supabase.from('profiles').update({ role }).eq('id', userId);
    await get().logAdminAction('Updated User Role', userId, `Changed role to ${role}`);
    get().fetchAllProfiles();
  },
  
  updateMiddlemanVerification: async (userId, level) => {
    await supabase
      .from('middleman_profiles')
      .update({ verification_level: level })
      .eq('user_id', userId);
    await get().logAdminAction('Updated Verification', userId, `Changed to ${level}`);
    get().fetchMiddlemen();
  },
  
  impersonateUser: async (userId: string) => {
    const targetProfile = await get().fetchProfile(userId);
    if (targetProfile) {
      set({ impersonatingUser: targetProfile });
      await get().logAdminAction('Impersonated User', userId, 'Admin review session');
      get().fetchChats(userId);
    }
  },
  
  stopImpersonation: () => {
    set({ impersonatingUser: null });
    get().fetchChats();
  },
  
  approveApplication: async (applicationId: string) => {
    const app = get().applications.find(a => a.id === applicationId);
    if (!app) return;
    
    await supabase
      .from('middleman_applications')
      .update({ status: 'approved', reviewed_by: get().user?.id, reviewed_at: new Date().toISOString() })
      .eq('id', applicationId);
    
    await supabase.from('middleman_profiles').insert([{
      user_id: app.user_id,
      bmgo_id: app.bmgo_id,
      languages: app.languages,
      fee_percentage: app.fee_percentage,
      about: app.about,
      verification_level: 'verified',
    }]);
    
    await supabase.from('profiles').update({ role: 'middleman' }).eq('id', app.user_id);
    
    await get().logAdminAction('Approved Middleman', app.user_id, 'Application approved');
    get().fetchApplications();
    get().fetchMiddlemen();
  },
  
  rejectApplication: async (applicationId: string) => {
    const app = get().applications.find(a => a.id === applicationId);
    if (!app) return;
    
    await supabase
      .from('middleman_applications')
      .update({ status: 'rejected', reviewed_by: get().user?.id, reviewed_at: new Date().toISOString() })
      .eq('id', applicationId);
    
    await get().logAdminAction('Rejected Middleman', app.user_id, 'Application rejected');
    get().fetchApplications();
  },
  
  logAdminAction: async (action, targetId, reason) => {
    await supabase.from('admin_logs').insert([{
      admin_id: get().user?.id,
      action,
      target_id: targetId,
      reason,
    }]);
    get().fetchAdminLogs();
  },
  
  markNotificationRead: async (id: string) => {
    await supabase.from('notifications').update({ is_read: true }).eq('id', id);
    set({ notifications: get().notifications.map(n => n.id === id ? { ...n, is_read: true } : n) });
  },
  
  markAllNotificationsRead: async () => {
    const userId = get().user?.id;
    if (!userId) return;
    await supabase.from('notifications').update({ is_read: true }).eq('user_id', userId);
    set({ notifications: get().notifications.map(n => ({ ...n, is_read: true })) });
  },
  
  setPage: (page) => set({ currentPage: page, mobileMenuOpen: false }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setActiveChat: (chatId) => {
    set({ activeChat: chatId });
    if (chatId) get().fetchMessages(chatId);
  },
  setFilter: (key, value) => set((state) => ({ filters: { ...state.filters, [key]: value } })),
  resetFilters: () => set({ filters: { ...defaultFilters } }),
}));
