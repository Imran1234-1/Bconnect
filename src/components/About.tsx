import { motion } from 'motion/react';
import { Target, Compass, Award, ExternalLink, ShieldCheck, MapPin, Sparkles } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
  openLeadModal: () => void;
}

export default function About({ darkMode, openLeadModal }: AboutProps) {
  const highlights = [
    {
      title: 'Our Purpose-Driven Vision',
      desc: 'To simplify business operation using smart technology. We bridge the gap between traditional operations and futuristic software scaling.',
      icon: Target,
      color: 'text-blue-500',
      bgColor: 'bg-blue-100/40 dark:bg-blue-900/10'
    },
    {
      title: 'Custom Engineering Priority',
      desc: 'We map your custom sales flows, customer inquiries, and notifications. We do not believe in standard templates; we craft conversion assets.',
      icon: Compass,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-100/40 dark:bg-cyan-900/10'
    },
    {
      title: 'Hyderabad Technology Trust',
      desc: 'Formed in Hyderabad, Telangana, we contribute to India’s leading software landscape with high-performance direct execution and direct support.',
      icon: Award,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-100/40 dark:bg-emerald-900/10'
    }
  ];

  return (
    <section id="about" className={`py-20 border-t relative overflow-hidden ${darkMode ? 'bg-[#020617] border-white/5 text-slate-200' : 'bg-slate-50 border-slate-105 text-slate-900'}`}>
      {/* Background Mesh elements */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 uppercase">
            WHO WE ARE
          </span>
          <h2 className={`font-display text-3xl sm:text-4 text-4xl font-bold tracking-tight mt-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Powering Digital Growth Across Globe, Operated from Hyderabad
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-tech-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left panel: Info cards */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h3 className={`text-2xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Welcome to BConnect Technologies
              </h3>
              <p className={`leading-relaxed text-base ${darkMode ? 'text-slate-350' : 'text-slate-650'}`}>
                BConnect Technologies is a premier Hyderabad-based technology company helping businesses establish a powerful online presence through professional website development, smart CRM pipelines, WhatsApp bot triggers, and conversion-optimized AI chatbot automation solutions.
              </p>
              <p className={`leading-relaxed text-base ${darkMode ? 'text-slate-405' : 'text-slate-550'}`}>
                Led by technology expert <strong>Imran</strong>, we support ambitious organizations nationwide and globally to unlock automated leads. Our mission is direct and customer-first: Connecting Businesses with Technology through robust software pipelines that run silently on the background, bringing in conversions.
              </p>
            </motion.div>

            {/* Highlights cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-3xl transition-all hover:-translate-y-1 hover:scale-[1.01] duration-300 glass-pane"
                >
                  <div className={`p-2 w-10 h-10 rounded-xl flex items-center justify-center ${item.bgColor} ${item.color} mb-3`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h4 className={`text-sm font-bold font-display mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {item.title}
                  </h4>
                  <p className={`text-2xs leading-snug ${darkMode ? 'text-slate-400' : 'text-slate-550'}`}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel: Premium Imran Owner Profile/Trust Badge Box */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-3xl relative overflow-hidden glass-pane-strong"
            >
              {/* Corner tech badge decoration */}
              <div className="absolute top-0 right-0 py-1.5 px-4 rounded-bl-2xl bg-blue-650 text-white font-mono text-[9px] tracking-wider uppercase font-semibold">
                Owner Led Agency
              </div>

              {/* Bio Details */}
              <div className="flex items-center space-x-4 mb-6">
                {/* Visual Avatar Placeholder representing Imran */}
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-tech-cyan flex items-center justify-center text-white font-display text-2xl font-bold shadow-md shadow-blue-500/20">
                    IM
                  </div>
                  <div className="absolute -bottom-1.5 -right-1.5 p-1 bg-green-500 rounded-full border-2 border-white dark:border-slate-950 text-white">
                    <ShieldCheck className="w-3 h-3" />
                  </div>
                </div>

                <div>
                  <h4 className={`text-lg font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Imran Mohammad
                  </h4>
                  <p className="text-xs text-blue-500 font-mono tracking-wide">Managing Director &amp; Head Architect</p>
                  <p className="text-[10px] text-slate-400 mt-0.5 flex items-center">
                    <MapPin className="w-3 h-3 text-red-500 mr-1" />
                    Hyderabad, Telangana, India
                  </p>
                </div>
              </div>

              {/* Direct Quote Box */}
              <blockquote className={`border-l-4 border-blue-500 pl-4 py-1 italic text-sm my-6 leading-relaxed ${
                darkMode ? 'text-slate-350 bg-slate-900/40' : 'text-slate-600 bg-slate-50'
              }`}>
                "Our client philosophy is simple. We build standard-compliant websites, optimize response loops with direct WhatsApp automation, and support tech integrations as if they are our own assets."
              </blockquote>

              {/* Quick Contact metrics */}
              <div className="space-y-3 font-mono text-xs border-t border-dashed border-slate-200 dark:border-slate-850 pt-5">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Owner Helpline:</span>
                  <a href="tel:+919966338188" className="text-blue-500 hover:underline font-semibold font-mono">
                    +91 9966338188
                  </a>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Availability:</span>
                  <span className="text-emerald-500 font-semibold">Mon - Sat (9AM - 8PM)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Response Speed:</span>
                  <span className="text-cyan-500 flex items-center space-x-1 font-semibold">
                    <Sparkles className="w-3 h-3 mr-0.5 animate-pulse" />
                    &lt; 30 Minutes
                  </span>
                </div>
              </div>

              <button
                onClick={openLeadModal}
                className="w-full mt-6 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-855 dark:bg-blue-600 dark:hover:bg-blue-700 transition-all"
              >
                <span>Request Dynamic Consultation Plan</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
