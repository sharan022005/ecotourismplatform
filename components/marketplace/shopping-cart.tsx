"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ShoppingCartIcon, PlusIcon, MinusIcon, TrashIcon, CreditCardIcon } from "@heroicons/react/24/outline"
import Image from "next/image"

interface CartItem {
  id: string
  productId: string
  quantity: number
  product?: any
}

interface CartProps {
  onCheckout: (items: CartItem[], total: number) => void
}

export function Cart({ onCheckout }: CartProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchCartItems()
  }, [])

  const fetchCartItems = async () => {
    try {
      const response = await fetch("/api/marketplace/cart")
      const data = await response.json()

      // Fetch product details for each cart item
      const itemsWithProducts = await Promise.all(
        data.items.map(async (item: CartItem) => {
          const productResponse = await fetch(`/api/marketplace/products`)
          const productData = await productResponse.json()
          const product = productData.products.find((p: any) => p.id === item.productId)
          return { ...item, product }
        }),
      )

      setCartItems(itemsWithProducts)
    } catch (error) {
      console.error("Failed to fetch cart items:", error)
    }
  }

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeItem(itemId)
      return
    }

    try {
      await fetch("/api/marketplace/cart", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, quantity }),
      })
      fetchCartItems()
    } catch (error) {
      console.error("Failed to update quantity:", error)
    }
  }

  const removeItem = async (itemId: string) => {
    try {
      await fetch(`/api/marketplace/cart?itemId=${itemId}`, {
        method: "DELETE",
      })
      fetchCartItems()
    } catch (error) {
      console.error("Failed to remove item:", error)
    }
  }

  const clearCart = async () => {
    try {
      await fetch("/api/marketplace/cart", { method: "DELETE" })
      setCartItems([])
    } catch (error) {
      console.error("Failed to clear cart:", error)
    }
  }

  const total = cartItems.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0)

  const handleCheckout = () => {
    onCheckout(cartItems, total)
  }

  if (cartItems.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <ShoppingCartIcon className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
          <p className="text-muted-foreground text-center">
            Add some authentic handicrafts and local products to get started
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <ShoppingCartIcon className="h-5 w-5" />
            Shopping Cart ({cartItems.length} items)
          </span>
          <Button variant="outline" size="sm" onClick={clearCart}>
            Clear All
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg">
            <div className="relative h-16 w-16 flex-shrink-0">
              <Image
                src={item.product?.images[0] || "/placeholder.svg"}
                alt={item.product?.name || "Product"}
                fill
                className="object-cover rounded"
              />
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="font-semibold truncate">{item.product?.name}</h4>
              <p className="text-sm text-muted-foreground">{item.product?.artisan}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">
                  {item.product?.category}
                </Badge>
                <span className="font-semibold">₹{item.product?.price.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                <MinusIcon className="h-3 w-3" />
              </Button>
              <span className="w-8 text-center">{item.quantity}</span>
              <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                <PlusIcon className="h-3 w-3" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => removeItem(item.id)}
                className="text-red-600 hover:text-red-700"
              >
                <TrashIcon className="h-3 w-3" />
              </Button>
            </div>
          </div>
        ))}

        <Separator />

        <div className="space-y-2">
          <div className="flex justify-between text-lg font-semibold">
            <span>Total:</span>
            <span>₹{total.toLocaleString()}</span>
          </div>
          <Button onClick={handleCheckout} className="w-full" size="lg">
            <CreditCardIcon className="h-4 w-4 mr-2" />
            Proceed to Checkout
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export { Cart as ShoppingCart }
