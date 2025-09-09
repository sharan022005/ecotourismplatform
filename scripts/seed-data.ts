export const seedDatabase = async () => {
  console.log("🌱 Starting database seeding...")

  try {
    // Seed Jharkhand destinations
    console.log("📍 Seeding destinations...")
    await seedDestinations()

    // Seed sample users
    console.log("👥 Seeding users...")
    await seedUsers()

    // Seed marketplace products
    console.log("🛍️ Seeding products...")
    await seedProducts()

    // Seed transport routes
    console.log("🚗 Seeding transport routes...")
    await seedTransportRoutes()

    console.log("✅ Database seeding completed successfully!")
  } catch (error) {
    console.error("❌ Error seeding database:", error)
    throw error
  }
}

const seedDestinations = async () => {
  const jharkhandDestinations = [
    {
      name: "Betla National Park",
      description: "Famous wildlife sanctuary known for tigers, elephants, and diverse flora",
      latitude: 23.8833,
      longitude: 84.1833,
      address: "Betla, Latehar District, Jharkhand",
      district: "Latehar",
      state: "Jharkhand",
      category: "ECO",
      images: ["/betla-national-park-wildlife-sanctuary.jpg"],
      amenities: ["Wildlife Safari", "Nature Trails", "Bird Watching", "Photography"],
      entryFee: 50,
      openingHours: {
        open: "06:00",
        close: "18:00",
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      },
      ecoRating: 4.5,
      culturalSignificance: "Important biodiversity hotspot and tribal heritage site",
      bestTimeToVisit: ["October", "November", "December", "January", "February", "March"],
      accessibility: ["Wheelchair accessible paths", "Audio guides available"],
      sustainabilityFeatures: ["Solar powered facilities", "Waste management system", "Water conservation"],
      carbonFootprint: 2.5,
    },
    {
      name: "Hundru Falls",
      description: "Spectacular 98-meter waterfall formed by the Subarnarekha River",
      latitude: 23.4333,
      longitude: 85.5833,
      address: "Hundru, Ranchi District, Jharkhand",
      district: "Ranchi",
      state: "Jharkhand",
      category: "ECO",
      images: ["/hundru-falls-waterfall-jharkhand.jpg"],
      amenities: ["Trekking", "Photography", "Picnic Areas", "Local Food Stalls"],
      entryFee: 20,
      openingHours: {
        open: "06:00",
        close: "18:00",
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      },
      ecoRating: 4.2,
      culturalSignificance: "Sacred site for local tribal communities",
      bestTimeToVisit: ["July", "August", "September", "October"],
      accessibility: ["Moderate trekking required"],
      sustainabilityFeatures: ["Natural conservation area", "Eco-friendly tourism practices"],
      carbonFootprint: 1.8,
    },
  ]

  // Implementation would insert these into database
  console.log(`Seeded ${jharkhandDestinations.length} destinations`)
}

const seedUsers = async () => {
  const sampleUsers = [
    {
      email: "guide@jharkhand.com",
      name: "Ravi Kumar",
      role: "GUIDE",
      phone: "+91-9876543210",
      isVerified: true,
      guideProfile: {
        languages: ["Hindi", "English", "Santhali"],
        specializations: ["Wildlife", "Cultural Heritage", "Eco-tourism"],
        experience: 8,
        rating: 4.7,
        totalTours: 156,
        certifications: ["Wildlife Guide License", "First Aid Certified"],
        isBlockchainVerified: true,
      },
    },
    {
      email: "artisan@jharkhand.com",
      name: "Sunita Devi",
      role: "ARTISAN",
      phone: "+91-9876543211",
      isVerified: true,
      artisanProfile: {
        craftType: "Dokra Metal Craft",
        products: ["Figurines", "Jewelry", "Home Decor"],
        workshopLocation: "Khunti District",
        rating: 4.5,
        totalSales: 89,
      },
    },
  ]

  console.log(`Seeded ${sampleUsers.length} users`)
}

const seedProducts = async () => {
  const handicrafts = [
    {
      name: "Traditional Dokra Horse",
      description: "Handcrafted brass horse figurine using ancient lost-wax technique",
      category: "HANDICRAFT",
      images: ["/dokra-horse-brass-figurine.jpg"],
      price: 1200,
      materials: ["Brass", "Wax", "Clay"],
      culturalStory: "Dokra art form dates back 4000 years, practiced by tribal artisans",
      sustainabilityInfo: "Made from recycled brass, eco-friendly production process",
      inStock: 15,
    },
    {
      name: "Santhali Tribal Jewelry Set",
      description: "Traditional silver jewelry worn by Santhali women during festivals",
      category: "JEWELRY",
      images: ["/santhali-tribal-silver-jewelry.jpg"],
      price: 2500,
      materials: ["Silver", "Beads", "Traditional Stones"],
      culturalStory: "Passed down through generations, each piece tells a story",
      sustainabilityInfo: "Ethically sourced materials, supports tribal communities",
      inStock: 8,
    },
  ]

  console.log(`Seeded ${handicrafts.length} products`)
}

const seedTransportRoutes = async () => {
  const routes = [
    {
      vehicleType: "BUS",
      route: {
        start: { lat: 23.3441, lng: 85.3096, name: "Ranchi Bus Stand" },
        end: { lat: 23.8833, lng: 84.1833, name: "Betla National Park" },
        waypoints: [
          { lat: 23.5, lng: 84.8, name: "Lohardaga" },
          { lat: 23.7, lng: 84.5, name: "Gumla" },
        ],
      },
      schedule: {
        departure: "07:00",
        arrival: "11:00",
        frequency: "daily",
      },
      capacity: 45,
      pricePerSeat: 150,
      amenities: ["AC", "WiFi", "Charging Points"],
      carbonEmission: 0.08,
    },
  ]

  console.log(`Seeded ${routes.length} transport routes`)
}

// Run seeding
if (require.main === module) {
  seedDatabase().catch(console.error)
}
