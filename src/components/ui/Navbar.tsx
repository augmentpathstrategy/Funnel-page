import React, { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { Button } from './Button';
import { Menu, X } from 'lucide-react';
import { useNavigation } from '../../App';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentPage, navigateTo } = useNavigation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    // Clean up the ID
    const id = targetId.replace('#', '');
    
    if (!id) {
        if (currentPage !== 'home') {
          navigateTo('home');
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
    }

    // If we're not on home page, go to home first
    if (currentPage !== 'home') {
      navigateTo('home');
      // Use setTimeout to allow page to load before scrolling
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // We're already on home, just scroll
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-background/80 backdrop-blur-md border-border py-3" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div 
            className="flex h-10 items-center gap-3 cursor-pointer group" 
            onClick={(e) => handleNavigation(e, '')}
        >
          {/* Logo Image */}
          <img 
            src="/Logo.png" 
            alt="AugmentPath Logo" 
            className="w-16 h-16 transition-transform duration-500 group-hover:scale-105"
          />
          <span className="text-xl font-bold tracking-tight text-white" style={{ fontFamily: 'Audiowide, sans-serif' }}>AugmentPath Strategy</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" onClick={(e) => handleNavigation(e, 'features')} className="text-sm text-secondary hover:text-white transition-colors">Features</a>
          <a href="#demo" onClick={(e) => handleNavigation(e, 'demo')} className="text-sm text-secondary hover:text-white transition-colors">Demo</a>
          <a href="#pricing" onClick={(e) => handleNavigation(e, 'pricing')} className="text-sm text-secondary hover:text-white transition-colors">Pricing</a>
          <a href="#about" onClick={(e) => handleNavigation(e, 'about')} className="text-sm text-secondary hover:text-white transition-colors">About</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="primary" size="sm" onClick={(e) => handleNavigation(e, 'contact')}>Contact Us</Button>
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-4 animate-in slide-in-from-top-2 shadow-2xl">
          <a href="#features" className="text-sm text-secondary hover:text-white" onClick={(e) => handleNavigation(e, 'features')}>Features</a>
          <a href="#demo" className="text-sm text-secondary hover:text-white" onClick={(e) => handleNavigation(e, 'demo')}>Demo</a>
          <a href="#pricing" className="text-sm text-secondary hover:text-white" onClick={(e) => handleNavigation(e, 'pricing')}>Pricing</a>
          <a href="#about" className="text-sm text-secondary hover:text-white" onClick={(e) => handleNavigation(e, 'about')}>About</a>
          <div className="h-px bg-border my-2" />
          <Button variant="primary" className="justify-center" onClick={(e) => handleNavigation(e, 'contact')}>Contact Us</Button>
        </div>
      )}
    </nav>
  );
};