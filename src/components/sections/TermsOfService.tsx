import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../ui/Button';
import { useNavigation } from '../../App';

export const TermsOfService: React.FC = () => {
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
            Terms of Service
          </h1>
          <p className="text-secondary text-sm mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              AugmentPath Strategy Services Agreement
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
              <li className="flex gap-2"><span className="text-blue-400">1.</span> <span>Agreement & Acceptance</span></li>
              <li className="flex gap-2"><span className="text-blue-400">2.</span> <span>Service Description</span></li>
              <li className="flex gap-2"><span className="text-blue-400">3.</span> <span>User Responsibilities</span></li>
              <li className="flex gap-2"><span className="text-blue-400">4.</span> <span>Fees & Billing</span></li>
              <li className="flex gap-2"><span className="text-blue-400">5.</span> <span>Payment Terms</span></li>
              <li className="flex gap-2"><span className="text-blue-400">6.</span> <span>Service Level Agreement</span></li>
              <li className="flex gap-2"><span className="text-blue-400">7.</span> <span>Prohibited Activities</span></li>
              <li className="flex gap-2"><span className="text-blue-400">8.</span> <span>Intellectual Property</span></li>
              <li className="flex gap-2"><span className="text-blue-400">9.</span> <span>Limitation of Liability</span></li>
              <li className="flex gap-2"><span className="text-blue-400">10.</span> <span>Termination</span></li>
              <li className="flex gap-2"><span className="text-blue-400">11.</span> <span>Governing Law</span></li>
              <li className="flex gap-2"><span className="text-blue-400">12.</span> <span>Contact Us</span></li>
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
                These Terms of Service ("Terms") form a binding agreement between you ("Client," "you," or "your") and AugmentPath Strategy LLC ("we," "our," "us," or "Company"). These Terms govern your use of our AI-driven lead management services, including but not limited to the Digital Foundation Setup, The Auto-Receptionist, The Virtual Manager, and Enterprise plans.
              </p>
              <p className="text-gray-300 leading-relaxed text-sm">
                <strong>By accessing or using our services, you agree to be bound by these Terms. If you do not agree to these Terms, you may not use our services.</strong>
              </p>
            </motion.div>

            {/* Section 1 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">1. Agreement & Acceptance</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  By clicking "Get Started," "Contact Sales," or otherwise using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy. If you are using our services on behalf of a business or organization, you represent and warrant that you are authorized to bind that entity to these Terms.
                </p>
              </div>
            </motion.div>

            {/* Section 2 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">2. Service Description</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  <strong className="text-white">AugmentPath Strategy provides:</strong>
                </p>
                <ul className="space-y-2">
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>AI-powered lead capture and qualification across multiple communication channels (SMS, Email, Social Media).</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Automated appointment booking and customer engagement systems.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Business logic customization and campaign management.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Technical support and integration assistance (as per your service tier).</span>
                  </li>
                </ul>
                <p className="mt-4">
                  The specific features, limitations, and support levels available to you depend on the service tier you have selected and paid for.
                </p>
              </div>
            </motion.div>

            {/* Section 3 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">3. User Responsibilities</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  <strong className="text-white">You agree to:</strong>
                </p>
                <ul className="space-y-2">
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Provide accurate, complete, and current account information.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Maintain the confidentiality of your login credentials and API keys.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Comply with all applicable laws and regulations regarding customer communication and data handling.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Use the services only for lawful purposes and not for unauthorized, fraudulent, or harmful activities.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>Be responsible for all activity on your account, including but not limited to customer lists and messaging.</span>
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
              <h2 className="text-2xl font-bold text-white mb-4">4. Fees & Billing</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  You agree to pay the fees associated with your selected service tier as displayed on our website and in your account dashboard. Fees are subject to change with 30 days' written notice. All fees are exclusive of applicable taxes unless otherwise stated.
                </p>
                <p>
                  <strong className="text-white">Pricing tiers:</strong>
                </p>
                <ul className="space-y-2 ml-4">
                  <li>• Digital Foundation Setup: $49/mo + $997-$1,500 setup</li>
                  <li>• The Auto-Receptionist: $197/mo + $497 setup</li>
                  <li>• The Virtual Manager: $497/mo + $1,500 setup</li>
                  <li>• Enterprise: Custom pricing (contact sales)</li>
                </ul>
              </div>
            </motion.div>

            {/* Section 5 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">5. Payment Terms</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  <strong className="text-white">Payment Processing:</strong> Recurring monthly charges will be billed to the payment method you provide during signup. Setup fees are charged upfront.
                </p>
                <p>
                  <strong className="text-white">Failed Payments:</strong> If a payment fails, we will attempt to collect the payment using your backup payment method if available. Repeated failed payments may result in service suspension.
                </p>
                <p>
                  <strong className="text-white">Refunds:</strong> Setup fees are non-refundable unless the service fails to meet agreed specifications within 14 days of purchase. Monthly subscription fees are not refundable but may be prorated upon cancellation mid-month.
                </p>
              </div>
            </motion.div>

            {/* Section 6 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">6. Service Level Agreement (SLA)</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  <strong className="text-white">Uptime Commitment:</strong> We target 99.5% uptime for our platform, measured monthly. Scheduled maintenance and force majeure events are excluded from SLA calculations.
                </p>
                <p>
                  <strong className="text-white">Support Response Times:</strong> Support response times vary by service tier:
                </p>
                <ul className="space-y-2 ml-4">
                  <li>• Tier 1 & 2: 24-48 hour response time</li>
                  <li>• Tier 3 (Virtual Manager): 12-24 hour response time</li>
                  <li>• Enterprise: 4-8 hour response time (SLA guarantee)</li>
                </ul>
              </div>
            </motion.div>

            {/* Section 7 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">7. Prohibited Activities</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  You agree not to use our services for any of the following:
                </p>
                <ul className="space-y-2">
                  <li className="flex gap-3">
                    <span className="text-red-400 mt-1">•</span>
                    <span>Spam, harassment, or unsolicited communications in violation of applicable laws.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-red-400 mt-1">•</span>
                    <span>Fraud, phishing, or deceptive practices.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-red-400 mt-1">•</span>
                    <span>Unauthorized access to our systems or customer data.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-red-400 mt-1">•</span>
                    <span>Reverse engineering, decoding, or attempting to derive the source code of our AI models.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-red-400 mt-1">•</span>
                    <span>Reselling or redistributing our services without authorization.</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Section 8 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">8. Intellectual Property</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  <strong className="text-white">Our IP:</strong> All software, documentation, and intellectual property related to AugmentPath Strategy services, including our AI models, algorithms, and interface designs, are our exclusive property. You are granted a limited license to use the services as provided.
                </p>
                <p>
                  <strong className="text-white">Your Data:</strong> You retain all rights to your customer data and business logic. We may use anonymized, aggregated data for service improvement and analytics, with your consent as outlined in our Privacy Policy.
                </p>
              </div>
            </motion.div>

            {/* Section 9 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">9. Limitation of Liability</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p className="bg-yellow-500/10 border border-yellow-500/20 rounded p-3">
                  <strong className="text-white">TO THE FULLEST EXTENT PERMITTED BY LAW:</strong> AugmentPath Strategy and its officers, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the services, even if we have been advised of the possibility of such damages.
                </p>
                <p>
                  Our total cumulative liability to you for any claims related to these services shall not exceed the total fees you have paid us in the 12 months preceding the claim.
                </p>
              </div>
            </motion.div>

            {/* Section 10 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">10. Termination</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  <strong className="text-white">Cancellation by You:</strong> You may cancel your subscription at any time by notifying us in writing or through your account dashboard. Cancellation takes effect at the end of your current billing period.
                </p>
                <p>
                  <strong className="text-white">Termination by Us:</strong> We may suspend or terminate your account immediately if you violate these Terms, engage in prohibited activities, or fail to pay invoices after a 14-day notice period.
                </p>
                <p>
                  <strong className="text-white">Data Deletion:</strong> Upon termination, you have 30 days to request deletion of your data. After this period, we may permanently delete your data in accordance with our data retention policies.
                </p>
              </div>
            </motion.div>

            {/* Section 11 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">11. Governing Law</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  These Terms are governed by and construed in accordance with the laws of the jurisdiction in which AugmentPath Strategy is incorporated, without regard to its conflict of law provisions. Any legal action or proceeding arising under these Terms shall be brought exclusively in the courts located in that jurisdiction.
                </p>
              </div>
            </motion.div>

            {/* Section 12 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">12. Contact Us</h2>
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 backdrop-blur-sm space-y-4 text-gray-300">
                <p>
                  If you have questions about these Terms of Service, please contact us:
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

            {/* Disclaimer Section */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6 backdrop-blur-sm"
            >
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-white">Disclaimer:</strong> These Terms of Service are provided for informational purposes and do not constitute legal advice. For specific legal concerns or questions, please consult with a qualified legal professional. AugmentPath Strategy reserves the right to modify these Terms at any time with notice.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
