import { MongoClient, type Db } from "mongodb"

if (!process.env.MONGODB_URI) {
  throw new Error('Invalid/Missing environment variable: "MONGODB_URI"')
}

const uri = process.env.MONGODB_URI
const options = {}

let client: MongoClient
let clientPromise: Promise<MongoClient>

if (process.env.NODE_ENV === "development") {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  const globalWithMongo = global as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>
  }

  if (!globalWithMongo._mongoClientPromise) {
    client = new MongoClient(uri, options)
    globalWithMongo._mongoClientPromise = client.connect()
  }
  clientPromise = globalWithMongo._mongoClientPromise
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(uri, options)
  clientPromise = client.connect()
}

export default clientPromise

export async function getDatabase(): Promise<Db> {
  const client = await clientPromise
  return client.db("ecotourism-platform")
}

// Auto-create collections with proper indexes
export async function initializeDatabase() {
  const db = await getDatabase()

  // Create collections if they don't exist
  const collections = [
    "users",
    "destinations",
    "itineraries",
    "products",
    "bookings",
    "orders",
    "transport-routes",
    "iot-devices",
    "chat-sessions",
    "reviews",
    "analytics-data",
    "government-reports",
  ]

  for (const collectionName of collections) {
    try {
      await db.createCollection(collectionName)
      console.log(`[v0] Created collection: ${collectionName}`)
    } catch (error: any) {
      if (error.code !== 48) {
        // Collection already exists
        console.error(`[v0] Error creating collection ${collectionName}:`, error)
      }
    }
  }

  // Create indexes for better performance
  await createIndexes(db)
}

async function createIndexes(db: Db) {
  try {
    // Users collection indexes
    await db.collection("users").createIndex({ email: 1 }, { unique: true })
    await db.collection("users").createIndex({ role: 1 })

    // Destinations collection indexes
    await db.collection("destinations").createIndex({ category: 1 })
    await db.collection("destinations").createIndex({ "location.district": 1 })

    // Products collection indexes
    await db.collection("products").createIndex({ artisanId: 1 })
    await db.collection("products").createIndex({ category: 1 })

    // Bookings collection indexes
    await db.collection("bookings").createIndex({ userId: 1 })
    await db.collection("bookings").createIndex({ providerId: 1 })
    await db.collection("bookings").createIndex({ status: 1 })

    console.log("[v0] Database indexes created successfully")
  } catch (error) {
    console.error("[v0] Error creating indexes:", error)
  }
}
