import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import { ShieldCheck, Clock, MapPin, Ticket, ArrowRight, Compass } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  { icon: Clock, title: 'Instant Matching', description: 'Book in seconds. Our automated dispatch connects you to the nearest online driver partner.' },
  { icon: MapPin, title: 'GPS Live Tracking', description: 'Monitor your auto in real-time. Share ETAs and coordinates with loved ones for safety.' },
  { icon: ShieldCheck, title: 'Background Verified', description: 'All driver partners undergo background audits, license verification, and training.' },
  { icon: Ticket, title: 'Contactless Wallet', description: 'Refill your digital wallet with UPI or cards. Clear payments instantly upon completion.' },
]

export function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden flex flex-col justify-between">
      
      {/* Background radial glowing blobs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] rounded-full bg-teal-500/5 blur-[180px] pointer-events-none" />

      {/* Hero Section */}
      <section className="py-20 md:py-28 px-6 relative z-10">
        <div className="container mx-auto max-w-5xl text-center space-y-8">
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 px-4 py-1.5 rounded-full text-emerald-400 font-bold text-xs uppercase tracking-widest"
          >
            <Compass className="w-4 h-4 animate-spin [animation-duration:8s]" />
            Now Live in Bengaluru
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="space-y-4 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none bg-gradient-to-r from-white via-slate-100 to-emerald-400 bg-clip-text text-transparent font-display">
              Commute Smart.<br />Book <span className="text-emerald-500">AutoRickshaws</span> Live.
            </h1>
            <p className="text-slate-400 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Skip local fare negotiations. Match instantly with background-checked drivers, track real-time locations, and pay digitally.
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex gap-4 justify-center"
          >
            <Button size="lg" asChild className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl h-14 px-8 font-bold shadow-lg shadow-emerald-500/20 text-base transition-all flex items-center gap-1.5">
              <Link to="/register" className="flex items-center gap-1.5">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-slate-800 text-slate-300 hover:bg-slate-900 rounded-2xl h-14 px-8 font-semibold text-base">
              <Link to="/login">Sign In</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 px-6 border-t border-slate-900 bg-slate-900/10 relative z-10">
        <div className="container mx-auto max-w-5xl">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, description }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
                className="p-6 rounded-2xl border border-slate-900 bg-slate-900/50 hover:bg-slate-900/80 transition-all text-left flex flex-col justify-between"
              >
                <div>
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4 border border-emerald-500/10">
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <h3 className="font-bold text-sm text-white mb-2">{title}</h3>
                  <p className="text-slate-500 text-[11px] leading-relaxed">{description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-900 text-center text-[10px] text-slate-600 font-semibold tracking-wider uppercase relative z-10">
        © 2026 AutoRickshaw Inc. • All rights reserved
      </footer>
    </div>
  )
}
