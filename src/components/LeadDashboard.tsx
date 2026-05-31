import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Search, MessageSquare, PhoneCall, Trash2, ShieldAlert, CheckCircle2, 
  Terminal, ClipboardList, Database, Sparkles, Filter 
} from 'lucide-react';
import { Lead } from '../types';

interface DashboardProps {
  darkMode: boolean;
  leads: Lead[];
  onUpdateStatus: (id: string, newStatus: Lead['status']) => void;
  onDeleteLead: (id: string) => void;
  onClose: () => void;
  onClearAll: () => void;
}

export default function LeadDashboard({ darkMode, leads, onUpdateStatus, onDeleteLead, onClose, onClearAll }: DashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | Lead['status']>('all');

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.businessName && lead.businessName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      lead.phone.includes(searchTerm) ||
      lead.service.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = statusFilter === 'all' ? true : lead.status === statusFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
      />

      {/* Main Terminal window */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        className="relative w-full max-w-4xl h-[85vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10 glass-pane-strong text-white"
      >
        {/* Terminal Header */}
        <div className="bg-slate-900/40 p-4 border-b border-white/5 flex items-center justify-between text-white">
          <div className="flex items-center space-x-3">
            {/* Terminal traffic light buttons */}
            <div className="flex items-center space-x-1.5 shrink-0">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-blue-500" />
            </div>
            <div className="flex items-center space-x-2 font-mono text-xs text-slate-400">
              <Terminal className="w-4 h-4 text-blue-500" />
              <span>bconnect_admin@leads-terminal:~</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Dashboard Banner and count overview */}
        <div className={`p-6 border-b flex flex-col sm:flex-row items-center justify-between gap-4 ${
          darkMode ? 'bg-slate-905 border-slate-850' : 'bg-blue-50/20 border-slate-150'
        }`}>
          <div>
            <div className="flex items-center space-x-1.5">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
              <h3 className="font-display text-lg font-bold">BConnect Lead Inbound Registry</h3>
            </div>
            <p className="text-2xs text-slate-400 mt-0.5">Real-time local database sync representing client conversions.</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-center px-4.5 py-2 rounded-2xl bg-slate-900 text-white border border-slate-805">
              <span className="text-xs font-mono text-slate-400 block uppercase">Total Lead Inbound</span>
              <span className="font-display text-base font-bold text-blue-400">{leads.length}</span>
            </div>
            <button
              onClick={onClearAll}
              disabled={leads.length === 0}
              className="px-3.5 py-2.5 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white transition-all text-2xs cursor-pointer font-bold font-mono"
            >
              Clear Records
            </button>
          </div>
        </div>

        {/* Control inputs: Search and Filter */}
        <div className="p-4 flex flex-col sm:flex-row items-center justify-between border-b border-dashed border-slate-200 dark:border-slate-850 gap-3">
          
          {/* Search bar */}
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, company, service..."
              className={`w-full pl-9 pr-4 py-2 text-xs border rounded-xl focus:ring-1 focus:ring-blue-500 outline-none ${
                darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
              }`}
            />
          </div>

          {/* Filter options */}
          <div className="flex items-center space-x-2 shrink-0">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[10px] font-mono font-bold text-slate-400">Classify:</span>
            <div className="flex space-x-1.5">
              {(['all', 'new', 'contacted', 'completed'] as const).map((filt) => (
                <button
                  key={filt}
                  onClick={() => setStatusFilter(filt)}
                  className={`px-3 py-1.5 rounded-lg text-2xs font-bold uppercase transition-all ${
                    statusFilter === filt
                      ? 'bg-blue-600 text-white'
                      : darkMode ? 'bg-slate-900 hover:bg-slate-800 text-slate-400' : 'bg-slate-100 hover:bg-slate-150 text-slate-600'
                  }`}
                >
                  {filt}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Lead Table / list area scrollable */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {filteredLeads.length === 0 ? (
            <div className="h-full flex flex-col justify-center items-center text-center space-y-4 text-slate-500">
              <ClipboardList className="w-12 h-12 text-slate-600 animate-pulse" />
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest font-bold">No Local Leads Logged</h4>
                <p className="text-2xs max-w-xs mx-auto mt-1 leading-relaxed">
                  Submit inquiries using the homepage forms or the floating virtual WhatsApp bot to see them synchronize live!
                </p>
              </div>
            </div>
          ) : (
            filteredLeads.map((lead) => (
              <div
                key={lead.id}
                className="p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all glass-pane hover:scale-[1.01]"
              >
                
                {/* Meta details */}
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className={`text-2xs font-mono font-extrabold uppercase px-2 py-0.5 rounded-md ${
                      lead.status === 'new' ? 'bg-blue-500 text-white animate-pulse' :
                      lead.status === 'contacted' ? 'bg-amber-500 text-white' : 'bg-green-600 text-white'
                    }`}>
                      {lead.status}
                    </span>
                    <h4 className="text-sm font-bold font-display">{lead.name}</h4>
                    <span className="text-[10px] text-slate-400 font-mono italic">({lead.businessName})</span>
                  </div>

                  <p className="text-xs leading-relaxed max-w-xl">
                    <strong className="text-blue-500 font-semibold">{lead.service}:</strong> "{lead.message}"
                  </p>

                  {/* direct contact metadata & stamp */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[9px] text-slate-450 pt-1.5 border-t border-dashed border-slate-800/20 dark:border-slate-850">
                    <span>📱 {lead.phone}</span>
                    {lead.email && <span>✉️ {lead.email}</span>}
                    <span>📅 {lead.timestamp}</span>
                  </div>
                </div>

                {/* Operations & Control Action row */}
                <div className="flex sm:flex-col items-center sm:items-end gap-2.5 justify-end w-full sm:w-auto shrink-0 border-t sm:border-t-0 border-slate-205 dark:border-slate-850 pt-3 sm:pt-0">
                  
                  {/* Status switcher select */}
                  <div className="flex items-center space-x-1">
                    <span className="text-[8px] font-mono text-slate-400 uppercase">Marker:</span>
                    <select
                      value={lead.status}
                      onChange={(e) => onUpdateStatus(lead.id, e.target.value as any)}
                      className={`px-2 py-1 text-[10px] font-mono rounded bg-slate-900 border border-slate-800 text-slate-200 outline-none focus:ring-1 focus:focus:ring-blue-500`}
                    >
                      <option value="new">New Inbound</option>
                      <option value="contacted">Contacted</option>
                      <option value="completed">Consultation Done</option>
                    </select>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex space-x-1.5 mt-1 sm:mt-0">
                    {/* Direct WhatsApp connector */}
                    <a
                      href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(lead.name)},%20Imran%20here%20from%20BConnect%20Technologies%20to%20review%2520your%20consultation!`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 px-2.5 rounded bg-green-500/10 hover:bg-green-500 border border-green-500/20 text-green-500 hover:text-white transition-all text-[9px] font-mono font-bold flex items-center gap-1"
                      title="Direct Chat WhatsApp"
                    >
                      <MessageSquare className="w-3 h-3" />
                      <span>WhatsApp</span>
                    </a>

                    <button
                      onClick={() => onDeleteLead(lead.id)}
                      className="p-1 px-2.5 rounded bg-red-500/10 hover:bg-red-500 border border-red-500/20 text-red-500 hover:text-white transition-all font-mono text-[9px] font-bold flex items-center gap-1"
                      title="Discard Entry"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Discard</span>
                    </button>
                  </div>

                </div>

              </div>
            ))
          )}
        </div>

        {/* Database security footer indicator */}
        <div className="bg-slate-900 dark:bg-slate-950 p-3.5 border-t border-slate-805 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <div className="flex items-center space-x-1.5">
            <Database className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span>Encrypted SQLite Memory Database Active</span>
          </div>
          <span className="text-blue-500 font-bold">CLIENT SYNC ONLINE</span>
        </div>

      </motion.div>
    </div>
  );
}
