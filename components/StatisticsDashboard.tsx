'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Shield, Award, Users } from 'lucide-react'

const stats = [
  {
    icon: Award,
    value: '20+',
    label: 'Years of Experience',
    color: 'from-accent-blue to-accent-green',
  },
  {
    icon: TrendingUp,
    value: '98%',
    label: 'Compliance Rate',
    color: 'from-accent-green to-accent-blue',
  },
  {
    icon: Shield,
    value: '100%',
    label: 'NY State Compliant',
    color: 'from-accent-blue to-accent-silver',
  },
  {
    icon: Users,
    value: '500+',
    label: 'Practices Served',
    color: 'from-accent-green to-accent-blue',
  },
]

export default function StatisticsDashboard() {
  return (
    <section className="py-20 bg-gradient-to-b from-primary-dark to-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-accent-blue to-accent-green bg-clip-text text-transparent">
              Trusted Excellence
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Proven track record of delivering exceptional results for medical practices across New York
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-primary-light/50 backdrop-blur-sm rounded-xl p-6 border border-primary-light/30 hover:border-accent-blue/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent-blue/20"
              >
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${stat.color} mb-4`}>
                  <Icon className="text-white" size={24} />
                </div>
                <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-accent-blue to-accent-green bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

