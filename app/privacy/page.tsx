'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Shield } from 'lucide-react'

export default function Privacy() {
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
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-blue/20 rounded-full mb-6">
              <Shield className="text-accent-blue" size={20} />
              <span className="text-accent-blue font-semibold">Privacy Policy</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-blue to-accent-green bg-clip-text text-transparent">
                Privacy Policy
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
                <h2 className="text-3xl font-bold text-white mb-4">1. Introduction</h2>
                <p className="leading-relaxed">
                  Elite Surgical Coders and Medical Billing LLC ("we," "our," or "us") is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">2. Information We Collect</h2>
                <p className="leading-relaxed mb-4">
                  We may collect information that you provide directly to us, including:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Name and contact information</li>
                  <li>Email address and phone number</li>
                  <li>Practice name and information</li>
                  <li>Any other information you choose to provide</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">3. How We Use Your Information</h2>
                <p className="leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Respond to your inquiries and provide services</li>
                  <li>Send you information about our services</li>
                  <li>Improve our website and services</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">4. Information Sharing</h2>
                <p className="leading-relaxed">
                  We do not sell, trade, or rent your personal information to third parties. We may share your information 
                  only in compliance with legal requirements or with your explicit consent.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">5. Data Security</h2>
                <p className="leading-relaxed">
                  We implement appropriate technical and organizational measures to protect your personal information. 
                  However, no method of transmission over the Internet is 100% secure.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">6. Your Rights</h2>
                <p className="leading-relaxed">
                  You have the right to access, update, or delete your personal information. Please contact us using the 
                  information provided on our Contact page to exercise these rights.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white mb-4">7. Contact Us</h2>
                <p className="leading-relaxed">
                  If you have questions about this Privacy Policy, please contact us at{' '}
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

