import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Laptop, ShoppingBag, MessageCircle, Bot, Zap, Database, Megaphone, Code, 
  CheckCircle, ArrowRight, X, Sparkles, AlertCircle 
} from 'lucide-react';
import { Service } from '../types';

interface ServicesProps {
  darkMode: boolean;
  openLeadModalWithService: (serviceName: string) => void;
}

export default function Services({ darkMode, openLeadModalWithService }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const servicesData: Service[] = [
    {
      id: 'web-dev',
      title: 'Business Website Development',
      description: 'Fully responsive, search-friendly corporate showcase sites designed to turn casual visitors into paying customers. Powered by fast servers and lightweight React code.',
      iconName: 'Laptop',
      tags: ['Next.js', 'React', 'Tailwind', 'SEO Built-In'],
      features: [
        'Desktop & Mobile Friendly layouts',
        'Built-in Technical SEO optimization',
        'Contact and capture forms integrated',
        'Sub-second first contentful paint (FCP)',
        'SSL certificate & deployment setup'
      ]
    },
    {
      id: 'ecom-dev',
      title: 'E-Commerce Website Development',
      description: 'Performant, secure electronic stores. Complete with inventory catalogs, fast search, automated discounts, secure Indian & global payment processors (Razorpay, Stripe).',
      iconName: 'ShoppingBag',
      tags: ['Online Store', 'Indian Gateways', 'Stock Sync', 'WhatsApp Bill'],
      features: [
        'Secure billing checkout with zero leakage',
        'WhatsApp invoice and order alerts setup',
        'Dynamic inventory management panel',
        'Automated abandoned cart coupons',
        'Support for Razorpay, Stripe, and UPI'
      ]
    },
    {
      id: 'wa-auto',
      title: 'WhatsApp Automation',
      description: 'Supercharge notifications. Automate order alerts, payment reminders, promotional broadcasts, and query routing using the official WhatsApp Business Cloud API.',
      iconName: 'MessageCircle',
      tags: ['Official Cloud API', 'Broadcasts', 'Interactive Buttons', 'Drip Follow-ups'],
      features: [
        'Official Green Tick consultation',
        'Unlimited bulk promotional broadcast sheets',
        'Automatic transactional updates (Bills, OTPs)',
        'Intelligent button/list menus inside chats',
        'Customer support ticket assignment labels'
      ]
    },
    {
      id: 'ai-chat',
      title: 'AI Chatbots',
      description: 'Intelligent virtual assistants trained on your business documents. Answering questions 24/7, qualifying potential clients, and syncing inquiries directly to your phone/CRM.',
      iconName: 'Bot',
      tags: ['ChatGPT/Gemini Powered', 'Document Trained', 'Lead Qualifier', 'No Coding Req'],
      features: [
        'Document and website crawling indexing capabilities',
        'Zero latent pre-trained conversion replies',
        'Seamless human support agent hand-off',
        'Embedded widget & API integration capabilities',
        'Multiple language support (Hindi, Telugu, English)'
      ]
    },
    {
      id: 'lead-gen',
      title: 'Lead Generation Systems',
      description: 'Architecting dynamic capture flows. Interactive consultation step-forms, quote engines, and landing funnels engineered to convert traffic into direct inquiries.',
      iconName: 'Zap',
      tags: ['High-Performance Funnels', 'Multi-Step Engines', 'Verify API', 'SMS Alert'],
      features: [
        'Custom interactive estimation forms',
        'Direct SMS / WhatsApp lead alarm alerts for staff',
        'Intelligent field checking prevents fake requests',
        'Instant copyable customer quotes via email',
        'A/B tested layouts maximize form success rate'
      ]
    },
    {
      id: 'crm-int',
      title: 'CRM Integration',
      description: 'Connect your website and chat operations with Hubspot, Zoho, Salesforce, or Google Sheets. No more manual lead double entry; everything flows securely.',
      iconName: 'Database',
      tags: ['Webhook Trigger', 'Sheets Auto Pilot', 'CRM Mapping', 'Staff Alert'],
      features: [
        'Immediate client synchronization to CRM sheets',
        'Automatic pipeline assignment & tracking rules',
        'Custom webhook development for external systems',
        'Team task list delegation upon new lead arrival',
        'Historical client activity reports'
      ]
    },
    {
      id: 'digi-mark',
      title: 'Digital Marketing',
      description: 'Google Ads, Meta Advertising, and SEO campaigns crafted to put your services in front of active buyers in Hyderabad and beyond.',
      iconName: 'Megaphone',
      tags: ['Google Search Ads', 'Meta Retargeting', 'Local SEO Map', 'ROI Reports'],
      features: [
        'Hyperlocal Hyderabad targeted Map SEO',
        'Google PPC dynamic campaign structuring',
        'Facebook/Instagram conversion layout setup',
        'Comprehensive ROI spreadsheets showing costs',
        'Continuous click tracking optimization'
      ]
    },
    {
      id: 'web-apps',
      title: 'Custom Web Applications',
      description: 'Tailored corporate dashboards, tracking portals, inventory management systems, and proprietary automation systems scaled to match your precise operations.',
      iconName: 'Code',
      tags: ['Tailored Dashboards', 'Full Stack Node', 'Secure DB', 'Enterprise API'],
      features: [
        'Intuitive custom portal user access rules',
        'Custom server-side logical computations',
        'High performance architecture scales with load',
        'Robust data encryption at rest and transit',
        'Complete documentation & support package'
      ]
    }
  ];

  // Helper to render lucide React Icons
  const IconRenderer = ({ name, className }: { name: string; className: string }) => {
    switch (name) {
      case 'Laptop': return <Laptop className={className} />;
      case 'ShoppingBag': return <ShoppingBag className={className} />;
      case 'MessageCircle': return <MessageCircle className={className} />;
      case 'Bot': return <Bot className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'Database': return <Database className={className} />;
      case 'Megaphone': return <Megaphone className={className} />;
      case 'Code': return <Code className={className} />;
      default: return <Laptop className={className} />;
    }
  };

  return (
    <section id="services" className={`py-20 relative overflow-hidden ${darkMode ? 'bg-[#020617] text-slate-200' : 'bg-white text-slate-900'}`}>
      
      {/* Absolute floating grids */}
      <div className="absolute top-1/4 right-[5%] w-96 h-96 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-96 h-96 rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 uppercase">
            OUR CORE COMPETENCE
          </span>
          <h2 className={`font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Cutting-Edge Solutions to Automate &amp; Scale Your Business
          </h2>
          <p className={`mt-4 text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            BConnect Technologies designs products to solve human latency. Every implementation is responsive, modern, and focused purely on business conversion.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-tech-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="p-6 rounded-3xl flex flex-col justify-between group cursor-pointer transition-all duration-300 hover:-translate-y-1.5 glass-pane hover:scale-[1.01]"
            >
              <div>
                {/* Icon wrapper & highlight on hover */}
                <div className={`p-3.5 rounded-xl w-12 h-12 flex items-center justify-center mb-5 transition-transform group-hover:scale-105 duration-300 ${
                  darkMode 
                    ? 'bg-slate-950 text-blue-400 border border-slate-800/80 group-hover:bg-gradient-to-tr group-hover:from-blue-600 group-hover:to-cyan-400 group-hover:text-white' 
                    : 'bg-white text-blue-600 shadow-sm border border-slate-100 group-hover:bg-gradient-to-tr group-hover:from-blue-600 group-hover:to-cyan-400 group-hover:text-white_important group-hover:text-white'
                }`}>
                  <IconRenderer name={service.iconName} className="w-6 h-6" />
                </div>

                <h3 className={`font-display text-lg font-bold mb-2 group-hover:text-blue-500 dark:group-hover:text-cyan-400 transition-colors ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {service.title}
                </h3>

                <p className={`text-xs line-clamp-3 mb-4 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {service.description}
                </p>
              </div>

              <div>
                {/* tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.tags.slice(0, 2).map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded-md ${
                        darkMode ? 'bg-slate-950 text-slate-400 border border-slate-800/40' : 'bg-slate-200/50 text-slate-700'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-1.5 text-xs font-semibold text-blue-500 hover:text-blue-600 dark:text-cyan-400 dark:hover:text-cyan-300">
                  <span>Explore Deliverables</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Live CTA Section */}
        <div className="mt-16 p-8 rounded-3xl text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 glass-pane-strong">
          <div className="text-left space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-500 animate-bounce" />
              <h4 className="text-base font-bold font-display text-white">
                Require a unique automation integration?
              </h4>
            </div>
            <p className="text-xs max-w-xl text-slate-350">
              Imran can tailor-build solutions such as automated WhatsApp billing from traditional Excel books, SMS alert systems, or bespoke logistics tracking. Let us engineer it!
            </p>
          </div>
          <button
            onClick={() => openLeadModalWithService('Custom Web Applications')}
            className="whitespace-nowrap px-6 py-3 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md shadow-blue-500/10 cursor-pointer"
          >
            Ask Custom Solution
          </button>
        </div>

      </div>

      {/* service Detailed modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-lg rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden z-10 glass-pane-strong text-white"
            >
              {/* Close button */}
              <button 
                onClick={() => setSelectedService(null)}
                className={`absolute top-4 right-4 p-2 rounded-xl transition-all ${
                  darkMode ? 'bg-slate-900 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                }`}
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-3.5 mb-5 mt-2">
                <div className="p-3 bg-blue-500 rounded-2xl text-white">
                  <IconRenderer name={selectedService.iconName} className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold tracking-wider text-blue-500 uppercase">
                    BCONNECT DELIVERABLE
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-slate-350' : 'text-slate-600'}`}>
                {selectedService.description}
              </p>

              {/* Scope lists */}
              <div className="mb-6 space-y-3">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide">
                  What is included in scope:
                </h4>
                <div className="space-y-2.5">
                  {selectedService.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-2.5">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className={`text-xs ${darkMode ? 'text-slate-300' : 'text-slate-750'}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions inside modal */}
              <div className="pt-5 border-t border-dashed border-slate-200 dark:border-slate-850 flex items-center justify-between">
                <div className="flex items-center text-2xs text-amber-500 font-medium">
                  <AlertCircle className="w-4 h-4 mr-1 shrink-0" />
                  <span>Maintenance support is lifetime</span>
                </div>
                <button
                  onClick={() => {
                    const svcTitle = selectedService.title;
                    setSelectedService(null);
                    openLeadModalWithService(svcTitle);
                  }}
                  className="px-6 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-tech-cyan shadow-md shadow-blue-500/20"
                >
                  Book Free Consultation Call
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
