import { useRideStore } from '@/stores/ride-store'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Ticket, Copy, Check, Info } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

export function CouponsPage() {
  const { coupons, selectedCoupon, applyCoupon } = useRideStore()
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    toast.success(`Coupon code "${code}" copied to clipboard!`)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const handleApply = (code: string) => {
    if (selectedCoupon === code) {
      applyCoupon(null)
      toast.info('Coupon removed.')
    } else {
      applyCoupon(code)
      toast.success(`Coupon "${code}" applied successfully!`)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
          <Ticket className="h-8 w-8 text-emerald-600" />
          Coupons & Offers
        </h1>
        <p className="text-slate-500 text-sm mt-1">Unlock discount coupons to save money on your auto commutes.</p>
      </div>

      {/* Coupons grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {coupons.map((coupon) => {
          const isApplied = selectedCoupon === coupon.code
          return (
            <Card
              key={coupon.code}
              className={`rounded-[1.5rem] border overflow-hidden relative bg-white transition-all hover:shadow-md ${
                isApplied ? 'border-emerald-500 ring-2 ring-emerald-500/10' : 'border-slate-200 shadow-sm'
              }`}
            >
              {/* Decorative side ticket cutouts */}
              <div className="absolute left-[-10px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-50 border-r border-slate-200 z-10" />
              <div className="absolute right-[-10px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-50 border-l border-slate-200 z-10" />

              <CardHeader className="pb-3 flex flex-row justify-between items-start">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-600 px-3 py-1 rounded-lg border border-emerald-100 font-bold text-xs uppercase tracking-wider">
                    {coupon.code}
                  </div>
                  <CardTitle className="text-lg font-bold text-slate-800 pt-2">
                    Flat ₹{coupon.discount} Discount
                  </CardTitle>
                  <CardDescription className="text-slate-500">{coupon.description}</CardDescription>
                </div>
                <button
                  onClick={() => handleCopy(coupon.code)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
                >
                  {copiedCode === coupon.code ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                </button>
              </CardHeader>
              <CardContent className="pt-0 pb-6 flex flex-col gap-4">
                <div className="text-xs text-slate-400 flex items-center gap-1.5 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <Info className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>Valid till 31st Dec 2026. Cannot be combined with other offers.</span>
                </div>
                <div className="flex gap-2 justify-end">
                  <Button
                    onClick={() => handleApply(coupon.code)}
                    className={`rounded-xl px-4 py-1.5 text-xs font-semibold h-10 w-28 transition-all ${
                      isApplied
                        ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                        : 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-md shadow-emerald-500/10'
                    }`}
                  >
                    {isApplied ? 'Remove' : 'Apply Code'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
