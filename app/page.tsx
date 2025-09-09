import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Users, Leaf, Star, ArrowRight, Globe, Shield, Smartphone } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20">
        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            <Leaf className="w-4 h-4 mr-2" />
            Sustainable Tourism Platform
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Discover <span className="text-green-600">Eco-Cultural</span> Jharkhand
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto">
            Experience authentic cultural heritage while preserving our environment. AI-powered itineraries,
            blockchain-verified guides, and sustainable travel solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/explore">
                <MapPin className="w-5 h-5 mr-2" />
                Explore Destinations
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/itinerary">
                Plan Your Journey
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Smart Tourism Features</h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              Cutting-edge technology meets sustainable travel for an unforgettable experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-green-200 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center mb-4">
                  <Leaf className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Eco-Footprint Tracking</CardTitle>
                <CardDescription>
                  Monitor and minimize your environmental impact with real-time CO₂ calculations
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>AI-Powered Recommendations</CardTitle>
                <CardDescription>
                  Personalized itineraries based on your interests, budget, and sustainability goals
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-purple-200 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Blockchain Verification</CardTitle>
                <CardDescription>Verified guides, authentic experiences, and transparent transactions</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-orange-200 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle>Multilingual Support</CardTitle>
                <CardDescription>
                  Chat with our AI assistant in multiple languages for seamless communication
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-teal-200 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/20 rounded-lg flex items-center justify-center mb-4">
                  <Smartphone className="w-6 h-6 text-teal-600" />
                </div>
                <CardTitle>Smart Travel Pods</CardTitle>
                <CardDescription>
                  IoT-enabled transportation with real-time tracking and eco-friendly routes
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-red-200 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center mb-4">
                  <Star className="w-6 h-6 text-red-600" />
                </div>
                <CardTitle>AR/VR Previews</CardTitle>
                <CardDescription>Immersive destination previews before you visit with WebXR technology</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Sustainable Journey?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of eco-conscious travelers exploring Jharkhand responsibly
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/auth/register">Get Started Free</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/marketplace">Browse Experiences</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
