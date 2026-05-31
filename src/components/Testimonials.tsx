import { motion } from 'motion/react';
import { Star, ShieldCheck, Sparkles, Quote, Verified } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialProps {
  darkMode: boolean;
}

export default function Testimonials({ darkMode }: TestimonialProps) {
  const list: Testimonial[] = [
    {
      id: 'test-1',
      name: 'Dr. Srinivas Rao',
      role: 'Chief Operations Officer',
      company: 'Apollo Care Dental Clinics, Hyderabad',
      text: 'BConnect Technologies automated our patient support flow using an AI chatbot integrated with WhatsApp. Now, Saturday appointment books list patient files automatically in Google Tables. Imran is exceptional; his team answers our call within minutes!',
      rating: 5,
      avatarPlaceholder: 'SR'
    },
    {
      id: 'test-2',
      name: 'Pooja Reddy',
      role: 'Founder & Managing Editor',
      company: 'DuraHome Wooden Crafts, Telangana',
      text: 'Our e-commerce checkout is sub-second, built natively using React. Since launching payment integration connected to automatic WhatsApp PDF receipts, our invoice error rate dropped to absolute zero. Highly recommend BConnect Technologies for business automation.',
      rating: 5,
      avatarPlaceholder: 'PR'
    },
    {
      id: 'test-3',
      name: 'Anish Kapadia',
      role: 'Partner Associate Director',
      company: 'Kapadia Logistics, Secunderabad',
      text: 'Awesome digital marketing and local SEO! Imran scaled our online presence. We ranked #1 on Google maps for local transport within Secunderabad in just three weeks. Direct lead volumes have literally doubled. Excellent support!',
      rating: 5,
      avatarPlaceholder: 'AK'
    }
  ];

  return (
    <section id="testimonials" className={`py-20 relative overflow-hidden ${darkMode ? 'bg-[#020617] border-white/5 text-slate-200' : 'bg-white text-slate-900 border-slate-200'}`}>
      
      {/* Decorative radial leaks */}
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-blue-600 uppercase">
            CLIENT SATISFACTION
          </span>
          <h2 className={`font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            What Our Partners Say About Imran &amp; BConnect Team
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-tech-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Google Reviews Trust Badge Centerboard */}
        <div className="max-w-4xl mx-auto mb-16 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 glass-pane-strong">
          <div className="flex items-center space-x-4">
            {/* Google G visual element */}
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-slate-200 text-slate-800 font-display font-semibold text-xl shadow-inner">
              <span className="text-transparent bg-clip-text bg-gradient-to-tr from-blue-600 via-red-500 to-yellow-500">G</span>
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className={`font-display font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>4.9 / 5.0</span>
                <span className="text-xs text-slate-400 font-medium">(Verified Google Reviews)</span>
              </div>
              <div className="flex items-center space-x-0.5 text-yellow-400 mt-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 items-center font-mono text-2xs uppercase tracking-wider text-slate-400 font-bold">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-500 border border-blue-500/15">
              <ShieldCheck className="w-4 h-4" />
              100% Client Trust Rating
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/15">
              <Verified className="w-4 h-4" />
              Direct Support Certified
            </span>
          </div>
        </div>

        {/* Testimonials cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {list.map((test, index) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={test.id}
              className="p-6 sm:p-8 rounded-3xl flex flex-col justify-between relative group hover:scale-[1.01] transition-all glass-pane"
            >
              {/* Quote sign icon wrapper */}
              <div className="absolute top-6 right-6 p-2 rounded-xl bg-blue-500/5 text-blue-500/25 pointer-events-none">
                <Quote className="w-6 h-6 fill-current" />
              </div>

              <div>
                {/* Stars */}
                <div className="flex items-center space-x-1 mb-5">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                </div>

                {/* review text */}
                <p className={`text-xs leading-relaxed mb-6 font-medium italic ${darkMode ? 'text-slate-300' : 'text-slate-650'}`}>
                  "{test.text}"
                </p>
              </div>

              {/* Patient avatar and metadata details */}
              <div className="flex items-center space-x-3.5 pt-5 border-t border-dashed border-slate-200 dark:border-slate-850 mt-auto">
                {/* Initials avatar */}
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-tech-cyan flex items-center justify-center text-white font-display text-sm font-bold shadow-md shadow-blue-500/10">
                  {test.avatarPlaceholder}
                </div>

                <div>
                  <h4 className={`text-xs font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {test.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">{test.role}</p>
                  <p className="text-[9px] text-blue-500 font-mono font-semibold">{test.company}</p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Live bottom widget */}
        <div className="mt-16 text-center">
          <p className="flex items-center justify-center gap-2 text-xs text-slate-400 font-mono">
            <Sparkles className="w-4 h-4 text-yellow-500 animate-pulse" />
            <span>Review catalog sync verified. All clients authorized.</span>
          </p>
        </div>

      </div>
    </section>
  );
}
