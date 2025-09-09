// Database Models for Smart Eco-Cultural Tourism Platform
export interface User {
  id: string
  email: string
  name: string
  role: "TOURIST" | "GUIDE" | "ARTISAN" | "HOST" | "DRIVER" | "KIOSK_OP" | "ADMIN"
  phone?: string
  avatar?: string
  isVerified: boolean
  blockchainAddress?: string
  createdAt: Date
  updatedAt: Date
  // Role-specific fields
  guideProfile?: GuideProfile
  artisanProfile?: ArtisanProfile
  hostProfile?: HostProfile
  driverProfile?: DriverProfile
}

export interface GuideProfile {
  languages: string[]
  specializations: string[]
  experience: number
  rating: number
  totalTours: number
  certifications: string[]
  isBlockchainVerified: boolean
  verificationHash?: string
}

export interface ArtisanProfile {
  craftType: string
  products: string[]
  workshopLocation?: string
  rating: number
  totalSales: number
}

export interface HostProfile {
  propertyType: "HOMESTAY" | "HOTEL" | "GUESTHOUSE"
  amenities: string[]
  capacity: number
  pricePerNight: number
  rating: number
  totalBookings: number
}

export interface DriverProfile {
  vehicleType: "CAR" | "BUS" | "BIKE" | "AUTO"
  licenseNumber: string
  vehicleCapacity: number
  isBlockchainVerified: boolean
  rating: number
  totalTrips: number
}

// Destinations and Places
export interface Destination {
  id: string
  name: string
  description: string
  location: {
    latitude: number
    longitude: number
    address: string
    district: string
    state: string
  }
  category: "CULTURAL" | "ECO" | "ADVENTURE" | "RELIGIOUS" | "HISTORICAL"
  images: string[]
  amenities: string[]
  entryFee: number
  openingHours: {
    open: string
    close: string
    days: string[]
  }
  ecoRating: number
  culturalSignificance: string
  bestTimeToVisit: string[]
  accessibility: string[]
  sustainabilityFeatures: string[]
  carbonFootprint: number // kg CO2 per visitor
  createdAt: Date
  updatedAt: Date
}

// Itinerary and Recommendations
export interface Itinerary {
  id: string
  userId: string
  title: string
  description: string
  destinations: string[] // destination IDs
  duration: number // days
  totalCost: number
  carbonFootprint: number
  difficulty: "EASY" | "MODERATE" | "HARD"
  groupSize: number
  preferences: {
    budget: "LOW" | "MEDIUM" | "HIGH"
    interests: string[]
    accessibility: string[]
  }
  aiRecommendations: {
    score: number
    reasons: string[]
    alternatives: string[]
  }
  status: "DRAFT" | "CONFIRMED" | "COMPLETED"
  createdAt: Date
  updatedAt: Date
}

// Marketplace and Products
export interface Product {
  id: string
  artisanId: string
  name: string
  description: string
  category: "HANDICRAFT" | "TEXTILE" | "JEWELRY" | "POTTERY" | "FOOD" | "OTHER"
  images: string[]
  price: number
  currency: string
  inStock: number
  materials: string[]
  culturalStory: string
  sustainabilityInfo: string
  rating: number
  totalSales: number
  isAuthenticated: boolean
  blockchainHash?: string
  createdAt: Date
  updatedAt: Date
}

// Bookings and Orders
export interface Booking {
  id: string
  userId: string
  type: "ACCOMMODATION" | "TRANSPORT" | "GUIDE" | "EXPERIENCE"
  serviceId: string
  providerId: string
  startDate: Date
  endDate: Date
  guests: number
  totalAmount: number
  currency: string
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED"
  paymentStatus: "PENDING" | "PAID" | "REFUNDED"
  blockchainTxHash?: string
  carbonOffset: number
  createdAt: Date
  updatedAt: Date
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  totalAmount: number
  currency: string
  shippingAddress: Address
  status: "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED"
  paymentStatus: "PENDING" | "PAID" | "REFUNDED"
  blockchainTxHash?: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  productId: string
  quantity: number
  price: number
  artisanId: string
}

export interface Address {
  street: string
  city: string
  state: string
  pincode: string
  country: string
}

// Transport and IoT
export interface TransportRoute {
  id: string
  driverId: string
  vehicleType: string
  route: {
    start: { lat: number; lng: number; name: string }
    end: { lat: number; lng: number; name: string }
    waypoints: { lat: number; lng: number; name: string }[]
  }
  schedule: {
    departure: string
    arrival: string
    frequency: string // daily, weekly, etc.
  }
  capacity: number
  pricePerSeat: number
  amenities: string[]
  carbonEmission: number // kg CO2 per km
  isActive: boolean
  currentLocation?: { lat: number; lng: number }
  eta?: string
  createdAt: Date
  updatedAt: Date
}

export interface IoTDevice {
  id: string
  type: "SMART_POD" | "KIOSK" | "SENSOR"
  location: { lat: number; lng: number; name: string }
  status: "ONLINE" | "OFFLINE" | "MAINTENANCE"
  lastHeartbeat: Date
  data: Record<string, any>
  batteryLevel?: number
  createdAt: Date
  updatedAt: Date
}

// Chat and Support
export interface ChatSession {
  id: string
  userId: string
  language: string
  messages: ChatMessage[]
  context: {
    currentLocation?: { lat: number; lng: number }
    preferences?: string[]
    itineraryId?: string
  }
  sentiment: "POSITIVE" | "NEUTRAL" | "NEGATIVE"
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface ChatMessage {
  id: string
  role: "USER" | "ASSISTANT"
  content: string
  timestamp: Date
  metadata?: {
    intent?: string
    confidence?: number
    entities?: Record<string, any>
  }
}

// Reviews and Ratings
export interface Review {
  id: string
  userId: string
  targetType: "DESTINATION" | "GUIDE" | "HOST" | "DRIVER" | "PRODUCT"
  targetId: string
  rating: number
  title: string
  content: string
  images?: string[]
  isVerified: boolean
  helpfulVotes: number
  sentiment: "POSITIVE" | "NEUTRAL" | "NEGATIVE"
  createdAt: Date
  updatedAt: Date
}

// Analytics and Government Dashboard
export interface AnalyticsData {
  id: string
  type: "VISITOR_COUNT" | "REVENUE" | "CARBON_FOOTPRINT" | "SATISFACTION"
  destinationId?: string
  date: Date
  value: number
  metadata: Record<string, any>
  createdAt: Date
}

export interface GovernmentReport {
  id: string
  period: { start: Date; end: Date }
  metrics: {
    totalVisitors: number
    totalRevenue: number
    carbonFootprint: number
    topDestinations: { id: string; name: string; visitors: number }[]
    satisfactionScore: number
    localEmployment: number
  }
  generatedAt: Date
}
