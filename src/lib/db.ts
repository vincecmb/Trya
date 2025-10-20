import { User } from '@/types'

/**
 * This is a mock database implementation for demonstration purposes.
 * Replace this with your actual database implementation (e.g., PostgreSQL, MongoDB, etc.)
 */

// In-memory storage (for demo only - use a real database in production)
const users: Map<string, User & { passwordHash: string }> = new Map()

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
    for (const user of users.values()) {
      if (user.email === email) {
        return user
      }
    }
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

