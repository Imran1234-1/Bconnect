import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import LeadDashboard from './components/LeadDashboard';
import ConsultationModal from './components/ConsultationModal';
import { Lead } from './types';
import { Sparkles, MessageSquare, PhoneCall } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState<boolean>(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);
  const [preselectedService, setPreselectedService] = useState<string>('Business Website Development');

  // Initial pre-loaded mock leads to populate the Developer Terminal instantly
  const [leads, setLeads] = useState<Lead[]>([
    {
      id: 'lead-mock-1',
      name: 'Dr. Srinivas Rao',
      businessName: 'Apollo Care Dental Clinics, Hyderabad',
      phone: '+91 9900223344',
      email: 'srinivas@apollocaredental.com',
      service: 'AI Chatbots',
      message: 'Need to configure Saturday doctor slot appointment schedulers mapped to WhatsApp buttons.',
      timestamp: 'May 31, 09:30 AM',
      status: 'completed'
    },
    {
      id: 'lead-mock-2',
      name: 'Pooja Reddy',
      businessName: 'DuraHome Wooden Crafts, Telangana',
      phone: '+91 9845012345',
      email: 'pooja@durahomewoods.in',
      service: 'E-Commerce Website Development',
      message: 'Need standard online payments (Razorpay checkout) connected to auto PDF invoice dispatcher webhooks.',
      timestamp: 'May 31, 10:12 AM',
      status: 'contacted'
    }
  ]);

  // Handle application of dark mode body styles on toggle
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Lead State Operations
  const handleAddLead = (newLeadData: Omit<Lead, 'id' | 'timestamp' | 'status'>) => {
    const timestampString = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    }) + `, ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;

    const newLead: Lead = {
      ...newLeadData,
      id: `lead-${Date.now()}`,
      timestamp: timestampString,
      status: 'all' as any === 'all' ? 'new' : 'new' // fallback default is always new status
    };

    setLeads(prev => [newLead, ...prev]);
  };

  const handleUpdateStatus = (id: string, newStatus: Lead['status']) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
  };

  const handleDeleteLead = (id: string) => {
    setLeads(prev => prev.filter(l => l.id !== id));
  };

  const handleClearAllLeads = () => {
    setLeads([]);
  };

  const openLeadModalWithServiceSelection = (serviceName: string) => {
    setPreselectedService(serviceName);
    setIsLeadModalOpen(true);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 relative ${
      darkMode ? 'bg-[#020617] text-slate-100' : 'bg-white text-slate-900'
    }`}>
      
      {/* Sticky Premium Header Navbar */}
      <Navbar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        openLeadModal={() => setIsLeadModalOpen(true)}
        openAdminModal={() => setIsAdminModalOpen(true)}
      />

      {/* Main Page Content Body Sections */}
      <main>
        
        {/* Hero Section */}
        <Hero 
          darkMode={darkMode} 
          openLeadModal={() => setIsLeadModalOpen(true)} 
        />

        {/* About Section */}
        <About 
          darkMode={darkMode} 
          openLeadModal={() => setIsLeadModalOpen(true)} 
        />

        {/* Services Section */}
        <Services 
          darkMode={darkMode} 
          openLeadModalWithService={openLeadModalWithServiceSelection} 
        />

        {/* Why Choose Us Section */}
        <WhyChooseUs 
          darkMode={darkMode} 
        />

        {/* Timeline Process Section */}
        <Process 
          darkMode={darkMode} 
        />

        {/* Portfolio Showcases Container */}
        <Portfolio 
          darkMode={darkMode} 
        />

        {/* Client Testimonials Column */}
        <Testimonials 
          darkMode={darkMode} 
        />

        {/* Interactive accordion FAQ Block */}
        <FAQ 
          darkMode={darkMode} 
        />

        {/* Double capture form contact container */}
        <Contact 
          darkMode={darkMode} 
          onAddLead={handleAddLead}
          preselectedService={preselectedService}
        />

      </main>

      {/* Corporate copyright links footer */}
      <Footer 
        darkMode={darkMode} 
        openAdminModal={() => setIsAdminModalOpen(true)} 
      />

      {/* Conversational Lead Qualifying Chatbot */}
      <Chatbot 
        darkMode={darkMode} 
        onAddLead={handleAddLead} 
      />

      {/* Persistent Direct Floating WhatsApp button (Direct call to action) */}
      <div className="fixed bottom-24 right-6 z-45">
        <motion.a
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          href="https://wa.me/919966338188?text=Hi%20Imran,%20I'm%20interested%20in%20BConnect%20services!"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl flex items-center justify-center border-2 border-white/10"
          title="Direct WhatsApp Helpline"
        >
          <MessageSquare className="w-5.5 h-5.5 fill-current text-white shrink-0" />
        </motion.a>
      </div>

      {/* Modal overlays containers */}
      {/* Consultation Fast scheduler modal popup */}
      <ConsultationModal 
        darkMode={darkMode}
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        onAddLead={handleAddLead}
        preselectedService={preselectedService}
      />

      {/* Developer Internal CRM Terminal dashboard */}
      {isAdminModalOpen && (
        <LeadDashboard 
          darkMode={darkMode}
          leads={leads}
          onUpdateStatus={handleUpdateStatus}
          onDeleteLead={handleDeleteLead}
          onClose={() => setIsAdminModalOpen(false)}
          onClearAll={handleClearAllLeads}
        />
      )}

    </div>
  );
}
