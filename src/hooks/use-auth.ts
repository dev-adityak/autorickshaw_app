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
    onSuccess: async (tokenData) => {
      // Store token immediately in localStorage so profile query is authorized
      localStorage.setItem('token', tokenData.accessToken)
      localStorage.setItem('refreshToken', tokenData.refreshToken)

      try {
        const user = await usersApi.getProfile()
        setAuth(user, tokenData.accessToken, tokenData.refreshToken)
        toast.success('Signed in successfully!')
        navigate('/dashboard')
      } catch (err: any) {
        localStorage.removeItem('token')
        localStorage.removeItem('refreshToken')
        const msg = err.response?.data?.message || 'Failed to retrieve profile details.'
        toast.error(msg)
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
    onSuccess: async (tokenData) => {
      localStorage.setItem('token', tokenData.accessToken)
      localStorage.setItem('refreshToken', tokenData.refreshToken)

      try {
        const user = await usersApi.getProfile()
        setAuth(user, tokenData.accessToken, tokenData.refreshToken)
        toast.success('Registration successful! Please verify your email.')
        navigate('/dashboard')
      } catch (err: any) {
        localStorage.removeItem('token')
        localStorage.removeItem('refreshToken')
        const msg = err.response?.data?.message || 'Failed to retrieve profile after registration.'
        toast.error(msg)
      }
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
