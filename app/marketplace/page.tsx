"use client"

import { useState, useEffect } from "react"
import { ProductCard } from "@/components/marketplace/product-card"
import { ShoppingCart } from "@/components/marketplace/shopping-cart"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Search, ShoppingBag, Grid } from "lucide-react"

export default function MarketplacePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [priceRange, setPriceRange] = useState({ min: "", max: "" })
  const [viewMode, setViewMode] = useState<"grid" | "cart">("grid")

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "handicrafts", label: "Handicrafts" },
    { value: "food", label: "Local Food" },
    { value: "textiles", label: "Textiles" },
    { value: "jewelry", label: "Jewelry" },
  ]

  useEffect(() => {
    fetchProducts()
  }, [selectedCategory, searchTerm, priceRange])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (selectedCategory !== "all") params.append("category", selectedCategory)
      if (searchTerm) params.append("search", searchTerm)
      if (priceRange.min) params.append("minPrice", priceRange.min)
      if (priceRange.max) params.append("maxPrice", priceRange.max)

      const response = await fetch(`/api/marketplace/products?${params}`)
      const data = await response.json()
      setProducts(data.products)
    } catch (error) {
      console.error("Failed to fetch products:", error)
    } finally {
      setLoading(false)
    }
  }

  const addToCart = async (productId: string) => {
    try {
      await fetch("/api/marketplace/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: 1 }),
      })
      // Show success message or update cart count
    } catch (error) {
      console.error("Failed to add to cart:", error)
    }
  }

  const handleCheckout = (items: any[], total: number) => {
    // Navigate to checkout page or show checkout modal
    console.log("[v0] Checkout with items:", items, "Total:", total)
    alert(`Checkout functionality would process ${items.length} items for ₹${total.toLocaleString()}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Eco-Cultural Marketplace</h1>
              <p className="text-gray-600 mt-1">Authentic handicrafts and local products from Jharkhand artisans</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4 mr-2" />
                Products
              </Button>
              <Button
                variant={viewMode === "cart" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("cart")}
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Cart
              </Button>
            </div>
          </div>

          {viewMode === "grid" && (
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {viewMode === "grid" ? (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{products.length} products found</Badge>
                {selectedCategory !== "all" && (
                  <Badge variant="outline">{categories.find((c) => c.value === selectedCategory)?.label}</Badge>
                )}
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
                    <div className="bg-gray-200 h-48 rounded mb-4"></div>
                    <div className="bg-gray-200 h-4 rounded mb-2"></div>
                    <div className="bg-gray-200 h-3 rounded mb-4"></div>
                    <div className="bg-gray-200 h-8 rounded"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product: any) => (
                  <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            <ShoppingCart onCheckout={handleCheckout} />
          </div>
        )}
      </div>
    </div>
  )
}
