import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Elite Surgical Coders | Professional Medical Billing & Coding Services',
  description: 'Revenue Optimization Meets Clinical Compliance. 20+ years of expertise in Pain Management, Orthopedics, and Spine Coding. NY State compliant medical billing services.',
  keywords: 'medical billing, medical coding, surgical coding, pain management coding, orthopedics coding, NY state compliance',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

