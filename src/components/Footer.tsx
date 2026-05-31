import { Mail, Phone, MapPin, Keyboard, Instagram, Twitter, Linkedin, Facebook, GitBranch, Terminal } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  openAdminModal: () => void;
}

export default function Footer({ darkMode, openAdminModal }: FooterProps) {
  const currentYear = 2026;

  const quickLinks1 = [
    { name: 'Home Layout', href: '#home' },
    { name: 'Our Services', href: '#services' },
    { name: 'Client Stories', href: '#testimonials' },
    { name: 'Portfolios', href: '#portfolio' },
  ];

  const quickLinks2 = [
    { name: 'About Imran', href: '#about' },
    { name: 'Timeline Lifecycle', href: '#process' },
    { name: 'Interactive FAQs', href: '#faq' },
    { name: 'Direct Contact', href: '#contact' },
  ];

  return (
    <footer className={`border-t relative overflow-hidden ${
      darkMode ? 'bg-[#020617] border-white/5 text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-400'
    }`}>
      
      {/* Visual neon grids */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl" />
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-tech-cyan/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-800/80">
          
          {/* Brand details Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="flex items-center space-x-2 group self-start">
              <div className="p-2.5 rounded-xl bg-gradient-to-tr from-blue-600 via-blue-500 to-tech-cyan text-white shadow-md shadow-blue-500/20">
                <Terminal className="w-5 h-5 focus:scale-110" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-display text-white text-xl font-extrabold tracking-tight">
                  BConnect<span className="text-blue-500">.</span>
                </span>
                <span className="text-[10px] -mt-1 font-mono tracking-widest text-slate-500 font-semibold uppercase">
                  TECHNOLOGIES
                </span>
              </div>
            </a>

            <p className="text-xs leading-relaxed max-w-sm text-slate-400">
              "Connecting Businesses with Technology" <br />
              High-performance custom design websites, document-trained AI bot consulting, and automated multi-channel follow-ups scaled from Hyderabad. Imran, Managing MD.
            </p>

            {/* Social icons */}
            <div className="flex items-center space-x-3 pt-2">
              <span className="text-2xs font-mono text-slate-600 font-black uppercase">Follow us:</span>
              <a href="#" className="p-2 rounded-lg bg-slate-950/65 border border-slate-800 hover:text-white hover:border-slate-600 transition-all">
                <Facebook className="w-4 h-4 text-slate-400 hover:text-white" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-950/65 border border-slate-800 hover:text-white hover:border-slate-600 transition-all">
                <Twitter className="w-4 h-4 text-slate-400 hover:text-white" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-950/65 border border-slate-800 hover:text-white hover:border-slate-600 transition-all">
                <Linkedin className="w-4 h-4 text-slate-400 hover:text-white" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-950/65 border border-slate-800 hover:text-white hover:border-slate-600 transition-all">
                <Instagram className="w-4 h-4 text-slate-400 hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick links Columns */}
          <div className="lg:col-span-2 col-span-1 space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider border-l-2 border-blue-500 pl-2">
              Corporate View
            </h4>
            <div className="flex flex-col space-y-2 text-xs">
              {quickLinks1.map((lnk, idx) => (
                <a key={idx} href={lnk.href} className="hover:text-blue-400 transition-colors">
                  {lnk.name}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 col-span-1 space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider border-l-2 border-tech-cyan pl-2">
              Quick Index
            </h4>
            <div className="flex flex-col space-y-2 text-xs">
              {quickLinks2.map((lnk, idx) => (
                <a key={idx} href={lnk.href} className="hover:text-blue-400 transition-colors">
                  {lnk.name}
                </a>
              ))}
            </div>
          </div>

          {/* Location details columns */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider border-l-2 border-emerald-500 pl-2">
              Tech Lab Address
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start space-x-3.5">
                <MapPin className="w-4.5 h-4.5 text-blue-500 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Hyderabad City, Telangana Estate, Pincode Registry, India
                </p>
              </div>

              <div className="flex items-start space-x-3.5">
                <Phone className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <a href="tel:+919966338188" className="hover:text-white transition-colors">
                  +91 9966338188 (Direct Call)
                </a>
              </div>

              <div className="flex items-start space-x-3.5">
                <Mail className="w-4.5 h-4.5 text-cyan-400 shrink-0 mt-0.5" />
                <span className="text-slate-450 hover:text-white">imran.mohammadjunaid8@gmail.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Closing details: Copyright metrics */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          
          <p className="text-2xs font-mono text-slate-500 uppercase leading-snug text-center md:text-left">
            © {currentYear} BConnect Technologies. All rights reserved. <br />
            Registered Local Tech Office, Hyderabad, India. Custom Built Assets.
          </p>

          <div className="flex items-center space-x-4">
            <button
              onClick={openAdminModal}
              className="text-2xs font-mono font-extrabold text-blue-500 hover:text-blue-400 hover:underline cursor-pointer flex items-center space-x-1.5 bg-blue-500/5 px-3 py-1.5 border border-blue-500/10 rounded-lg"
            >
              <Terminal className="w-3.5 h-3.5 animate-pulse" />
              <span>Dev Terminal Lead Catcher Login</span>
            </button>

            <span className="text-slate-650 shrink-0 select-none">|</span>

            {/* Micro license badge icon */}
            <span className="text-2xs font-mono text-slate-600 font-medium">
              Apache-2.0 License Registry
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}
