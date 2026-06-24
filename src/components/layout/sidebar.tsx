import { cn } from '@/lib/utils'
import { useAppStore } from '@/stores/app-store'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Car,
  Users,
  CalendarCheck,
  Settings,
  LogOut,
  CarTaxiFront,
} from 'lucide-react'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard/bookings', icon: CalendarCheck, label: 'Bookings' },
  { to: '/dashboard/vehicles', icon: Car, label: 'Vehicles' },
  { to: '/dashboard/drivers', icon: Users, label: 'Drivers' },
  { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
]

export function Sidebar() {
  const { sidebarOpen } = useAppStore()

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-card border-r transition-all duration-300',
        sidebarOpen ? 'w-64' : 'w-16',
      )}
    >
      <div className="flex h-14 items-center gap-2 border-b px-4">
        <CarTaxiFront className="h-6 w-6 text-primary shrink-0" />
        {sidebarOpen && <span className="font-bold text-lg">AutoRickshaw</span>}
      </div>

      <nav className="flex flex-col gap-1 p-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
              )
            }
          >
            <Icon className="h-5 w-5 shrink-0" />
            {sidebarOpen && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="absolute bottom-4 left-0 right-0 px-2">
        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          onClick={() => {
            localStorage.removeItem('token')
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
