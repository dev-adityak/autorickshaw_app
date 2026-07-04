import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type PaymentMethod = 'wallet' | 'cash' | 'card' | 'upi'

export interface Card {
  id: string
  brand: string
  last4: string
  expiry: string
}

export interface Transaction {
  id: string
  amount: number
  type: 'credit' | 'debit'
  status: 'completed' | 'pending' | 'failed'
  date: string
  description: string
}

interface PaymentState {
  walletBalance: number
  paymentMethod: PaymentMethod
  cards: Card[]
  transactions: Transaction[]

  addMoney: (amount: number) => void
  deductMoney: (amount: number) => boolean
  setPaymentMethod: (method: PaymentMethod) => void
  addCard: (card: Card) => void
  deleteCard: (id: string) => void
  addTransaction: (tx: Transaction) => void
  setTransactions: (txs: Transaction[]) => void
  setWalletBalance: (balance: number) => void
  resetPaymentStore: () => void
}

export const usePaymentStore = create<PaymentState>()(
  persist(
    (set, get) => ({
      walletBalance: 250, // default starting credit
      paymentMethod: 'cash',
      cards: [
        { id: '1', brand: 'visa', last4: '4242', expiry: '12/28' },
        { id: '2', brand: 'mastercard', last4: '8888', expiry: '05/29' }
      ],
      transactions: [
        {
          id: 'tx_1',
          amount: 120,
          type: 'debit',
          status: 'completed',
          date: new Date(Date.now() - 3600000 * 2).toISOString(),
          description: 'Ride fare to Koramangala'
        },
        {
          id: 'tx_2',
          amount: 500,
          type: 'credit',
          status: 'completed',
          date: new Date(Date.now() - 3600000 * 24).toISOString(),
          description: 'Added cash to wallet'
        }
      ],

      addMoney: (amount) => set((state) => {
        const newBalance = state.walletBalance + amount
        const newTx: Transaction = {
          id: 'tx_' + Math.random().toString(36).substr(2, 9),
          amount,
          type: 'credit',
          status: 'completed',
          date: new Date().toISOString(),
          description: 'Wallet Refill'
        }
        return {
          walletBalance: newBalance,
          transactions: [newTx, ...state.transactions]
        }
      }),
      deductMoney: (amount) => {
        const state = get()
        if (state.walletBalance < amount) return false
        const newBalance = state.walletBalance - amount
        const newTx: Transaction = {
          id: 'tx_' + Math.random().toString(36).substr(2, 9),
          amount,
          type: 'debit',
          status: 'completed',
          date: new Date().toISOString(),
          description: 'Ride fare payment'
        }
        set({
          walletBalance: newBalance,
          transactions: [newTx, ...state.transactions]
        })
        return true
      },
      setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
      addCard: (card) => set((state) => ({ cards: [...state.cards, card] })),
      deleteCard: (id) => set((state) => ({ cards: state.cards.filter((c) => c.id !== id) })),
      addTransaction: (tx) => set((state) => ({ transactions: [tx, ...state.transactions] })),
      setTransactions: (transactions) => set({ transactions }),
      setWalletBalance: (walletBalance) => set({ walletBalance }),
      resetPaymentStore: () => set({
        walletBalance: 0,
        paymentMethod: 'cash',
        cards: [],
        transactions: []
      })
    }),
    {
      name: 'payment-storage',
      partialize: (state) => ({
        walletBalance: state.walletBalance,
        paymentMethod: state.paymentMethod,
        cards: state.cards,
        transactions: state.transactions
      })
    }
  )
)
