import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authApi } from '@/services/auth'
import { usersApi } from '@/services/users'
import { useAuthStore } from '@/stores/auth-store'
import type { LoginCredentials, RegisterData } from '@/types'
import { toast } from 'sonner'

export function useLogin() {
  const setAuth = useAuthStore((s) => s.setAuth)
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
    onSuccess: (data) => {
      setAuth(data.user, data.token)
      toast.success('Signed in successfully!')
      // Redirect based on role
      if (data.user.role === 'driver') {
        navigate('/dashboard')
      } else if (data.user.role === 'admin') {
        navigate('/dashboard')
      } else {
        navigate('/dashboard')
      }
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Login failed. Please check your credentials.'
      toast.error(msg)
    }
  })
}

export function useRegister() {
  const setAuth = useAuthStore((s) => s.setAuth)
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: RegisterData) => authApi.register(data),
    onSuccess: (data) => {
      setAuth(data.user, data.token)
      toast.success('Registration successful! Please verify your email.')
      navigate('/dashboard')
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Registration failed.'
      toast.error(msg)
    }
  })
}

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: usersApi.getProfile,
    retry: false
  })
}

export function useUpdateProfile() {
  const updateUser = useAuthStore((s) => s.updateUser)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: usersApi.updateProfile,
    onSuccess: (data) => {
      updateUser(data)
      toast.success('Profile updated successfully!')
      queryClient.invalidateQueries({ queryKey: ['profile'] })
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Failed to update profile.'
      toast.error(msg)
    }
  })
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (email: string) => authApi.forgotPassword(email),
    onSuccess: () => {
      toast.success('Password reset link has been sent to your email.')
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Forgot password failed.'
      toast.error(msg)
    }
  })
}

export function useResetPassword() {
  const navigate = useNavigate()
  return useMutation({
    mutationFn: (data: Record<string, string>) => authApi.resetPassword(data),
    onSuccess: () => {
      toast.success('Password reset successful. Please login.')
      navigate('/login')
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Password reset failed.'
      toast.error(msg)
    }
  })
}
