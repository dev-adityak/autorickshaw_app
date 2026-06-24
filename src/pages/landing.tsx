import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import { CarTaxiFront, Shield, Clock, MapPin, Users } from 'lucide-react'

const features = [
  { icon: Clock, title: 'Quick Booking', description: 'Book an auto-rickshaw in seconds with real-time availability' },
  { icon: MapPin, title: 'Live Tracking', description: 'Track your ride in real-time with GPS navigation' },
  { icon: Shield, title: 'Safe Rides', description: 'Verified drivers and 24/7 support for your safety' },
  { icon: Users, title: 'Fleet Management', description: 'Complete dashboard for drivers and fleet owners' },
]

export function LandingPage() {
  return (
    <div className="min-h-screen">
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center">
                <CarTaxiFront className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
              Your Ride,{' '}
              <span className="text-primary">Anytime</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Book auto-rickshaws instantly, track live, and manage your fleet — all in one platform.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/register">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/login">Sign In</Link>
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-xl border p-6 text-center">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
