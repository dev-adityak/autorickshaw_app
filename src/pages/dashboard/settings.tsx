import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useTheme } from '@/providers/theme-provider'
import { FormField } from '@/components/forms/form-field'
import { Settings, Bell, Lock, Laptop } from 'lucide-react'
import { toast } from 'sonner'

export function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)

  // Notification toggles
  const [pushEnabled, setPushEnabled] = useState(true)
  const [emailEnabled, setEmailEnabled] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(false)

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault()
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error('Please fill in all password fields')
      return
    }

    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    setLoading(true)
    setTimeout(() => {
      setOldPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setLoading(false)
      toast.success('Password updated successfully!')
    }, 1500)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
          <Settings className="h-8 w-8 text-emerald-600" />
          Settings
        </h1>
        <p className="text-slate-500 text-sm mt-1">Configure your app settings, update security credentials, and toggle alerts.</p>
      </div>

      <div className="grid md:grid-cols-5 gap-6">
        {/* Left Side: General preferences (Col Span 3) */}
        <div className="md:col-span-3 space-y-6">
          
          {/* Notification toggles */}
          <Card className="rounded-[1.5rem] border border-slate-200 shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-base font-bold text-slate-800 flex items-center gap-2">
                <Bell className="w-5 h-5 text-emerald-600" />
                Alerts & Notifications
              </CardTitle>
              <CardDescription>Select which notifications you want to receive.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: 'push', title: 'Push Alerts', desc: 'Real-time ride updates, confirmations', val: pushEnabled, set: setPushEnabled },
                { id: 'email', title: 'Email Reports', desc: 'Monthly ride receipts, transaction histories', val: emailEnabled, set: setEmailEnabled },
                { id: 'sound', title: 'Sound Effects', desc: 'Play notification sounds during matchings', val: soundEnabled, set: setSoundEnabled },
              ].map((opt) => (
                <div key={opt.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                  <div>
                    <h5 className="font-bold text-slate-800 text-xs">{opt.title}</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5">{opt.desc}</p>
                  </div>
                  <button
                    onClick={() => opt.set(!opt.val)}
                    className={`w-11 h-6 rounded-full transition-all relative ${
                      opt.val ? 'bg-emerald-500' : 'bg-slate-200'
                    }`}
                  >
                    <span className={`absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full shadow transition-all ${
                      opt.val ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Theme customiser */}
          <Card className="rounded-[1.5rem] border border-slate-200 shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-base font-bold text-slate-800 flex items-center gap-2">
                <Laptop className="w-5 h-5 text-emerald-600" />
                Appearance
              </CardTitle>
              <CardDescription>Switch between dark and light themes.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-slate-800 text-xs">Application Theme</h5>
                  <p className="text-[10px] text-slate-500 mt-0.5 capitalize">Current mode: {theme}</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                  className="border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-xs h-10 px-4 font-semibold"
                >
                  Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Side: Password updates (Col Span 2) */}
        <Card className="md:col-span-2 rounded-[1.5rem] border border-slate-200 shadow-sm bg-white h-fit">
          <CardHeader>
            <CardTitle className="text-base font-bold text-slate-800 flex items-center gap-2">
              <Lock className="w-5 h-5 text-emerald-600" />
              Security Settings
            </CardTitle>
            <CardDescription>Update your password.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <FormField label="Current Password" required>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white"
                />
              </FormField>

              <FormField label="New Password" required>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white"
                />
              </FormField>

              <FormField label="Confirm New Password" required>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white"
                />
              </FormField>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl h-11 font-semibold shadow-md shadow-emerald-500/10 transition-all mt-4"
              >
                {loading ? 'Updating...' : 'Update Password'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
