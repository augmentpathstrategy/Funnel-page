import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Bot, MessageSquare, PhoneCall, LogOut, CheckCircle2, XCircle, Clock, DollarSign, Download, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/Button';

// Types based on the Supabase schema we will create
interface Lead {
  id: string;
  source: 'AI Chat Widget' | 'Contact Form';
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
  chat_history?: string;
  created_at: string;
}

interface CallLog {
  id: string;
  call_id: string;
  started_at: string;
  duration_seconds: number;
  cost: number;
  ended_reason: string;
  summary: string;
  success_evaluation: boolean | string;
  transcript: string;
  recording_url: string;
}

export const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  const [chatLeads, setChatLeads] = useState<Lead[]>([]);
  const [contactLeads, setContactLeads] = useState<Lead[]>([]);
  const [callLogs, setCallLogs] = useState<CallLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Simple hardcoded PIN barrier for the hidden route
  const ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN || '12345'; 

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PIN) {
      setIsAuthenticated(true);
      fetchData();
    } else {
      setError('Invalid PIN');
    }
  };

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      // 1. Fetch Chat Leads
      const { data: chatData, error: chatError } = await supabase
        .from('leads')
        .select('*')
        .eq('source', 'AI Chat Widget')
        .order('created_at', { ascending: false });
      
      if (chatError) throw chatError;
      setChatLeads(chatData || []);

      // 2. Fetch Contact Form Leads
      const { data: contactData, error: contactError } = await supabase
        .from('leads')
        .select('*')
        .eq('source', 'Contact Form')
        .order('created_at', { ascending: false });
        
      if (contactError) throw contactError;
      setContactLeads(contactData || []);

      // 3. Fetch Call Logs
      const { data: callData, error: callError } = await supabase
        .from('call_logs')
        .select('*')
        .order('started_at', { ascending: false });
        
      if (callError) throw callError;
      setCallLogs(callData || []);

    } catch (err: any) {
      console.error('Error fetching data:', err);
      setError('Failed to fetch data. Make sure Supabase is connected and tables exist.');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0F0F11] flex items-center justify-center p-4 text-white">
        <div className="max-w-md w-full bg-surface border border-white/10 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-2xl font-bold text-white mb-6 text-center">Command Center</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm text-secondary mb-2 block">Enter Admin PIN</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/30"
                placeholder="•••••"
                autoFocus
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <Button type="submit" className="w-full justify-center">Access Dashboard</Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F11] text-white p-6 md:p-10 font-sans">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold mb-2">Agency Command Center</h1>
            <p className="text-secondary">Real-time overview of incoming leads and AI agent calls.</p>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={fetchData} className="text-sm bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
            </button>
            <button onClick={() => setIsAuthenticated(false)} className="text-sm text-red-400 hover:text-red-300 flex items-center gap-2">
              <LogOut size={14} /> Exit
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-8">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* COLUMN 1: AI Chat Leads */}
          <div className="bg-surface border border-white/10 rounded-2xl p-6 flex flex-col h-[calc(100vh-200px)]">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
              <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg">
                <Bot size={20} />
              </div>
              <h2 className="text-xl font-semibold">AI Chat Leads</h2>
              <span className="ml-auto bg-white/10 text-xs py-1 px-2 rounded-full">{chatLeads.length}</span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {chatLeads.length === 0 ? (
                <p className="text-secondary text-sm text-center py-10">No chat leads yet.</p>
              ) : (
                chatLeads.map(lead => (
                  <div key={lead.id} className="bg-black/40 border border-white/5 rounded-xl p-4 hover:border-white/10 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-white">{lead.name || 'Anonymous'}</h3>
                      <span className="text-[10px] text-secondary">{new Date(lead.created_at).toLocaleDateString()}</span>
                    </div>
                    {lead.email && <div className="text-sm text-blue-400 mb-1">{lead.email}</div>}
                    {lead.phone && <div className="text-sm text-green-400 mb-2">{lead.phone}</div>}
                    <div className="text-xs text-gray-400 mt-3 pt-3 border-t border-white/5">
                      <strong className="block mb-1 text-gray-300">Context:</strong>
                      {lead.message}
                    </div>
                    {lead.chat_history && (
                      <details className="mt-3 text-xs group">
                        <summary className="cursor-pointer text-secondary hover:text-white transition-colors">View Chat Log</summary>
                        <div className="mt-2 p-3 bg-[#0a0a0a] rounded border border-white/5 whitespace-pre-wrap font-mono text-[10px] text-gray-400 max-h-40 overflow-y-auto">
                          {lead.chat_history}
                        </div>
                      </details>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* COLUMN 2: Contact Form Leads */}
          <div className="bg-surface border border-white/10 rounded-2xl p-6 flex flex-col h-[calc(100vh-200px)]">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
              <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
                <MessageSquare size={20} />
              </div>
              <h2 className="text-xl font-semibold">Contact Form</h2>
              <span className="ml-auto bg-white/10 text-xs py-1 px-2 rounded-full">{contactLeads.length}</span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {contactLeads.length === 0 ? (
                <p className="text-secondary text-sm text-center py-10">No contact submissions yet.</p>
              ) : (
                contactLeads.map(lead => (
                  <div key={lead.id} className="bg-black/40 border border-white/5 rounded-xl p-4 hover:border-white/10 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-white">{lead.name || 'Anonymous'}</h3>
                      <span className="text-[10px] text-secondary">{new Date(lead.created_at).toLocaleDateString()}</span>
                    </div>
                    {lead.email && <div className="text-sm text-blue-400 mb-1">{lead.email}</div>}
                    {lead.phone && <div className="text-sm text-green-400 mb-2">{lead.phone}</div>}
                    <div className="text-sm text-gray-300 mt-3 pt-3 border-t border-white/5">
                      {lead.message}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* COLUMN 3: Voice Call Analysis */}
          <div className="bg-surface border border-white/10 rounded-2xl p-6 flex flex-col h-[calc(100vh-200px)]">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
              <div className="p-2 bg-orange-500/20 text-orange-400 rounded-lg">
                <PhoneCall size={20} />
              </div>
              <h2 className="text-xl font-semibold">Voice Call Logs</h2>
              <span className="ml-auto bg-white/10 text-xs py-1 px-2 rounded-full">{callLogs.length}</span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {callLogs.length === 0 ? (
                <p className="text-secondary text-sm text-center py-10">No calls recorded yet.</p>
              ) : (
                callLogs.map(call => (
                  <div key={call.id} className="bg-black/40 border border-white/5 rounded-xl p-4 hover:border-white/10 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        {String(call.success_evaluation) === 'true' ? (
                           <CheckCircle2 size={16} className="text-green-500" />
                        ) : (
                           <XCircle size={16} className="text-red-500" />
                        )}
                        <span className="text-sm font-medium text-white">Call Analysis</span>
                      </div>
                      <span className="text-[10px] text-secondary">{new Date(call.started_at).toLocaleString()}</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="bg-white/5 rounded flex items-center gap-2 p-2 text-xs text-gray-300">
                         <Clock size={12} className="text-secondary" /> 
                         {Math.round(call.duration_seconds)}s
                      </div>
                      <div className="bg-white/5 rounded flex items-center gap-2 p-2 text-xs text-gray-300">
                         <DollarSign size={12} className="text-secondary" /> 
                         ${call.cost.toFixed(3)}
                      </div>
                    </div>

                    <div className="text-xs text-gray-300 mb-3 leading-relaxed">
                      <strong className="block text-white mb-1">AI Summary:</strong>
                      {call.summary}
                    </div>

                    <div className="flex gap-2 mt-3 pt-3 border-t border-white/5">
                      {call.recording_url && (
                        <a href={call.recording_url} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-white/5 hover:bg-white/10 rounded text-[10px] text-white transition-colors">
                          <Download size={12} /> Recording
                        </a>
                      )}
                      <details className="flex-1 group relative">
                        <summary className="flex items-center justify-center gap-1 py-1.5 bg-white/5 hover:bg-white/10 rounded text-[10px] text-white cursor-pointer transition-colors list-none">
                          <MessageSquare size={12} /> Transcript
                        </summary>
                        <div className="absolute left-0 mt-2 p-4 bg-[#0a0a0a] rounded-xl border border-white/10 z-50 whitespace-pre-wrap font-mono text-[10px] text-gray-400 max-h-60 overflow-y-auto shadow-2xl min-w-[300px]">
                          <strong className="text-white block mb-2 font-sans text-xs">Full Call Transcript</strong>
                          {call.transcript}
                        </div>
                      </details>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
      
      {/* Global styles for custom scrollbar within this component only */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
};