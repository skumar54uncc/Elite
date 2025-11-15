'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, FileText } from 'lucide-react'

export default function Terms() {
  return (
    <div className="pt-20">
      <section className="relative py-20 bg-gradient-to-br from-primary-dark via-navy to-charcoal overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-green/20 rounded-full mb-6">
              <FileText className="text-accent-green" size={20} />
              <span className="text-accent-green font-semibold">Terms of Service</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-blue to-accent-green bg-clip-text text-transparent">
                Terms of Service
              </span>
            </h1>
            <p className="text-xl text-gray-300">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-primary-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="prose prose-invert max-w-none"
          >
            <div className="space-y-8 text-gray-300">
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                <p className="leading-relaxed">
                  By accessing and using the Elite Surgical Coders and Medical Billing LLC website, you accept and agree 
                  to be bound by the terms and provision of this agreement.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">2. Use License</h2>
                <p className="leading-relaxed mb-4">
                  Permission is granted to temporarily access the materials on our website for personal, non-commercial 
                  transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose</li>
                  <li>Attempt to decompile or reverse engineer any software</li>
                  <li>Remove any copyright or other proprietary notations</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">3. Services</h2>
                <p className="leading-relaxed">
                  Elite Surgical Coders and Medical Billing LLC provides medical billing and coding services. All services 
                  are subject to separate service agreements and terms that will be provided upon engagement.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">4. Disclaimer</h2>
                <p className="leading-relaxed">
                  The materials on our website are provided on an 'as is' basis. Elite Surgical Coders and Medical Billing LLC 
                  makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, 
                  without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, 
                  or non-infringement of intellectual property or other violation of rights.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">5. Limitations</h2>
                <p className="leading-relaxed">
                  In no event shall Elite Surgical Coders and Medical Billing LLC or its suppliers be liable for any damages 
                  (including, without limitation, damages for loss of data or profit, or due to business interruption) arising 
                  out of the use or inability to use the materials on our website.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">6. Accuracy of Materials</h2>
                <p className="leading-relaxed">
                  The materials appearing on our website could include technical, typographical, or photographic errors. 
                  We do not warrant that any of the materials on its website are accurate, complete, or current.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">7. Links</h2>
                <p className="leading-relaxed">
                  We have not reviewed all of the sites linked to our website and are not responsible for the contents of 
                  any such linked site. The inclusion of any link does not imply endorsement by Elite Surgical Coders and Medical Billing LLC.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">8. Modifications</h2>
                <p className="leading-relaxed">
                  Elite Surgical Coders and Medical Billing LLC may revise these terms of service at any time without notice. 
                  By using this website you are agreeing to be bound by the then current version of these terms of service.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">9. Contact Information</h2>
                <p className="leading-relaxed">
                  If you have any questions about these Terms of Service, please contact us at{' '}
                  <a href="mailto:info@elitesurgicalcoders.com" className="text-accent-blue hover:text-accent-green transition-colors">
                    info@elitesurgicalcoders.com
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-primary-light/30">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-accent-blue hover:text-accent-green transition-colors font-semibold"
              >
                <ArrowLeft size={20} />
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

