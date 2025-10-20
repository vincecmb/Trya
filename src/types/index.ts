export interface User {
  id: string
  email: string
  name: string
  photoUrl?: string  // User's uploaded photo for virtual try-ons
  subscriptionStatus: 'active' | 'inactive' | 'trial' | 'cancelled'
  subscriptionId?: string
  createdAt: string
}

export interface TryOnResult {
  id: string
  userId: string
  productImageUrl: string
  resultImageUrl: string
  brandWebsite?: string
  productUrl?: string
  createdAt: string
}

export interface AuthResponse {
  success: boolean
  message?: string
  token?: string
  user?: User
}

export interface SubscriptionValidationResponse {
  valid: boolean
  user?: User
  message?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupCredentials {
  email: string
  password: string
  name: string
}

export interface JWTPayload {
  userId: string
  email: string
  iat: number
  exp: number
}

