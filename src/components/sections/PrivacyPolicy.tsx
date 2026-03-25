import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../ui/Button';
import { useNavigation } from '../../App';

export const PrivacyPolicy: React.FC = () => {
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
            Privacy Policy
          </h1>
          <p className="text-secondary text-sm mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Omnichannel Version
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
              <li className="flex gap-2"><span className="text-blue-400">1.</span> <span>Information We Collect</span></li>
              <li className="flex gap-2"><span className="text-blue-400">2.</span> <span>How We Use Your Information</span></li>
              <li className="flex gap-2"><span className="text-blue-400">3.</span> <span>Artificial Intelligence & Data Privacy</span></li>
              <li className="flex gap-2"><span className="text-blue-400">4.</span> <span>SMS & Telephony Compliance</span></li>
              <li className="flex gap-2"><span className="text-blue-400">5.</span> <span>Sharing of Information</span></li>
              <li className="flex gap-2"><span className="text-blue-400">6.</span> <span>Data Security</span></li>
              <li className="flex gap-2"><span className="text-blue-400">7.</span> <span>Data Retention</span></li>
              <li className="flex gap-2"><span className="text-blue-400">8.</span> <span>Your Rights</span></li>
              <li className="flex gap-2"><span className="text-blue-400">9.</span> <span>Contact Us</span></li>
              <li className="flex gap-2"><span className="text-blue-400">10.</span> <span>Policy Updates & Changes</span></li>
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
                AUGMENTPATH STRATEGY LLC, doing business as Surface Ops Pressure Washing ("we," "our," or "us"), respects your privacy and is committed to protecting the personal information of our clients ("Clients") and their end-customers ("End-Users"). This Privacy Policy explains how we collect, use, and safeguard data when you use our AI-driven lead management services across various communication channels (SMS, Email, Social Media).
              </p>
              <p className="text-gray-300 leading-relaxed text-sm">
                <strong>Scope:</strong> This policy applies to all services provided by AUGMENTPATH STRATEGY LLC, including the Digital Foundation Setup, The Auto-Receptionist, The Virtual Manager, and Enterprise plans.
              </p>
            </motion.div>

            {/* Section 1 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">1. Information We Collect</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                We collect and process information in the following categories to provide our AI-driven lead management services:
              </p>

              <div className="space-y-6">
                <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm">
                  <h3 className="text-lg font-semibold text-white mb-3">A. Information You Provide to Us (Client Data)</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex gap-3">
                      <span className="text-blue-400 mt-1">•</span>
                      <span><strong>Account Information:</strong> Name, business name, email address, phone number, and payment information.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-blue-400 mt-1">•</span>
                      <span><strong>Business Logic (The "Schema"):</strong> Pricing rules, service area constraints, availability, and specific business preferences provided during onboarding.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-blue-400 mt-1">•</span>
                      <span><strong>Customer Lists:</strong> Contact details of your existing customers uploaded for reactivation campaigns.</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm">
                  <h3 className="text-lg font-semibold text-white mb-3">B. Information Processed via AI (End-User Data)</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex gap-3">
                      <span className="text-blue-400 mt-1">•</span>
                      <span><strong>Omnichannel Communications:</strong> Content of messages sent to your business via SMS text, Email, Facebook Messenger, and Instagram Direct Messages (DMs).</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-blue-400 mt-1">•</span>
                      <span><strong>Public Social Profile Data:</strong> Basic public information (such as username or name) visible when an End-User interacts with your business via social media platforms.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-blue-400 mt-1">•</span>
                      <span><strong>Appointment Details:</strong> Names, addresses, and service requests provided by customers during the booking process.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Section 2 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Your Information</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                We use the collected data for the following specific purposes:
              </p>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm">
                <ul className="space-y-3 text-gray-300">
                  <li className="flex gap-3">
                    <span className="text-purple-400 mt-1">•</span>
                    <span><strong>Service Delivery:</strong> To operate the AI agents that answer inquiries, qualify leads, and book appointments across all connected channels.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-purple-400 mt-1">•</span>
                    <span><strong>AI Processing:</strong> To enable our "Agentic AI" to understand context and negotiate based on your specific rules.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-purple-400 mt-1">•</span>
                    <span><strong>Platform Integration:</strong> To synchronize messages between your social media accounts and our centralized dashboard.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-purple-400 mt-1">•</span>
                    <span><strong>Billing & Support:</strong> To process payments and provide technical assistance.</span>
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
              <h2 className="text-2xl font-bold text-white mb-4">3. Artificial Intelligence & Data Privacy</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  <strong className="text-white">We do not use your proprietary business data to train public AI models.</strong>
                </p>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span><strong>Isolation:</strong> Your business logic (JSON Schema) and customer lists are isolated to your specific instance.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span><strong>Third-Party Processing:</strong> We utilize trusted third-party AI providers (e.g., OpenAI) to process text. Data sent to these providers is used solely for generating responses and is not used to train their foundational models.</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Section 4 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">4. SMS & Telephony Compliance (Strict No-Sharing Policy)</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  We strictly adhere to A2P 10DLC and CTIA guidelines regarding SMS privacy.
                </p>
                <p className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                  <strong className="text-white">IMPORTANT:</strong> No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
                </p>
                <p>
                  We do not sell, rent, or trade your phone number or your customers' phone numbers to data brokers.
                </p>
              </div>
            </motion.div>

            {/* Section 5 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">5. Sharing of Information</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                We do not sell your personal information. We only share data with trusted service providers required to run the technology:
              </p>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm">
                <ul className="space-y-3 text-gray-300">
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span><strong>Telephony Providers:</strong> (e.g., Twilio) To transmit SMS and Voice calls.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span><strong>Social Platforms:</strong> (e.g., Meta/Facebook) When you choose to connect your Instagram or Messenger accounts, data is processed in accordance with the Meta Platform Terms.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span><strong>AI Processors:</strong> (e.g., OpenAI) To generate intelligent responses.</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Section 6 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">6. Data Security</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                We implement industry-standard security measures to protect your data, including:
              </p>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm">
                <ul className="space-y-3 text-gray-300">
                  <li className="flex gap-3">
                    <span className="text-green-400 mt-1">•</span>
                    <span><strong>Encryption:</strong> Data is encrypted in transit (SSL/TLS) and at rest.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-green-400 mt-1">•</span>
                    <span><strong>Access Control:</strong> Access to sensitive backend data is restricted to authorized personnel (Admins) only.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-green-400 mt-1">•</span>
                    <span><strong>Authentication:</strong> We use secure login protocols to prevent unauthorized access.</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Section 7 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">7. Data Retention</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  We retain your business data for as long as your subscription is active.
                </p>
                <p>
                  <strong>Upon Cancellation:</strong> You may request the deletion of your data. We will permanently delete your customer lists and business logic within 30 days of a verifiable request, except where required by law to retain records.
                </p>
              </div>
            </motion.div>

            {/* Section 8 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">8. Your Rights</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Depending on your location, you may have the right to:
              </p>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm">
                <ul className="space-y-3 text-gray-300">
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Access the personal data we hold about you.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Request correction of inaccurate data.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Request deletion of your data.</span>
                  </li>
                </ul>
                <p className="mt-6 pt-6 border-t border-white/10">
                  To exercise these rights, please contact us at <a href="mailto:ceo@augmentpathstrategy.com" className="text-blue-400 hover:text-blue-300 transition-colors">ceo@augmentpathstrategy.com</a>
                </p>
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
                  If you have questions about this Privacy Policy, please contact us:
                </p>
                <div className="space-y-2">
                  <p><strong className="text-white">AUGMENTPATH STRATEGY LLC</strong></p>
                  <p>
                    <strong>Address:</strong> 5900 BALCONES DRIVE STE 100, AUSTIN, TX 78731
                  </p>
                  <p>
                    <strong>EIN:</strong> 41-4132784
                  </p>
                  <p>
                    <strong>Email:</strong> <a href="mailto:ceo@augmentpathstrategy.com" className="text-blue-400 hover:text-blue-300 transition-colors">ceo@augmentpathstrategy.com</a>
                  </p>
                  <p>
                    <strong>Website:</strong> <a href="https://www.augmentpathstrategy.com" className="text-blue-400 hover:text-blue-300 transition-colors">www.augmentpathstrategy.com</a>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Additional Compliance Section */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">10. Policy Updates & Changes</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. When we make material changes, we will notify you by updating the "Last Updated" date at the top of this policy and, where appropriate, provide you with additional notice (such as by email or prominent notice on our website).
                </p>
                <p>
                  Your continued use of our services following any changes constitutes your acceptance of the updated Privacy Policy.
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
                <strong className="text-white">Disclaimer:</strong> This Privacy Policy is provided for informational purposes and does not constitute legal advice. For specific legal concerns or questions, please consult with a qualified legal professional. AugmentPath Strategy complies with applicable privacy laws and regulations in the jurisdictions where it operates.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
