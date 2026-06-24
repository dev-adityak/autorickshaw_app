import { createBrowserRouter } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/public-layout'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { ProtectedRoute, PublicOnlyRoute } from '@/routes/protected-route'
import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/auth/login'
import { RegisterPage } from '@/pages/auth/register'
import { ForgotPasswordPage } from '@/pages/auth/forgot-password'
import { DashboardHomePage } from '@/pages/dashboard/home'
import { BookingsPage } from '@/pages/dashboard/bookings'
import { BookingDetailPage } from '@/pages/dashboard/booking-detail'
import { CreateBookingPage } from '@/pages/dashboard/create-booking'
import { VehiclesPage } from '@/pages/dashboard/vehicles'
import { DriversPage } from '@/pages/dashboard/drivers'
import { ProfilePage } from '@/pages/dashboard/profile'
import { SettingsPage } from '@/pages/dashboard/settings'
import { NotFoundPage } from '@/pages/not-found'

export const router = createBrowserRouter([
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          { path: '/', element: <LandingPage /> },
          { path: '/login', element: <LoginPage /> },
          { path: '/register', element: <RegisterPage /> },
          { path: '/forgot-password', element: <ForgotPasswordPage /> },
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
          { path: '/dashboard/bookings', element: <BookingsPage /> },
          { path: '/dashboard/bookings/new', element: <CreateBookingPage /> },
          { path: '/dashboard/bookings/:id', element: <BookingDetailPage /> },
          { path: '/dashboard/vehicles', element: <VehiclesPage /> },
          { path: '/dashboard/drivers', element: <DriversPage /> },
          { path: '/dashboard/profile', element: <ProfilePage /> },
          { path: '/dashboard/settings', element: <SettingsPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
  { path: '/404', element: <NotFoundPage /> },
])
