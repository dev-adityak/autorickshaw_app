import { createBrowserRouter } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/public-layout'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { ProtectedRoute, PublicOnlyRoute } from '@/routes/protected-route'

// Pages
import { LandingPage } from '@/pages/landing'
import { OnboardingPage } from '@/pages/onboarding'
import { LoginPage } from '@/pages/auth/login'
import { RegisterPage } from '@/pages/auth/register'
import { ForgotPasswordPage } from '@/pages/auth/forgot-password'
import { ResetPasswordPage } from '@/pages/auth/reset-password'
import { VerifyEmailPage } from '@/pages/auth/verify-email'
import { OTPVerificationPage } from '@/pages/auth/otp'

// Dashboard Pages
import { DashboardHomePage } from '@/pages/dashboard/home'
import { BookingDetailPage } from '@/pages/dashboard/booking-detail'
import { VehiclesPage } from '@/pages/dashboard/vehicles'
import { DriversPage } from '@/pages/dashboard/drivers'
import { ProfilePage } from '@/pages/dashboard/profile'
import { SettingsPage } from '@/pages/dashboard/settings'
import { WalletPage } from '@/pages/dashboard/wallet'
import { PaymentsPage } from '@/pages/dashboard/payments'
import { RideHistoryPage } from '@/pages/dashboard/history'
import { CouponsPage } from '@/pages/dashboard/coupons'
import { NotificationsPage } from '@/pages/dashboard/notifications'
import { SupportPage } from '@/pages/dashboard/support'
import { HelpCenterPage } from '@/pages/dashboard/help-center'
import { NotFoundPage } from '@/pages/not-found'

export const router = createBrowserRouter([
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          { path: '/', element: <LandingPage /> },
          { path: '/onboarding', element: <OnboardingPage /> },
          { path: '/login', element: <LoginPage /> },
          { path: '/register', element: <RegisterPage /> },
          { path: '/forgot-password', element: <ForgotPasswordPage /> },
          { path: '/reset-password', element: <ResetPasswordPage /> },
          { path: '/verify', element: <VerifyEmailPage /> },
          { path: '/otp', element: <OTPVerificationPage /> },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: '/dashboard', element: <DashboardHomePage /> },
          { path: '/dashboard/bookings/:id', element: <BookingDetailPage /> },
          { path: '/dashboard/vehicles', element: <VehiclesPage /> },
          { path: '/dashboard/drivers', element: <DriversPage /> },
          { path: '/dashboard/profile', element: <ProfilePage /> },
          { path: '/dashboard/settings', element: <SettingsPage /> },
          { path: '/dashboard/wallet', element: <WalletPage /> },
          { path: '/dashboard/payments', element: <PaymentsPage /> },
          { path: '/dashboard/history', element: <RideHistoryPage /> },
          { path: '/dashboard/coupons', element: <CouponsPage /> },
          { path: '/dashboard/notifications', element: <NotificationsPage /> },
          { path: '/dashboard/support', element: <SupportPage /> },
          { path: '/dashboard/help', element: <HelpCenterPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
  { path: '/404', element: <NotFoundPage /> },
])
