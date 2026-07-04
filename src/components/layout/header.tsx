import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useAuthStore } from '@/stores/auth-store'
import { useAppStore } from '@/stores/app-store'
import { useNotificationStore } from '@/stores/notification-store'
import { Menu, Bell, User } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Header() {
  const user = useAuthStore((s) => s.user)
  const toggleSidebar = useAppStore((s) => s.toggleSidebar)
  const notifications = useNotificationStore((s) => s.notifications)
  
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-slate-200 bg-white/80 backdrop-blur px-4 lg:px-6 shadow-sm">
      <Button variant="ghost" size="icon" onClick={toggleSidebar} className="text-slate-500 rounded-xl">
        <Menu className="h-5 w-5" />
      </Button>

      <div className="flex-grow" />

      {/* Notifications Button */}
      <Button variant="ghost" size="icon" className="relative text-slate-500 rounded-xl" asChild>
        <Link to="/dashboard/notifications">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-emerald-500 text-[9px] font-bold text-white flex items-center justify-center border border-white animate-pulse">
              {unreadCount}
            </span>
          )}
        </Link>
      </Button>

      {/* User Status/Avatar info */}
      <Link to="/dashboard/profile" className="flex items-center gap-2.5 hover:bg-slate-50 p-1.5 rounded-xl transition-all">
        <Avatar className="h-8 w-8 border border-slate-200">
          <AvatarFallback className="bg-emerald-50 text-emerald-600 font-bold font-display">
            {user?.name?.charAt(0)?.toUpperCase() || <User className="w-4.5 h-4.5" />}
          </AvatarFallback>
        </Avatar>
        <div className="hidden md:block text-left">
          <p className="text-xs font-bold text-slate-800 leading-tight">{user?.name || 'User'}</p>
          <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest leading-none block mt-0.5">
            {user?.role || 'passenger'}
          </span>
        </div>
      </Link>
    </header>
  )
}
