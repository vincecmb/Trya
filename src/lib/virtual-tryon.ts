/**
 * Virtual Try-On AI Integration with Replicate
 */

import Replicate from 'replicate'

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN!,
})

/**
 * Generate a virtual try-on image using Replicate
 * @param userPhotoUrl - URL of user's photo
 * @param clothingImageUrl - URL of clothing item
 * @returns URL of generated try-on image
 */
export async function generateVirtualTryOn(
  userPhotoUrl: string,
  clothingImageUrl: string
): Promise<string> {
  
  console.log('🎨 Virtual Try-On Request:')
  console.log('  User Photo:', userPhotoUrl.substring(0, 50) + '...')
  console.log('  Clothing:', clothingImageUrl)
  
  try {
    // Use Replicate's IDM-VTON model for virtual try-on
    const output = await replicate.run(
      "cuuupid/idm-vton:c871bb9b046607b680449ecbae55fd8c6d945e0a1948644bf2361b3d021d3ff4",
      {
        input: {
          human_img: userPhotoUrl,
          garm_img: clothingImageUrl,
          garment_des: "clothing item" // Description of the garment
        }
      }
    )
    
    // Replicate returns an array or direct URL depending on model
    const resultUrl = Array.isArray(output) ? output[0] : output
    console.log('✅ Replicate generation successful!')
    
    return resultUrl as string || 'https://via.placeholder.com/600x800?text=Generation+Failed'
    
  } catch (error) {
    console.error('❌ Replicate API error:', error)
    
    // Fallback: return a placeholder
    return 'https://via.placeholder.com/600x800?text=AI+Generation+Error'
  }
}

/**
 * Validate image URL is accessible
 */
export async function validateImageUrl(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' })
    return response.ok && response.headers.get('content-type')?.startsWith('image/')
  } catch {
    return false
  }
}

/**
 * Process and optimize image before sending to AI
 * (resize, compress, format conversion if needed)
 */
export async function preprocessImage(imageUrl: string): Promise<string> {
  // TODO: Implement image preprocessing
  // - Resize to optimal dimensions
  // - Compress if too large
  // - Convert format if needed
  return imageUrl
}