import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, getTokenFromHeader } from '@/lib/jwt'
import { db } from '@/lib/db'
import { generateVirtualTryOn } from '@/lib/virtual-tryon'

/**
 * Virtual Try-On API Endpoint
 * Receives user's photo and clothing image, returns AI-generated try-on result
 */
export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    const token = getTokenFromHeader(authHeader)

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      )
    }

    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json(
        { success: false, message: 'Invalid token' },
        { status: 401 }
      )
    }

    // Get user and check subscription
    const user = await db.getUserById(payload.userId)
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      )
    }

    // Check if user has active subscription
    if (user.subscriptionStatus !== 'active' && user.subscriptionStatus !== 'trial') {
      return NextResponse.json(
        { success: false, message: 'Active subscription required' },
        { status: 403 }
      )
    }

    // Check if user has uploaded their photo
    if (!user.photoUrl) {
      return NextResponse.json(
        { success: false, message: 'Please upload your photo first', needsPhoto: true },
        { status: 400 }
      )
    }

    // Get request body
    const body = await request.json()
    const { clothingImageUrl, productUrl, brandWebsite } = body

    if (!clothingImageUrl) {
      return NextResponse.json(
        { success: false, message: 'Clothing image URL required' },
        { status: 400 }
      )
    }

    // TODO: Check usage limits based on subscription tier
    // For now, we'll skip this check

    // Generate virtual try-on
    console.log('Generating virtual try-on...')
    console.log('User photo:', user.photoUrl.substring(0, 50))
    console.log('Clothing image:', clothingImageUrl)

    let resultImageUrl: string

    try {
      resultImageUrl = await generateVirtualTryOn(
        user.photoUrl,
        clothingImageUrl
      )
    } catch (error) {
      console.error('AI generation failed:', error)
      return NextResponse.json(
        { 
          success: false, 
          message: 'Virtual try-on generation failed. Please try again.',
          error: error instanceof Error ? error.message : 'Unknown error'
        },
        { status: 500 }
      )
    }

    // Store try-on in database (for history)
    // TODO: Implement db.createTryOn()
    // await db.createTryOn(user.id, clothingImageUrl, resultImageUrl, brandWebsite)

    return NextResponse.json({
      success: true,
      message: 'Virtual try-on generated successfully',
      resultImageUrl,
      metadata: {
        productUrl,
        brandWebsite,
        generatedAt: new Date().toISOString(),
      }
    })
  } catch (error) {
    console.error('Virtual try-on error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Increase timeout for AI generation
export const maxDuration = 60 // 60 seconds

