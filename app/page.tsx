'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Shield, Target, BookOpen, FileText, Users, GraduationCap, ClipboardCheck, MessageSquare, Scale } from 'lucide-react'
import StatisticsDashboard from '@/components/StatisticsDashboard'

export default function Home() {
  const differentiators = [
    {
      icon: Target,
      title: '20+ Years Experience',
      description: 'Deep-rooted knowledge in a complex, ever-changing landscape.',
      color: 'from-accent-blue to-accent-green',
    },
    {
      icon: Shield,
      title: 'NY State Compliance',
      description: 'Professional medical coding strictly compliant with NY laws, regulations, and Local LCDs.',
      color: 'from-accent-green to-accent-blue',
    },
    {
      icon: BookOpen,
      title: 'Specialist Focus',
      description: 'Specialized expertise in Pain Management, Orthopedics, Spine, NYS No Fault, Workers\' Compensation, and Commercial Insurances.',
      color: 'from-accent-blue to-accent-silver',
    },
  ]

  const services = [
    { icon: Users, label: 'Certified Professional Coders' },
    { icon: FileText, label: 'Medical claims management (from coding to appeals)' },
    { icon: GraduationCap, label: 'Physician Education' },
    { icon: ClipboardCheck, label: 'Documentation Auditing' },
    { icon: MessageSquare, label: 'Handling Patient Referrals' },
    { icon: FileText, label: 'Transcription Services' },
    { icon: Scale, label: 'Specializing in Legal Affidavits and Rebuttals' },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-navy to-charcoal">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-10 w-72 h-72 bg-accent-blue rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-accent-green rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-accent-silver rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
          </div>
        </div>

        {/* Abstract Tech Overlay */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none">
            <path d="M0,400 Q300,200 600,400 T1200,400" stroke="currentColor" strokeWidth="2" className="text-accent-blue" />
            <path d="M0,300 Q400,500 800,300 T1600,300" stroke="currentColor" strokeWidth="1.5" className="text-accent-green" />
            <circle cx="200" cy="200" r="3" fill="currentColor" className="text-accent-blue animate-pulse" />
            <circle cx="800" cy="500" r="3" fill="currentColor" className="text-accent-green animate-pulse delay-500" />
            <circle cx="1000" cy="200" r="3" fill="currentColor" className="text-accent-silver animate-pulse delay-1000" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="block text-white mb-2">Revenue Optimization</span>
              <span className="block bg-gradient-to-r from-accent-blue via-accent-green to-accent-blue bg-clip-text text-transparent">
                Meets Clinical Compliance
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Elite Surgical Coders.
            </p>
            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
              Professional Medical Coding and Billing Services built on 20+ years of expertise. 
              Specializing in Pain Management, Orthopedics, and Spine Coding.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-accent-blue hover:bg-accent-green text-white rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-accent-blue/50 flex items-center justify-center gap-2"
              >
                Start Your Free Consultation
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 bg-transparent border-2 border-accent-blue text-accent-blue hover:bg-accent-blue hover:text-white rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Explore Our Elite Services
                <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Dashboard */}
      <StatisticsDashboard />

      {/* Mission Statement */}
      <section className="py-20 bg-primary-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-blue to-accent-green bg-clip-text text-transparent">
                The Foundation of Elite Practice Management
              </span>
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              Compliance and accurate coding is key to increasing revenue. Understanding the complex and ever-changing laws and regulations is essential. From documentation to claims management, we have got you covered.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Differentiators */}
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
                Why Choose Elite
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {differentiators.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="bg-primary-light/30 backdrop-blur-sm rounded-xl p-8 border border-primary-light/30 hover:border-accent-blue/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent-blue/20"
                >
                  <div className={`inline-flex p-4 rounded-lg bg-gradient-to-br ${item.color} mb-6`}>
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 bg-primary-dark">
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
                What We Offer
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Comprehensive medical billing and coding services tailored to your practice needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-primary-light/30 backdrop-blur-sm rounded-lg p-6 border border-primary-light/30 hover:border-accent-green/50 transition-all duration-300 flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 p-3 bg-accent-blue/20 rounded-lg group-hover:bg-accent-green/20 transition-colors">
                    <Icon className="text-accent-blue group-hover:text-accent-green transition-colors" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">{service.label}</h3>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-accent-blue hover:text-accent-green font-semibold text-lg transition-colors"
            >
              View All Services
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Strip */}
      <section className="py-20 bg-gradient-to-r from-accent-blue/20 via-accent-green/20 to-accent-blue/20 border-y border-accent-blue/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Optimize Your Revenue?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Contact us today for a free consultation. Let us help your practice increase its revenue.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-accent-blue to-accent-green hover:from-accent-green hover:to-accent-blue text-white rounded-lg font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-accent-blue/50"
            >
              CONTACT US TODAY
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

