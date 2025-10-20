import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, getTokenFromHeader } from '@/lib/jwt'
import { db } from '@/lib/db'

/**
 * This endpoint is specifically for the Chrome Extension
 * to verify JWT token and check subscription status
 */
export async function POST(request: NextRequest) {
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

    // Get user and check subscription
    const user = await db.getUserById(payload.userId)
    if (!user) {
      return NextResponse.json(
        { valid: false, message: 'User not found' },
        { status: 404 }
      )
    }

    // Check if subscription is active or trial
    const hasAccess = user.subscriptionStatus === 'active' || user.subscriptionStatus === 'trial'

    return NextResponse.json({
      valid: hasAccess,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        subscriptionStatus: user.subscriptionStatus,
      },
      message: hasAccess ? 'Access granted' : 'Subscription required',
    })
  } catch (error) {
    console.error('Token verification error:', error)
    return NextResponse.json(
      { valid: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

