import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FormField } from '@/components/forms/form-field'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { profileSchema, type ProfileFormData } from '@/schemas'
import { useAuthStore } from '@/stores/auth-store'
import { useUpdateProfile } from '@/hooks/use-auth'
import { useDriverStore } from '@/stores/driver-store'
import { useUploadDocuments } from '@/hooks/use-drivers'
import {
  User,
  Heart,
  Share2,
  CheckCircle2,
  UploadCloud,
  Loader2,
  Star,
  AlertTriangle
} from 'lucide-react'
import { toast } from 'sonner'

export function ProfilePage() {
  const user = useAuthStore((s) => s.user)
  const updateProfile = useUpdateProfile()
  
  // Driver store
  const { licenseUrl, vehicleDocUrl } = useDriverStore()
  const uploadDocsMutation = useUploadDocuments()

  // Saved places state
  const [favorites, setFavorites] = useState([
    { id: 'f_1', label: 'Home', address: 'Indiranagar, Bengaluru, Karnataka' },
    { id: 'f_2', label: 'Work', address: 'Koramangala 5th Block, Bengaluru' }
  ])
  const [newFavName, setNewFavName] = useState('')
  const [newFavAddress, setNewFavAddress] = useState('')

  // Files state for upload
  const [licenseFile, setLicenseFile] = useState<File | null>(null)
  const [vehicleFile, setVehicleFile] = useState<File | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    },
  })

  const onSubmit = (data: ProfileFormData) => {
    updateProfile.mutate(data)
  }

  const handleAddFavorite = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newFavName || !newFavAddress) return
    setFavorites((prev) => [
      ...prev,
      { id: 'fav_' + Math.random().toString(36).substr(2, 9), label: newFavName, address: newFavAddress }
    ])
    setNewFavName('')
    setNewFavAddress('')
    toast.success('Favorite place saved!')
  }

  const handleUploadDocs = (e: React.FormEvent) => {
    e.preventDefault()
    if (!licenseFile || !vehicleFile) {
      toast.error('Please select both license and vehicle permit files')
      return
    }
    uploadDocsMutation.mutate({ license: licenseFile, vehicle: vehicleFile })
  }

  const copyReferralCode = () => {
    navigator.clipboard.writeText('AUTORIDER150')
    toast.success('Referral code copied! Share with friends to earn ₹150.')
  }

  const isDriver = user?.role === 'driver'

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
          <User className="h-8 w-8 text-emerald-600" />
          My Profile
        </h1>
        <p className="text-slate-500 text-sm mt-1">Manage profile info, locations, referral code, and driver credentials.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Left Side: Avatar Card */}
        <div className="space-y-6">
          <Card className="rounded-[1.5rem] border-slate-200 shadow-sm text-center">
            <CardHeader className="pt-8">
              <Avatar className="h-20 w-20 mx-auto mb-3 border border-slate-200">
                <AvatarFallback className="text-2xl bg-emerald-50 text-emerald-600 font-bold font-display">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-xl font-bold text-slate-800">{user?.name}</CardTitle>
              <Badge variant="outline" className="mx-auto bg-emerald-500/10 text-emerald-600 border-emerald-200 rounded-full px-3 py-0.5 mt-1 font-bold uppercase tracking-wider text-[10px]">
                {user?.role}
              </Badge>
            </CardHeader>
            <CardContent className="pb-8">
              <p className="text-xs text-slate-400 font-medium">Member since July 2026</p>
            </CardContent>
          </Card>

          {/* Referral Card for Passenger */}
          {!isDriver && (
            <Card className="rounded-[1.5rem] border-emerald-200 bg-emerald-500/5 shadow-sm overflow-hidden text-center p-5 space-y-3">
              <div className="h-10 w-10 bg-emerald-500/10 rounded-xl flex items-center justify-center mx-auto text-emerald-600">
                <Share2 className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm">Refer & Earn ₹150</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Invite friends to join. When they complete their first ride, both of you get ₹150 off.
              </p>
              <button
                onClick={copyReferralCode}
                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-semibold shadow-md shadow-emerald-500/10 transition-all flex items-center justify-center gap-1.5"
              >
                Copy Code: <span className="font-bold border-l border-emerald-400 pl-1.5 ml-1">AUTORIDER150</span>
              </button>
            </Card>
          )}

          {/* Ratings Summary Card for Driver */}
          {isDriver && (
            <Card className="rounded-[1.5rem] border-slate-200 shadow-sm p-5 space-y-4">
              <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                Ratings Summary
              </h4>
              
              <div className="text-center py-2 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="text-4xl font-extrabold text-slate-800">4.9</span>
                <span className="text-[10px] text-slate-400 block font-bold uppercase mt-1">Average Star Rating</span>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Recent Comments</span>
                <div className="divide-y divide-slate-100 text-xs">
                  <div className="py-2.5">
                    <div className="flex justify-between font-semibold text-slate-700">
                      <span>Aditya K.</span>
                      <span className="text-amber-500">★★★★★</span>
                    </div>
                    <p className="text-slate-500 mt-0.5 italic">"Very polite driver, prompt arrival and safe navigation."</p>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Right Side: Tabular Contents (Col Span 2) */}
        <div className="md:col-span-2 space-y-6">
          {/* Edit Profile Form */}
          <Card className="rounded-[1.5rem] border-slate-200 shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-slate-800">Edit Profile</CardTitle>
              <CardDescription>Update your personal info and phone number.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <FormField label="Full Name" error={errors.name} required>
                  <Input 
                    className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white"
                    {...register('name')} 
                  />
                </FormField>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField label="Email" error={errors.email} required>
                    <Input 
                      type="email" 
                      className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white"
                      {...register('email')} 
                    />
                  </FormField>
                  <FormField label="Phone Number" error={errors.phone} required>
                    <Input 
                      className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white"
                      {...register('phone')} 
                    />
                  </FormField>
                </div>

                <Button 
                  type="submit" 
                  disabled={updateProfile.isPending}
                  className="bg-emerald-500 hover:bg-emerald-600 rounded-xl h-11 text-white font-semibold shadow-md shadow-emerald-500/10 px-6 transition-all"
                >
                  {updateProfile.isPending ? 'Saving...' : 'Save Changes'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Passenger Saved Places */}
          {!isDriver && (
            <Card className="rounded-[1.5rem] border-slate-200 shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-800">Saved Places</CardTitle>
                <CardDescription>Save addresses you frequently commute to for quick bookings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {favorites.map((fav) => (
                    <div key={fav.id} className="p-3.5 rounded-xl border border-slate-100 bg-slate-50 flex gap-3 items-center">
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 shrink-0">
                        <Heart className="w-4 h-4 fill-emerald-500" />
                      </div>
                      <div>
                        <h5 className="font-bold text-slate-800 text-xs">{fav.label}</h5>
                        <p className="text-[10px] text-slate-500 mt-0.5">{fav.address}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Place Inline Form */}
                <form onSubmit={handleAddFavorite} className="pt-3 border-t border-slate-100 grid sm:grid-cols-3 gap-2">
                  <Input
                    placeholder="Place Label (e.g. Gym)"
                    value={newFavName}
                    onChange={(e) => setNewFavName(e.target.value)}
                    className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 text-xs"
                  />
                  <Input
                    placeholder="Full Address"
                    value={newFavAddress}
                    onChange={(e) => setNewFavAddress(e.target.value)}
                    className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 text-xs sm:col-span-2"
                  />
                  <Button type="submit" size="sm" className="bg-emerald-500 hover:bg-emerald-600 rounded-lg text-white font-semibold h-9 px-4 sm:col-span-3 mt-1">
                    Add Place
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Driver Document verification console */}
          {isDriver && (
            <Card className="rounded-[1.5rem] border-slate-200 shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-slate-800">Verification Documents</CardTitle>
                <CardDescription>Upload permits and driving license to activate driver status.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                
                {/* Status Indicator */}
                {licenseUrl && vehicleDocUrl ? (
                  <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-100 flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-slate-800 text-xs">Documents Approved</h5>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        Your documents are verified. You can toggle duty online in the console dashboard.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200 flex gap-3 items-start">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-slate-800 text-xs">Action Required: Upload papers</h5>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        Verification requires valid copies of your transport license and vehicle registration document.
                      </p>
                    </div>
                  </div>
                )}

                {/* Upload Form */}
                <form onSubmit={handleUploadDocs} className="space-y-4 pt-3 border-t border-slate-100">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* License */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-500 block">Driving License (PDF/Image)</label>
                      <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center hover:bg-slate-50 transition-colors relative cursor-pointer">
                        <UploadCloud className="w-6 h-6 mx-auto text-slate-400 mb-1" />
                        <span className="text-[10px] font-semibold text-slate-600 block">
                          {licenseFile ? licenseFile.name : 'Select file'}
                        </span>
                        <input
                          type="file"
                          accept="image/*,application/pdf"
                          onChange={(e) => setLicenseFile(e.target.files?.[0] || null)}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* RC Permit */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-500 block">Vehicle RC (PDF/Image)</label>
                      <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center hover:bg-slate-50 transition-colors relative cursor-pointer">
                        <UploadCloud className="w-6 h-6 mx-auto text-slate-400 mb-1" />
                        <span className="text-[10px] font-semibold text-slate-600 block">
                          {vehicleFile ? vehicleFile.name : 'Select file'}
                        </span>
                        <input
                          type="file"
                          accept="image/*,application/pdf"
                          onChange={(e) => setVehicleFile(e.target.files?.[0] || null)}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={uploadDocsMutation.isPending || (!licenseFile || !vehicleFile)}
                    className="bg-emerald-500 hover:bg-emerald-600 rounded-xl h-11 text-white font-bold w-full shadow-md shadow-emerald-500/10 mt-2 flex items-center justify-center gap-1.5"
                  >
                    {uploadDocsMutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                    {uploadDocsMutation.isPending ? 'Uploading...' : 'Submit Verification Docs'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

        </div>
      </div>
    </div>
  )
}
