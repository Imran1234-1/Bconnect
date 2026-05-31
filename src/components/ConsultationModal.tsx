import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Sparkles, CheckCircle, Smartphone, User, ShieldCheck, AlertCircle } from 'lucide-react';
import { Lead } from '../types';

interface ConsultationModalProps {
  darkMode: boolean;
  isOpen: boolean;
  onClose: () => void;
  onAddLead: (lead: Omit<Lead, 'id' | 'timestamp' | 'status'>) => void;
  preselectedService?: string;
}

export default function ConsultationModal({ darkMode, isOpen, onClose, onAddLead, preselectedService }: ConsultationModalProps) {
  const [formState, setFormState] = useState({
    name: '',
    businessName: '',
    phone: '',
    service: preselectedService || 'Business Website Development',
    message: ''
  });
  const [isDone, setIsDone] = useState(false);
  const [errorGrave, setErrorGrave] = useState('');

  React.useEffect(() => {
    if (preselectedService) {
      setFormState(prev => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorGrave('');

    if (!formState.name.trim()) return setErrorGrave('Please provide a name.');
    if (!formState.phone.trim()) return setErrorGrave('Please specify your WhatsApp number.');

    // Simple numeric validating regex
    const digitsOnly = formState.phone.replace(/[^0-9]/g, '');
    if (digitsOnly.length < 8) {
      return setErrorGrave('Please provide a valid active phone number.');
    }

    onAddLead({
      name: formState.name,
      businessName: formState.businessName || 'Confidential Enterprise',
      phone: formState.phone,
      service: formState.service,
      message: formState.message || 'Booked immediate quick session.'
    });

    setIsDone(true);
    setTimeout(() => {
      // Clean and close
      setFormState({
        name: '',
        businessName: '',
        phone: '',
        service: 'Business Website Development',
        message: ''
      });
      setIsDone(false);
      onClose();
    }, 4500);
  };

  const servicesOptionList = [
    'Business Website Development',
    'E-Commerce Website Development',
    'WhatsApp Automation',
    'AI Chatbots',
    'Lead Generation Systems',
    'CRM Integration',
    'Digital Marketing',
    'Custom Web Applications'
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            className="relative w-full max-w-md rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden z-10 glass-pane-strong text-white"
          >
            
            {/* Close Button X */}
            <button
              onClick={onClose}
              className={`absolute top-4 right-4 p-2 rounded-xl transition-all ${
                darkMode ? 'bg-slate-900 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-650 hover:text-slate-900'
              }`}
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Title card */}
            <div className="mb-6">
              <span className="text-[10px] font-mono font-bold tracking-wider text-blue-500 uppercase block mb-1">
                INSTANT SCHEDULER WIZARD
              </span>
              <h3 className="font-display text-xl font-bold">
                Book Fast Free Call
              </h3>
              <p className="text-2xs text-slate-400 mt-0.5">We will evaluate your stack and prepare free quotes drafts.</p>
            </div>

            {/* Display success state */}
            {isDone ? (
              <div className="p-6 text-center space-y-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-slate-900 dark:text-emerald-300">
                <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto animate-bounce" />
                <div>
                  <h4 className="text-sm font-bold font-display text-emerald-600 dark:text-emerald-400">Consultation Scheduled!</h4>
                  <p className="text-2xs text-slate-400 dark:text-emerald-300/80 leading-relaxed max-w-xs mx-auto mt-1">
                    Your request was recorded on BConnect leads terminal. Imran will reach you back over WhatsApp in under 30 minutes! Feel free to view your CRM status.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                {errorGrave && (
                  <div className="p-3 bg-red-500/15 border border-red-500/20 rounded-xl text-2xs text-red-500 flex items-center gap-1.5 font-semibold">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorGrave}</span>
                  </div>
                )}

                {/* Name inputs */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Your Name <strong className="text-red-500">*</strong></label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder="Imran Khan"
                      required
                      className="w-full pl-9 pr-4 py-2.5 bg-transparent text-xs rounded-xl focus:ring-1 focus:ring-blue-500 outline-none glass-input text-white"
                    />
                  </div>
                </div>

                {/* Business input */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Trading Firm Name</label>
                  <input
                    type="text"
                    name="businessName"
                    value={formState.businessName}
                    onChange={handleInputChange}
                    placeholder="Zeta Diagnostics Ltd"
                    className="w-full px-3.5 py-2.5 bg-transparent text-xs rounded-xl focus:ring-1 focus:ring-blue-500 outline-none glass-input text-white"
                  />
                </div>

                {/* WhatsApp input */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">WhatsApp Active Mobile <strong className="text-red-500">*</strong></label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-3 w-4 h-4 animate-pulse text-emerald-405" />
                    <input
                      type="tel"
                      name="phone"
                      value={formState.phone}
                      onChange={handleInputChange}
                      placeholder="+91 99663 38188"
                      required
                      className="w-full pl-9 pr-4 py-2.5 bg-transparent text-xs rounded-xl focus:ring-1 focus:ring-blue-500 outline-none glass-input text-white"
                    />
                  </div>
                </div>

                {/* service select drop */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Target Core Program</label>
                  <select
                    name="service"
                    value={formState.service}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 bg-transparent text-xs rounded-xl focus:ring-1 focus:ring-blue-500 outline-none glass-input text-slate-350"
                  >
                    {servicesOptionList.map((svc, sIdx) => (
                      <option key={sIdx} value={svc} className="bg-[#030712] text-slate-200">
                        {svc}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-tech-cyan cursor-pointer-important hover:from-blue-700 hover:to-cyan-600 shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5 pt-3"
                >
                  <Send className="w-3.5 h-3.5 text-teal-100" />
                  <span>Schedule Consultation Call</span>
                </button>

                {/* Secure trust footnote inside modal */}
                <div className="flex items-center justify-center space-x-1.5 pt-2 border-t border-dashed border-slate-200 dark:border-slate-850 mt-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span className="text-[9px] font-mono text-slate-450 uppercase font-black">Authorized ISO Lead Protocol</span>
                </div>

              </form>
            )}

          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
