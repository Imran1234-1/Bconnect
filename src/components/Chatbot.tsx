import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquareCode, X, Send, Sparkles, User, HelpCircle, CheckCircle, Smartphone } from 'lucide-react';
import { Lead } from '../types';

interface ChatbotProps {
  darkMode: boolean;
  onAddLead: (lead: Omit<Lead, 'id' | 'timestamp' | 'status'>) => void;
}

interface Message {
  id: string;
  sender: 'bot' | 'visitor';
  text: string;
  options?: string[];
  timestamp: string;
}

export default function Chatbot({ darkMode, onAddLead }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [botState, setBotState] = useState<'welcome' | 'choosing_service' | 'asking_name' | 'asking_phone' | 'asking_message' | 'completed'>('welcome');
  const [temporaryLead, setTemporaryLead] = useState({
    name: '',
    phone: '',
    service: 'AI Chatbots',
    message: ''
  });

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Initialize bot welcome greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'msg-init-1',
          sender: 'bot',
          text: "👋 Hello! Welcome to BConnect Technologies. I'm your virtual business pilot assistant.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        {
          id: 'msg-init-2',
          sender: 'bot',
          text: "What major technology scaling problem are you trying to optimize currently?",
          options: [
            'Website Development 💻',
            'WhatsApp Automation 🤖',
            'Lead Capture Funnels ⚡',
            'Custom CRM Setup 📊'
          ],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [messages]);

  // Keep scroll focused near base
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const addVisitorMessage = (text: string) => {
    const newMsg: Message = {
      id: `visitor-${Date.now()}`,
      sender: 'visitor',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const addBotMessage = (text: string, options?: string[]) => {
    const newMsg: Message = {
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text,
      options,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const handleOptionClick = (option: string) => {
    // Register visitor choice
    addVisitorMessage(option);

    const cleanOptionStr = option.replace(/[^a-zA-Z ]/g, '').trim();

    if (botState === 'welcome') {
      setTemporaryLead(prev => ({ ...prev, service: cleanOptionStr }));
      setBotState('asking_name');
      
      setTimeout(() => {
        addBotMessage("Great choice! Standard launch takes under a week. Let’s prepare a free quote. What is your full name?");
      }, 600);
    }
  };

  const handleFormInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const typedVal = inputText.trim();
    setInputText('');

    addVisitorMessage(typedVal);

    // Bot logical sequential triggers
    setTimeout(() => {
      if (botState === 'asking_name') {
        setTemporaryLead(prev => ({ ...prev, name: typedVal }));
        setBotState('asking_phone');
        addBotMessage(`Pleasure meeting you, ${typedVal}! What is your direct WhatsApp or Mobile number so Imran can share our calendar schedule link?`);
      } 
      else if (botState === 'asking_phone') {
        // Simple validate digit
        const cleanDigitsChar = typedVal.replace(/[^0-9]/g, '');
        if (cleanDigitsChar.length < 8) {
          addBotMessage("Oops, that numbers format seems incomplete. Could you please share a valid India (+91) or international WhatsApp number?");
          return;
        }

        setTemporaryLead(prev => ({ ...prev, phone: typedVal }));
        setBotState('asking_message');
        addBotMessage("Perfect. Lastly, could you briefly describe what specific feature you need? (e.g. 'UPI payment checkout', 'Broadcast newsletters', etc.)");
      } 
      else if (botState === 'asking_message') {
        const finalMessage = typedVal;
        
        // Call callback to dispatch lead securely locally
        onAddLead({
          name: temporaryLead.name,
          phone: temporaryLead.phone,
          service: temporaryLead.service,
          businessName: 'AI Chatbot Qualifier',
          message: finalMessage
        });

        setBotState('completed');
        addBotMessage("🎉 Tremendous! Your consultation request has been successfully registered on Imran's private Lead Dashboard.");
        addBotMessage("Our representative will dial or ping you over WhatsApp within the next 30 minutes. Let us connect soon! Have a stellar day!");
      }
    }, 650);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Dynamic Expanding WhatsApp Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: 'spring', damping: 21, stiffness: 180 }}
            className="w-[90vw] sm:w-[360px] h-[500px] rounded-3xl shadow-2xl flex flex-col overflow-hidden mb-4 relative z-50 glass-pane-strong text-white"
          >
            {/* Header branding band */}
            <div className="bg-gradient-to-r from-blue-600 via-blue-550 to-tech-cyan p-4 flex items-center justify-between text-white shadow-md">
              <div className="flex items-center space-x-2.5">
                {/* avatar bot circle */}
                <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white font-mono font-bold text-center">
                  🤖
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold tracking-wide">BConnect Virtual Guide</h4>
                  <p className="text-[10px] text-blue-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping" />
                    <span>Inbound Lead Qualifier Bot</span>
                  </p>
                </div>
              </div>

              {/* Close window X */}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Log Area */}
            <div 
              ref={chatContainerRef}
              className="flex-1 p-4 overflow-y-auto space-y-3.5 flex flex-col no-scrollbar bg-slate-900/15"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[85%] ${
                    msg.sender === 'visitor' ? 'self-end items-end' : 'self-start items-start'
                  }`}
                >
                  {/* Sender title label */}
                  <span className="text-[9px] text-slate-400 mb-0.5 px-1 uppercase font-mono font-semibold">
                    {msg.sender === 'visitor' ? 'Visitor' : 'BConnect Guide'}
                  </span>

                  {/* Body speech bubble */}
                  <div className={`p-3 rounded-2xl leading-normal text-xs ${
                    msg.sender === 'visitor'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'glass-pane text-slate-200 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>

                  {/* Bubble interactive clickable button options */}
                  {msg.options && (
                    <div className="flex flex-wrap gap-1.5 mt-2 w-full">
                      {msg.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          onClick={() => handleOptionClick(opt)}
                          className={`text-[10px] font-semibold font-mono py-1.5 px-3 rounded-xl border cursor-pointer hover:scale-[1.03] transition-transform text-left ${
                            darkMode
                              ? 'bg-slate-900 border-slate-800 text-cyan-400 hover:bg-slate-850 hover:text-white'
                              : 'bg-white border-slate-200 text-blue-600 hover:bg-blue-50/50'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* timestamp code */}
                  <span className="text-[8px] text-slate-400 mt-1 px-1 font-mono">{msg.timestamp}</span>
                </div>
              ))}
            </div>

            {/* Simulated TextInput Footer */}
            {botState !== 'welcome' && botState !== 'completed' && (
              <form 
                onSubmit={handleFormInputSubmit}
                className="p-3.5 border-t border-white/5 flex items-center justify-between gap-1.5 bg-slate-900/20"
              >
                {/* Visual state guide icon */}
                <div className="shrink-0 text-slate-400">
                  {botState === 'asking_name' && <User className="w-4 h-4 text-cyan-400" />}
                  {botState === 'asking_phone' && <Smartphone className="w-4 h-4 text-emerald-400" />}
                </div>

                <input
                  type={botState === 'asking_phone' ? 'tel' : 'text'}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={
                    botState === 'asking_name' ? 'Enter full name...' :
                    botState === 'asking_phone' ? 'Enter direct mobile...' : 'Describe feature needed...'
                  }
                  required
                  className="flex-1 px-3 py-2 text-xs rounded-xl focus:ring-1 focus:ring-blue-500 outline-none bg-transparent glass-input text-white"
                />

                <button
                  type="submit"
                  className="p-2 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white cursor-pointer active:scale-95 transition-transform shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            {/* Mini helper disclaimer inside bot */}
            <div className="p-1.5 text-center text-[7px] font-mono tracking-wider transition-colors uppercase select-none bg-slate-950/40 text-slate-400">
              ⚡ BConnect automation engine sandbox v1.2
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Activator Node Bubble */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-4 rounded-3xl bg-gradient-to-r from-blue-600 via-blue-550 to-tech-cyan text-white shadow-2xl hover:shadow-blue-500/30 cursor-pointer flex items-center justify-center border-2 border-white/10 hover:-translate-y-0.5 transition-all"
        title="Automated Assistant Widget"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90 }} animate={{ rotate: 0 }} exit={{ rotate: 90 }}>
              <X className="w-6 h-6 shrink-0" />
            </motion.div>
          ) : (
            <motion.div key="chat" className="flex items-center space-x-1.5" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
              {/* glowing halo tracker */}
              <div className="absolute top-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full animate-pulse" />
              <MessageSquareCode className="w-6 h-6 shrink-0" />
              <span className="hidden sm:inline font-display text-xs font-bold leading-none tracking-wide text-white pr-1">
                Chat with Imran's Bot
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

    </div>
  );
}
