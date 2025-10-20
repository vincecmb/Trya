import { User } from '@/types'
import bcrypt from 'bcryptjs'

/**
 * This is a mock database implementation for demonstration purposes.
 * Replace this with your actual database implementation (e.g., PostgreSQL, MongoDB, etc.)
 */

// In-memory storage (for demo only - use a real database in production)
const users: Map<string, User & { passwordHash: string }> = new Map()

// Initialize with a test user
const initializeTestUser = async () => {
  const testUserEmail = 'test@example.com'
  const testUserPassword = 'password123'
  const testUserName = 'Test User'
  
  // Check if test user already exists by looking directly in the Map
  let existingUser = null
  for (const user of users.values()) {
    if (user.email === testUserEmail) {
      existingUser = user
      break
    }
  }
  
  if (!existingUser) {
    const passwordHash = await bcrypt.hash(testUserPassword, 10)
    const userId = `user_test_${Date.now()}`
    
    const user: User = {
      id: userId,
      email: testUserEmail,
      name: testUserName,
      subscriptionStatus: 'trial',
      createdAt: new Date().toISOString(),
    }
    
    users.set(userId, { ...user, passwordHash })
    console.log('✅ Test user created:', testUserEmail, 'Password:', testUserPassword)
  }
}

export const db = {
  async createUser(email: string, passwordHash: string, name: string): Promise<User> {
    const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    const user: User = {
      id: userId,
      email,
      name,
      subscriptionStatus: 'trial',
      createdAt: new Date().toISOString(),
    }
    
    users.set(userId, { ...user, passwordHash })
    
    return user
  },

  async getUserByEmail(email: string): Promise<(User & { passwordHash: string }) | null> {
    console.log('🔍 Looking for user with email:', email)
    console.log('📊 Total users in database:', users.size)
    for (const user of users.values()) {
      console.log('👤 Found user:', user.email, 'ID:', user.id)
      if (user.email === email) {
        console.log('✅ User found!')
        return user
      }
    }
    console.log('❌ User not found')
    return null
  },

  async getUserById(userId: string): Promise<User | null> {
    const user = users.get(userId)
    if (!user) return null
    
    // Remove passwordHash from returned user
    const { passwordHash, ...userWithoutPassword } = user
    return userWithoutPassword
  },

  async updateUserSubscription(
    userId: string, 
    status: User['subscriptionStatus'], 
    subscriptionId?: string
  ): Promise<boolean> {
    const user = users.get(userId)
    if (!user) return false
    
    user.subscriptionStatus = status
    if (subscriptionId) {
      user.subscriptionId = subscriptionId
    }
    
    users.set(userId, user)
    return true
  },

  async emailExists(email: string): Promise<boolean> {
    return (await this.getUserByEmail(email)) !== null
  },

  async updateUserPhoto(userId: string, photoUrl: string): Promise<boolean> {
    const user = users.get(userId)
    if (!user) return false
    
    user.photoUrl = photoUrl
    users.set(userId, user)
    return true
  },

  async getTryOnHistory(userId: string): Promise<any[]> {
    // TODO: Implement when database is set up
    return []
  }
}

// Initialize test user after db is defined
initializeTestUser()

