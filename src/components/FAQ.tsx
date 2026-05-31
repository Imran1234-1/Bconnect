import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle, MessagesSquare } from 'lucide-react';
import { FAQItem } from '../types';

interface FAQProps {
  darkMode: boolean;
}

export default function FAQ({ darkMode }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<FAQItem['category'] | 'all'>('all');

  const faqs: FAQItem[] = [
    {
      category: 'websites',
      question: 'How long does it typically take to develop a brand website?',
      answer: 'Standard landing pages or clean showcase business websites are launched in 3 to 7 working days. Complex e-commerce systems with Razorpay pay integrations, automated invoice alerts, and dashboard trackers take 7 to 12 working days depending on catalog volume.'
    },
    {
      category: 'whatsapp',
      question: 'Do we need an official Green Tick to run WhatsApp Automations?',
      answer: 'No, an official Green Tick is NOT required to configure WhatsApp automation! We integrate templates, automated menus, and auto-replies directly using the official WhatsApp Business Cloud API. Standard businesses start bulk broadcasts immediately.'
    },
    {
      category: 'websites',
      question: 'Will our website work correctly on Apple iPhones and iPads?',
      answer: 'Absolutely. Every website created by BConnect Technologies is engineered using responsive, mobile-first guidelines. They adapt automatically to any screen size, with touch-target metrics exceeding 44px for smooth fingertip taps.'
    },
    {
      category: 'pricing',
      question: 'Are there any hidden monthly re-engineering maintenance fees?',
      answer: 'No hidden structural fees. BConnect believes in transparent budgets. Once we deploy to your fast server, the codebase is 100% yours. We do not lock database archives. Optional monthly retainer plans are available only if you ask.'
    },
    {
      category: 'whatsapp',
      question: 'How are WhatsApp bulk alerts governed to prevent number banning?',
      answer: 'We adhere strictly to official Meta policy criteria. We configure intelligent delayed drips, opt-out triggers, and button lists within templates. Imran provides full custom consulting during setup to guarantee absolute number security.'
    },
    {
      category: 'general',
      question: 'Where is BConnect Technologies located and can we meet?',
      answer: 'BConnect Technologies is based in Hyderabad, Telangana, India. Under the leadership of our Managing MD Imran, we meet local clients physically for consultation and work remotely with world brands via secure Slack or Zoom boards.'
    }
  ];

  const filteredFaqs = activeCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  const categories = [
    { value: 'all', label: 'All Queries' },
    { value: 'websites', label: 'Website Dev' },
    { value: 'whatsapp', label: 'WhatsApp Automation' },
    { value: 'pricing', label: 'Pricing Criteria' },
    { value: 'general', label: 'General & Support' }
  ];

  return (
    <section id="faq" className={`py-20 border-t border-b relative overflow-hidden ${darkMode ? 'bg-[#020617] border-white/5 text-slate-200' : 'bg-slate-50 border-slate-100 text-slate-900'}`}>
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 uppercase">
            CLEARING DOUBTS
          </span>
          <h2 className={`font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Frequently Asked Technical Questions
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-tech-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories togglers */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => {
                setActiveCategory(cat.value as any);
                setOpenIndex(null); // Close active when switching
              }}
              className={`px-4.5 py-2.5 rounded-2xl text-[11px] font-bold font-mono tracking-wide border cursor-pointer transition-all ${
                activeCategory === cat.value
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10'
                  : darkMode
                    ? 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-950'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQs Accordion Grid */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-3xl transition-all duration-300 overflow-hidden glass-pane ${
                  isOpen ? 'ring-1 ring-blue-500/50 shadow-lg shadow-blue-500/5' : 'hover:scale-[1.01]'
                }`}
              >
                {/* Header Clickbar */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer select-none"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-blue-500' : 'text-slate-400'}`} />
                    <span className={`text-sm sm:text-base font-bold font-display leading-tight ${
                      isOpen
                        ? darkMode ? 'text-white' : 'text-slate-905 font-semibold'
                        : darkMode ? 'text-slate-300' : 'text-slate-750'
                    }`}>
                      {faq.question}
                    </span>
                  </div>

                  <div className={`p-1.5 rounded-xl border shrink-0 transition-transform duration-300 ${
                    isOpen
                      ? 'bg-blue-500/10 border-blue-500/20 text-blue-500 rotate-180'
                      : darkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-505'
                  }`}>
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>

                {/* Answer body panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className={`px-6 pb-6 pt-1 text-xs leading-relaxed border-t border-dashed border-slate-200 dark:border-slate-850 ${
                        darkMode ? 'text-slate-350' : 'text-slate-600'
                      }`}>
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* FAQ Bottom Call helpcard */}
        <div className="mt-12 p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4 glass-pane-strong">
          <div className="flex items-center space-x-3 text-left">
            <MessagesSquare className="w-5 h-5 text-blue-500 shrink-0" />
            <div>
              <h4 className={`text-sm font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Have complex custom integrations on mind?
              </h4>
              <p className="text-2xs text-slate-400 mt-0.5">Let Imran study your sheets or catalogs. Free call booking available.</p>
            </div>
          </div>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-855 dark:bg-blue-600 dark:hover:bg-blue-700 font-mono"
          >
            Ask Imran directly ➔
          </a>
        </div>

      </div>
    </section>
  );
}
