import { cn } from '@/lib/utils'
import { useAppStore } from '@/stores/app-store'
import { useAuthStore } from '@/stores/auth-store'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Clock,
  Wallet,
  CreditCard,
  Ticket,
  MessageSquare,
  HelpCircle,
  Settings,
  Car,
  User,
  LogOut,
  CarTaxiFront,
} from 'lucide-react'

export function Sidebar() {
  const { sidebarOpen } = useAppStore()
  const { user, logout } = useAuthStore()

  // Generate role-specific navigation links
  const getNavItems = () => {
    if (user?.role === 'driver') {
      return [
        { to: '/dashboard', icon: LayoutDashboard, label: 'Console' },
        { to: '/dashboard/vehicles', icon: Car, label: 'My Vehicles' },
        { to: '/dashboard/history', icon: Clock, label: 'Trip History' },
        { to: '/dashboard/profile', icon: User, label: 'My Profile' },
        { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
      ]
    }
    
    if (user?.role === 'admin') {
      return [
        { to: '/dashboard', icon: LayoutDashboard, label: 'Stats Panel' },
        { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
      ]
    }

    // Default Passenger navigation links
    return [
      { to: '/dashboard', icon: LayoutDashboard, label: 'Book Ride' },
      { to: '/dashboard/history', icon: Clock, label: 'Ride History' },
      { to: '/dashboard/wallet', icon: Wallet, label: 'My Wallet' },
      { to: '/dashboard/payments', icon: CreditCard, label: 'Payments' },
      { to: '/dashboard/coupons', icon: Ticket, label: 'Coupons' },
      { to: '/dashboard/support', icon: MessageSquare, label: 'Support' },
      { to: '/dashboard/help', icon: HelpCircle, label: 'Help Center' },
      { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
    ]
  }

  const navItems = getNavItems()

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-white border-r border-slate-200 transition-all duration-300 flex flex-col justify-between shadow-sm',
        sidebarOpen ? 'w-64' : 'w-16',
      )}
    >
      <div>
        {/* Brand Logo Header */}
        <div className="flex h-14 items-center gap-2 px-4 border-b border-slate-200">
          <CarTaxiFront className="h-6 w-6 text-emerald-600 shrink-0" />
          {sidebarOpen && <span className="font-bold text-lg text-slate-800 tracking-tight">AutoRickshaw</span>}
        </div>

        {/* Navigation list */}
        <nav className="flex flex-col gap-1 p-2 mt-2">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all',
                  isActive
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/10'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800',
                )
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              {sidebarOpen && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Logout button */}
      <div className="p-2">
        <button
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all"
          onClick={() => {
            logout()
            window.location.href = '/login'
          }}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}
