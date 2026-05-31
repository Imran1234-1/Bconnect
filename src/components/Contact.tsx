import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, MapPin, User, Sparkles, MessageSquare, ExternalLink, 
  Send, Building, CheckCircle, Smartphone, AlertCircle 
} from 'lucide-react';
import { Lead } from '../types';

interface ContactProps {
  darkMode: boolean;
  onAddLead: (lead: Omit<Lead, 'id' | 'timestamp' | 'status'>) => void;
  preselectedService: string;
}

export default function Contact({ darkMode, onAddLead, preselectedService }: ContactProps) {
  const [formState, setFormState] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    service: preselectedService || 'Business Website Development',
    message: ''
  });
  
  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);
  const [errorText, setErrorText] = useState('');

  // Update form preselected action if it shifts
  React.useEffect(() => {
    if (preselectedService) {
      setFormState(prev => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    // Field checker validations
    if (!formState.name.trim()) return setErrorText('Please specify your name.');
    if (!formState.phone.trim()) return setErrorText('WhatsApp or Phone number is required.');
    
    // Validate phone number simple pattern
    const cleanPhone = formState.phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 8) {
      return setErrorText('Please specify a valid WhatsApp or Phone number.');
    }

    // Call state callback to append into lead tracker terminal
    onAddLead({
      name: formState.name,
      businessName: formState.businessName || 'Freelance/Personal',
      phone: formState.phone,
      email: formState.email,
      service: formState.service,
      message: formState.message || 'Requested free consultation call.'
    });

    setIsSubmitSuccessful(true);
    setTimeout(() => {
      // Clear after success
      setFormState({
        name: '',
        businessName: '',
        phone: '',
        email: '',
        service: 'Business Website Development',
        message: ''
      });
      setIsSubmitSuccessful(false);
    }, 5000);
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
    <section id="contact" className={`py-20 relative overflow-hidden ${darkMode ? 'bg-[#020617] border-white/5 text-slate-200' : 'bg-white text-slate-900'}`}>
      
      {/* Absolute glow bulbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 uppercase">
            GET IN TOUCH
          </span>
          <h2 className={`font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Ready to Accelerate Growth? Schedule a Call Currently
          </h2>
          <p className={`mt-4 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-650'}`}>
            Fill out our secure conversion planner. Our head architect Imran Mohm reviews each submission personally within 30 minutes.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-tech-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Info Grid Card and Forms */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Block: Direct Contact Cards & Map Location */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <h3 className={`text-xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Business Headquarters
              </h3>

              {/* Direct Info Blocks */}
              <div className="space-y-4 pt-2">
                
                {/* Owner InfoCard */}
                <div className="p-4.5 rounded-2xl flex items-start space-x-4 glass-pane hover:scale-[1.01] transition-transform duration-300">
                  <div className="p-2 bg-blue-500/10 text-blue-500 rounded-xl">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-semibold text-slate-400 block uppercase">MANAGEMENT</span>
                    <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Imran Mohm Junaid</h4>
                    <p className="text-[11px] text-slate-400">Founder &amp; Chief Solution Architect</p>
                  </div>
                </div>

                {/* Phone Call block */}
                <div className="p-4.5 rounded-2xl flex items-start justify-between gap-4 glass-pane hover:scale-[1.01] transition-transform duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-xl">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-semibold text-slate-400 block uppercase">DIRECT HOTLINE</span>
                      <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>+91 9966338188</h4>
                      <p className="text-[11px] text-slate-400 font-mono">Click to call or chat over WhatsApp</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 shrink-0 pt-1.5">
                    <a
                      href="tel:+919966338188"
                      className="text-center px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-mono rounded text-[10px] font-bold"
                    >
                      Call Out
                    </a>
                    <a
                      href="https://wa.me/919966338188?text=Hi%20Imran,%20I'm%20interested%20in%20BConnect%20services!"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-center px-2.5 py-1 bg-green-500 hover:bg-green-600 text-white font-mono rounded text-[10px] font-bold flex items-center justify-center gap-1"
                    >
                      <span>WhatsApp</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>

                {/* Address details */}
                <div className="p-4.5 rounded-2xl flex items-start space-x-4 glass-pane hover:scale-[1.01] transition-transform duration-300">
                  <div className="p-2 bg-pink-500/10 text-pink-500 rounded-xl">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-semibold text-slate-400 block uppercase">LOCATION</span>
                    <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Hyderabad, Telangana</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">India, pincode registry certified.</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Google Map integration layout */}
            <div className={`flex-1 min-h-[190px] rounded-3xl border overflow-hidden relative shadow-inner ${
              darkMode ? 'bg-slate-950 border-slate-850' : 'bg-slate-100 border-slate-200'
            }`}>
              <iframe
                title="BConnect Hyderabad Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.3169818873!2d78.2679590509618!3d17.41229980164228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b783e9c84871!2sHyderabad%2C%20Telangana%2C%20India!5e0!3m2!1sen!2sus!4v1717150000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: darkMode ? 'invert(90%) hue-rotate(180deg) opacity(0.8)' : 'opacity(0.95)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

          {/* Right Block: Dynamic Lead submission contact form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl shadow-lg glass-pane-strong text-white">
              <div className="flex items-center space-x-2.5 mb-6.5">
                <div className="p-1.5 bg-gradient-to-tr from-blue-600 to-tech-cyan rounded-lg text-white">
                  <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold">
                  BConnect Business Quote Planner
                </h3>
              </div>

              {/* Form submit response states */}
              <AnimatePresence mode="wait">
                {isSubmitSuccessful ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-8 text-center space-y-4 my-8 bg-emerald-550/15 border border-emerald-500/25 rounded-3xl text-emerald-300"
                  >
                    <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto animate-bounce animate-float" />
                    <div>
                      <h4 className="text-lg font-bold font-display text-emerald-300">Quote Inbound Logged!</h4>
                      <p className="text-xs text-emerald-300/90 leading-relaxed max-w-md mx-auto mt-1.5 font-medium">
                        Thank you for submitting! Your lead profile is logged, and Imran has received an instant desktop alert flag. You can click the developer (<strong className="font-mono bg-blue-500/15 text-blue-400 px-1 py-0.5 rounded">Terminal ➔</strong>) key in navigation to view your logged ticket on the BConnect developer leads CRM panel!
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form 
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    
                    {/* Error block */}
                    {errorText && (
                      <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-2 text-xs text-red-400">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span className="font-semibold">{errorText}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="text-2xs font-mono font-bold text-slate-400 uppercase">Your Name <strong className="text-red-500">*</strong></label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-405" />
                          <input
                            type="text"
                            name="name"
                            value={formState.name}
                            onChange={handleInputChange}
                            placeholder="Imran Khan"
                            className="w-full pl-10 pr-4 py-3 bg-transparent text-xs rounded-xl focus:ring-1 focus:ring-blue-500 outline-none transition-all glass-input text-white"
                          />
                        </div>
                      </div>

                      {/* Business Name input */}
                      <div className="space-y-1.5">
                        <label className="text-2xs font-mono font-bold text-slate-400 uppercase">Business Trading Name</label>
                        <div className="relative">
                          <Building className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-405" />
                          <input
                            type="text"
                            name="businessName"
                            value={formState.businessName}
                            onChange={handleInputChange}
                            placeholder="Zeta Retail Meds Ltd"
                            className="w-full pl-10 pr-4 py-3 bg-transparent text-xs rounded-xl focus:ring-1 focus:ring-blue-500 outline-none transition-all glass-input text-white"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone / WhatsApp input */}
                      <div className="space-y-1.5">
                        <label className="text-2xs font-mono font-bold text-slate-400 uppercase">WhatsApp OR Phone Number <strong className="text-red-500">*</strong></label>
                        <div className="relative">
                          <Smartphone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-405" />
                          <input
                            type="text"
                            name="phone"
                            value={formState.phone}
                            onChange={handleInputChange}
                            placeholder="+91 91234 56789"
                            className="w-full pl-10 pr-4 py-3 bg-transparent text-xs rounded-xl focus:ring-1 focus:ring-blue-500 outline-none transition-all glass-input text-white"
                          />
                        </div>
                      </div>

                      {/* Service Needed dropdown select */}
                      <div className="space-y-1.5">
                        <label className="text-2xs font-mono font-bold text-slate-400 uppercase">Target Project Service <strong className="text-red-500">*</strong></label>
                        <select
                          name="service"
                          value={formState.service}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-3 bg-transparent text-xs rounded-xl focus:ring-1 focus:ring-blue-500 outline-none transition-all glass-input text-slate-300 focus:text-white"
                        >
                          {servicesOptionList.map((svc_opt, idx) => (
                            <option key={idx} value={svc_opt} className="bg-[#030712] text-slate-200">
                              {svc_opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Optional email */}
                    <div className="space-y-1.5">
                      <label className="text-2xs font-mono font-bold text-slate-400 uppercase">Corporate Email Address (Optional)</label>
                      <input
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleInputChange}
                        placeholder="connect@zeta-medical.in"
                        className="w-full px-3.5 py-3 bg-transparent text-xs rounded-xl focus:ring-1 focus:ring-blue-500 outline-none transition-all glass-input text-white"
                      />
                    </div>

                    {/* Message textarea text */}
                    <div className="space-y-1.5">
                      <label className="text-2xs font-mono font-bold text-slate-400 uppercase">Describe Your Tech Bottleneck</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-455" />
                        <textarea
                          name="message"
                          value={formState.message}
                          onChange={handleInputChange}
                          rows={3}
                          placeholder="Please schedule a call on Saturday at 2:00 PM for WhatsApp catalogue automation review..."
                          className="w-full pl-10 pr-4 py-3 bg-transparent text-xs rounded-xl focus:ring-1 focus:ring-blue-500 outline-none transition-all glass-input text-white resize-none leading-relaxed"
                        />
                      </div>
                    </div>

                    {/* Action submit button */}
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-tech-cyan hover:from-blue-700 hover:to-cyan-600 shadow-md shadow-blue-500/10 cursor-pointer active:scale-95 transition-all mt-4"
                    >
                      <Send className="w-4 h-4 text-teal-100" />
                      <span>Request Instant Consultation Call</span>
                    </button>

                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
