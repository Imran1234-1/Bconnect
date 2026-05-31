import { motion } from 'motion/react';
import { HelpCircle, FileSearch, Terminal, Rocket, CheckCircle2 } from 'lucide-react';
import { ProcessStep } from '../types';

interface ProcessProps {
  darkMode: boolean;
}

export default function Process({ darkMode }: ProcessProps) {
  const steps: ProcessStep[] = [
    {
      stepNumber: '01',
      title: 'Consultation',
      description: 'We sit down (virtually or physically in Hyderabad) to map out your core bottleneck. We inspect current inbound user count, manual support times, and client-journey goals.',
      details: ['Review operational channels', 'Analyze competitor websites', 'Estimate potential lead-capture gain'],
      iconName: 'HelpCircle'
    },
    {
      stepNumber: '02',
      title: 'Planning & Architecture',
      description: 'Our MD Imran designs your digital blueprint: system layout, wireframes, database/Sheets connection triggers, and customized WhatsApp bot flow dialogues.',
      details: ['Create structural UI wireframes', 'Prepare official WhatsApp bot dialogues', 'Propose exact fixed timelines'],
      iconName: 'FileSearch'
    },
    {
      stepNumber: '03',
      title: 'High-Fidelity Development',
      description: 'We translate guidelines into rapid modular TypeScript/React. We set up fast server-side code, configure SEO headers, and integrate CRM/Sheets triggers.',
      details: ['Write optimized Tailwind React UI', 'Configure WhatsApp Cloud webhook API code', 'Enforce secure cloud data rules'],
      iconName: 'Terminal'
    },
    {
      stepNumber: '04',
      title: 'Launch & Continuous Support',
      description: 'We test across multiple viewports, push live on lightning-fast staging nodes, hand over credentials, and enable continuous automated reports on your phone.',
      details: ['Comprehensive responsive tests', 'Full training and direct WhatsApp support', 'Automatic error and logs monitoring'],
      iconName: 'Rocket'
    }
  ];

  const IconRenderer = ({ name, className }: { name: string; className: string }) => {
    switch (name) {
      case 'HelpCircle': return <HelpCircle className={className} />;
      case 'FileSearch': return <FileSearch className={className} />;
      case 'Terminal': return <Terminal className={className} />;
      case 'Rocket': return <Rocket className={className} />;
      default: return <HelpCircle className={className} />;
    }
  };

  return (
    <section id="process" className={`py-20 relative overflow-hidden ${darkMode ? 'bg-[#020617] text-slate-200' : 'bg-white text-slate-900'}`}>
      
      {/* Glow elements */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 uppercase">
            HOW WE CONVERT IDEAS
          </span>
          <h2 className={`font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Simple, Stress-Free Delivery Lifecycle
          </h2>
          <p className={`mt-4 text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            We believe in complete transparency. Every step is clearly logged, tested, and aligned around business profitability.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-tech-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Central Line for vertical timeline (desktop) */}
          <div className="absolute left-[24px] sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/80 via-blue-200/40 to-slate-200/10 dark:from-blue-600/60 dark:via-slate-800/40 dark:to-slate-900/10 -translate-x-1/2" />

          {/* Timeline Steps */}
          <div className="space-y-12">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className={`relative flex flex-col sm:flex-row items-start ${isEven ? 'sm:flex-row-reverse' : ''}`}>
                  
                  {/* Glowing Ball Indicator */}
                  <div className="absolute left-[24px] sm:left-1/2 top-1 w-10 h-10 rounded-full bg-slate-900 dark:bg-slate-950 border-4 border-blue-500 shadow-md shadow-blue-500/20 -translate-x-1/2 flex items-center justify-center z-20">
                    <span className="text-[10px] font-bold font-mono text-white leading-none">
                      {step.stepNumber}
                    </span>
                  </div>

                  {/* Empty space side to balance (Desktop-only) */}
                  <div className="hidden sm:block w-1/2" />

                  {/* Content card side */}
                  <div className="w-full sm:w-1/2 pl-12 sm:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 20 : -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.6 }}
                      className="p-6 rounded-3xl transition-all duration-300 glass-pane hover:scale-[1.01]"
                    >
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="p-2 rounded-xl bg-blue-100 dark:bg-slate-900 text-blue-600 dark:text-cyan-400">
                          <IconRenderer name={step.iconName} className="w-4 h-4" />
                        </div>
                        <h4 className={`font-display text-base sm:text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                          {step.title}
                        </h4>
                      </div>

                      <p className={`text-xs leading-relaxed mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        {step.description}
                      </p>

                      {/* bullet lists */}
                      <ul className="space-y-2 pt-3 border-t border-dashed border-slate-200 dark:border-slate-850">
                        {step.details.map((detail, dIdx) => (
                          <li key={dIdx} className="flex items-center space-x-2 text-[11px] font-mono font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 mr-2 shrink-0" />
                            <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>{detail}</span>
                          </li>
                        ))}
                      </ul>

                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
