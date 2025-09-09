"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, Leaf, MapPin, User } from "lucide-react"
import Image from "next/image"

interface ProductCardProps {
  product: {
    id: string
    name: string
    description: string
    price: number
    category: string
    artisan: string
    location: string
    images: string[]
    inStock: number
    ecoRating: number
    reviews: any[]
  }
  onAddToCart: (productId: string) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [loading, setLoading] = useState(false)

  const averageRating =
    product.reviews.length > 0
      ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
      : 0

  const handleAddToCart = async () => {
    setLoading(true)
    await onAddToCart(product.id)
    setLoading(false)
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48">
        <Image src={product.images[0] || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            <Leaf className="h-3 w-3 mr-1" />
            Eco {product.ecoRating}/5
          </Badge>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>

        <div className="space-y-2 mb-3">
          <div className="flex items-center gap-1 text-sm">
            <User className="h-3 w-3 text-blue-600" />
            <span className="text-blue-600">{product.artisan}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {product.location}
          </div>
          {product.reviews.length > 0 && (
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 text-yellow-500 fill-current" />
              <span className="text-sm">{averageRating.toFixed(1)}</span>
              <span className="text-sm text-muted-foreground">({product.reviews.length} reviews)</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold">₹{product.price.toLocaleString()}</span>
            <div className="text-sm text-muted-foreground">{product.inStock} in stock</div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button onClick={handleAddToCart} disabled={loading || product.inStock === 0} className="w-full">
          <ShoppingCart className="h-4 w-4 mr-2" />
          {loading ? "Adding..." : "Add to Cart"}
        </Button>
      </CardFooter>
    </Card>
  )
}
