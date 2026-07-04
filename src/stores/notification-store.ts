import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface NotificationItem {
  id: string
  title: string
  body: string
  type: 'ride' | 'payment' | 'wallet' | 'promo' | 'system'
  read: boolean
  date: string
}

interface NotificationState {
  notifications: NotificationItem[]
  addNotification: (item: Omit<NotificationItem, 'id' | 'read' | 'date'>) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  clearAll: () => void
  getUnreadCount: () => number
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: [
        {
          id: 'n_1',
          title: 'Welcome to AutoRickshaw!',
          body: 'Thanks for signing up. Enjoy 50% off on your first ride using promo code AUTO50.',
          type: 'promo',
          read: false,
          date: new Date(Date.now() - 3600000).toISOString()
        },
        {
          id: 'n_2',
          title: 'Wallet Credited',
          body: '₹500.00 has been credited to your wallet successfully.',
          type: 'wallet',
          read: true,
          date: new Date(Date.now() - 3600000 * 24).toISOString()
        }
      ],

      addNotification: (item) => set((state) => {
        const newItem: NotificationItem = {
          ...item,
          id: 'notif_' + Math.random().toString(36).substr(2, 9),
          read: false,
          date: new Date().toISOString()
        }
        return { notifications: [newItem, ...state.notifications] }
      }),

      markAsRead: (id) => set((state) => ({
        notifications: state.notifications.map((n) => n.id === id ? { ...n, read: true } : n)
      })),

      markAllAsRead: () => set((state) => ({
        notifications: state.notifications.map((n) => ({ ...n, read: true }))
      })),

      clearAll: () => set({ notifications: [] }),

      getUnreadCount: () => {
        return get().notifications.filter((n) => !n.read).length
      }
    }),
    {
      name: 'notification-storage'
    }
  )
)
