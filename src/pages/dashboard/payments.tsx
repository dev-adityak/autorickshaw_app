import { useState } from 'react'
import { usePaymentStore, type PaymentMethod, type Card } from '@/stores/payment-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CreditCard, Plus, Trash2, Landmark, Banknote, ShieldCheck } from 'lucide-react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'

export function PaymentsPage() {
  const { cards, paymentMethod, setPaymentMethod, addCard, deleteCard } = usePaymentStore()
  const [showAddCard, setShowAddCard] = useState(false)
  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault()
    if (cardNumber.length < 16 || cardExpiry.length < 5 || cardCvv.length < 3) {
      toast.error('Please enter valid card details')
      return
    }

    const last4 = cardNumber.slice(-4)
    const newCard: Card = {
      id: 'card_' + Math.random().toString(36).substr(2, 9),
      brand: cardNumber.startsWith('4') ? 'visa' : 'mastercard',
      last4,
      expiry: cardExpiry
    }

    addCard(newCard)
    setCardNumber('')
    setCardExpiry('')
    setCardCvv('')
    setShowAddCard(false)
    toast.success('Card added successfully!')
  }

  const handleDeleteCard = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    deleteCard(id)
    toast.info('Card removed.')
  }

  const paymentOptions: Array<{ id: PaymentMethod; title: string; desc: string; icon: any }> = [
    { id: 'cash', title: 'Cash Payment', desc: 'Pay with cash directly to the driver', icon: Banknote },
    { id: 'wallet', title: 'AutoRickshaw Wallet', desc: 'Prepaid digital cash balance', icon: Landmark },
    { id: 'card', title: 'Credit / Debit Card', desc: 'Pay instantly with saved cards', icon: CreditCard },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
          <CreditCard className="h-8 w-8 text-emerald-600" />
          Payment Options
        </h1>
        <p className="text-slate-500 text-sm mt-1">Select your preferred payment method and manage your saved credit cards.</p>
      </div>

      <div className="grid md:grid-cols-5 gap-6">
        
        {/* Left Side: Select Preferred Method (Col Span 3) */}
        <div className="md:col-span-3 space-y-4">
          <span className="text-sm font-semibold text-slate-400 uppercase tracking-widest block mb-2">Preferred Payment Method</span>
          
          <div className="space-y-3">
            {paymentOptions.map((opt) => {
              const Icon = opt.icon
              const isSelected = paymentMethod === opt.id
              return (
                <button
                  key={opt.id}
                  onClick={() => setPaymentMethod(opt.id)}
                  className={`w-full p-4 text-left rounded-2xl border transition-all flex justify-between items-center bg-white hover:border-emerald-500 hover:bg-slate-50/50 ${
                    isSelected ? 'border-emerald-500 ring-2 ring-emerald-500/10 shadow-sm' : 'border-slate-200 shadow-none'
                  }`}
                >
                  <div className="flex gap-4 items-center">
                    <div className={`p-3 rounded-xl ${isSelected ? 'bg-emerald-500/10 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{opt.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{opt.desc}</p>
                    </div>
                  </div>
                  <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    isSelected ? 'border-emerald-500 bg-emerald-500' : 'border-slate-300 bg-white'
                  }`}>
                    {isSelected && <div className="h-2 w-2 rounded-full bg-white" />}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Side: Saved Cards (Col Span 2) */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Saved Cards</span>
            <button
              onClick={() => setShowAddCard(!showAddCard)}
              className="text-xs text-emerald-600 font-bold flex items-center gap-1 hover:text-emerald-700 transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Card
            </button>
          </div>

          {/* Add Card Form */}
          {showAddCard && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-3"
            >
              <form onSubmit={handleAddCard} className="space-y-3">
                <Input
                  type="text"
                  placeholder="Card Number (16 digits)"
                  maxLength={16}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white"
                />
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    type="text"
                    placeholder="MM/YY"
                    maxLength={5}
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white"
                  />
                  <Input
                    type="password"
                    placeholder="CVV"
                    maxLength={3}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white"
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="flex-1 bg-emerald-500 hover:bg-emerald-600 rounded-xl h-10 text-white font-semibold">
                    Save Card
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAddCard(false)}
                    className="border-slate-300 text-slate-700 rounded-xl"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Saved Cards List */}
          <div className="space-y-3">
            {cards.length === 0 ? (
              <div className="text-center p-6 border border-dashed border-slate-200 rounded-2xl bg-white text-slate-400">
                <CreditCard className="w-8 h-8 mx-auto opacity-30 mb-1" />
                <p className="text-xs">No saved cards yet.</p>
              </div>
            ) : (
              cards.map((card) => (
                <div
                  key={card.id}
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-2xl border bg-white flex justify-between items-center cursor-pointer transition-all hover:bg-slate-50/50 ${
                    paymentMethod === 'card' ? 'border-emerald-500' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-100 text-slate-700">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-800 text-sm">
                        {card.brand.toUpperCase()} •••• {card.last4}
                      </h5>
                      <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                        Expires {card.expiry}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => handleDeleteCard(card.id, e)}
                    className="text-slate-400 hover:text-red-500 transition-colors p-1.5 rounded-lg hover:bg-slate-100"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 flex items-start gap-2.5 text-xs text-slate-500 leading-relaxed border border-slate-200">
            <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <span>
              Your card data is protected with industrial grade PCI-DSS encryption and security practices. We never save raw CVV numbers.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
