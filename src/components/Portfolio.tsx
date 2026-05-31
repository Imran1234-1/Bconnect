import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Tag, Sparkles, HeartHandshake, Eye, MessageSquareCode, Tablet, Database, Laptop, Info, X } from 'lucide-react';
import { PortfolioItem } from '../types';

interface PortfolioProps {
  darkMode: boolean;
}

export default function Portfolio({ darkMode }: PortfolioProps) {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [demoItem, setDemoItem] = useState<PortfolioItem | null>(null);

  const categories = [
    { value: 'all', label: 'All Projects' },
    { value: 'websites', label: 'Websites' },
    { value: 'automation', label: 'Automations' },
    { value: 'chatbots', label: 'AI Chatbots' },
  ];

  const items: PortfolioItem[] = [
    {
      id: 'prop-wa',
      title: 'Real Estate WhatsApp Auto-Nurture System',
      category: 'automation',
      description: 'Built for a premium Hyderabad agency. Auto-replies to housing inquiries, qualifies layout queries, dynamically presents catalogs, and automatically logs lead phone files inside Google Sheets.',
      imagePlaceholder: 'Real Estate Automation',
      tags: ['WhatsApp Cloud API', 'AI Qualifier', 'NodeJS Webhook', 'Google Sheets CRM'],
      featuresString: [
        'Automatic Catalog downloads over chat buttons',
        'Human manager alert when budget exceeds ₹1 Crore',
        'Direct site-visit calendar appointment booking',
        '94% response speed acceleration rate'
      ]
    },
    {
      id: 'wholesale-dist',
      title: 'Zeta Meds Bulk Order Dispatch Automation',
      category: 'automation',
      description: 'Engineered a stock-distribution automation pipeline for a pharmacy wholesaler. Converts Excel bulk uploads into dynamic client-specific WhatsApp catalog selections and alerts delivery drivers with SMS route files.',
      imagePlaceholder: 'Bulk Order Dispatcher',
      tags: ['Excel Bulk Parser', 'WhatsApp Business API', 'Geocoding Engine', 'Interactive Nodes'],
      featuresString: [
        'Automated conversion of 1,000+ SKU sheets to chat menus in under 4 seconds',
        'Instant dynamic PDF invoices sent on final checkout completion',
        'Geo-optimized local transport routing alerts automated to delivery vans',
        'Eliminated manual order reconciliation errors and speed bounds entirely'
      ]
    },
    {
      id: 'retail-store',
      title: 'DuraHome E-Commerce Store with UPI Billing',
      category: 'websites',
      description: 'A fully custom online furniture inventory catalog with lightning-fast sub-second search, Razorpay secure gateway integration, and automated WhatsApp invoice PDF trigger systems.',
      imagePlaceholder: 'DuraHome online store',
      tags: ['Next.js React Store', 'Razorpay Payment', 'UPI direct', 'WhatsApp Bill API'],
      featuresString: [
        'Dynamic inventory depletion safety triggers',
        'Integrated automated abandoned-cart recovery prompts',
        'Instant copy-paste client discount engines',
        'Automated local transport driver alert notifications'
      ]
    },
    {
      id: 'apex-logistics',
      title: 'Apex Logistics Global Dispatch Portal',
      category: 'websites',
      description: 'A high-performance operational portal for tracking container cargo. Integrates real-time shipment progress streams, customized cargo manifest generators, and automated customer notifications.',
      imagePlaceholder: 'Logistics Portal dashboard',
      tags: ['Next.js App Router', 'Tailwind Grid Engine', 'Dynamic PDF Manifests', 'Custom ETA Stream'],
      featuresString: [
        'One-click client consignment manifest sheet generator',
        'Sub-second transit map update times over weak networks',
        'Automated WhatsApp/SMS alerts when shipments enter regional zones',
        'Successfully lowered service status support volume by 42%'
      ]
    },
    {
      id: 'fintech-funnel',
      title: 'CapitalLink High-Conversion Quote Funnel',
      category: 'websites',
      description: 'A multi-step financial assessment wizard styled with smooth transitions, customized algorithms estimating business loans, and immediate direct CRM injection mapping.',
      imagePlaceholder: 'CapitalLink quotes wizard',
      tags: ['Quote Calculation Engine', 'Multi-step Form', 'Hubspot Integration', 'SMS alerts'],
      featuresString: [
        'Dynamic OTP assessment block prevents fraud',
        'Responsive analytics panel graphs lead origins',
        'Direct SMS alert to loan officer group within 15 seconds',
        '31% conversion rate increase achieved'
      ]
    },
    {
      id: 'medicare-bot',
      title: 'Ananya Clinics Document-Trained Chatbot',
      category: 'chatbots',
      description: 'An intelligent support hub calibrated on clinic doctor specialties, consultation hours, and prescription instructions. Handles 450+ patient queries daily without human staff intervention.',
      imagePlaceholder: 'Medical Assistant Bot',
      tags: ['Gemini Model Context', 'Clinic PDF Index', 'Live Chat Support', 'WhatsApp Trigger'],
      featuresString: [
        'Strict HIPAA security data standards compliance',
        'Automatic doctor block bookings tracking',
        'Interactive Telugu & Hindi speech transcription capabilities',
        'Saves local staff 12 hours weekly'
      ]
    },
    {
      id: 'supreme-legal',
      title: 'Supreme Legal Contract Compliance Bot',
      category: 'chatbots',
      description: 'An AI assistant calibrated on Indian enterprise lease treaties and corporate contract guidelines. Scans legal drafts, flags problematic non-standard clauses, and suggests corrected formulations.',
      imagePlaceholder: 'Supreme Legal RAG Companion',
      tags: ['Gemini Prompt Context', 'PDF Document Indexing', 'Risk Rating Engine', 'Alternative Clause Gen'],
      featuresString: [
        'Scans 50+ page legal drafts for specific liability thresholds in seconds',
        'Instantly logs risk assessment cards with draft color highlights',
        'Context-aware alternative draft clause suggester calibrated to regional Indian acts',
        'Reduced pre-negotiation contract vetting cycles by up to 75%'
      ]
    }
  ];

  const filteredItems = activeTab === 'all' 
    ? items 
    : items.filter(item => item.category === activeTab);

  return (
    <section id="portfolio" className={`py-20 border-t border-b relative overflow-hidden ${darkMode ? 'bg-[#020617] border-white/5 text-slate-200' : 'bg-slate-50 border-slate-100 text-slate-900'}`}>
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 uppercase">
            OUR COMPLETED CASE FILES
          </span>
          <h2 className={`font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            High-Performance Systems We Have Engineered &amp; Launched
          </h2>
          <p className={`mt-4 text-base ${darkMode ? 'text-slate-400' : 'text-slate-650'}`}>
            Every project represents BConnect Technologies’ absolute focus on standard code design, sub-second load benchmark, and automated ease.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-tech-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveTab(cat.value)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide border cursor-pointer transition-all ${
                activeTab === cat.value
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10'
                  : darkMode
                    ? 'border-slate-850 bg-slate-950 text-slate-400 hover:text-white hover:border-slate-750'
                    : 'border-slate-205 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-950'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              key={item.id}
              className="rounded-3xl overflow-hidden flex flex-col justify-between group glass-pane transition-all hover:scale-[1.01] duration-350"
            >
              <div>
                {/* Styled CSS Representation of dashboard/screnshot */}
                <div className="relative aspect-[16/9] bg-gradient-to-br from-slate-900 via-slate-850 to-slate-950 border-b border-slate-800/80 p-5 flex flex-col justify-between overflow-hidden">
                  
                  {/* Subtle glowing orb in card header */}
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-blue-500/10 dark:bg-blue-600/15 blur-2xl pointer-events-none" />

                  {/* Mock Window Topbar */}
                  <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 z-10">
                    <div className="flex items-center space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                    </div>
                    <span className="text-[9px] font-mono font-medium text-slate-500 px-3 py-0.5 rounded-md bg-slate-950/65">
                      bconnect://cases/{item.id}
                    </span>
                  </div>

                  {/* Simulated Visual Content based on Project Type */}
                  <div className="flex-1 flex items-center justify-center py-4 z-10">
                    {item.category === 'automation' ? (
                      <div className="w-full max-w-[280px] bg-slate-950 p-4 rounded-xl border border-slate-850 shadow-inner space-y-2">
                        <div className="flex items-center justify-between text-[9px] font-mono text-cyan-400">
                          <span>🔵 WhatsApp cloud incoming</span>
                          <span className="text-[8px] bg-slate-900 text-slate-400 px-1.5 rounded">active webhook</span>
                        </div>
                        <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-850 flex items-center justify-between">
                          <p className="text-[10px] text-white font-mono truncate">
                            {item.id === 'wholesale-dist' ? 'Bulk Dispatch' : '996633xxxx: catalog_req'}
                          </p>
                          <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-ping" />
                        </div>
                        <p className="text-[8px] text-slate-500 font-mono italic">
                          {item.id === 'wholesale-dist' 
                            ? 'Result: parsed 1,420 stock SKUs -> routed delivery alert' 
                            : 'Result: auto_fired catalog.pdf, google_sheets logged status: 200'}
                        </p>
                      </div>
                    ) : item.category === 'chatbots' ? (
                      <div className="w-full max-w-[280px] bg-slate-950 border border-slate-850 p-4 rounded-xl shadow-inner space-y-2">
                        <div className="flex items-center justify-between text-[9px] font-mono text-blue-400">
                          <span>🤖 Gemini Document parsing</span>
                          <span>99.2% certainty</span>
                        </div>
                        <div className="text-[9px] bg-slate-900/60 p-2 text-slate-300 font-mono rounded-lg border border-slate-850 leading-relaxed">
                          {item.id === 'supreme-legal' ? (
                            <>
                              q_ref: "Flag clause 14.5 liability limit?" <br />
                              ai_reply: "Clause 14.5 exceeds standard threshold. Suggesting alternative..."
                            </>
                          ) : (
                            <>
                              q_ref: "Which doctor is available on Saturday for joint therapy?" <br />
                              ai_reply: "Dr. Ananya is active Saturday 9 AM to 1 PM. Let me book slot?"
                            </>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="w-full max-w-[280px] bg-slate-950 border border-slate-850 p-4 rounded-xl shadow-inner space-y-2">
                        <div className="flex items-center justify-between text-[9px] font-mono text-emerald-400">
                          {item.id === 'apex-logistics' ? (
                            <>
                              <span>🚢 logistics_tracker.exe</span>
                              <span className="text-white bg-blue-600 px-1 rounded text-[8px]">Transit active</span>
                            </>
                          ) : item.id === 'fintech-funnel' ? (
                            <>
                              <span>🏦 business_loan_calc.py</span>
                              <span className="text-white bg-indigo-600 px-1 rounded text-[8px]">Calculating</span>
                            </>
                          ) : (
                            <>
                              <span>💻 durahome_checkout.exe</span>
                              <span className="text-white bg-emerald-600 px-1 rounded text-[8px]">Razorpay Live</span>
                            </>
                          )}
                        </div>
                        <div className="flex justify-between items-center text-[10px]">
                          {item.id === 'apex-logistics' ? (
                            <>
                              <span className="text-slate-400 font-sans">Active Cargoes:</span>
                              <span className="font-semibold text-blue-400">14 Containers (Tracked)</span>
                            </>
                          ) : item.id === 'fintech-funnel' ? (
                            <>
                              <span className="text-slate-400 font-sans">Funnel Completion:</span>
                              <span className="font-bold text-indigo-400">31% Rate Increase</span>
                            </>
                          ) : (
                            <>
                              <span className="text-slate-400">UPI Pay Status:</span>
                              <span className="font-semibold text-emerald-400">₹72,450 (Received)</span>
                            </>
                          )}
                        </div>
                        <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                          <span 
                            className={`block h-full rounded-full ${
                              item.id === 'apex-logistics' 
                                ? 'bg-blue-500 w-[95%]' 
                                : item.id === 'fintech-funnel' 
                                  ? 'bg-indigo-500 w-[63%]' 
                                  : 'bg-emerald-500 w-[80%]'
                            }`} 
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Corner tags */}
                  <div className="flex items-center justify-between z-10">
                    <div className="flex items-center space-x-1">
                      <Tag className="w-3 h-3 text-cyan-400" />
                      <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">
                        {item.category} file
                      </span>
                    </div>
                    <span className="text-[9px] px-2 py-0.5 rounded-md bg-cyan-950 text-cyan-300 font-bold border border-cyan-800/30">
                      Case #{item.id.toUpperCase()}
                    </span>
                  </div>

                </div>

                {/* Details side */}
                <div className="p-6">
                  <h3 className={`font-display text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {item.title}
                  </h3>
                  <p className={`text-xs leading-relaxed mb-6 ${darkMode ? 'text-slate-404' : 'text-slate-600'}`}>
                    {item.description}
                  </p>

                  {/* Scope details */}
                  <div className="mb-6 space-y-2.5">
                    <h4 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wide">
                      Key project results &amp; specs:
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {item.featuresString.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start space-x-2">
                          <span className="mt-1.5 h-1 w-1 bg-blue-500 rounded-full shrink-0" />
                          <p className={`text-[11px] leading-snug font-medium ${darkMode ? 'text-slate-350' : 'text-slate-700'}`}>
                            {feat}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom tag actions */}
              <div className="px-6 pb-6 pt-4 border-t border-dashed border-slate-200 dark:border-slate-850 flex flex-wrap gap-1.5 justify-between items-center mt-auto">
                <div className="flex flex-wrap gap-1">
                  {item.tags.slice(0, 2).map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      className={`text-[8px] font-mono font-bold px-2 py-0.5 rounded-lg ${
                        darkMode ? 'bg-slate-900 text-slate-400 border border-slate-800/40' : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setDemoItem(item)}
                  className="flex items-center gap-1 text-[10px] font-bold text-blue-500 hover:text-blue-600 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Tech Stack</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Case Demo Stack Modal */}
      <AnimatePresence>
        {demoItem && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDemoItem(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-lg rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden z-10 glass-pane-strong text-white"
            >
              <button 
                onClick={() => setDemoItem(null)}
                className={`absolute top-4 right-4 p-2 rounded-xl transition-all ${
                  darkMode ? 'bg-slate-900 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-650 hover:text-slate-900'
                }`}
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-4">
                <span className="text-[10px] font-mono font-bold text-blue-500 tracking-wide block uppercase mb-1">
                  CASE SPECIFICATION SYSTEM
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold">
                  {demoItem.title}
                </h3>
              </div>

              {/* Stack Details Box */}
              <div className="space-y-4 my-5 bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/80">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono font-semibold">Architecture Stack Frameworks:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {demoItem.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-mono px-2 py-1 rounded bg-blue-100/60 dark:bg-slate-950 text-blue-800 dark:text-cyan-300 border border-blue-200/40 dark:border-slate-800/60">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-2xs text-slate-400 italic">
                  *This pipeline is designed utilizing isolated server actions, webhook parsing models, and optimized payload validation logic to prevent redundant execution costs.
                </p>
              </div>

              {/* Support details */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wide">
                  Maintained &amp; Consulted by Imran Mohm:
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-xs">
                    <Tablet className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>WhatsApp business Official API deployment assist loaded</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <Laptop className="w-4 h-4 text-blue-500 shrink-0" />
                    <span>Complete secure repository deployment transfer file option</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <HeartHandshake className="w-4 h-4 text-pink-500 shrink-0" />
                    <span>Guaranteed 24-hr resolution support priority label included</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-850 flex justify-end">
                <button
                  onClick={() => setDemoItem(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800"
                >
                  Close Specification
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
