import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { HelpCircle, Shield, FileText, Info, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface FaqItem {
  q: string
  a: string
}

const faqs: FaqItem[] = [
  {
    q: 'How do I book an AutoRickshaw?',
    a: 'Simply select your pickup and destination locations on the map, choose your vehicle type (Standard Auto, Premium, or Shared), and press "Request Ride". Our system will automatically connect you to the nearest online driver partner.'
  },
  {
    q: 'What is the cancellation policy?',
    a: 'You can cancel your ride for free within 2 minutes of a driver accepting your request. Cancellations made after 2 minutes may incur a small cancellation fee of ₹20 to compensate the driver partner for their time and fuel.'
  },
  {
    q: 'How does the wallet work?',
    a: 'The AutoRickshaw Wallet is a secure prepaid account. You can refill it using UPI, credit/debit cards, or net banking. If selected as the default payment method, fare amounts are automatically debited upon trip completion, ensuring a contactless checkout.'
  },
  {
    q: 'How are fares calculated?',
    a: 'Fares are calculated based on the distance between pickup and dropoff points, travel time, and current demand. We adhere to local transport regulations and provide absolute fare transparency before you book, with no hidden charges.'
  },
  {
    q: 'How can I register as a driver partner?',
    a: 'You can sign up directly through the registration screen by choosing "Driver Partner". You will need to upload your valid driving license, vehicle registration papers, and await verification from our administrative team, which takes less than 24 hours.'
  }
]

export function HelpCenterPage() {
  const [activeTab, setActiveTab] = useState<'faq' | 'privacy' | 'terms' | 'about'>('faq')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
          <HelpCircle className="h-8 w-8 text-emerald-600" />
          Information Center
        </h1>
        <p className="text-slate-500 text-sm mt-1">FAQ boards, terms of service, privacy policy, and about us.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-6">
        {[
          { id: 'faq', label: 'FAQ', icon: HelpCircle },
          { id: 'privacy', label: 'Privacy Policy', icon: Shield },
          { id: 'terms', label: 'Terms of Service', icon: FileText },
          { id: 'about', label: 'About Us', icon: Info }
        ].map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all outline-none ${
                isActive 
                  ? 'border-emerald-500 text-emerald-600' 
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <Icon className="w-4.5 h-4.5" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tab Contents */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'faq' && (
            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <Card key={index} className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full p-5 text-left flex justify-between items-center outline-none hover:bg-slate-50/50"
                    >
                      <h4 className="font-semibold text-slate-800 text-sm md:text-base pr-4">{faq.q}</h4>
                      <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-slate-500 leading-relaxed border-t border-slate-100 bg-slate-50/30">
                        {faq.a}
                      </div>
                    )}
                  </Card>
                )
              })}
            </div>
          )}

          {activeTab === 'privacy' && (
            <Card className="rounded-[1.5rem] border border-slate-200 bg-white p-6 md:p-8 space-y-4 text-slate-600 text-sm leading-relaxed shadow-sm">
              <h3 className="text-xl font-bold text-slate-800">Privacy Policy</h3>
              <p>Last updated: July 2026</p>
              <p>
                At AutoRickshaw, we value your trust and are committed to protecting your privacy. This policy outlines how we collect, store, share, and utilize your personal information (such as coordinates, phone numbers, and name) when using our platform.
              </p>
              <h4 className="font-bold text-slate-800 mt-4">1. Geolocation Coordinates</h4>
              <p>
                We collect real-time location data to coordinate pickups, navigate routes, display ETAs, and guarantee trip safety. This data is only monitored when the application is active or running in the background during active trips.
              </p>
              <h4 className="font-bold text-slate-800 mt-4">2. Financial Transactions</h4>
              <p>
                Refill payments and card details are processed by PCI-compliant merchant gateways. We never save raw credentials on our database servers.
              </p>
            </Card>
          )}

          {activeTab === 'terms' && (
            <Card className="rounded-[1.5rem] border border-slate-200 bg-white p-6 md:p-8 space-y-4 text-slate-600 text-sm leading-relaxed shadow-sm">
              <h3 className="text-xl font-bold text-slate-800">Terms of Service</h3>
              <p>Last updated: July 2026</p>
              <p>
                By downloading, installing, or accessing the AutoRickshaw platform, you agree to comply with our user agreement terms.
              </p>
              <h4 className="font-bold text-slate-800 mt-4">1. Booking Agreement</h4>
              <p>
                Booking requests establish a direct transportation contract between you and the designated driver partner. AutoRickshaw acts as an intermediary technology aggregator.
              </p>
              <h4 className="font-bold text-slate-800 mt-4">2. User Responsibility</h4>
              <p>
                Users must register with verified details, maintain decorum during commutes, and clear fares on trip completion.
              </p>
            </Card>
          )}

          {activeTab === 'about' && (
            <Card className="rounded-[1.5rem] border border-slate-200 bg-white p-6 md:p-8 space-y-6 text-slate-600 text-sm leading-relaxed shadow-sm text-center">
              <div className="flex justify-center">
                <div className="h-16 w-16 rounded-3xl bg-emerald-500 flex items-center justify-center text-white shadow-lg">
                  AR
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-800">AutoRickshaw Inc.</h3>
                <p className="text-emerald-600 font-semibold tracking-wider text-xs uppercase">Version 2.4.0 (Production)</p>
              </div>
              <p className="max-w-xl mx-auto text-slate-500">
                We are a next-generation mobility platform redefining daily local commutes. By introducing automated matching, digital pricing systems, and GPS safety protocols, we connect passengers and auto-rickshaw drivers across metropolitan areas in a seamless, reliable ecosystem.
              </p>
              <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-4 text-slate-800 font-bold text-sm">
                <div>
                  <span className="block text-2xl font-extrabold text-emerald-600">5M+</span>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mt-1">Trips Served</span>
                </div>
                <div>
                  <span className="block text-2xl font-extrabold text-emerald-600">20K+</span>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mt-1">Partners</span>
                </div>
                <div>
                  <span className="block text-2xl font-extrabold text-emerald-600">4.8★</span>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mt-1">Avg Rating</span>
                </div>
              </div>
            </Card>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
