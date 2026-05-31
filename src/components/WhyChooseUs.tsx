import { motion } from 'motion/react';
import { BadgePercent, Zap, Palette, BrainCircuit, ShieldAlert, CodeSquare, CheckCircle } from 'lucide-react';

interface ChooseUsProps {
  darkMode: boolean;
}

export default function WhyChooseUs({ darkMode }: ChooseUsProps) {
  const points = [
    {
      title: 'Affordable Pricing',
      desc: 'Transparent budgets structured with young local businesses in mind. No hidden subscription retainers, direct ownership of database & codebase.',
      icon: BadgePercent,
      color: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20'
    },
    {
      title: 'Fast Delivery',
      desc: 'Typical landing or business websites delivered in 3 to 7 working days. Solid agile sprints ensure rapid operational testing.',
      icon: Zap,
      color: 'bg-amber-500/10 text-amber-500 border-amber-500/20 animate-pulse'
    },
    {
      title: 'Modern Designs',
      desc: 'Stunning premium interfaces styled using custom modern tailwind, light/dark responsive, CSS glassmorphism, and minimal clean accents.',
      icon: Palette,
      color: 'bg-pink-500/10 text-pink-500 border-pink-500/20'
    },
    {
      title: 'AI-Powered Solutions',
      desc: 'Cutting-edge AI automation models. Integrate real-time Gemini, OpenAI chatbots, and smart document parsing with zero API knowledge required.',
      icon: BrainCircuit,
      color: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20'
    },
    {
      title: 'Dedicated Support',
      desc: 'Direct helpline straight to the owner-architect Imran. Get query answers immediately without waiting in ticket queues.',
      icon: ShieldAlert,
      color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
    },
    {
      title: 'Custom Development',
      desc: 'Bespoke Node.js databases, custom sales logic, webhook endpoints, and Google Sheets integrations designed for your workflows.',
      icon: CodeSquare,
      color: 'bg-blue-500/10 text-blue-500 border-blue-500/20'
    }
  ];

  return (
    <section id="why-us" className={`py-20 border-t border-b relative overflow-hidden ${darkMode ? 'bg-[#020617] border-white/5 text-slate-200' : 'bg-slate-50 border-slate-100 text-slate-900'}`}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 uppercase">
            WHY PARTNER WITH US
          </span>
          <h2 className={`font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Elite Technical Craftsmanship Tailored to Save Your Time
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-tech-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point, index) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              key={index}
              className="p-6 rounded-3xl flex flex-col space-y-4 transition-all hover:scale-[1.02] duration-300 glass-pane"
            >
              <div className={`p-3 rounded-xl w-12 h-12 flex items-center justify-center border ${point.color}`}>
                <point.icon className="w-5 h-5" />
              </div>

              <div>
                <h3 className={`font-display text-base font-bold mb-1.5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {point.title}
                </h3>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {point.desc}
                </p>
              </div>

              {/* small trust check info */}
              <div className="flex items-center space-x-1.5 pt-2 border-t border-dashed border-slate-200 dark:border-slate-850 mt-auto">
                <CheckCircle className="w-3.5 h-3.5 text-blue-500" />
                <span className="text-[10px] font-mono font-medium text-slate-405">BConnect Confirmed Match</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Trust banner */}
        <div className="mt-16 text-center max-w-xl mx-auto space-y-3">
          <p className={`text-sm italic ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            "We treat client servers as our own. Our focus is long-term business scale in Hyderabad and globally."
          </p>
          <p className="text-2xs font-mono text-slate-500 uppercase">
            — IMRAN MOHM, FOUNDER
          </p>
        </div>

      </div>
    </section>
  );
}
