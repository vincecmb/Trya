import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, getTokenFromHeader } from '@/lib/jwt'
import { db } from '@/lib/db'

/**
 * Validate user's subscription status
 * Used by Chrome Extension to check if user has access to premium features
 */
export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    const token = getTokenFromHeader(authHeader)

    if (!token) {
      return NextResponse.json(
        { valid: false, message: 'No token provided' },
        { status: 401 }
      )
    }

    // Verify token
    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json(
        { valid: false, message: 'Invalid or expired token' },
        { status: 401 }
      )
    }

    // Get user
    const user = await db.getUserById(payload.userId)
    if (!user) {
      return NextResponse.json(
        { valid: false, message: 'User not found' },
        { status: 404 }
      )
    }

    // Check subscription status
    const isActive = user.subscriptionStatus === 'active' || user.subscriptionStatus === 'trial'

    return NextResponse.json({
      valid: isActive,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        subscriptionStatus: user.subscriptionStatus,
      },
      message: isActive 
        ? 'Subscription is active' 
        : 'Please upgrade your subscription to access premium features',
    })
  } catch (error) {
    console.error('Subscription validation error:', error)
    return NextResponse.json(
      { valid: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

