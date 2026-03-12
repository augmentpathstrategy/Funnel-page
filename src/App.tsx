import React, { useEffect, useState, createContext, useContext } from 'react';
import { Navbar } from './components/ui/Navbar';
import { Background } from './components/ui/Background';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { SocialProof } from './components/sections/SocialProof';
import { FooterCTA } from './components/sections/FooterCTA';
import { DemoWidget } from './components/sections/DemoWidget';
import { WorkflowDemo } from './components/sections/WorkflowDemo';
import { RoiCalculator } from './components/sections/RoiCalculator';
import { Ecosystem } from './components/sections/Ecosystem';
import { Footer } from './components/ui/Footer';
import { PrivacyPolicy } from './components/sections/PrivacyPolicy';
import { TermsOfService } from './components/sections/TermsOfService';
import { CookiePolicy } from './components/sections/CookiePolicy';
import { ContactModal } from './components/ui/ContactModal';
import { AdminDashboard } from './pages/AdminDashboard';

// Create a context for navigation
export const NavigationContext = createContext<{
  currentPage: string;
  navigateTo: (page: string) => void;
  openContactModal: () => void;
}>({
  currentPage: 'home',
  navigateTo: () => {},
  openContactModal: () => {},
});

export const useNavigation = () => useContext(NavigationContext);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Hidden Route Logic
  if (typeof window !== 'undefined' && window.location.pathname === '/admin') {
    return <AdminDashboard />;
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const openContactModal = () => setIsContactModalOpen(true);
  const closeContactModal = () => setIsContactModalOpen(false);

  const contextValue = { currentPage, navigateTo, openContactModal };

  // Privacy Policy Page
  if (currentPage === 'privacy') {
    return (
      <NavigationContext.Provider value={contextValue}>
        <div className="min-h-screen bg-background text-white selection:bg-white/20">
          <Background />
          <Navbar />
          <main className="relative z-10">
            <PrivacyPolicy />
          </main>
          <Footer />
          <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
        </div>
      </NavigationContext.Provider>
    );
  }

  // Terms of Service Page
  if (currentPage === 'terms') {
    return (
      <NavigationContext.Provider value={contextValue}>
        <div className="min-h-screen bg-background text-white selection:bg-white/20">
          <Background />
          <Navbar />
          <main className="relative z-10">
            <TermsOfService />
          </main>
          <Footer />
          <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
        </div>
      </NavigationContext.Provider>
    );
  }

  // Cookie Policy Page
  if (currentPage === 'cookies') {
    return (
      <NavigationContext.Provider value={contextValue}>
        <div className="min-h-screen bg-background text-white selection:bg-white/20">
          <Background />
          <Navbar />
          <main className="relative z-10">
            <CookiePolicy />
          </main>
          <Footer />
          <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
        </div>
      </NavigationContext.Provider>
    );
  }

  // Main Home Page
  return (
    <NavigationContext.Provider value={contextValue}>
      <div className="min-h-screen bg-background text-white selection:bg-white/20">
        <Background />
        <Navbar />
        
        <main className="relative z-10">
          <Hero />
          
          <WorkflowDemo />
          
          <RoiCalculator />

          <Features />
          
          <Ecosystem />

          {/* Demo Section */}
          <section id="demo" className="py-20 px-6 perspective-1000">
            <div className="max-w-4xl mx-auto relative z-20">
              <div className="text-center mb-12">
                <h2 className="text-2xl font-semibold text-white mb-2">Experience the Intelligence</h2>
                <p className="text-secondary">Try chatting with our AI agent below. Act as a potential client.</p>
              </div>
              <DemoWidget />
            </div>
          </section>

          <SocialProof />
          <FooterCTA />
        </main>

        <Footer />
        <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
      </div>
    </NavigationContext.Provider>
  );
};

export default App;