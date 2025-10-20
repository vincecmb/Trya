import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, getTokenFromHeader } from '@/lib/jwt'
import { db } from '@/lib/db'

/**
 * Upload user photo endpoint
 * In production, this should upload to S3/Cloudinary
 * For now, we'll store a placeholder URL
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

    // Get form data
    const formData = await request.formData()
    const photo = formData.get('photo') as File

    if (!photo) {
      return NextResponse.json(
        { success: false, message: 'No photo provided' },
        { status: 400 }
      )
    }

    // Validate file type
    if (!photo.type.startsWith('image/')) {
      return NextResponse.json(
        { success: false, message: 'File must be an image' },
        { status: 400 }
      )
    }

    // Validate file size (10MB max)
    if (photo.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, message: 'Image must be less than 10MB' },
        { status: 400 }
      )
    }

    // TODO: Upload to cloud storage (S3, Cloudinary, etc.)
    // For now, we'll create a data URL (this is just for demo)
    // In production, you MUST use cloud storage!
    
    const bytes = await photo.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const base64 = buffer.toString('base64')
    const dataUrl = `data:${photo.type};base64,${base64}`

    // Store photo URL in database
    const photoUrl = dataUrl // In production: use S3/Cloudinary URL
    await db.updateUserPhoto(payload.userId, photoUrl)

    return NextResponse.json({
      success: true,
      message: 'Photo uploaded successfully',
      photoUrl,
    })
  } catch (error) {
    console.error('Photo upload error:', error)
    return NextResponse.json(
      { success: false, message: 'Upload failed' },
      { status: 500 }
    )
  }
}

// Increase body size limit for image uploads
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
}

