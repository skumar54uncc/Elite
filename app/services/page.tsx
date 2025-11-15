'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { GraduationCap, FileText, Scale, ClipboardCheck, Users, MessageSquare, ArrowRight, CheckCircle } from 'lucide-react'

export default function Services() {
  const allServices = [
    {
      icon: Users,
      title: 'Certified Professional Coders',
      description: 'Our team of certified professional coders brings years of experience and ongoing education to ensure accurate, compliant coding for your practice.',
    },
    {
      icon: FileText,
      title: 'Medical Claims Management',
      description: 'End-to-end claims management from initial coding to complex appeals. We handle the entire process, ensuring clean claims submission and swift follow-up.',
    },
    {
      icon: GraduationCap,
      title: 'Physician Education',
      description: 'Compliance-focused education to help physicians accurately capture procedures and minimize risk while capturing every billable service.',
    },
    {
      icon: ClipboardCheck,
      title: 'Documentation Auditing',
      description: 'Comprehensive documentation reviews to ensure compliance, accuracy, and maximum revenue capture for your practice.',
    },
    {
      icon: MessageSquare,
      title: 'Patient Referrals Handling',
      description: 'Streamlined management of patient referrals to ensure proper documentation and billing throughout the referral process.',
    },
    {
      icon: FileText,
      title: 'Transcription Services',
      description: 'Accurate and timely transcription services to support your documentation needs and ensure complete medical records.',
    },
    {
      icon: Scale,
      title: 'Legal Affidavits & Rebuttals',
      description: 'Specialized documentation for high-stakes legal cases, including affidavits and rebuttals for NYS No Fault and Workers\' Compensation.',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-dark via-navy to-charcoal overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent-green rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-blue rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-blue to-accent-green bg-clip-text text-transparent">
                Our Services
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Comprehensive medical billing and coding solutions designed to optimize revenue and ensure compliance
            </p>
          </motion.div>
        </div>
      </section>

      {/* Physician Education Focus */}
      <section className="py-20 bg-primary-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-green/20 rounded-full mb-6">
                <GraduationCap className="text-accent-green" size={20} />
                <span className="text-accent-green font-semibold">Physician Education</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Maximize Your Procedures, <span className="bg-gradient-to-r from-accent-green to-accent-blue bg-clip-text text-transparent">Maximize Your Revenue</span>
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                We help physicians accurately capture procedures to ensure they are paid for all of the hard work they do. Our team provides compliance-focused education to minimize risk and capture every billable service.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Through targeted training and ongoing support, we empower your medical team to document procedures correctly from the start, reducing coding errors and maximizing revenue potential while maintaining the highest compliance standards.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <div className="bg-gradient-to-br from-accent-green/20 to-accent-blue/20 rounded-2xl p-12 border border-accent-green/30 flex items-center justify-center">
                <GraduationCap className="text-accent-green" size={120} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Claims Management Focus */}
      <section className="py-20 bg-gradient-to-b from-primary-dark to-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-gradient-to-br from-accent-blue/20 to-accent-green/20 rounded-2xl p-12 border border-accent-blue/30 flex items-center justify-center">
                <FileText className="text-accent-blue" size={120} />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-blue/20 rounded-full mb-6">
                <FileText className="text-accent-blue" size={20} />
                <span className="text-accent-blue font-semibold">Claims Management</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Compliance and Coordination for <span className="bg-gradient-to-r from-accent-blue to-accent-green bg-clip-text text-transparent">Seamless Cash Flow</span>
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                From initial coding to complex appeals, we offer end-to-end medical claims management. We handle the entire process, ensuring clean claims submission and swift follow-up, offering compliance and coordination every step of the way.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Our comprehensive approach ensures that your claims are processed efficiently, denials are minimized, and appeals are handled with expertise, resulting in improved cash flow and reduced administrative burden.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Legal & Regulatory Support */}
      <section className="py-20 bg-primary-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-silver/20 rounded-full mb-6">
                <Scale className="text-accent-silver" size={20} />
                <span className="text-accent-silver font-semibold">Legal & Regulatory</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Advanced Regulatory and <span className="bg-gradient-to-r from-accent-silver to-accent-blue bg-clip-text text-transparent">Legal Documentation</span>
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Beyond standard billing, we specialize in high-stakes documentation, including legal affidavits, rebuttals, and navigating complex NYS No Fault and Workers' Compensation cases.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Our expertise in regulatory compliance and legal documentation ensures your practice is protected in complex cases, with meticulous attention to detail and comprehensive understanding of NY State regulations.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <div className="bg-gradient-to-br from-accent-silver/20 to-accent-blue/20 rounded-2xl p-12 border border-accent-silver/30 flex items-center justify-center">
                <Scale className="text-accent-silver" size={120} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* All Services Grid */}
      <section className="py-20 bg-gradient-to-b from-primary-dark to-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-accent-blue to-accent-green bg-clip-text text-transparent">
                Complete Service Portfolio
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Comprehensive solutions for all your medical billing and coding needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-primary-light/30 backdrop-blur-sm rounded-xl p-8 border border-primary-light/30 hover:border-accent-blue/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent-blue/20"
                >
                  <div className="inline-flex p-4 bg-accent-blue/20 rounded-lg mb-6">
                    <Icon className="text-accent-blue" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{service.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Contact us today for a free consultation and discover how we can help optimize your practice's revenue.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-accent-blue to-accent-green hover:from-accent-green hover:to-accent-blue text-white rounded-lg font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-accent-blue/50"
            >
              Schedule Your Free Consultation
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

