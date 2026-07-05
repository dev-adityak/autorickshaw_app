import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().min(3, 'Email or username must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const registerSchema = z.object({
  username: z.string()
    .min(3, 'Username must be 3-30 characters')
    .max(30, 'Username must be 3-30 characters')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Username must contain letters, numbers, _ and - only'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Phone number must be exactly 10 digits'),
  password: z.string()
    .min(8, 'Password must be 8-20 characters')
    .max(20, 'Password must be 8-20 characters')
    .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&+=!]).*$/, 'Password must contain uppercase, lowercase, number and special character'),
  confirmPassword: z.string(),
  role: z.enum(['passenger', 'driver']),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export const bookingSchema = z.object({
  pickupAddress: z.string().min(5, 'Enter a valid pickup address'),
  dropoffAddress: z.string().min(5, 'Enter a valid dropoff address'),
  vehicleType: z.enum(['auto', 'mini', 'sedan', 'suv']),
  scheduledAt: z.string().optional(),
})

export const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Invalid phone number'),
})

export const vehicleSchema = z.object({
  registrationNumber: z.string().min(5, 'Enter a valid registration number'),
  type: z.enum(['auto', 'mini', 'sedan', 'suv']),
  capacity: z.number().min(1).max(10),
  model: z.string().min(2, 'Enter vehicle model'),
  color: z.string().min(2, 'Enter vehicle color'),
})

export type LoginFormData = z.infer<typeof loginSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
export type BookingFormData = z.infer<typeof bookingSchema>
export type ProfileFormData = z.infer<typeof profileSchema>
export type VehicleFormData = z.infer<typeof vehicleSchema>
