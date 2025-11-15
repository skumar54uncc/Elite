'use client'

import { motion } from 'framer-motion'
import { Award, Target, Shield, Users, TrendingUp, CheckCircle } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Precision & Accuracy',
      description: 'Every code matters. We ensure 100% accuracy in medical coding to maximize your revenue while maintaining compliance.',
    },
    {
      icon: Shield,
      title: 'Compliance First',
      description: 'NY State regulations and Local LCDs are at the core of everything we do. Your practice stays protected.',
    },
    {
      icon: Users,
      title: 'Partnership Approach',
      description: 'We work as an extension of your team, providing education and support to help your practice thrive.',
    },
    {
      icon: TrendingUp,
      title: 'Revenue Optimization',
      description: 'Our expertise ensures you capture every billable service, increasing revenue while reducing risk.',
    },
  ]

  const expertise = [
    'Pain Management Coding',
    'Orthopedics Coding',
    'Spine Coding',
    'NYS No Fault Insurance',
    'Workers\' Compensation',
    'Commercial Insurance',
    'Documentation Auditing',
    'Legal Affidavits & Rebuttals',
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-dark via-navy to-charcoal overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent-blue rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-green rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-blue to-accent-green bg-clip-text text-transparent">
                About Elite Surgical Coders
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              20+ years of expertise in medical billing and coding, dedicated to helping practices achieve revenue optimization through clinical compliance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-primary-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-blue/20 rounded-full mb-6">
                <Award className="text-accent-blue" size={20} />
                <span className="text-accent-blue font-semibold">Established Excellence</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Two Decades of <span className="bg-gradient-to-r from-accent-blue to-accent-green bg-clip-text text-transparent">Expertise</span>
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Elite Surgical Coders and Medical Billing LLC has been at the forefront of medical billing and coding services for over 20 years. Our deep-rooted knowledge in this complex, ever-changing landscape has made us a trusted partner for medical practices across New York State.
              </p>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                We understand that compliance and accurate coding are key to increasing revenue. The complex and ever-changing laws and regulations require specialized expertise—expertise we've cultivated through decades of hands-on experience.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                From documentation to claims management, we have got you covered. Our team of certified professional coders works tirelessly to ensure your practice not only meets but exceeds compliance standards while maximizing revenue potential.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-accent-blue/20 to-accent-green/20 rounded-2xl p-8 border border-accent-blue/30">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-accent-blue rounded-lg flex items-center justify-center">
                      <CheckCircle className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">NY State Compliance</h3>
                      <p className="text-gray-400">Strictly compliant with NY laws, regulations, and Local LCDs</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-accent-green rounded-lg flex items-center justify-center">
                      <Shield className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Specialized Focus</h3>
                      <p className="text-gray-400">Expertise in Pain Management, Orthopedics, and Spine Coding</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-accent-silver rounded-lg flex items-center justify-center">
                      <TrendingUp className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Revenue Optimization</h3>
                      <p className="text-gray-400">Maximizing revenue while maintaining compliance</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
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
                Our Core Values
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-primary-light/30 backdrop-blur-sm rounded-xl p-8 border border-primary-light/30 hover:border-accent-blue/50 transition-all duration-300"
                >
                  <div className="inline-flex p-4 bg-accent-blue/20 rounded-lg mb-6">
                    <Icon className="text-accent-blue" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{value.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Areas of Expertise */}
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
                Areas of Expertise
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Specialized knowledge across multiple medical specialties and insurance types
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {expertise.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-primary-light/30 backdrop-blur-sm rounded-lg p-6 border border-primary-light/30 hover:border-accent-green/50 transition-all duration-300 text-center"
              >
                <CheckCircle className="text-accent-green mx-auto mb-3" size={24} />
                <p className="text-white font-medium">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

