'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { User } from '@/types'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token')
      
      if (!token) {
        router.push('/login')
        return
      }

      try {
        const response = await fetch('/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })

        if (!response.ok) {
          throw new Error('Failed to fetch user data')
        }

        const data = await response.json()
        setUser(data.user)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
        localStorage.removeItem('token')
        router.push('/login')
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('token')
    router.push('/')
  }

  const handleUpgrade = async () => {
    // In a real app, this would redirect to Stripe checkout
    alert('Stripe checkout integration coming soon!')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-red-600">{error || 'User not found'}</div>
      </div>
    )
  }

  const subscriptionBadgeColor = {
    active: 'bg-green-100 text-green-800',
    trial: 'bg-blue-100 text-blue-800',
    inactive: 'bg-gray-100 text-gray-800',
    cancelled: 'bg-red-100 text-red-800',
  }[user.subscriptionStatus]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-primary-600">
            Trya
          </Link>
          <button
            onClick={handleLogout}
            className="text-gray-700 hover:text-primary-600 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Welcome, {user.name}!</h1>
          <p className="text-gray-600 mb-8">Manage your account and subscription</p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Account Info Card */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h2 className="text-xl font-semibold mb-4">Account Information</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Member Since</p>
                  <p className="font-medium">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Subscription Status</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${subscriptionBadgeColor}`}>
                    {user.subscriptionStatus.charAt(0).toUpperCase() + user.subscriptionStatus.slice(1)}
                  </span>
                </div>
              </div>
            </div>

            {/* Photo Upload Card */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h2 className="text-xl font-semibold mb-4">Your Photo</h2>
              {user.photoUrl ? (
                <div>
                  <img 
                    src={user.photoUrl} 
                    alt="Your photo" 
                    className="w-32 h-32 object-cover rounded-lg mb-4 mx-auto"
                  />
                  <p className="text-sm text-green-600 mb-4 text-center">✓ Photo uploaded</p>
                  <Link
                    href="/dashboard/upload"
                    className="block w-full text-center bg-white text-primary-600 px-6 py-3 rounded-lg border-2 border-primary-600 hover:bg-primary-50 transition"
                  >
                    Update Photo
                  </Link>
                </div>
              ) : (
                <div>
                  <div className="text-6xl text-center mb-4">📸</div>
                  <p className="text-gray-600 mb-4 text-center">
                    Upload your photo to start virtual try-ons
                  </p>
                  <Link
                    href="/dashboard/upload"
                    className="block w-full text-center bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition"
                  >
                    Upload Photo
                  </Link>
                </div>
              )}
            </div>

            {/* Extension Card */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h2 className="text-xl font-semibold mb-4">Chrome Extension</h2>
              <p className="text-gray-600 mb-4">
                Install the extension to try on clothes while shopping online
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => alert('Extension installation guide:\n1. Download the extension\n2. Go to chrome://extensions/\n3. Enable Developer mode\n4. Click "Load unpacked"\n5. Select the extension folder')}
                  className="block w-full text-center bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition"
                >
                  Installation Guide
                </button>
                <p className="text-xs text-gray-500 text-center">
                  Extension detects clothing on e-commerce sites automatically
                </p>
              </div>
            </div>

            {/* Subscription Card */}
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-6 rounded-xl shadow-md text-white md:col-span-2">
              <h2 className="text-2xl font-semibold mb-2">Premium Subscription</h2>
              <p className="mb-6 opacity-90">
                {user.subscriptionStatus === 'active' 
                  ? 'You have full access to all premium features'
                  : user.subscriptionStatus === 'trial'
                  ? 'Your trial is active. Upgrade for continued access'
                  : 'Upgrade to unlock all premium features'}
              </p>
              {user.subscriptionStatus !== 'active' && (
                <button
                  onClick={handleUpgrade}
                  className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                >
                  Upgrade to Premium - $9.99/month
                </button>
              )}
              {user.subscriptionStatus === 'active' && (
                <button
                  className="bg-white/20 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/30 transition"
                >
                  Manage Subscription
                </button>
              )}
            </div>
          </div>

          {/* API Token for Extension */}
          <div className="mt-8 bg-gray-50 p-6 rounded-xl border-2 border-dashed border-gray-300">
            <h3 className="text-lg font-semibold mb-2">Extension Setup</h3>
            <p className="text-sm text-gray-600 mb-4">
              Use this token to authenticate the extension (stored automatically when you log in)
            </p>
            <div className="bg-white p-3 rounded border border-gray-300 font-mono text-sm break-all">
              {localStorage.getItem('token')?.substring(0, 50)}...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

