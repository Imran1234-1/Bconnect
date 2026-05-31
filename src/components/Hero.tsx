import { motion } from 'motion/react';
import { ArrowUpRight, MessageSquareCode, Sparkles, CheckCircle2, TrendingUp, Users, ShieldCheck } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
  openLeadModal: () => void;
}

export default function Hero({ darkMode, openLeadModal }: HeroProps) {
  // Stats to display
  const stats = [
    { value: '150+', label: 'Digital Projects Delivered', icon: CheckCircle2, color: 'text-emerald-500' },
    { value: '98%', label: 'WhatsApp Automations Success', icon: MessageSquareCode, color: 'text-green-500' },
    { value: '3.5x', label: 'Average Client Lead Increase', icon: TrendingUp, color: 'text-cyan-500' },
    { value: '250k+', label: 'Chatbot Users Served Globally', icon: Users, color: 'text-blue-500' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', damping: 20, stiffness: 100 }
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-24 md:pt-40 md:pb-36 overflow-hidden bg-grid-ambient bg-[#020617] text-slate-200">
      {/* Background Mesh Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero text side */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col text-left space-y-6"
          >
            {/* Lead Tag */}
            <motion.div 
              variants={itemVariants}
              className={`inline-flex items-center space-x-2 self-start py-1.5 px-3.5 rounded-full text-xs font-semibold tracking-wide border font-mono ${
                darkMode 
                  ? 'bg-blue-950/45 border-blue-900/40 text-blue-400' 
                  : 'bg-blue-50 border-blue-100 text-blue-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
              <span>HYDERABAD'S PREMIER TECH &amp; AUTOMATION AGENCY</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              variants={itemVariants}
              className={`font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-none ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Transform Your Business with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-400 to-tech-cyan">
                Smart Websites &amp; <br className="hidden sm:inline" />
                WhatsApp Automation
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p 
              variants={itemVariants}
              className={`text-lg md:text-xl max-w-xl leading-relaxed ${
                darkMode ? 'text-slate-400' : 'text-slate-650'
              }`}
            >
              We help businesses generate more leads, automate customer communication, and grow faster through cutting-edge website development and custom AI assistant systems.
            </motion.p>

            {/* Actions */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                onClick={openLeadModal}
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-tech-cyan hover:from-blue-700 hover:to-cyan-600 shadow-lg shadow-blue-500/25 active:scale-95 transition-all text-center cursor-pointer"
              >
                <span>Get Free Consultation</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>

              <a
                href="#contact"
                className={`flex items-center justify-center px-8 py-4 rounded-2xl text-base font-semibold border transition-all hover:-translate-y-0.5 text-center ${
                  darkMode 
                    ? 'border-slate-800 bg-slate-900/60 text-slate-350 hover:bg-slate-900 hover:text-white' 
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                Contact Us
              </a>
            </motion.div>

            {/* Trust badge tags */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-dashed border-slate-200 dark:border-slate-800/80"
            >
              <div className="flex items-center space-x-2 text-sm font-medium">
                <ShieldCheck className="w-5 h-5 text-blue-500" />
                <span className={darkMode ? 'text-slate-400' : 'text-slate-600'}>ISO 27001 Secure Standards</span>
              </div>
              <div className="flex items-center space-x-2 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Instant Setup Available</span>
              </div>
            </motion.div>

          </motion.div>

          {/* Hero illustration/interactive phone-chat preview */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[9/16] rounded-[42px] border-8 border-slate-900 dark:border-slate-950 bg-slate-950 shadow-2xl overflow-hidden shadow-blue-500/10"
            >
              {/* Phone Head Speaker / Camera */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-slate-900 dark:bg-slate-950 rounded-b-2xl z-30 flex items-center justify-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-slate-850" />
                <div className="w-14 h-1.5 rounded-full bg-slate-800" />
              </div>

              {/* Phone Content: Simulated WhatsApp Flow Container */}
              <div className="absolute inset-0 pt-8 pb-3 px-3 bg-[#E5DDD5] dark:bg-slate-900 flex flex-col justify-between overflow-hidden">
                
                {/* Simulated App Header */}
                <div className="bg-emerald-700 dark:bg-slate-950 shadow p-3 rounded-2xl flex items-center justify-between z-20">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-emerald-700 dark:text-cyan-400 shadow-sm">
                      BC
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-wide">BConnect LeadBot</h4>
                      <div className="flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                        <span className="text-[9px] text-emerald-100 dark:text-cyan-300">Active Agent</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded-md bg-emerald-800 dark:bg-slate-900 text-teal-100 dark:text-cyan-300">
                    AUTOMATION LIVE
                  </span>
                </div>

                {/* Simulated chat body */}
                <div className="flex-1 py-4 overflow-y-auto no-scrollbar space-y-3.5 flex flex-col justify-end text-xs">
                  
                  {/* System message */}
                  <div className="self-center bg-white/70 dark:bg-slate-850/65 backdrop-blur px-3 py-1 rounded-lg text-[9px] text-slate-500 dark:text-slate-400 shadow-sm border border-slate-150 dark:border-slate-800">
                    🔒 End-to-end simulated workflow encryption
                  </div>

                  {/* Client inquiry */}
                  <div className="self-end bg-[#DCF8C6] dark:bg-blue-600 text-slate-900 dark:text-white p-3 rounded-2xl rounded-tr-none max-w-[85%] shadow-sm leading-relaxed border border-green-200/50 dark:border-blue-500/30">
                    Hi Imran! I need a fast e-commerce website for my business in Hyderabad. Can we automate client setup notifications via WhatsApp?
                  </div>

                  {/* Robot Auto Reply */}
                  <div className="self-start bg-white dark:bg-slate-850 text-slate-850 dark:text-slate-200 p-3 rounded-2xl rounded-tl-none max-w-[85%] shadow-sm leading-relaxed border border-slate-200 dark:border-slate-800">
                    <div className="font-semibold text-[10px] text-emerald-600 dark:text-cyan-400 mb-1 flex items-center gap-1">
                      <span>🤖 BConnect AI</span>
                      <span className="text-[8px] bg-slate-100 dark:bg-slate-800 px-1 py-0.2 rounded text-slate-500 font-mono">0.1ms reply</span>
                    </div>
                    👋 Absolutely! We specialize in lightning-fast sales sites with integrated direct WhatsApp reminders. <br/><br/>
                    <strong>Estimated setup:</strong> 4 days <br/>
                    Would you like to auto-schedule a free call with Imran Mohm?
                  </div>

                  {/* Options buttons simulation */}
                  <div className="self-start space-y-1.5 w-full max-w-[85%] pl-4">
                    <div className="p-2 bg-blue-100 dark:bg-slate-800 hover:bg-blue-200 text-blue-700 dark:text-cyan-300 border border-blue-200/60 dark:border-slate-700 text-center rounded-xl font-medium cursor-pointer transition-colors text-[10px]">
                      Yes, book call in 5 mins ⚡
                    </div>
                    <div className="p-2 bg-white dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-850 dark:text-slate-300 border border-slate-200 dark:border-slate-800 text-center rounded-xl cursor-default text-[10px]">
                      Show Portfolios 📱
                    </div>
                  </div>
                </div>

                {/* Input Simulation footer */}
                <div className="p-2 bg-white dark:bg-slate-950 rounded-xl flex items-center justify-between border border-slate-150 dark:border-slate-850 shadow-inner">
                  <span className="text-slate-400 dark:text-slate-500 text-2xs pl-2">Client is replying...</span>
                  <div className="w-6.5 h-6.5 rounded-full bg-emerald-600 dark:bg-blue-500 flex items-center justify-center text-white font-bold text-center">
                    ➔
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Glowing mini decorative widgets that float in background */}
            <div className="absolute -top-4 -right-2 bg-white dark:bg-slate-850 p-3.5 rounded-2xl shadow-xl flex items-center space-x-2.5 border border-slate-200 dark:border-slate-800 animate-float">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Sparkles className="w-4 h-4 text-blue-500" />
              </div>
              <div>
                <p className="text-[10px] text-slate-450 dark:text-slate-400">Lead Conversions</p>
                <p className="font-display font-bold text-base text-slate-900 dark:text-white">+312%</p>
              </div>
            </div>

            <div className="absolute bottom-6 -left-4 bg-white dark:bg-slate-850 p-3.5 rounded-2xl shadow-xl flex items-center space-x-2.5 border border-slate-200 dark:border-slate-800 animate-float-delayed">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-500 rounded-lg">
                <MessageSquareCode className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-slate-450 dark:text-slate-400">Reply Efficiency</p>
                <p className="font-display font-bold text-sm text-slate-900 dark:text-white">Instant Response</p>
              </div>
            </div>
          </div>

        </div>

        {/* Home bottom: Trust badges stats row */}
        <div className="mt-20 md:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={idx}
              className="p-6 rounded-3xl text-center flex flex-col items-center justify-center hover:-translate-y-1 transition-all glass-pane hover:scale-[1.02] duration-300"
            >
              <div className={`p-2.5 rounded-xl bg-blue-500/10 mb-3.5 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-white">
                {stat.value}
              </span>
              <span className="text-xs mt-1.5 leading-snug max-w-[150px] font-medium text-slate-400">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
