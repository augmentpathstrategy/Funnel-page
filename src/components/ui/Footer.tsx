import React from 'react';
import { Twitter, Linkedin, Github, Instagram, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { useNavigation } from '../../App';

export const Footer: React.FC = () => {
  const { navigateTo } = useNavigation();
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateTo('home');
  };

  const handleSubscribe = async () => {
    if (!email) return;
    setStatus('submitting');
    try {
      const response = await fetch('https://walkermusic.app.n8n.cloud/webhook/contact-us', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, message: 'New Subscriber Request', name: 'Subscriber' }),
      });
      if (!response.ok) throw new Error('Failed to subscribe');
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <footer id="contact" className="relative z-10 border-t border-white/5 bg-[#050505] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          
          {/* Brand Column (2 cols wide) */}
          <div className="lg:col-span-2 space-y-6">
            <div onClick={handleLogoClick} className="flex items-center gap-3 cursor-pointer group">
              {/* Logo SVG */}
              <div className="w-8 h-8 relative text-white">
                 <svg 
                    viewBox="0 0 100 100" 
                    className="w-full h-full fill-none stroke-current stroke-[3]"
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                 >
                    <path d="M48 30 C 20 30 10 45 10 65 C 10 85 30 90 45 95" />
                    <path d="M25 40 C 18 45 18 60 25 65" strokeWidth="2" opacity="0.8" />
                    <path d="M35 35 C 30 45 30 55 35 60" strokeWidth="2" opacity="0.8" />
                    <path d="M52 30 C 80 30 90 45 90 65 C 90 85 70 90 55 95" />
                    <line x1="75" y1="40" x2="65" y2="50" strokeWidth="2" /> 
                    <circle cx="65" cy="50" r="1.5" fill="currentColor" stroke="none"/>
                    <line x1="85" y1="55" x2="70" y2="65" strokeWidth="2" /> 
                    <circle cx="70" cy="65" r="1.5" fill="currentColor" stroke="none"/>
                    <line x1="80" y1="75" x2="60" y2="75" strokeWidth="2" /> 
                    <circle cx="60" cy="75" r="1.5" fill="currentColor" stroke="none"/>
                    <path d="M48 30 L 45 95" strokeWidth="1.5" opacity="0.5" />
                    <path d="M52 30 L 55 95" strokeWidth="1.5" opacity="0.5" />
                    <path d="M50 5 L 65 25 H 35 L 50 5 Z" className="fill-white stroke-white" />
                    <text x="50" y="21" textAnchor="middle" fontSize="12" fill="black" stroke="none" fontWeight="bold" fontFamily="sans-serif">A</text>
                 </svg>
              </div>
              <span className="text-xl font-bold text-white tracking-tight" style={{ fontFamily: 'Audiowide, sans-serif' }}>AugmentPath Strategy</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              The automated nervous system for high-growth agencies. Capture, qualify, and close deals on autopilot.
            </p>
            <div className="flex gap-3">
              <SocialLink href="#" icon={<Twitter size={18} />} />
              <SocialLink href="#" icon={<Linkedin size={18} />} />
              <SocialLink href="#" icon={<Github size={18} />} />
              <SocialLink href="#" icon={<Instagram size={18} />} />
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-1">
            <h4 className="text-white font-semibold mb-6">Product</h4>
            <ul className="space-y-3">
              <FooterLink href="#features">Features</FooterLink>
              <FooterLink href="#">Integrations</FooterLink>
              <FooterLink href="#">Changelog</FooterLink>
              <FooterLink href="#">API Docs</FooterLink>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              <FooterLink href="#about">About Us</FooterLink>
              <FooterLink href="#">Careers</FooterLink>
              <FooterLink href="#">Blog</FooterLink>
              <FooterLink href="#contact">Contact</FooterLink>
              <FooterLink href="#">Partners</FooterLink>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-3">
              <FooterLink href="privacy" isNavigation>Privacy Policy</FooterLink>
              <FooterLink href="terms" isNavigation>Terms of Service</FooterLink>
              <FooterLink href="cookies" isNavigation>Cookie Policy</FooterLink>
              <FooterLink href="#">Security</FooterLink>
              <FooterLink href="#">DPA</FooterLink>
            </ul>
          </div>
          
           {/* Subscribe Column */}
           <div className="lg:col-span-1 space-y-6">
             <div>
               <h4 className="text-white font-semibold mb-4">Stay Updated</h4>
               <div className="flex flex-col gap-3">
                 <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email" 
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-white/30 transition-colors placeholder:text-gray-600"
                 />
                 <Button 
                    size="sm" 
                    variant="secondary" 
                    className="w-full justify-between group"
                    onClick={handleSubscribe}
                    disabled={status === 'submitting'}
                 >
                    {status === 'submitting' ? 'Subscribing...' : 'Subscribe'} 
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                 </Button>
                 {status === 'success' && <span className="text-xs text-green-500">Subscribed successfully!</span>}
                 {status === 'error' && <span className="text-xs text-red-500">Failed to subscribe.</span>}
               </div>
             </div>
             
             <div>
                <div className="flex items-center gap-2 mt-6">
                 <span className="relative flex h-2 w-2">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                 </span>
                 <span className="text-xs text-gray-500 font-mono">All systems operational</span>
               </div>
             </div>
           </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2026 AUGMENTPATH STRATEGY LLC. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" onClick={handleLogoClick} className="text-sm text-gray-500 hover:text-white transition-colors">Sitemap</a>
            <a href="#" onClick={handleLogoClick} className="text-sm text-gray-500 hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ href, children, isNavigation = false }: { href: string, children?: React.ReactNode, isNavigation?: boolean }) => {
  const { navigateTo, openContactModal } = useNavigation();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (href === '#contact' || href === 'contact') {
      navigateTo('contact');
      return;
    }
    
    if (isNavigation) {
      navigateTo(href);
    } else if (href.startsWith('/')) {
      window.location.href = href;
    } else {
      const id = href.replace('#', '');
      const element = document.getElementById(id);
      if (id && element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <li>
      <a href={href} onClick={handleClick} className="text-sm text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block duration-200">
        {children}
      </a>
    </li>
  );
};

const SocialLink = ({ href, icon }: { href: string, icon: React.ReactNode }) => (
  <a 
    href={href} 
    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white/10 hover:text-white transition-all border border-white/5 hover:border-white/20"
  >
    {icon}
  </a>
);