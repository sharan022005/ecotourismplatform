import Link from "next/link"
import { MapPin, Mail, Phone, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">EcoJharkhand</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Sustainable tourism platform connecting travelers with authentic eco-cultural experiences in Jharkhand.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Linkedin className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <Link href="/explore" className="block text-muted-foreground hover:text-foreground transition-colors">
                Explore Destinations
              </Link>
              <Link href="/itinerary" className="block text-muted-foreground hover:text-foreground transition-colors">
                Plan Your Trip
              </Link>
              <Link href="/marketplace" className="block text-muted-foreground hover:text-foreground transition-colors">
                Marketplace
              </Link>
              <Link href="/transport" className="block text-muted-foreground hover:text-foreground transition-colors">
                Transportation
              </Link>
              <Link href="/kiosks" className="block text-muted-foreground hover:text-foreground transition-colors">
                Smart Kiosks
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold">Services</h3>
            <div className="space-y-2 text-sm">
              <Link href="/guides" className="block text-muted-foreground hover:text-foreground transition-colors">
                Verified Guides
              </Link>
              <Link href="/homestays" className="block text-muted-foreground hover:text-foreground transition-colors">
                Homestays
              </Link>
              <Link href="/experiences" className="block text-muted-foreground hover:text-foreground transition-colors">
                Cultural Experiences
              </Link>
              <Link href="/arvr" className="block text-muted-foreground hover:text-foreground transition-colors">
                AR/VR Tours
              </Link>
              <Link href="/dashboard" className="block text-muted-foreground hover:text-foreground transition-colors">
                Admin Dashboard
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold">Contact Us</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@ecojharkhand.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>Ranchi, Jharkhand, India</span>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Subscribe to our newsletter</p>
              <div className="flex space-x-2">
                <Input placeholder="Enter your email" className="text-sm" />
                <Button size="sm">Subscribe</Button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 EcoJharkhand. All rights reserved. Built with sustainability in mind.</p>
        </div>
      </div>
    </footer>
  )
}
