import { useState } from 'react'
import { usePaymentStore } from '@/stores/payment-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Wallet, Plus, ArrowUpRight, ArrowDownLeft, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { format } from 'date-fns'

export function WalletPage() {
  const { walletBalance, transactions, addMoney } = usePaymentStore()
  const [refillAmount, setRefillAmount] = useState('')
  const [loading, setLoading] = useState(false)

  const presetAmounts = [100, 200, 500, 1000]

  const handleRefill = (e: React.FormEvent) => {
    e.preventDefault()
    const amt = parseFloat(refillAmount)
    if (isNaN(amt) || amt <= 0) {
      toast.error('Please enter a valid amount')
      return
    }

    setLoading(true)
    setTimeout(() => {
      addMoney(amt)
      setRefillAmount('')
      setLoading(false)
      toast.success(`₹${amt.toFixed(2)} added to your wallet!`)
    }, 1500)
  }

  const handlePresetSelect = (amount: number) => {
    setRefillAmount(amount.toString())
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
          <Wallet className="h-8 w-8 text-emerald-600" />
          My Wallet
        </h1>
        <p className="text-slate-500 text-sm mt-1">Manage your digital cash, refill balance, and track transactions.</p>
      </div>

      {/* Main Section Grid */}
      <div className="grid md:grid-cols-5 gap-6">
        
        {/* Left Side: Balance Card & Refill form (Col Span 2) */}
        <div className="md:col-span-2 space-y-6">
          {/* Balance Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 rounded-[1.5rem] bg-gradient-to-tr from-emerald-600 via-emerald-500 to-emerald-400 text-white shadow-xl relative overflow-hidden flex flex-col justify-between h-48"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Wallet className="w-40 h-40" />
            </div>
            
            <div className="z-10">
              <span className="text-xs uppercase tracking-wider text-emerald-100 font-semibold">Available Balance</span>
              <h2 className="text-4xl font-extrabold mt-1">₹{walletBalance.toFixed(2)}</h2>
            </div>

            <div className="z-10 flex items-center gap-2 text-xs text-emerald-50 bg-emerald-700/30 px-3 py-1.5 rounded-xl border border-emerald-400/20 w-fit">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              100% Safe & Secure Payments
            </div>
          </motion.div>

          {/* Refill Form */}
          <Card className="rounded-[1.5rem] border-slate-200 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-slate-800">Add Money to Wallet</CardTitle>
              <CardDescription>Refill your account using credit/debit card, UPI, or NetBanking</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRefill} className="space-y-4">
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 font-semibold text-lg">₹</span>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={refillAmount}
                    onChange={(e) => setRefillAmount(e.target.value)}
                    className="pl-8 rounded-xl h-12 text-lg font-semibold border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                  />
                </div>

                {/* Preset Options */}
                <div className="grid grid-cols-4 gap-2">
                  {presetAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handlePresetSelect(amt)}
                      className="py-2 text-xs font-semibold rounded-xl border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-500 hover:text-emerald-600 transition-all bg-white"
                    >
                      +₹{amt}
                    </button>
                  ))}
                </div>

                <Button
                  type="submit"
                  disabled={loading || !refillAmount}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl h-12 font-semibold shadow-lg shadow-emerald-500/10 transition-all flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-5 h-5" />
                  {loading ? 'Processing...' : 'Add Balance'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right Side: Transactions History (Col Span 3) */}
        <Card className="md:col-span-3 rounded-[1.5rem] border-slate-200 shadow-md overflow-hidden flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-slate-800">Transaction History</CardTitle>
            <CardDescription>View your recent wallet credits and debits</CardDescription>
          </CardHeader>
          <CardContent className="p-0 overflow-y-auto max-h-[360px]">
            {transactions.length === 0 ? (
              <div className="p-8 text-center text-slate-400">
                <Wallet className="h-10 w-10 mx-auto opacity-40 mb-2" />
                No transactions yet.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {transactions.map((tx) => (
                  <div key={tx.id} className="p-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                    <div className="flex gap-3 items-center">
                      <div className={`p-2.5 rounded-xl ${
                        tx.type === 'credit' 
                          ? 'bg-emerald-500/10 text-emerald-600' 
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {tx.type === 'credit' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 text-sm">{tx.description}</h4>
                        <span className="text-xs text-slate-400">
                          {format(new Date(tx.date), 'dd MMM yyyy, hh:mm a')}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`font-bold text-sm ${
                        tx.type === 'credit' ? 'text-emerald-600' : 'text-slate-800'
                      }`}>
                        {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toFixed(2)}
                      </span>
                      <span className="block text-[10px] text-emerald-600 font-semibold uppercase tracking-wider">
                        {tx.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
