import { useNotificationStore } from '@/stores/notification-store'
import { Card, CardContent } from '@/components/ui/card'
import { Bell, Check, Trash2, Shield, CalendarCheck, Landmark, Tag } from 'lucide-react'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

export function NotificationsPage() {
  const { notifications, markAsRead, markAllAsRead, clearAll } = useNotificationStore()

  const handleMarkRead = (id: string) => {
    markAsRead(id)
  }

  const handleMarkAllRead = () => {
    markAllAsRead()
    toast.success('All notifications marked as read!')
  }

  const handleClearAll = () => {
    clearAll()
    toast.info('Notifications cleared.')
  }

  const getNotifIcon = (type: string) => {
    switch (type) {
      case 'ride':
        return <CalendarCheck className="w-5 h-5 text-blue-600" />
      case 'wallet':
        return <Landmark className="w-5 h-5 text-emerald-600" />
      case 'promo':
        return <Tag className="w-5 h-5 text-amber-600" />
      default:
        return <Shield className="w-5 h-5 text-slate-500" />
    }
  }

  const getNotifBg = (type: string) => {
    switch (type) {
      case 'ride':
        return 'bg-blue-500/10'
      case 'wallet':
        return 'bg-emerald-500/10'
      case 'promo':
        return 'bg-amber-500/10'
      default:
        return 'bg-slate-100'
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
            <Bell className="h-8 w-8 text-emerald-600" />
            Notifications
          </h1>
          <p className="text-slate-500 text-sm mt-1">Stay updated with ride confirmations, promotional codes, and account alerts.</p>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={handleMarkAllRead}
            disabled={notifications.length === 0}
            className="border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" /> Mark all read
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearAll}
            disabled={notifications.length === 0}
            className="text-slate-500 hover:text-red-600 hover:bg-slate-100 rounded-xl flex items-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" /> Clear all
          </Button>
        </div>
      </div>

      {notifications.length === 0 ? (
        <Card className="rounded-[1.5rem] border-slate-200 p-12 text-center text-slate-400 bg-white shadow-sm">
          <Bell className="h-12 w-12 mx-auto text-slate-300 mb-3 animate-pulse" />
          <h3 className="font-bold text-lg text-slate-800">Inbox is clean</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
            You don't have any notifications at the moment. We will notify you when something important occurs.
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((item) => (
            <Card
              key={item.id}
              onClick={() => !item.read && handleMarkRead(item.id)}
              className={`rounded-[1.25rem] border overflow-hidden transition-all hover:bg-slate-50 cursor-pointer ${
                item.read ? 'border-slate-200 bg-white opacity-80' : 'border-emerald-200 bg-emerald-50/20'
              }`}
            >
              <CardContent className="p-4 flex gap-4 items-start">
                <div className={`p-2.5 rounded-xl shrink-0 ${getNotifBg(item.type)}`}>
                  {getNotifIcon(item.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className={`text-sm leading-tight ${item.read ? 'font-semibold text-slate-700' : 'font-extrabold text-slate-900'}`}>
                      {item.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider shrink-0 mt-0.5">
                      {format(new Date(item.date), 'dd MMM, hh:mm a')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.body}</p>
                </div>

                {!item.read && (
                  <div className="h-2 w-2 rounded-full bg-emerald-500 shrink-0 mt-2" />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
