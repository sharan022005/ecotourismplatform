import bcrypt from "bcryptjs"
import { getDatabase } from "./mongodb"
import type { User, UserRole } from "./models"

export class UserService {
  private async getCollection() {
    const db = await getDatabase()
    return db.collection<User>("users")
  }

  async createUser(userData: {
    email: string
    password: string
    name: string
    role: UserRole
    phone?: string
  }): Promise<User> {
    const collection = await this.getCollection()

    // Check if user already exists
    const existingUser = await collection.findOne({ email: userData.email })
    if (existingUser) {
      throw new Error("User already exists with this email")
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(userData.password, 12)

    const newUser: Omit<User, "id"> & { _id?: string; password: string } = {
      email: userData.email,
      password: hashedPassword,
      name: userData.name,
      role: userData.role,
      phone: userData.phone,
      isVerified: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await collection.insertOne(newUser as any)

    // Return user without password
    const { password, ...userWithoutPassword } = newUser
    return {
      ...userWithoutPassword,
      id: result.insertedId.toString(),
    } as User
  }

  async authenticateUser(email: string, password: string): Promise<User | null> {
    const collection = await this.getCollection()

    const user = (await collection.findOne({ email })) as any
    if (!user) {
      return null
    }

    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return null
    }

    // Return user without password
    const { password: _, _id, ...userWithoutPassword } = user
    return {
      ...userWithoutPassword,
      id: _id.toString(),
    } as User
  }

  async getUserById(id: string): Promise<User | null> {
    const collection = await this.getCollection()
    const { ObjectId } = require("mongodb")

    const user = (await collection.findOne({ _id: new ObjectId(id) })) as any
    if (!user) {
      return null
    }

    const { password, _id, ...userWithoutPassword } = user
    return {
      ...userWithoutPassword,
      id: _id.toString(),
    } as User
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const collection = await this.getCollection()

    const user = (await collection.findOne({ email })) as any
    if (!user) {
      return null
    }

    const { password, _id, ...userWithoutPassword } = user
    return {
      ...userWithoutPassword,
      id: _id.toString(),
    } as User
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    const collection = await this.getCollection()
    const { ObjectId } = require("mongodb")

    const result = await collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      {
        $set: {
          ...updates,
          updatedAt: new Date(),
        },
      },
      { returnDocument: "after" },
    )

    if (!result) {
      return null
    }

    const { password, _id, ...userWithoutPassword } = result as any
    return {
      ...userWithoutPassword,
      id: _id.toString(),
    } as User
  }
}

export const userService = new UserService()
