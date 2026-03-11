import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../ui/Button';
import { useNavigation } from '../../App';

export const CookiePolicy: React.FC = () => {
  const { navigateTo } = useNavigation();

  const handleBackClick = () => {
    navigateTo('home');
  };

  return (
    <section className="min-h-screen py-20 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Button
            variant="outline"
            size="sm"
            onClick={handleBackClick}
            className="group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cookie Policy
          </h1>
          <p className="text-secondary text-sm mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              How We Use Cookies & Similar Technologies
            </span>
          </p>
          <p className="text-secondary text-xs mb-12">Last Updated: January 8, 2026</p>

          {/* Table of Contents */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-sm mb-12"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Table of Contents</h3>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-300">
              <li className="flex gap-2"><span className="text-blue-400">1.</span> <span>What Are Cookies?</span></li>
              <li className="flex gap-2"><span className="text-blue-400">2.</span> <span>Types of Cookies We Use</span></li>
              <li className="flex gap-2"><span className="text-blue-400">3.</span> <span>Essential Cookies</span></li>
              <li className="flex gap-2"><span className="text-blue-400">4.</span> <span>Analytics Cookies</span></li>
              <li className="flex gap-2"><span className="text-blue-400">5.</span> <span>Marketing Cookies</span></li>
              <li className="flex gap-2"><span className="text-blue-400">6.</span> <span>Third-Party Cookies</span></li>
              <li className="flex gap-2"><span className="text-blue-400">7.</span> <span>Your Cookie Preferences</span></li>
              <li className="flex gap-2"><span className="text-blue-400">8.</span> <span>Managing Cookies</span></li>
              <li className="flex gap-2"><span className="text-blue-400">9.</span> <span>Contact Us</span></li>
            </ol>
          </motion.div>

          <div className="prose prose-invert max-w-none space-y-8">
            {/* Introduction */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
            >
              <p className="text-gray-300 leading-relaxed mb-4">
                AugmentPath Strategy ("we," "our," "us," or "Company") uses cookies and similar tracking technologies to enhance your experience on our website and services. This Cookie Policy explains what cookies are, how we use them, and how you can manage your preferences.
              </p>
              <p className="text-gray-300 leading-relaxed text-sm">
                <strong>Scope:</strong> This policy applies to www.augmentpathstrategy.com, our platform dashboard, and all services provided by AugmentPath Strategy.
              </p>
            </motion.div>

            {/* Section 1 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">1. What Are Cookies?</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  Cookies are small text files that are stored on your device (computer, smartphone, or tablet) when you visit our website or use our services. They contain information about your browsing activity and preferences.
                </p>
                <p>
                  <strong className="text-white">Similar Technologies:</strong> We may also use similar tracking technologies such as pixels, web beacons, local storage, and session storage to collect information about your interactions with our services.
                </p>
              </div>
            </motion.div>

            {/* Section 2 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">2. Types of Cookies We Use</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  We use cookies in several categories based on their purpose and duration:
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span><strong>Session Cookies:</strong> Temporary cookies that expire when you close your browser.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span><strong>Persistent Cookies:</strong> Long-term cookies that remain on your device until they expire or you manually delete them.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span><strong>First-Party Cookies:</strong> Set by AugmentPath Strategy directly.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span><strong>Third-Party Cookies:</strong> Set by external partners and service providers (e.g., analytics providers).</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Section 3 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">3. Essential Cookies</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  These cookies are necessary for the core functionality of our website and services. They enable you to log in, maintain your session, and access protected areas of our platform.
                </p>
                <p>
                  <strong className="text-white">Examples include:</strong>
                </p>
                <ul className="space-y-2 ml-4">
                  <li>• Session tokens for authentication</li>
                  <li>• CSRF protection tokens</li>
                  <li>• Load balancing and security cookies</li>
                  <li>• User preference settings (language, timezone)</li>
                </ul>
                <p className="mt-4">
                  <strong>Note:</strong> Essential cookies are required for the website to function properly and cannot be disabled. You must accept these cookies to use our services.
                </p>
              </div>
            </motion.div>

            {/* Section 4 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">4. Analytics Cookies</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  We use analytics cookies to understand how visitors use our website and services. This helps us improve user experience, identify technical issues, and optimize performance.
                </p>
                <p>
                  <strong className="text-white">Providers:</strong>
                </p>
                <ul className="space-y-2 ml-4">
                  <li>• Google Analytics - to track usage patterns and user behavior</li>
                  <li>• Hotjar - to record user sessions and heatmaps</li>
                </ul>
                <p className="mt-4">
                  <strong className="text-white">Data Collected:</strong> Pages visited, time spent, click patterns, device information, and referral sources. This data is typically anonymized and aggregated.
                </p>
                <p className="mt-2">
                  <strong>Note:</strong> You can opt-out of analytics cookies through your browser settings or our cookie preferences tool.
                </p>
              </div>
            </motion.div>

            {/* Section 5 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">5. Marketing Cookies</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  Marketing cookies are used to deliver targeted advertising and track the effectiveness of marketing campaigns. They remember your interests and browsing behavior across websites.
                </p>
                <p>
                  <strong className="text-white">Providers:</strong>
                </p>
                <ul className="space-y-2 ml-4">
                  <li>• Facebook Pixel - for retargeting and conversion tracking</li>
                  <li>• LinkedIn Ads - for B2B advertising and lead tracking</li>
                  <li>• Google Ads - for search and display advertising</li>
                </ul>
                <p className="mt-4">
                  <strong className="text-white">Your Control:</strong> You can opt-out of targeted advertising through industry initiatives like the Digital Advertising Alliance (DAA) or your browser's do-not-track (DNT) settings.
                </p>
                <p className="mt-2">
                  <strong>Note:</strong> Opting out does not eliminate ads; it reduces personalization based on your interests.
                </p>
              </div>
            </motion.div>

            {/* Section 6 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">6. Third-Party Cookies</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  Third-party cookies are set by external partners and service providers to enhance our services. While we strive to use only trusted partners, we do not have complete control over their cookie practices.
                </p>
                <p>
                  <strong className="text-white">Current Third-Party Partners:</strong>
                </p>
                <ul className="space-y-2 ml-4">
                  <li>• Google (Analytics, Ads)</li>
                  <li>• Meta/Facebook (Pixel, Ads)</li>
                  <li>• Hotjar (Session Recording)</li>
                  <li>• Payment processors (Stripe, etc.)</li>
                </ul>
                <p className="mt-4">
                  You can review their individual cookie policies on their respective websites. We encourage you to review third-party privacy policies to understand their data practices.
                </p>
              </div>
            </motion.div>

            {/* Section 7 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">7. Your Cookie Preferences</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  Most browsers and devices allow you to control cookies through their settings. You can:
                </p>
                <ul className="space-y-2">
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Accept or reject all cookies</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Accept only certain types of cookies (essential, analytics, marketing)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Delete cookies from your device</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Configure your browser to prompt you before accepting cookies</span>
                  </li>
                </ul>
                <p className="mt-4">
                  <strong className="text-white">Important:</strong> Disabling essential cookies may prevent you from using certain features of our website and services.
                </p>
              </div>
            </motion.div>

            {/* Section 8 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">8. Managing Cookies</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  <strong className="text-white">Browser Settings:</strong> You can manage cookies in your browser:
                </p>
                <ul className="space-y-2 ml-4">
                  <li>• Chrome: Settings → Privacy and Security → Cookies and other site data</li>
                  <li>• Firefox: Preferences → Privacy & Security → Cookies and Site Data</li>
                  <li>• Safari: Preferences → Privacy → Cookies and website data</li>
                  <li>• Edge: Settings → Privacy → Cookies and other site permissions</li>
                </ul>
                <p className="mt-4">
                  <strong className="text-white">Cookie Management Tools:</strong> You can also use industry-standard tools to manage your cookie preferences across multiple websites:
                </p>
                <ul className="space-y-2 ml-4">
                  <li>• Digital Advertising Alliance (DAA) - optout.aboutads.info</li>
                  <li>• Network Advertising Initiative (NAI) - optout.networkadvertising.org</li>
                  <li>• Your Online Choices - youronlinechoices.eu (EU)</li>
                </ul>
              </div>
            </motion.div>

            {/* Section 9 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">9. Contact Us</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  If you have questions about this Cookie Policy or our use of cookies, please contact us:
                </p>
                <div className="space-y-2">
                  <p><strong className="text-white">AugmentPath Strategy LLC</strong></p>
                  <p>
                    <strong>Email:</strong> <a href="mailto:juan.augmentpathstrategy@gmail.com" className="text-blue-400 hover:text-blue-300 transition-colors">juan.augmentpathstrategy@gmail.com</a>
                  </p>
                  <p>
                    <strong>Website:</strong> <a href="https://www.augmentpathstrategy.com" className="text-blue-400 hover:text-blue-300 transition-colors">www.augmentpathstrategy.com</a>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Updates Section */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">Policy Updates</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  We may update this Cookie Policy from time to time to reflect changes in cookie practices, technology, or regulatory requirements. We will notify you of any material changes by updating the "Last Updated" date and, where applicable, by providing additional notice on our website.
                </p>
              </div>
            </motion.div>

            {/* Disclaimer Section */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6 backdrop-blur-sm"
            >
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-white">Disclaimer:</strong> This Cookie Policy is provided for informational purposes. Specific compliance obligations may vary based on your location (EU GDPR, CCPA, etc.). We recommend consulting with a legal professional regarding your obligations under applicable laws.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
